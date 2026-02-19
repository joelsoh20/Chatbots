import { Router } from "express";
import { handleChat } from "../controllers/chat.controller.js";
import { validate } from "../middleware/validate.middleware.js";
import { chatSchema } from "../validation/chat.validation.js";
import { authenticate } from "../middleware/auth.middleware.js";

const router = Router();

router.post(
  "/chat",
  authenticate,
  validate(chatSchema),
  handleChat
);

router.post("/", handleChat);  // je dois retirer ceci en cas d'erreur a ce niveau

export default router;
