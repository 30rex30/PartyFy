import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import { NotificacoesStyle } from './NotificacoesStyle'

export  function RotaNotificacoes() {
    return (
        <View style={NotificacoesStyle.container}>
            <Text style={NotificacoesStyle.texto}>Notificações</Text>
        </View>
    );
}


