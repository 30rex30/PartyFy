import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { View, StyleSheet, Platform } from 'react-native';
// 🟢 O motor de luxo que cria o efeito de vidro fosco translúcido
import { BlurView } from 'expo-blur'; 

export default function TabsLayout() {
    return (
        <Tabs
            screenOptions={{
                headerShown: false,
                tabBarShowLabel: false, // 🟢 PADRÃO DE PRODUÇÃO: Visual limpo e focado nos ícones
                tabBarActiveTintColor: '#9d4edd', // Roxo néon brilhante ativo do PartyFy
                tabBarInactiveTintColor: '#55555e', // Cinza escuro discreto de contraste
                
                // 🔮 O SEGREDO DO GLASSMORPHISM: Injeta o BlurView por trás da barra
                tabBarBackground: () => (
                    <BlurView 
                        tint="dark" 
                        intensity={95} // Calibragem ideal para fundos dark de apps premium
                        style={StyleSheet.absoluteFill} 
                    />
                ),
                tabBarStyle: {
                    position: 'absolute', // Permite que o conteúdo do feed passe por trás da barra
                    borderTopWidth: 1,
                    borderTopColor: 'rgba(157, 78, 221, 0.12)', // Linha néon ultra fina
                    backgroundColor: 'rgba(7, 6, 16, 0.75)', // Fundo translúcido para o blur atuar
                    height: Platform.OS === 'ios' ? 88 : 66,
                    paddingBottom: Platform.OS === 'ios' ? 28 : 0,
                    paddingTop: 4,
                    // Sombras de profundidade premium
                    shadowColor: '#000000',
                    shadowOffset: { width: 0, height: -4 },
                    shadowOpacity: 0.15,
                    shadowRadius: 10,
                    elevation: 8,
                }
            }}
        >
            {/* 🏠 ABA 1: HOME */}
            <Tabs.Screen
                name="home"
                options={{
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons 
                            name={focused ? "home-sharp" : "home-outline"} 
                            size={23} 
                            color={color} 
                        />
                    ),
                }}
            />

            {/* ➕ ABA 2: POST (O Botão de Criação de Elite) */}
            <Tabs.Screen
                name="post"
                options={{
                    tabBarIcon: ({ focused }) => (
                        <View style={[
                            styles.botaoCentralProducao,
                            focused && styles.botaoCentralAtivo
                        ]}>
                            <Ionicons name="add" size={26} color="#ffffff" />
                        </View>
                    ),
                }}
            />

            {/* 👤 ABA 3: PERFIL */}
            <Tabs.Screen
                name="perfil"
                options={{
                    tabBarIcon: ({ color, focused }) => (
                        <Ionicons 
                            name={focused ? "person-sharp" : "person-outline"} 
                            size={23} 
                            color={color} 
                        />
                    ),
                }}
            />
        </Tabs>
    );
}

const styles = StyleSheet.create({
    // 🟢 DESIGN DE PRODUÇÃO: Círculo plano, sofisticado com sombra difusa néon
    botaoCentralProducao: {
        width: 48,
        height: 48,
        borderRadius: 24,
        backgroundColor: '#7b2cbf', // O teu roxo principal estável
        alignItems: 'center',
        justifyContent: 'center',
        // Elevação milimétrica para quebrar a linha superior com elegância
        top: Platform.OS === 'ios' ? -2 : -6, 
        borderWidth: 3,
        borderColor: '#070610', // Recorte perfeito com a cor base da aplicação
        // Sombra suave do roxo néon
        shadowColor: '#9d4edd',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.4,
        shadowRadius: 8,
        elevation: 5,
    },
    // Transição suave de escala e iluminação ao selecionar a aba
    botaoCentralAtivo: {
        backgroundColor: '#9d4edd',
        borderColor: '#070610',
        transform: [{ scale: 1.04 }],
    }
});
