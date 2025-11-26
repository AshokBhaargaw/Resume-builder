import { View, Text, TextInput, ScrollView, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";
import { saveUser } from "../../Store/storage";

type WorkItem = {
    jobTitle: string;
    company: string;
    startYear: string;
    endYear: string;
    description: string;
    skillsUsed: string;
};

export default function WorkExperience() {
    const router = useRouter();

    const [workList, setWorkList] = useState<WorkItem[]>([
        { jobTitle: "", company: "", startYear: "", endYear: "", description: "", skillsUsed: "" },
    ]);

    const updateWork = (index: number, key: keyof WorkItem, value: string) => {
        const updated = [...workList];
        updated[index][key] = value;
        setWorkList(updated);
    };

    const addMoreWork = () => {
        setWorkList([
            ...workList,
            {
                jobTitle: "",
                company: "",
                startYear: "",
                endYear: "",
                description: "",
                skillsUsed: "",
            },
        ]);
    };

    const removeWork = (index: number) => {
        Alert.alert("Remove Experience", "Are you sure?", [
            { text: "Cancel", style: "cancel" },
            {
                text: "Remove",
                style: "destructive",
                onPress: () => setWorkList(workList.filter((_, i) => i !== index)),
            },
        ]);
    };

    // SAVE + NEXT
    const handleNext = async () => {
        await saveUser({ experienceDetails: workList });
        router.push("/(resume)/skillsDetails");
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <Text className="font-bold text-center mt-5 pb-2 border-b">Work Experience</Text>

            <ScrollView>
                <View className="px-5 pb-10">
                    {workList.map((work, index) => (
                        <View key={index} className="mb-8 border-b pb-5">

                            {/* HEADER */}
                            <View className="flex flex-row justify-between items-center mb-2">
                                <Text className="font-semibold text-lg">Job {index + 1}</Text>
                                {index > 0 && (
                                    <TouchableOpacity onPress={() => removeWork(index)}>
                                        <Entypo name="cross" size={24} color="red" />
                                    </TouchableOpacity>
                                )}
                            </View>

                            {/* JOB TITLE */}
                            <Text className="text-sm">Job Title / Position</Text>
                            <TextInput
                                className="border p-2 rounded"
                                placeholder="Software Developer"
                                value={work.jobTitle}
                                onChangeText={(t) => updateWork(index, "jobTitle", t)}
                            />

                            {/* COMPANY */}
                            <Text className="text-sm mt-3">Company</Text>
                            <TextInput
                                className="border p-2 rounded"
                                placeholder="Company Name"
                                value={work.company}
                                onChangeText={(t) => updateWork(index, "company", t)}
                            />

                            {/* DURATION */}
                            <Text className="text-sm mt-3">Duration</Text>
                            <View className="flex flex-row justify-between">
                                <View className="w-5/12">
                                    <Text className="text-xs">Start Year</Text>
                                    <TextInput
                                        className="border p-2 rounded"
                                        placeholder="2021"
                                        keyboardType="numeric"
                                        value={work.startYear}
                                        onChangeText={(t) => updateWork(index, "startYear", t)}
                                    />
                                </View>

                                <View className="w-5/12">
                                    <Text className="text-xs">End Year</Text>
                                    <TextInput
                                        className="border p-2 rounded"
                                        placeholder="2024"
                                        keyboardType="numeric"
                                        value={work.endYear}
                                        onChangeText={(t) => updateWork(index, "endYear", t)}
                                    />
                                </View>
                            </View>

                            {/* SUMMARY */}
                            <Text className="text-sm mt-3">Work Summary</Text>
                            <TextInput
                                className="border p-2 rounded h-24"
                                placeholder="Your responsibilities..."
                                multiline
                                textAlignVertical="top"
                                value={work.description}
                                onChangeText={(t) => updateWork(index, "description", t)}
                            />

                            {/* SKILLS USED */}
                            <Text className="text-sm mt-3">Skills Used</Text>
                            <TextInput
                                className="border p-2 rounded"
                                placeholder="React, Leadership..."
                                value={work.skillsUsed}
                                onChangeText={(t) => updateWork(index, "skillsUsed", t)}
                            />
                        </View>
                    ))}

                    {/* ADD MORE JOB */}
                    <TouchableOpacity
                        className="bg-green-600 rounded-lg h-12 justify-center mb-5"
                        onPress={addMoreWork}
                    >
                        <Text className="text-center text-white font-semibold">Add Another Job</Text>
                    </TouchableOpacity>

                    {/* NEXT */}
                    <TouchableOpacity
                        className="bg-blue-600 rounded-lg h-12 justify-center"
                        onPress={handleNext}
                    >
                        <Text className="text-center text-white font-semibold">Next</Text>
                    </TouchableOpacity>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
