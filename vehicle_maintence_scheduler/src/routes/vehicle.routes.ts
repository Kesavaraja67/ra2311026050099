import { Router } from "express";
import * as ctrl from "../controllers/vehicle.controller";

const router = Router();

router.post("/vehicles", ctrl.addVehicle);
router.get("/vehicles", ctrl.getVehicles);
router.post("/vehicles/:id/schedule", ctrl.scheduleMaintenance);
router.get("/maintenances", ctrl.getMaintenances);
router.get("/maintenances/upcoming", ctrl.getUpcoming);
router.patch("/maintenances/:id/complete", ctrl.completeMaintenance);

export default router;
