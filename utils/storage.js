import AsyncStorage from "@react-native-async-storage/async-storage";

export const saveData = async (data) => {
    try {
        await AsyncStorage.setItem("resumeData", JSON.stringify(data));
    } catch (e) {
        console.log("Save error:", e);
    }
};

export const loadData = async () => {
    try {
        const json = await AsyncStorage.getItem("resumeData");
        return json != null ? JSON.parse(json) : null;
    } catch (e) {
        console.log("Load error:", e);
        return null;
    }
};
