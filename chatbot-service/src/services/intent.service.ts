import { prisma } from "../lib/prisma.js";

// Normalisation simple
const normalize = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s]/gi, "");

export const detectIntent = async (message: string) => {
  const normalizedMessage = normalize(message);

  // Récupérer intents en base
  const intents = await prisma.intents.findMany();

  for (const intent of intents) {
    if (normalizedMessage.includes(intent.tag.toLowerCase())) {
      return intent;
    }
  }

  return null;
};

export const getMedicalResponse = async (intentId: string) => {
  return prisma.medical_responses.findFirst({
    where: {
      intent_id: intentId,
      validated: true,
    },
  });
};
