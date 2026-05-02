# Notification App Backend

Simple REST API for managing notifications. In-memory storage, no DB.

## Install

```bash
npm install
```

## Run

```bash
npx ts-node src/app.ts
```

Runs on port **3002**.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /notifications | Create a notification |
| GET | /notifications | Get all notifications |
| GET | /notifications/user/:userId | Get notifications for a user |
| PATCH | /notifications/:id/read | Mark notification as read |
| DELETE | /notifications/:id | Delete a notification |

## Example

```bash
curl -X POST http://localhost:3002/notifications \
  -H "Content-Type: application/json" \
  -d '{"title":"Alert","message":"Disk full","type":"alert","userId":"user1"}'
```
