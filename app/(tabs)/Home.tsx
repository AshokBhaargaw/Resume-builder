import { View, Text, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Home() {
  const router = useRouter();

  return (
    <SafeAreaView className="flex-1 items-center justify-center bg-white p-6">
      <Text className="text-3xl font-bold mb-6">Resume Builder</Text>

      <TouchableOpacity
        onPress={() => router.push("../detailsGetter")}
        className="w-full bg-blue-600 py-3 rounded items-center mb-3"
      >
        <Text className="text-white">Let's build</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
