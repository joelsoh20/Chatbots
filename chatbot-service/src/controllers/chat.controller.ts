import { analyzeEmergency } from "../services/emergency.service.js";
import { detectIntent, getMedicalResponse } from "../services/intent.service.js";
import { generateAIResponse } from "../services/ai.service.js";
import {
  getOrCreateConversation,
  saveMessage,
  getRecentMessages,
} from "../services/memory.service.js";
import { prisma } from "../lib/prisma.js";
const advice = getPracticalAdvice(intent.tag);


export const handleChat = async (req, res) => {
  try {
    const { message } = req.body;
const userId = req.user.userId;


    if (!message || !userId) {
      return res.status(400).json({ error: "Message and userId required" });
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
          "Je suis vraiment désolé(e) que vous traversiez un moment difficile. Vous n’êtes pas seul(e)."
      });
    }

    // 🧠 2️⃣ Intent classification
    const intent = await detectIntent(message);

    const conversation = await getOrCreateConversation(userId);
    await saveMessage(conversation.id, "user", message);

    // ✅ 3️⃣ Si intent connu → réponse validée DB
    if (intent) {
      const medicalResponse = await getMedicalResponse(intent.id);

      if (medicalResponse) {
        await saveMessage(
          conversation.id,
          "assistant",
          medicalResponse.response_text
        );

        return res.status(200).json({
          emergency: false,
          source: "medical_db",
          intent: intent.tag,
          reply: medicalResponse.response_text,
        });
      }
    }

    if (advice) {
  reply += "\n\nConseil pratique : " + advice;
}

    // 🤖 4️⃣ Sinon → IA
    const history = await getRecentMessages(conversation.id);

    const aiReply = await generateAIResponse(history);

    await saveMessage(conversation.id, "assistant", aiReply);

    return res.status(200).json({
      emergency: false,
      source: "ai",
      reply: aiReply,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Server error" });
  }
};
