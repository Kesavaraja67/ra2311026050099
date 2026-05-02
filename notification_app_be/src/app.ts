import express from "express";
import router from "./routes/notification.routes";
import { Log } from "../../logging_middleware/index";

const app = express();
app.use(express.json());

app.use((req, _res, next) => {
  Log("backend", "info", "middleware", `${req.method} ${req.path}`);
  next();
});

app.use("/", router);

app.listen(3002, () => {
  Log("backend", "info", "config", "Notification app running on port 3002");
  console.log("Notification app running on port 3002");
});
