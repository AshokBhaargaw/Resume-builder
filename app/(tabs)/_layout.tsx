import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import '../../global.css';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false, tabBarActiveTintColor: "blue", tabBarInactiveTintColor: "gray" }}>
      <Tabs.Screen name="Home" options={{
        title: "Home",
        tabBarIcon: ({ focused, color, size }) => (<Ionicons name={focused ? "home" : "home-outline"} size={size} color={color} />),
      }} />
      <Tabs.Screen name="Profile" options={{
        title: "Profile",
        tabBarIcon: ({ focused, color, size }) => (<Ionicons name={focused ? "person" : "person-outline"} size={size} color={color} />)
      }} />
    </Tabs>
  );
}
