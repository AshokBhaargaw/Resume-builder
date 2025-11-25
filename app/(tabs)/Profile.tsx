import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { loadData } from "../../utils/storage"; // Adjust path if needed
import * as Print from "expo-print";

export default function Profile() {
  const router = useRouter();
  const [resume, setResume] = useState({
    name: "",
    role: "",
    summary: "",
  });



  return (
    <SafeAreaView className="flex-1 bg-white p-6">
      <Text style={{ marginBottom: 5, paddingBottom: 5 }} className="text-2xl font-bold border-b">My Resume Profile</Text>
      <View className="bg-gray-100 pt-10 rounded-xl shadow mb-6">
        <Text className="text-xl font-bold">{resume.name || "Your Name"}</Text>
        <Text className="text-gray-600 mb-3">{resume.role || "Your Role"}</Text>

        <Text className="font-semibold mb-1">Summary</Text>
        <Text className="text-gray-700">
          {resume.summary || "Your professional summary will appear here."}
        </Text>
      </View>

      <TouchableOpacity
        className="bg-blue-600 py-3 rounded-lg items-center mb-3"
        onPress={() => router.push("/detailsGetter")}
      >
        <Text className="text-white text-lg">Edit Resume</Text>
      </TouchableOpacity>

    </SafeAreaView>
  );
}
