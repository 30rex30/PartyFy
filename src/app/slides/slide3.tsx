import React from 'react';
import { router } from 'expo-router';
// Puxa o teu ecrã final do telemóvel 3D
import { Slide3Amigos } from '../../screens/Onboarding/Slide3Splash';

export default function RotaSlide3() {
    return (
        <Slide3Amigos 
            onContinuar={() => router.replace('/login')} 
            onLogin={() => router.replace('/login')} 
        />
    );
}
