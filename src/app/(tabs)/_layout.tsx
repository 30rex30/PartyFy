import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { Tabs } from "expo-router";
import { Platform, StyleSheet } from "react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: "#ffffff",
        tabBarInactiveTintColor: "#555559",
        tabBarLabelStyle: {
          fontSize: 11,
          fontWeight: "600",
          marginTop: 2,
          marginBottom: Platform.OS === "ios" ? 0 : 6, //  espaço para a legenda não colar à margem
        },
        tabBarStyle: {
          position: "absolute",
          bottom: Platform.OS === "ios" ? 28 : 20,
          left: "5%",
          right: "5%",
          backgroundColor: "#0c0b129f",
          height: 70, 
          borderRadius: 35,
          borderWidth: 1,
          borderColor: "#1c1d24",
          paddingHorizontal: 8,
          paddingTop: 10, 
          shadowColor: "#000000",
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.35,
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
              size={22}
              color={color}
            />
          ),
        }}
      />

      {/* PROCURAR */}
      <Tabs.Screen
        name="porcurar"
        options={{
          title: "Procurar",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "search" : "search-outline"}
              size={22}
              color={color}
            />
          ),
        }}
      />

      {/* POST (Botão Central) */}
      <Tabs.Screen
        name="post"
        options={{
          title: "",
          tabBarIcon: () => (
            <LinearGradient
              colors={["#8a4fff", "#6c5ce7"]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
              style={styles.botaoCentralNeon}
            >
              <Ionicons name="add" size={26} color="#ffffff" />
            </LinearGradient>
          ),
        }}
      />

      {/* NOTIFICAÇÕES */}
      <Tabs.Screen
        name="notificacoes"
        options={{
          title: "Alertas",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "notifications" : "notifications-outline"}
              size={22}
              color={color}
            />
          ),
        }}
      />

      {/* PERFIL */}
      <Tabs.Screen
        name="perfil"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "person-sharp" : "person-outline"}
              size={22}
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
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: "center",
    justifyContent: "center",
    top: Platform.OS === "ios" ? -2 : -4, // Ajustado para ficar perfeitamente alinhado com a barra
    shadowColor: "#8a4fff",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.5,
    shadowRadius: 6,
    elevation: 5,
    borderWidth: 1.5,
    borderColor: "#0c0b12",
  },
});