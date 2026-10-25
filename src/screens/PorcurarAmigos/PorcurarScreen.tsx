import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { PorcurarStyle } from './PorcurarStyle'

export  function PorcurarScreen() {
    return (
        <View style={PorcurarStyle.container}>
            <Text style={PorcurarStyle.texto}>Porcurar</Text>
        </View>
    );
}


