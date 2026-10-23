import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function RotaPost() {
    return (
        <View style={styles.container}>
            <Text style={styles.texto}>CRIAR POST</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#070610', alignItems: 'center', justifyContent: 'center' },
    texto: { color: '#ffffff', fontSize: 16, fontWeight: '600' }
});
