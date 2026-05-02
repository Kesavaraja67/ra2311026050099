import { Request, Response } from "express";
import * as svc from "../services/vehicle.service";
import { Log } from "../../../logging_middleware/index";

export async function addVehicle(req: Request, res: Response) {
  Log("backend", "info", "controller", "POST /vehicles");
  const { name, type, lastServiceDate } = req.body;
  if (!name || !type || !lastServiceDate) {
    return res.status(400).json({ error: "name, type, lastServiceDate required" });
  }
  const v = svc.addVehicle(name, type, lastServiceDate);
  return res.status(201).json(v);
}

export async function getVehicles(req: Request, res: Response) {
  Log("backend", "info", "controller", "GET /vehicles");
  return res.status(200).json(svc.getAllVehicles());
}

export async function scheduleMaintenance(req: Request, res: Response) {
  Log("backend", "info", "controller", "POST /vehicles/:id/schedule");
  const { id } = req.params;
  const { scheduledDate, description } = req.body;
  if (!scheduledDate || !description) {
    return res.status(400).json({ error: "scheduledDate, description required" });
  }
  const m = svc.scheduleMaintenance(id, scheduledDate, description);
  if (!m) {
    Log("backend", "error", "controller", `vehicle not found: ${id}`);
    return res.status(404).json({ error: "vehicle not found" });
  }
  return res.status(201).json(m);
}

export async function getMaintenances(req: Request, res: Response) {
  Log("backend", "info", "controller", "GET /maintenances");
  return res.status(200).json(svc.getAllMaintenances());
}

export async function getUpcoming(req: Request, res: Response) {
  Log("backend", "info", "controller", "GET /maintenances/upcoming");
  return res.status(200).json(svc.getUpcoming());
}

export async function completeMaintenance(req: Request, res: Response) {
  Log("backend", "info", "controller", "PATCH /maintenances/:id/complete");
  const { id } = req.params;
  const m = svc.completeMaintenance(id);
  if (!m) {
    Log("backend", "error", "controller", `maintenance not found: ${id}`);
    return res.status(404).json({ error: "maintenance not found" });
  }
  return res.status(200).json(m);
}
