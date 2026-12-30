import { Router } from "express";
import * as controller from "../controllers/courseController.js";

const router = Router();
router.get("/:id", controller.detail);
router.post("/", controller.create);
export default router;
