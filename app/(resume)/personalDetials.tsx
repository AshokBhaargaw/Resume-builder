import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { saveUser } from "@/Store/storage";

export default function PersonalDetails() {
  const router = useRouter();

  const [personal, setPersonal] = useState({
    name: "",
    role: "",
    email: "",
    phone: "",
    address: "",
    linkedin: "",
    github: "",
    portfolio: "",
    summary: "",
  });

  // Update any key
  const update = (key: string, value: string) => {
    setPersonal((prev) => ({ ...prev, [key]: value }));
  };

  // Save and continue
  const handleNext = async () => {
    if (!personal.name.trim()) return alert("Please enter your name.");
    if (!personal.role.trim()) return alert("Please enter your role.");
    await saveUser({ personalDetails: personal });
    router.push("/(resume)/educationalDetails");
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Text className="font-bold text-center mt-5 pb-2 border-b">
        Personal Details
      </Text>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View className="px-5 pb-10 mt-3">

          {/* NAME */}
          <Text className="text-sm mt-3">Full Name</Text>
          <TextInput
            className="border p-2 rounded"
            placeholder="Enter full name"
            onChangeText={(t) => update("name", t)}
          />

          {/* ROLE */}
          <Text className="text-sm mt-3">Professional Title</Text>
          <TextInput
            className="border p-2 rounded"
            placeholder="e.g. Full-Stack Developer"
            onChangeText={(t) => update("role", t)}
          />

          {/* EMAIL */}
          <Text className="text-sm mt-3">Email</Text>
          <TextInput
            className="border p-2 rounded"
            placeholder="your@email.com"
            onChangeText={(t) => update("email", t)}
          />

          {/* PHONE */}
          <Text className="text-sm mt-3">Phone</Text>
          <TextInput
            className="border p-2 rounded"
            placeholder="10-digit phone number"
            keyboardType="number-pad"
            maxLength={10}
            onChangeText={(t) => update("phone", t.replace(/[^0-9]/g, ""))}
          />

          {/* ADDRESS */}
          <Text className="text-sm mt-3">Address</Text>
          <TextInput
            className="border p-2 rounded"
            placeholder="Your full address"
            multiline
            onChangeText={(t) => update("address", t)}
          />

          {/* LINKEDIN */}
          <Text className="text-sm mt-3">LinkedIn</Text>
          <TextInput
            className="border p-2 rounded"
            placeholder="https://linkedin.com/in/username"
            onChangeText={(t) => update("linkedin", t)}
          />

          {/* GITHUB */}
          <Text className="text-sm mt-3">GitHub</Text>
          <TextInput
            className="border p-2 rounded"
            placeholder="https://github.com/username"
            onChangeText={(t) => update("github", t)}
          />

          {/* PORTFOLIO */}
          <Text className="text-sm mt-3">Portfolio</Text>
          <TextInput
            className="border p-2 rounded"
            placeholder="https://yourportfolio.com"
            onChangeText={(t) => update("portfolio", t)}
          />

          {/* SUMMARY */}
          <Text className="text-sm mt-3">Summary</Text>
          <TextInput
            className="border p-2 rounded h-24"
            placeholder="Write a short professional summary..."
            multiline
            textAlignVertical="top"
            onChangeText={(t) => update("summary", t)}
          />

          {/* NEXT BUTTON */}
          <TouchableOpacity
            className="bg-blue-600 rounded-lg h-12 justify-center mt-8"
            onPress={handleNext}
          >
            <Text className="text-center text-white font-semibold">Next</Text>
          </TouchableOpacity>

        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
