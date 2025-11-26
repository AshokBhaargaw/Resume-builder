import { ScrollView, TouchableOpacity, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import FinalResume from '@/Components/FinalResume'
import { loadUser } from "@/Store/storage";
import { useRouter } from 'expo-router';
import { Text } from '@react-navigation/elements';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function preview() {
    const router = useRouter()
    const [resumeData, setResumeData] = useState<any>(null);

    useEffect(() => {
        const loadResume = async () => {
            const saved = await loadUser();
            setResumeData(saved || {});
        };
        loadResume();
    }, []);
    return (
        <SafeAreaView>
            <ScrollView>
                <View className='flex items-center'>
                    <FinalResume data={resumeData} />
                </View>
                <TouchableOpacity
                    onPress={() => router.push("/(tabs)/Home")}
                    className="bg-blue-600 rounded-lg h-12 text-center w-50 flex items-center place-items-center">
                    <Text className='text-center'>Home</Text>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    )
}