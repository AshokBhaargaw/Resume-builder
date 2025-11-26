import { View, Text } from "react-native";
import React from "react";

export default function FinalResume({ data }: any) {
    if (!data) return null;

    const personal = data.personalDetails || {};
    const education = data.educationDetails || [];
    const experience = data.experienceDetails || [];
    const skills = data.skills || [];

    return (
        <View
            className="bg-white self-center border m-5 p-3 rounded-lg shadow-xl"
            style={{
                width: 794 / 2.5,
                minHeight: 1123 / 2.5,
            }}
        >
            {/* NAME + ROLE */}
            <Text className="text-2xl font-bold">{personal.name}</Text>
            <Text className="text-lg text-gray-600 mb-4">{personal.role}</Text>

            {/* SUMMARY */}
            {personal.summary ? (
                <>
                    <Text className="font-bold text-lg mt-4 mb-1 border-b">Summary</Text>
                    <Text className="text-gray-800">{personal.summary}</Text>
                </>
            ) : null}

            {/* CONTACT DETAILS */}
            <Text className="font-bold text-lg mt-5 mb-1 border-b">Contact</Text>
            {personal.email ? <Text>Email: {personal.email}</Text> : null}
            {personal.phone ? <Text>Phone: {personal.phone}</Text> : null}
            {personal.address ? <Text>Address: {personal.address}</Text> : null}

            {/* LINKS */}
            {(personal.linkedin || personal.github || personal.portfolio) && (
                <>
                    <Text className="font-bold text-lg mt-5 mb-1 border-b">Links</Text>
                    {personal.linkedin && <Text>LinkedIn: {personal.linkedin}</Text>}
                    {personal.github && <Text>GitHub: {personal.github}</Text>}
                    {personal.portfolio && <Text>Portfolio: {personal.portfolio}</Text>}
                </>
            )}

            {/* SKILLS */}
            {skills.length > 0 && (
                <>
                    <Text className="font-bold text-lg mt-5 mb-1 border-b">Skills</Text>
                    <View className="flex flex-row flex-wrap">
                        {skills.map((skill: string, i: number) => (
                            <Text key={i} className="mr-3 mb-1">
                                • {skill}
                            </Text>
                        ))}
                    </View>
                </>
            )}

            {/* EDUCATION */}
            <Text className="font-bold text-lg mt-5 mb-1 border-b">Education</Text>
            {education.length === 0 ? (
                <Text>No education added.</Text>
            ) : (
                education.map((edu: any, i: any) => (
                    <View key={i} className="mt-2">
                        <Text className="font-semibold">{edu.degree}</Text>
                        <Text className="text-gray-700">{edu.college}</Text>
                        <Text className="text-gray-500">
                            {edu.startYear} – {edu.endYear}
                        </Text>
                        {edu.grade && (
                            <Text className="text-gray-600">Grade: {edu.grade}</Text>
                        )}
                        {edu.description && (
                            <Text className="text-gray-700 mt-1">{edu.description}</Text>
                        )}
                    </View>
                ))
            )}

            {/* EXPERIENCE */}
            <Text className="font-bold text-lg mt-5 mb-1 border-b">Experience</Text>
            {experience.length === 0 ? (
                <Text>No work experience added.</Text>
            ) : (
                experience.map((work: any, i: any) => (
                    <View key={i} className="mt-2">
                        <Text className="font-semibold">{work.jobTitle}</Text>
                        <Text className="text-gray-700">{work.company}</Text>
                        <Text className="text-gray-500">
                            {work.startYear} – {work.endYear}
                        </Text>
                        {work.skillsUsed && (
                            <Text className="text-gray-600">Skills: {work.skillsUsed}</Text>
                        )}
                        {work.description && (
                            <Text className="text-gray-700 mt-1">{work.description}</Text>
                        )}
                    </View>
                ))
            )}
        </View>
    );
}
