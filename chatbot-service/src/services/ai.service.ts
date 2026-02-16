import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: process.env.DEEPSEEK_BASE_URL,
});

const SYSTEM_PROMPT = `
Tu es un assistant spécialisé en soutien santé mentale.
Sois empathique.
Ne fais jamais de diagnostic.
Ne prescris aucun médicament.
Encourage à consulter un professionnel si nécessaire.
`;

export const generateAIResponse = async (history: any[]) => {
  const messages = [
    { role: "system", content: SYSTEM_PROMPT },
    ...history.map((m) => ({
      role: m.sender === "assistant" ? "assistant" : "user",
      content: m.content,
    })),
  ];

  const completion = await client.chat.completions.create({
    model: "deepseek-chat",
    messages,
    temperature: 0.7,
  });

  return completion.choices[0].message.content;
};
