import express from "express";
import {
  startConversation,
  closeConversation,
  getConversationMessages,
} from "../controllers/conversation.controller.js";

const router = express.Router();

router.post("/start", startConversation);
router.patch("/close/:conversationId", closeConversation);
router.get("/:conversationId/messages", getConversationMessages);

export default router;
