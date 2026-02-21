import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TextInput,
  TouchableOpacity,
} from "react-native";
import api from "../services/api";

interface Message {
  id: string;
  content: string;
  sender: "user" | "assistant";
}

export default function ChatScreen() {
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    const initConversation = async () => {
      try {
        const res = await api.post("/conversations/start");
        setConversationId(res.data.id);

        const history = await api.get(
          `/conversations/${res.data.id}/messages`
        );

        setMessages(history.data);
      } catch (error) {
        console.log("Erreur init conversation", error);
      }
    };

    initConversation();
  }, []);

  const sendMessage = async () => {
    if (!input.trim() || !conversationId) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      sender: "user",
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await api.post("/chat", {
        conversationId,
        message: input,
      });

      const aiMessage: Message = {
        id: Date.now().toString() + "_ai",
        content: response.data.reply,
        sender: "assistant",
      };

      setMessages((prev) => [...prev, aiMessage]);
    } catch (error) {
      console.log("Erreur envoi message", error);
    } finally {
      setIsTyping(false);
    }
  };

  const renderItem = ({ item }: { item: Message }) => (
    <View
      className={`px-4 my-2 ${
        item.sender === "user" ? "items-end" : "items-start"
      }`}
    >
      <View
        className={`px-5 py-3 rounded-3xl max-w-[80%] shadow-sm ${
          item.sender === "user"
            ? "bg-blue-500 rounded-br-none"
            : "bg-gray-200 rounded-bl-none"
        }`}
      >
        <Text
          className={
            item.sender === "user"
              ? "text-white text-base"
              : "text-black text-base"
          }
        >
          {item.content}
        </Text>
      </View>
    </View>
  );

  return (
    <View className="flex-1 bg-white">
      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        contentContainerStyle={{ paddingVertical: 10 }}
      />

      {isTyping && (
        <View className="px-4 mb-2">
          <View className="bg-gray-200 px-5 py-3 rounded-3xl w-20">
            <Text className="text-gray-500">...</Text>
          </View>
        </View>
      )}

      <View className="flex-row items-center p-4 border-t border-gray-200">
        <TextInput
          value={input}
          onChangeText={setInput}
          placeholder="Écrire un message..."
          className="flex-1 bg-gray-100 px-4 py-3 rounded-full mr-3"
        />

        <TouchableOpacity
          onPress={sendMessage}
          className="bg-blue-600 px-5 py-3 rounded-full"
        >
          <Text className="text-white font-bold">Envoyer</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
