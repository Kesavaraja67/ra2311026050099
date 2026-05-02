import express from "express";
import router from "./routes/vehicle.routes";
import { Log } from "../../logging_middleware/index";

const app = express();
app.use(express.json());

app.use((req, _res, next) => {
  Log("backend", "info", "middleware", `${req.method} ${req.path}`);
  next();
});

app.use("/", router);

app.listen(3001, () => {
  Log("backend", "info", "config", "Vehicle scheduler running on port 3001");
  console.log("Vehicle scheduler running on port 3001");
});
