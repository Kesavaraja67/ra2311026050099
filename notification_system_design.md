# Notification System Design

## Overview

This system handles creating, delivering, and tracking notifications for users across channels (in-app, email, push). It decouples the sender from delivery using a queue, so the API responds fast and delivery happens asynchronously. Built to scale horizontally when volume goes up.

---

## Architecture

```
Client / Other Services
        |
        v
  [ API Gateway ]
        |
        v
[ Notification Service ]
        |
        v
  [ Message Queue ]   <--- dead letter queue on side
     /        \
    v          v
[Email     [Push / In-App
 Worker]    Worker     ]
    |           |
    v           v
[ Database (notifications + delivery status) ]
```

---

## Components

- **API Gateway** — Entry point. Handles auth, rate limiting, routes traffic to notification service.
- **Notification Service** — Core service. Validates request, stores notification record, publishes event to queue.
- **Message Queue** — Kafka or RabbitMQ. Decouples creation from delivery. Each delivery channel has its own consumer group.
- **Database** — Stores notification records, read status, delivery logs. PostgreSQL or MongoDB depending on query needs.
- **Delivery Layer** — Workers that consume from queue. One per channel (email via SMTP/SES, push via FCM/APNS, in-app via WebSocket or polling).

---

## Request Flow

1. Client calls `POST /notifications` with title, message, type, userId
2. API Gateway validates JWT, checks rate limit, forwards to Notification Service
3. Notification Service validates payload, saves notification to DB with `isRead: false`
4. Service publishes event to message queue: `{ notificationId, userId, type, channel }`
5. Queue routes event to correct worker (email/push/in-app) based on type or user preference
6. Worker processes delivery, updates delivery status in DB
7. If delivery fails, message goes back to queue (retry) or to dead letter queue after max retries
8. Client can poll `GET /notifications/user/:userId` or receive real-time via WebSocket

---

## Tech Stack

| Component | Choice | Why |
|-----------|--------|-----|
| API | Node.js + Express | Fast to build, good async support |
| Language | TypeScript | Type safety, catches bugs early |
| Queue | RabbitMQ | Simple setup, good for moderate scale |
| Database | PostgreSQL | Reliable, good for structured notification data |
| Email delivery | AWS SES | Cheap, scalable, handles bounce/complaints |
| Push delivery | Firebase FCM | Supports iOS + Android, free tier sufficient |
| Real-time | Socket.io | Easy WebSocket integration with Node |

---

## Scalability

- Run multiple instances of Notification Service behind a load balancer
- Queue workers scale independently — add more email workers during high load without touching the API
- Use DB read replicas for `GET` endpoints to reduce load on primary
- Partition queue by userId or notification type for better throughput
- Cache user preferences in Redis to avoid repeated DB calls on every notification

---

## Error Handling

- Retry failed deliveries up to 3 times with exponential backoff (1s, 2s, 4s)
- After 3 failures, move message to dead letter queue (DLQ) for manual review or alerting
- DLQ messages trigger an alert to the on-call team via PagerDuty or similar
- If notification service itself is down, API Gateway returns 503 — client should retry
- For in-app notifications: if WebSocket is disconnected, fall back to polling on reconnect
- Log all delivery failures with notificationId, userId, attempt count, and error message
