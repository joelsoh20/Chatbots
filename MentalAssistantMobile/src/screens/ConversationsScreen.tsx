import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
} from "react-native";
import api from "../services/api";
import { useNavigation } from "@react-navigation/native";

interface Conversation {
  id: string;
  started_at: string;
}

export default function ConversationsScreen() {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const navigation = useNavigation<any>();

  useEffect(() => {
    loadConversations();
  }, []);

  const loadConversations = async () => {
    const res = await api.get("/conversations");
    setConversations(res.data);
  };

  const openChat = (conversationId: string) => {
    navigation.navigate("Chat", { conversationId });
  };

  const newConversation = () => {
    navigation.navigate("Chat");
  };

  return (
    <View className="flex-1 bg-white p-4">
      <Text className="text-2xl font-bold mb-4">
        Conversations
      </Text>

      <FlatList
        data={conversations}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            onPress={() => openChat(item.id)}
            className="p-4 mb-3 bg-gray-100 rounded-2xl"
          >
            <Text className="font-semibold">
              Conversation
            </Text>
            <Text className="text-gray-500 text-sm">
              {new Date(item.started_at).toLocaleString()}
            </Text>
          </TouchableOpacity>
        )}
      />

      <TouchableOpacity
        onPress={newConversation}
        className="bg-blue-600 p-4 rounded-2xl mt-4"
      >
        <Text className="text-white text-center font-bold">
          Nouvelle conversation
        </Text>
      </TouchableOpacity>
    </View>
  );
}
