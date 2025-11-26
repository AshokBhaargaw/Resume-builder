import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEY = "User";

const defaultUserData = {
  personalDetails: {},
  educationDetails: [],
  experienceDetails: [],
  skills: [],
};

export const loadUser = async () => {
  try {
    const json = await AsyncStorage.getItem(STORAGE_KEY);
    return json ? JSON.parse(json) : defaultUserData;
  } catch (e) {
    console.log("Load error:", e);
    return defaultUserData;
  }
};

export const saveUser = async (newPart: any) => {
  try {
    const current = await loadUser();
    const updated = {
      ...current,
      ...newPart,
    };
    await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    return updated;
  } catch (e) {
    console.log("Save error:", e);
  }
};
