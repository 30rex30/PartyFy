import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs } from "expo-router";
import { Platform, StyleSheet } from "react-native";

export default function TabsLayout() {
  // IA fez a TabBar !!! vereficar codigo
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#ffffff",
        tabBarInactiveTintColor: "#55555e",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "700",
          marginTop: 2,
          paddingBottom: 4,
        },
        tabBarStyle: {
          position: "absolute",
          bottom: Platform.OS === "ios" ? 32 : 22,

          left: "8%",
          right: "8%",

          backgroundColor: "#0c0b12",
          height: 65,
          borderRadius: 31,
          borderWidth: 1,
          borderColor: "rgba(255, 255, 255, 0.06)",
          paddingHorizontal: 24,
          paddingTop: 8,
          paddingBottom: 0,

          shadowColor: "#000000",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.4,
          shadowRadius: 12,
          elevation: 8,
        },
      }}
    >
      {/* HOME */}
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home-sharp" : "home-outline"}
              size={20}
              color={color}
            />
          ),
        }}
      />

      {/*  POST */}
      <Tabs.Screen
        name="post"
        options={{
          title: "",
          tabBarIcon: () => (
            <LinearGradient
              colors={["#a29bfe", "#6c5ce7", "#ff7675"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.botaoCentralNeon}
            >
              <Ionicons name="add" size={24} color="#ffffff" />
            </LinearGradient>
          ),
        }}
      />

      {/*PERFIL*/}
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "person-sharp" : "person-outline"}
              size={20}
              color={color}
            />
          ),
        }}
      />
    </Tabs>
  );
}

const styles = StyleSheet.create({
  botaoCentralNeon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: "center",
    justifyContent: "center",
    top: Platform.OS === "ios" ? 0 : -2,
    shadowColor: "#6c5ce7",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1.5,
    borderColor: "#0c0b12",
  },
});
