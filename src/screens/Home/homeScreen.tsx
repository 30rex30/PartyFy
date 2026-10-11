import React from 'react';
import { View, Text } from 'react-native';
import { homeStyles } from './homeStyles'; 

export function HomeScreen() {
    return (
        <View style={homeStyles.container}>
            <Text style={homeStyles.texto}>Tela Home</Text>
        </View>
    );
}
