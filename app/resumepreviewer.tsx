import { View, Text, TouchableOpacity } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import * as Print from "expo-print";
import { SafeAreaView } from "react-native-safe-area-context";
import { loadData } from "../utils/storage";
import { useEffect, useState } from "react";

interface ResumeData {
    name?: string;
    role?: string;
    summary?: string;
}

export default function Preview() {
    const router = useRouter();
    const params = useLocalSearchParams();
    const [loadedData, setLoadedData] = useState<ResumeData | null>(null);

    // Fix useLocalSearchParams returning arrays sometimes
    const nameParam = Array.isArray(params.name) ? params.name[0] : params.name;
    const roleParam = Array.isArray(params.role) ? params.role[0] : params.role;
    const summaryParam = Array.isArray(params.summary) ? params.summary[0] : params.summary;

    useEffect(() => {
        const load = async () => {
            const saved = await loadData();
            if (saved) setLoadedData(saved);
        };
        load();
    }, []);

    // Use saved data OR param data
    const finalName = loadedData?.name || nameParam || "";
    const finalRole = loadedData?.role || roleParam || "";
    const finalSummary = loadedData?.summary || summaryParam || "";

    const generatePDF = async () => {
        const html = `
        <html>
            <body style="font-family: sans-serif; padding: 20px;">
                <h1>${finalName}</h1>
                <h2>${finalRole}</h2>
                <hr/>
                <p>${finalSummary}</p>
            </body>
        </html>
        `;

        try {
            await Print.printAsync({ html });
        } catch (error) {
            console.log("PDF Error: ", error)
        }
    };

    return (
        <SafeAreaView className="flex-1 bg-white p-6">

            {/* A4 Page Preview */}
            <View className="bg-white self-center"
                style={{
                    width: 794 / 3,
                    height: 1123 / 3,
                    padding: 10,
                    shadowRadius: 5,
                    elevation: 5,
                    borderRadius: 8,
                }}
            >
                <Text className="text-lg font-bold">{finalName}</Text>
                <Text className="text-md text-gray-600 mb-4">{finalRole}</Text>

                <Text className="font-semibold mb-1">Summary</Text>
                <Text className="text-gray-800">{finalSummary}</Text>
            </View>

            {/* Download PDF */}
            <TouchableOpacity
                onPress={generatePDF}
                className="bg-gray-700 py-3 rounded items-center mt-4"
            >
                <Text className="text-white text-lg">Download PDF</Text>
            </TouchableOpacity>

            {/* Go Home */}
            <TouchableOpacity
                onPress={() => router.push("./Home")}
                className="bg-gray-700 py-3 rounded items-center mt-4"
            >
                <Text className="text-white text-lg">Go Home</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
}
