import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import React, { useState, useEffect } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { saveData, loadData } from "../utils/storage";

export default function detailsGetter() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [summary, setSummary] = useState("");

  // Load saved data once on mount
  useEffect(() => {
    const load = async () => {
      const saved = await loadData();
      if (saved) {
        setName(saved.name || "");
        setRole(saved.role || "");
        setSummary(saved.summary || "");
      }
    };
    load();
  }, []);

  // Helper to save the current state
  const persist = async (next = { name, role, summary }) => {
    try {
      await saveData(next);
    } catch (e) {
      console.log("Failed to save:", e);
    }
  };

  // Save as user types (simple approach)
  const onChangeName = (text: string) => {
    setName(text);
    persist({ name: text, role, summary });
  };

  const onChangeRole = (text: string) => {
    setRole(text);
    persist({ name, role: text, summary });
  };

  const onChangeSummary = (text: string) => {
    setSummary(text);
    persist({ name, role, summary: text });
  };

  const handleButton = async () => {
    if (!name.trim()) {
      alert("Please enter your name.");
      return;
    }

    if (!role.trim()) {
      alert("Please enter your role.");
      return;
    }

    // final save before navigation (optional but good)
    await persist({ name, role, summary });

    router.push({
      pathname: "/resumepreviewer",
      params: { name, role, summary },
    });
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Text className="font-bold text-center pb-2 border-b">Please Enter your details</Text>

      <ScrollView>
        <View className="p-2">
          <Text className="text-sm mb-1">Name</Text>
          <TextInput
            className="border p-1 px-2 rounded mb-2"
            placeholder="Enter your name"
            value={name}
            onChangeText={onChangeName}
          />

          <Text className="text-sm mb-1">Role</Text>
          <TextInput
            className="border p-1 px-2 rounded mb-2"
            placeholder="Enter your role"
            value={role}
            onChangeText={onChangeRole}
          />

          <Text className="text-sm mb-1">Summary</Text>
          <View className="border rounded h-24">
            <TextInput
              className="outline-0 border-0 px-2"
              placeholder="Write a small summary"
              multiline
              textAlignVertical="top"
              value={summary}
              onChangeText={onChangeSummary}
            />
          </View>

          <View className="flex items-center">
            <TouchableOpacity
              className="bg-blue-500 p-2 m-2 rounded-lg w-40"
              onPress={handleButton}
            >
              <Text className="text-center text-white font-semibold">Preview Resume</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
