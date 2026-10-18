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

               
                <Stack.Screen name="(auth)" />
                
               
                <Stack.Screen name="(tabs)" />

                <Stack.Screen name="settings" />
            </Stack>
        </>
    );
}
