import OpenAI from "openai";
import type { ChatCompletionMessageParam } from "openai/resources/chat/completions";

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

type HistoryMessage = {
  sender: "user" | "assistant";
  content: string;
};

export const generateAIResponse = async (
  history: HistoryMessage[]
): Promise<string> => {

  const messages: any = [
  {
    role: "system",
    content: SYSTEM_PROMPT,
  },
  ...history.map((m) => ({
    role: m.sender,
    content: m.content ?? "",
  })),
];


  const completion = await client.chat.completions.create({
    model: "deepseek-chat",
    messages,
    temperature: 0.7,
  });

  return completion.choices?.[0]?.message?.content ?? "";
};
