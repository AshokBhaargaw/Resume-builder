import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import React, { useEffect, useState } from "react";
import { useRouter } from "expo-router";
import FinalResume from "@/Components/FinalResume";
import { loadUser } from "@/Store/storage";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Profile() {
  const router = useRouter();
  const [resumeData, setResumeData] = useState<any>(null);
  useEffect(() => {
    const loadResume = async () => {
      const saved = await loadUser();
      setResumeData(saved || {});
    };
    loadResume();
  }, []);

  const hasNoResume = !resumeData?.personalDetails || Object.keys(resumeData.personalDetails || {}).length === 0;

  return (
    <SafeAreaView>
      <ScrollView>
        {hasNoResume ? (
          <TouchableOpacity
            className="bg-blue-600 mt-6 rounded-lg py-3 w-full"
            onPress={() => router.push("/(resume)/personalDetials")}
          >
            <Text className="text-white text-lg text-center">Make Resume</Text>
          </TouchableOpacity>
        ) : (
          <FinalResume data={resumeData} />
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
