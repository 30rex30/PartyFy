import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { PostStyle } from './PostStyle'

export  function RotaPost() {
    return (
        <View style={PostStyle.container}>
            <Text style={PostStyle.texto}>CRIAR POST</Text>
        </View>
    );
}


