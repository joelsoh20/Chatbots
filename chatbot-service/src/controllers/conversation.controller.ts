import { prisma } from "../lib/prisma.js";
import type { Request, Response } from "express";

/* ============================
   TYPES
============================ */

interface StartConversationBody {
  userId: string;
}

interface ConversationParams {
  conversationId: string;
}

/* ============================
   CONTROLLERS
============================ */

export const startConversation = async (
  req: Request<{}, {}, StartConversationBody>,
  res: Response
) => {
  try {
    const { userId } = req.body;

    if (!userId) {
      return res.status(400).json({ error: "userId required" });
    }

    // Désactiver anciennes conversations actives
    await prisma.conversations.updateMany({
      where: {
        user_id: userId,
        is_active: true,
      },
      data: {
        is_active: false,
      },
    });

    // Créer nouvelle conversation
    const conversation = await prisma.conversations.create({
      
      data: {
        user_id: userId,
        is_active: true,
      },
    });

    return res.status(201).json(conversation);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const getConversationMessages = async (
  req: Request<ConversationParams>,
  res: Response
) => {
  try {
    const { conversationId } = req.params;

    const messages = await prisma.messages.findMany({
      where: { conversation_id: conversationId },
      orderBy: { created_at: "asc" },
    });

    return res.status(200).json(messages);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
};

export const closeConversation = async (
  req: Request<ConversationParams>,
  res: Response
) => {
  try {
    const { conversationId } = req.params;

    await prisma.conversations.update({
      where: { id: conversationId },
      data: { is_active: false },
    });

    return res.status(200).json({ message: "Conversation closed" });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server error" });
  }
};
