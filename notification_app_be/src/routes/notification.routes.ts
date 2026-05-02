import { Router } from "express";
import * as ctrl from "../controllers/notification.controller";

const router = Router();

router.post("/notifications", ctrl.create);
router.get("/notifications", ctrl.getAll);
router.get("/notifications/user/:userId", ctrl.getByUser);
router.patch("/notifications/:id/read", ctrl.markRead);
router.delete("/notifications/:id", ctrl.deleteNotification);

export default router;
