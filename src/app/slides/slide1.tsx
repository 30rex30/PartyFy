import React from 'react';
import { router } from 'expo-router'; 
import { Slide1Splash } from '../../screens/Onboarding/Slide1Splash';

export default function RotaSlide1() {
    return (
        <Slide1Splash 
            onContinuar={() => router.push('/slides/slide2')} 
            onLogin={() => router.replace('/login')} 
        />
    );
}
