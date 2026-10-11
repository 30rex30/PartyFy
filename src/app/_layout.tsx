import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

export default function RootLayout() {
    return (
        <>
            {/* horas em branco */}
            <StatusBar style="light" />
            
            <Stack 
                screenOptions={{ 
                    headerShown: false,
                    animation: 'none',
                    gestureEnabled: false    
                }}>
                {/* Grupo de ecrãs de Login / Registo */}
                <Stack.Screen name="(auth)" />
                
                {/* Grupo de ecrãs principais com a barra de abas no fundo */}
                <Stack.Screen name="(tabs)" />
            </Stack>
        </>
    );
}
