import { vehicles, maintenances, Vehicle, Maintenance } from "../models/vehicle.model";
import { Log } from "../../../logging_middleware/index";

let vid = 1;
let mid = 1;

export function addVehicle(name: string, type: string, lastServiceDate: string): Vehicle {
  const v: Vehicle = { id: String(vid++), name, type, lastServiceDate };
  vehicles.push(v);
  Log("backend", "info", "service", `added vehicle ${v.id}`);
  return v;
}

export function getAllVehicles(): Vehicle[] {
  Log("backend", "debug", "service", "get all vehicles");
  return vehicles;
}

export function scheduleMaintenance(vehicleId: string, scheduledDate: string, description: string): Maintenance | null {
  const exists = vehicles.find(v => v.id === vehicleId);
  if (!exists) {
    Log("backend", "warn", "service", `vehicle not found: ${vehicleId}`);
    return null;
  }
  const m: Maintenance = { id: String(mid++), vehicleId, scheduledDate, description, status: "pending" };
  maintenances.push(m);
  Log("backend", "info", "service", `scheduled maintenance ${m.id} for vehicle ${vehicleId}`);
  return m;
}

export function getAllMaintenances(): Maintenance[] {
  Log("backend", "debug", "service", "get all maintenances");
  return maintenances;
}

export function completeMaintenance(id: string): Maintenance | null {
  const m = maintenances.find(x => x.id === id);
  if (!m) {
    Log("backend", "warn", "service", `maintenance not found: ${id}`);
    return null;
  }
  m.status = "completed";
  Log("backend", "info", "service", `completed maintenance ${id}`);
  return m;
}

export function getUpcoming(): Maintenance[] {
  const today = new Date().toISOString();
  const list = maintenances.filter(m => m.status === "pending" && m.scheduledDate > today);
  Log("backend", "debug", "service", `upcoming count: ${list.length}`);
  return list;
}
