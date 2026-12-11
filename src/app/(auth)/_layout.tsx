import { Stack } from 'expo-router';
import React from 'react';

export default function AuthLayout() {
    return (
        <Stack screenOptions={{ headerShown: false, animation: 'none', gestureEnabled: false }}>
            <Stack.Screen name="login" />
            <Stack.Screen name="signup" />
            <Stack.Screen name="sendEmail" />
            <Stack.Screen name="verifyCode" />
            <Stack.Screen name="resetPassword" />
        </Stack>
    );
}
