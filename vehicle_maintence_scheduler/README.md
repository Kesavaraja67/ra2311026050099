# Vehicle Maintenance Scheduler

REST API to manage vehicles and their maintenance schedules. Data stored in memory.

## Install

```bash
npm install
```

## Run

```bash
npx ts-node src/app.ts
```

Runs on port **3001**.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | /vehicles | Add a vehicle |
| GET | /vehicles | List all vehicles |
| POST | /vehicles/:id/schedule | Schedule maintenance |
| GET | /maintenances | List all maintenances |
| GET | /maintenances/upcoming | Get upcoming pending maintenances |
| PATCH | /maintenances/:id/complete | Mark maintenance complete |

## Example

```bash
curl -X POST http://localhost:3001/vehicles \
  -H "Content-Type: application/json" \
  -d '{"name":"Truck A","type":"truck","lastServiceDate":"2024-01-01"}'
```
