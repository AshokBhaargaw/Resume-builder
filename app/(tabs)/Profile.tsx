import { View, Text, TouchableOpacity, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { useEffect, useState } from "react";
import { loadUser } from "../../Store/storage";

export default function Profile() {
  const router = useRouter();

  const [data, setData] = useState<any>(null);

  // LOAD ALL DATA FROM STORAGE
  useEffect(() => {
    const loadResume = async () => {
      const saved = await loadUser();
      setData(saved);
    };

    loadResume();
  }, []);

  if (!data) {
    return (
      <SafeAreaView className="flex-1 items-center justify-center">
        <Text>Loading...</Text>
      </SafeAreaView>
    );
  }

  const personal = data.personalDetails || {};
  const educationList = data.educationDetails || [];
  const experienceList = data.experienceDetails || [];
  const skills = data.skills || [];

  return (
    <SafeAreaView className="flex-1 bg-white px-6">
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <Text className="text-2xl font-bold pt-5 pb-4 border-b">
          Your Resume
        </Text>

        {/* PERSONAL DETAILS */}
        <View className="mt-5 pb-4 border-b">
          {personal.name && (
            <>
              <Text className="font-semibold">Name:</Text>
              <Text className="mb-2">{personal.name}</Text>
            </>
          )}
          {personal.role && (
            <>
              <Text className="font-semibold">Role:</Text>
              <Text className="mb-2">{personal.role}</Text>
            </>
          )}
          {personal.email && (
            <>
              <Text className="font-semibold">Email:</Text>
              <Text className="mb-2">{personal.email}</Text>
            </>
          )}

          {personal.phone && (
            <>
              <Text className="font-semibold">Phone:</Text>
              <Text className="mb-2">{personal.phone}</Text>
            </>
          )}

          {personal.address && (
            <>
              <Text className="font-semibold">Address:</Text>
              <Text className="mb-2">{personal.address}</Text>
            </>
          )}

          {personal.summary && (
            <>
              <Text className="font-semibold">Summary:</Text>
              <Text className="text-gray-700">{personal.summary}</Text>
            </>
          )}

          {personal.linkedin && (
            <>
              <Text className="font-semibold mt-3">LinkedIn:</Text>
              <Text className="text-blue-600">{personal.linkedin}</Text>
            </>
          )}

          {personal.github && (
            <>
              <Text className="font-semibold mt-3">GitHub:</Text>
              <Text className="text-blue-600">{personal.github}</Text>
            </>
          )}

          {personal.portfolio && (
            <>
              <Text className="font-semibold mt-3">Portfolio:</Text>
              <Text className="text-blue-600">{personal.portfolio}</Text>
            </>
          )}
        </View>

        {/* EDUCATION */}
        <View className="mt-5 pb-4 border-b">
          <Text className="text-xl font-bold mb-2">Education</Text>
          {educationList.length === 0 ? (
            <Text>No education added.</Text>
          ) : (
            educationList.map((edu: any, i: number) => (
              <View key={i} className="pb-3 mb-5">
                <Text className="font-semibold text-lg">{edu.degree}</Text>
                <Text className="text-gray-600">{edu.college}</Text>
                <Text>{edu.startYear} - {edu.endYear}</Text>
                {edu.grade ? <Text>Grade: {edu.grade}</Text> : null}
                {edu.description ? (
                  <Text className="text-gray-700 mt-1">{edu.description}</Text>
                ) : null}
              </View>
            ))
          )}
        </View>

        {/* EXPERIENCE */}
        <View className="mt-5 pb-4 border-b">
          <Text className="text-xl font-bold mb-2">Work Experience</Text>

          {experienceList.length === 0 ? (
            <Text>No work experience added.</Text>
          ) : (
            experienceList.map((exp: any, i: number) => (
              <View key={i} className="pb-3 mb-5">
                <Text className="font-semibold text-lg">{exp.jobTitle}</Text>
                <Text className="text-gray-600">{exp.company}</Text>
                <Text>{exp.startYear} - {exp.endYear}</Text>

                {exp.skillsUsed && (
                  <Text className="text-gray-600">Skills: {exp.skillsUsed}</Text>
                )}

                <Text className="text-gray-700 mt-1">{exp.description}</Text>
              </View>
            ))
          )}
        </View>

        {/* SKILLS */}
        <View className="mt-5 pb-4 border-b">
          <Text className="text-xl font-bold mb-2">Skills</Text>

          {skills.length === 0 ? (
            <Text>No skills added.</Text>
          ) : (
            <View className="flex flex-row flex-wrap">
              {skills.map((skill: string, i: number) => (
                <Text key={i} className="bg-blue-200 px-3 py-1 rounded m-1">
                  {skill}
                </Text>
              ))}
            </View>
          )}
        </View>

        {/* EDIT BUTTON */}
        <TouchableOpacity
          className="bg-blue-600 mt-6 rounded-lg py-3 items-center"
          onPress={() => router.push("/(resume)/personalDetials")}
        >
          <Text className="text-white text-lg">Edit Resume</Text>
        </TouchableOpacity>

      </ScrollView>
    </SafeAreaView>
  );
}
