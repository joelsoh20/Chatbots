// 🔥 Dictionnaire avec poids (score)
const emergencyKeywords: { keyword: string; weight: number }[] = [
  { keyword: "suicide", weight: 5 },
  { keyword: "me suicider", weight: 5 },
  { keyword: "je vais me tuer", weight: 5 },
  { keyword: "mettre fin a mes jours", weight: 5 },

  { keyword: "je veux mourir", weight: 4 },
  { keyword: "envie de mourir", weight: 4 },

  { keyword: "me faire du mal", weight: 3 },
  { keyword: "j'en peux plus", weight: 2 },
  { keyword: "tout arreter", weight: 2 },
];

// 🔹 Supprimer accents + normalisation
const normalizeText = (text: string): string => {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "") // supprime accents
    .replace(/[^\w\s]/gi, "") // supprime ponctuation
    .trim();
};

export type EmergencyLevel = "NONE" | "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";

export const analyzeEmergency = (message: string) => {
  const normalizedMessage = normalizeText(message);

  let score = 0;

  for (const item of emergencyKeywords) {
    if (normalizedMessage.includes(item.keyword)) {
      score += item.weight;
    }
  }

  let level: EmergencyLevel = "NONE";

  if (score >= 8) level = "CRITICAL";
  else if (score >= 5) level = "HIGH";
  else if (score >= 3) level = "MEDIUM";
  else if (score >= 1) level = "LOW";

  return {
    score,
    level,
    isEmergency: level !== "NONE",
  };
};
