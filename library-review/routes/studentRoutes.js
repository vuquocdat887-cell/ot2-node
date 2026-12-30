import { Router } from "express";
import * as controller from "../controllers/studentController.js";
import validateStudent from "../middlewares/validateStudent.js";

const router = Router();
router.get("/", controller.list);
router.put("/:id", validateStudent, controller.update);
router.delete("/:id", controller.remove);

export default router;
