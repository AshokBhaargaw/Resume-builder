import { View, Text, TextInput, ScrollView, TouchableOpacity, Alert } from "react-native";
import React, { useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import Entypo from "@expo/vector-icons/Entypo";
import { saveUser } from "../../Store/storage";

type EducationItem = {
  degree: string;
  college: string;
  startYear: string;
  endYear: string;
  grade: string;
  description: string;
};

export default function EducationDetails() {
  const router = useRouter();

  const [educationList, setEducationList] = useState<EducationItem[]>([
    {
      degree: "",
      college: "",
      startYear: "",
      endYear: "",
      grade: "",
      description: "",
    },
  ]);

  const updateEducation = (
    index: number,
    key: keyof EducationItem,
    value: string
  ) => {
    const updated = [...educationList];
    updated[index] = { ...updated[index], [key]: value };
    setEducationList(updated);
  };

  const addMoreEducation = () => {
    setEducationList([
      ...educationList,
      {
        degree: "",
        college: "",
        startYear: "",
        endYear: "",
        grade: "",
        description: "",
      },
    ]);
  };

  const removeEducation = (index: number) => {
    Alert.alert("Remove Qualification", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => {
          const updated = educationList.filter((_, i) => i !== index);
          setEducationList(updated);
        },
      },
    ]);
  };

  // SAVE + GO NEXT
  const handleNext = async () => {
    await saveUser({ educationDetails: educationList });
    router.push("/(resume)/workExpriece");
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <Text className="font-bold text-center mt-5 pb-2 border-b">
        Education Details
      </Text>

      <ScrollView>
        <View className="px-5 pb-10">
          {educationList.map((edu, index) => (
            <View key={index} className="mb-8 border-b pb-5">
              <View className="flex flex-row justify-between">
                <Text className="font-semibold text-lg mb-2">
                  Qualification {index + 1}
                </Text>

                {index > 0 && (
                  <TouchableOpacity onPress={() => removeEducation(index)}>
                    <Entypo name="cross" size={24} color="red" />
                  </TouchableOpacity>
                )}
              </View>

              {/* Degree */}
              <Text className="text-sm">Degree / Course</Text>
              <TextInput
                className="border p-2 rounded"
                placeholder="BCA, MCA, B.Tech..."
                value={edu.degree}
                onChangeText={(t) => updateEducation(index, "degree", t)}
              />

              {/* College */}
              <Text className="text-sm mt-3">College / University</Text>
              <TextInput
                className="border p-2 rounded"
                placeholder="College or University Name"
                value={edu.college}
                onChangeText={(t) => updateEducation(index, "college", t)}
              />

              {/* Duration */}
              <Text className="text-sm mt-3">Duration</Text>
              <View className="flex flex-row justify-between">
                <View className="w-5/12">
                  <Text className="text-xs">Start Year</Text>
                  <TextInput
                    className="border p-2 rounded"
                    keyboardType="numeric"
                    placeholder="2021"
                    value={edu.startYear}
                    onChangeText={(t) => updateEducation(index, "startYear", t)}
                  />
                </View>

                <View className="w-5/12">
                  <Text className="text-xs">End Year</Text>
                  <TextInput
                    className="border p-2 rounded"
                    keyboardType="numeric"
                    placeholder="2024"
                    value={edu.endYear}
                    onChangeText={(t) => updateEducation(index, "endYear", t)}
                  />
                </View>
              </View>

              {/* Grade */}
              <Text className="text-sm mt-3">Grade / Percentage</Text>
              <TextInput
                className="border p-2 rounded"
                placeholder="8.5 CGPA / 75%"
                value={edu.grade}
                onChangeText={(t) => updateEducation(index, "grade", t)}
              />

              {/* Description */}
              <Text className="text-sm mt-3">Description (optional)</Text>
              <TextInput
                className="border p-2 rounded h-24"
                placeholder="Describe your achievements, coursework..."
                multiline
                textAlignVertical="top"
                value={edu.description}
                onChangeText={(t) =>
                  updateEducation(index, "description", t)
                }
              />
            </View>
          ))}

          {/* ADD MORE */}
          <TouchableOpacity
            className="bg-green-600 mb-5 rounded-lg h-12 justify-center"
            onPress={addMoreEducation}
          >
            <Text className="text-center text-white font-semibold">
              Add Another
            </Text>
          </TouchableOpacity>

          {/* NEXT */}
          <TouchableOpacity
            className="bg-blue-600 rounded-lg w-full h-12 justify-center"
            onPress={handleNext}
          >
            <Text className="text-center text-white font-semibold">Next</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
