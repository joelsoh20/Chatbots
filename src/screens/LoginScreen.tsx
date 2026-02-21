import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import api from "../services/api";
import { useNavigation } from "@react-navigation/native";

export default function LoginScreen({ setIsAuthenticated }: any) 
 {
  const navigation = useNavigation<any>();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  await AsyncStorage.setItem("token", token);

    if (!email || !password) {
      Alert.alert("Erreur", "Veuillez remplir tous les champs");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const { token } = response.data;

      await AsyncStorage.setItem("token", token);

      setIsAuthenticated(true);


    } catch (error: any) {
      Alert.alert(
        "Erreur",
        error.response?.data?.error || "Erreur de connexion"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 justify-center px-6 bg-white">
      <Text className="text-3xl font-bold mb-8 text-center">
        Connexion
      </Text>

      <TextInput
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        className="border border-gray-300 p-4 rounded-xl mb-4"
      />

      <TextInput
        placeholder="Mot de passe"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        className="border border-gray-300 p-4 rounded-xl mb-6"
      />

      <TouchableOpacity
        onPress={handleLogin}
        className="bg-blue-600 p-4 rounded-xl"
      >
        <Text className="text-white text-center font-bold">
          {loading ? "Connexion..." : "Se connecter"}
        </Text>
      </TouchableOpacity>
    </View>
  );
}
