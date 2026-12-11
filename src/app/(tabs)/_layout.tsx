import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { View } from "react-native";
import { barraTabsStyles as estilos } from "../../screens/Tabs/barraTabsStyles";
import { cores } from "../../theme/cores";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: true,
        tabBarActiveTintColor: cores.texto,
        tabBarInactiveTintColor: cores.textoApagado,
        tabBarLabelStyle: estilos.legenda,
        tabBarStyle: estilos.barra,
      }}
    >
      {/* INÍCIO */}
      <Tabs.Screen
        name="home"
        options={{
          title: "Início",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "home" : "home-outline"}
              size={22}
              color={color as string} // as cores das tabs são sempre strings
            />
          ),
        }}
      />

      {/* PROCURAR */}
      <Tabs.Screen
        name="procurar"
        options={{
          title: "Procurar",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "search" : "search-outline"}
              size={22}
              color={color as string}
            />
          ),
        }}
      />

      {/* PUBLICAÇÃO (botão central) */}
      <Tabs.Screen
        name="post"
        options={{
          title: "",
          tabBarAccessibilityLabel: "Nova publicação",
          tabBarIcon: () => (
            <View style={estilos.botaoCentral}>
              <Ionicons name="add" size={26} color={cores.textoNoBotao} />
            </View>
          ),
        }}
      />

      {/* ALERTAS */}
      <Tabs.Screen
        name="notificacoes"
        options={{
          title: "Alertas",
          tabBarIcon: ({ color, focused }) => (
            <Ionicons
              name={focused ? "notifications" : "notifications-outline"}
              size={22}
              color={color as string}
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
              name={focused ? "person" : "person-outline"}
              size={22}
              color={color as string}
            />
          ),
        }}
      />
    </Tabs>
  );
}
