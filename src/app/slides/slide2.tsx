import React from 'react';
import { router } from 'expo-router';
// Puxa o teu ecrã do concerto com efeito esfumado
import { Slide2Eventos } from '../../screens/Onboarding/Slide2Splash';

export default function RotaSlide2() {
    return (
        <Slide2Eventos 
            onContinuar={() => router.push('/slides/slide3')} 
            onLogin={() => router.replace('/login')} 
        />
    );
}
