import { analyzeEmergency } from "../services/emergency.service.js";
import { detectIntent, getMedicalResponse } from "../services/intent.service.js";
import { generateAIResponse } from "../services/ai.service.js";
import {
  getOrCreateConversation,
  saveMessage,
  getRecentMessages,
} from "../services/memory.service.js";
import { getPracticalAdvice } from "../services/advice.service.js";
import { prisma } from "../lib/prisma.js";

import type { Request, Response } from "express";


export const handleChat = async (
  req: Request,
  res: Response
) => {
  try {
    const { message } = req.body;

    // ⚠️ Typage temporaire si req.user vient du middleware
    const userId = (req as any).user?.userId;

    if (!message || !userId) {
      return res.status(400).json({
        error: "Message and userId required",
      });
    }

    // 🔴 1️⃣ Emergency check
    const emergency = analyzeEmergency(message);

    if (emergency.isEmergency) {
      await prisma.emergencyLog.create({
        data: {
          user_id: userId,
          message,
          score: emergency.score,
          level: emergency.level,
        },
      });

      return res.status(200).json({
        emergency: true,
        level: emergency.level,
        reply:
          "Je suis vraiment désolé(e) que vous traversiez un moment difficile. Vous n’êtes pas seul(e). Si vous êtes en danger immédiat, veuillez contacter un professionnel de santé ou un service d’urgence.",
      });
    }

    // 🧠 2️⃣ Intent classification
    const intent = await detectIntent(message);

    const conversation = await getOrCreateConversation(userId);

    await saveMessage(conversation.id, "user", message);

    // ✅ 3️⃣ Si intent connu → réponse médicale validée
    if (intent) {
      const medicalResponse = await getMedicalResponse(intent.id);

      if (medicalResponse) {
        let finalReply = medicalResponse.response_text;

        // ➕ Ajouter conseil pratique
        const advice = getPracticalAdvice(intent.tag);
        if (advice) {
          finalReply += "\n\nConseil pratique : " + advice;
        }

        await saveMessage(
          conversation.id,
          "assistant",
          finalReply
        );

        return res.status(200).json({
          emergency: false,
          source: "medical_db",
          intent: intent.tag,
          reply: finalReply,
        });
      }
    }

    // 🤖 4️⃣ Sinon → IA
    const rawHistory = await getRecentMessages(conversation.id);

const history = rawHistory
  .filter((m) => m.sender === "user" || m.sender === "assistant")
  .map((m) => ({
    sender: m.sender as "user" | "assistant",
    content: m.content ?? "",
  }));

    const aiReply = await generateAIResponse(history);

    await saveMessage(conversation.id, "assistant", aiReply);

    return res.status(200).json({
      emergency: false,
      source: "ai",
      reply: aiReply,
    });

  } catch (error) {
    console.error(error);
    return res.status(500).json({
      error: "Server error",
    });
  }
};
