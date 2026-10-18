import React, { useEffect } from 'react';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import { router } from 'expo-router';
import { supabase } from '../services/supabase'; 

export default function ControladorEntrada() {
    useEffect(() => {
        async function verificarSessao() {
            try {
               
                const { data: { session } } = await supabase.auth.getSession();

                if (session) {
                
                    router.replace('/(tabs)/home');
                } else {
                   
                    router.replace('/slides/slide1');
                }
            } catch (error) {
                console.log("Erro ao verificar sessão de entrada:", error);
            
                router.replace('/slides/slide1');
            }
        }

        verificarSessao();
    }, []);


    return (
        <View style={style.container}>
            <ActivityIndicator color="#9d4edd" size="large" />
        </View>
    );
}

const style = StyleSheet.create({
    container: { 
        flex: 1, 
        backgroundColor: '#000000', 
        alignItems: 'center', 
        justifyContent: 'center' 
    }
});
