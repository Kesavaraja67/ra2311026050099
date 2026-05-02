export interface Vehicle {
  id: string;
  name: string;
  type: string;
  lastServiceDate: string;
}

export interface Maintenance {
  id: string;
  vehicleId: string;
  scheduledDate: string;
  description: string;
  status: "pending" | "completed";
}

export let vehicles: Vehicle[] = [];
export let maintenances: Maintenance[] = [];
