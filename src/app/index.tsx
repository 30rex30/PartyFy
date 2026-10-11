import React from 'react';
import { Redirect } from 'expo-router';

export default function AppIndex() {
    // 🟢 ENCAMINHAMENTO LIMPO: Manda o utilizador direto para a rampa autónoma de Login!
    return <Redirect href={"/(auth)/login" as any} />;
}
