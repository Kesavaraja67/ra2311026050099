# Logging Middleware

Handles auth token and log delivery to the evaluation service.

## Install

```bash
npm install
```

## Setup .env

```
EMAIL=km0308@srmist.edu.in
NAME=kesavaraja m
ROLL_NO=ra2311026050099
ACCESS_CODE=QkbpxH
CLIENT_ID=e8e10f29-30f2-4c0f-befc-860f33e94502
CLIENT_SECRET=rpPtkxDXZGaYGCvb
AUTH_URL=http://20.207.122.201/evaluation-service/auth
LOG_URL=http://20.207.122.201/evaluation-service/logs
```

## Run

```bash
npx ts-node index.ts
```

## Usage

```ts
import { Log } from "./index";
await Log("backend", "info", "service", "something happened");
```
