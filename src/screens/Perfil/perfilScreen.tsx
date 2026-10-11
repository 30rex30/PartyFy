import React from 'react';
import { View, Text } from 'react-native';
import { homeStyles } from './homeStyles'; 


export function PerfilScreen() {
    return (
        <View style={homeStyles.container}>
            <Text style={homeStyles.texto}>Tela Perfil</Text>
        </View>
    );
}
