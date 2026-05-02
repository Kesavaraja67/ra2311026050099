import { Request, Response } from "express";
import * as svc from "../services/notification.service";
import { Log } from "../../../logging_middleware/index";

export async function create(req: Request, res: Response) {
  Log("backend", "info", "controller", "POST /notifications");
  const { title, message, type, userId } = req.body;
  if (!title || !message || !type || !userId) {
    return res.status(400).json({ error: "title, message, type, userId required" });
  }
  const validTypes = ["info", "warning", "alert"];
  if (!validTypes.includes(type)) {
    return res.status(400).json({ error: "type must be info, warning, or alert" });
  }
  const n = svc.createNotification(title, message, type, userId);
  return res.status(201).json(n);
}

export async function getAll(req: Request, res: Response) {
  Log("backend", "info", "controller", "GET /notifications");
  return res.status(200).json(svc.getAll());
}

export async function getByUser(req: Request, res: Response) {
  Log("backend", "info", "controller", "GET /notifications/user/:userId");
  const { userId } = req.params;
  return res.status(200).json(svc.getByUser(userId));
}

export async function markRead(req: Request, res: Response) {
  Log("backend", "info", "controller", "PATCH /notifications/:id/read");
  const { id } = req.params;
  const n = svc.markRead(id);
  if (!n) {
    Log("backend", "error", "controller", `notification not found: ${id}`);
    return res.status(404).json({ error: "notification not found" });
  }
  return res.status(200).json(n);
}

export async function deleteNotification(req: Request, res: Response) {
  Log("backend", "info", "controller", "DELETE /notifications/:id");
  const { id } = req.params;
  const ok = svc.remove(id);
  if (!ok) {
    Log("backend", "error", "controller", `delete failed: ${id}`);
    return res.status(404).json({ error: "notification not found" });
  }
  return res.status(200).json({ message: "deleted" });
}
