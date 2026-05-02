import { Log } from "../../../logging_middleware/index";

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: "info" | "warning" | "alert";
  userId: string;
  isRead: boolean;
  createdAt: string;
}

const notifications: Notification[] = [];
let counter = 1;

export function createNotification(title: string, message: string, type: "info" | "warning" | "alert", userId: string): Notification {
  const n: Notification = {
    id: String(counter++),
    title,
    message,
    type,
    userId,
    isRead: false,
    createdAt: new Date().toISOString(),
  };
  notifications.push(n);
  Log("backend", "info", "service", `notification created: ${n.id} for user ${userId}`);
  return n;
}

export function getAll(): Notification[] {
  Log("backend", "debug", "service", "get all notifications");
  return notifications;
}

export function getByUser(userId: string): Notification[] {
  Log("backend", "debug", "service", `get notifications for user ${userId}`);
  return notifications.filter(n => n.userId === userId);
}

export function markRead(id: string): Notification | null {
  const n = notifications.find(x => x.id === id);
  if (!n) {
    Log("backend", "warn", "service", `notification not found: ${id}`);
    return null;
  }
  n.isRead = true;
  Log("backend", "info", "service", `marked read: ${id}`);
  return n;
}

export function remove(id: string): boolean {
  const idx = notifications.findIndex(x => x.id === id);
  if (idx === -1) {
    Log("backend", "warn", "service", `delete failed, not found: ${id}`);
    return false;
  }
  notifications.splice(idx, 1);
  Log("backend", "info", "service", `deleted notification: ${id}`);
  return true;
}
