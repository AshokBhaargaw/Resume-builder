import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import React, { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { saveUser } from '../../Store/storage';

export default function SkillsDetails() {
    const router = useRouter();

    const [skill, setSkill] = useState("");
    const [skillArray, setSkillArray] = useState<string[]>([]);
    const [textPlaceholder, setTextPlaceholder] = useState("Type a skill and press Enter...");

    const addSkill = (newSkill: string) => {
        if (!newSkill.trim()) return;

        if (skillArray.includes(newSkill)) {
            setTextPlaceholder("Skill already exists...");
            setTimeout(() => setTextPlaceholder("Type a skill and press Enter..."), 2000);
        } else {
            setSkillArray([...skillArray, newSkill]);
        }

        setSkill("");
    };

    const removeSkill = (skill: string) => {
        Alert.alert(
            "Remove Skill",
            `Do you want to remove "${skill}"?`,
            [
                { text: "Cancel" },
                {
                    text: "Yes",
                    onPress: () =>
                        setSkillArray(skillArray.filter((item) => item !== skill)),
                },
            ]
        );
    };

    const handleNext = async () => {
        if (skillArray.length === 0) {
            return alert("Please add at least one skill.");
        }

        await saveUser({ skills: skillArray });

        router.push("/(resume)/preview");
    };

    return (
        <SafeAreaView className="flex-1 bg-white">
            <Text className="font-bold text-center mt-5 pb-2 border-b">Add Skills</Text>

            <ScrollView>
                <View className="px-5 min-h-[80vh] justify-between">

                    {/* Input */}
                    <View>
                        <TextInput
                            className="border p-2 mt-10 rounded"
                            placeholder={textPlaceholder}
                            value={skill}
                            onChangeText={setSkill}
                            onSubmitEditing={() => addSkill(skill.trim())}
                        />

                        {/* Skill Tags */}
                        <View className="flex flex-row flex-wrap mt-4">
                            {skillArray.map((skill, index) => (
                                <TouchableOpacity
                                    key={index}
                                    onPress={() => removeSkill(skill)}
                                    className="bg-blue-200 px-3 py-2 m-1 rounded"
                                >
                                    <Text>{skill}</Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    {/* Next */}
                    <View className="mb-5">
                        <TouchableOpacity
                            onPress={handleNext}
                            className="bg-blue-600 rounded-lg h-12 justify-center"
                        >
                            <Text className="text-center text-white font-semibold">See Preview</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
}
