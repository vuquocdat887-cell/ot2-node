import { Router } from "express";
import * as controller from "../controllers/bookController.js";
import validateBook from "../middlewares/validateBook.js";

const router = Router();
router.get("/", controller.list);
router.get("/:id", controller.detail);
router.post("/", validateBook, controller.create);
router.put("/:id", validateBook, controller.update);

export default router;
