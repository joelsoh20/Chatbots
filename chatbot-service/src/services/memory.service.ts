import { prisma } from "../lib/prisma.js";

export const getOrCreateConversation = async (userId: string) => {
  let conversation = await prisma.conversations.findFirst({
    where: {
      user_id: userId,
      is_active: true,
    },
    orderBy: {
      started_at: "desc",
    },
  });

  if (!conversation) {
    conversation = await prisma.conversations.create({
      data: {
        user_id: userId,
      },
    });
  }

  return conversation;
};

export const saveMessage = async (
  conversationId: string,
  sender: "user" | "assistant",
  content: string
) => {
  return prisma.messages.create({
    data: {
      conversation_id: conversationId,
      sender,
      content,
    },
  });
};

export const getRecentMessages = async (
  conversationId: string,
  limit = 15
) => {
  return prisma.messages.findMany({
    where: { conversation_id: conversationId },
    orderBy: { created_at: "asc" },
    take: limit,
  });
};
