import React from 'react';
import { View, Text, StyleSheet, FlatList, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAlertas } from './useAlertas';
import { stylesNotificacoes } from './NotificacoesStyle';

export function AlertsScreen() {
    const { pedidos, carregando, aceitarAmizade, recusarAmizade } = useAlertas();

    return (
        <View style={stylesNotificacoes.container}>
            <Text style={stylesNotificacoes.titulo}>Alertas</Text>

            {carregando && pedidos.length === 0 ? (
                <ActivityIndicator color="#9d4edd" size="large" style={{ marginTop: 40 }} />
            ) : (
                <FlatList
                    data={pedidos}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingBottom: 100 }}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={() => (
                        <View style={stylesNotificacoes.containerVazio}>
                            <Ionicons name="notifications-off-outline" size={48} color="#2c2c2e" />
                            <Text style={stylesNotificacoes.textoVazio}>Não tens nenhum pedido pendente de momento.</Text>
                        </View>
                    )}
                    renderItem={({ item }) => (
                        <View style={stylesNotificacoes.cartaoAlerta}>
                            <View style={stylesNotificacoes.esquerdaAlerta}>
                                <View style={stylesNotificacoes.avatarContainer}>
                                    <Image source={{ uri: `https://dicebear.com{item.username}` }} style={stylesNotificacoes.avatar} />
                                </View>
                                <View style={stylesNotificacoes.infoTexto}>
                                    <Text style={stylesNotificacoes.username}>@{item.username}</Text>
                                    <Text style={stylesNotificacoes.subtexto}>enviou-te um pedido de amizade.</Text>
                                </View>
                            </View>

                            <View style={stylesNotificacoes.direitaBotoes}>
                                <TouchableOpacity style={stylesNotificacoes.botaoAceitar} onPress={() => aceitarAmizade(item.id)}>
                                    <Ionicons name="checkmark" size={18} color="#ffffff" />
                                </TouchableOpacity>
                                <TouchableOpacity style={stylesNotificacoes.botaoRecusar} onPress={() => recusarAmizade(item.id)}>
                                    <Ionicons name="close" size={18} color="#8e8e93" />
                                </TouchableOpacity>
                            </View>
                        </View>
                    )}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#070610', paddingTop: 60, paddingHorizontal: 24 },
    titulo: { fontSize: 26, fontWeight: '900', color: '#ffffff', marginBottom: 24 },
    containerVazio: { alignItems: 'center', justifyContent: 'center', marginTop: 80, gap: 16 },
    textoVazio: { color: '#55555e', fontSize: 14, fontWeight: '500', textAlign: 'center', paddingHorizontal: 30, lineHeight: 20 },
    cartaoAlerta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#131124', padding: 14, borderRadius: 18, marginBottom: 12, borderWidth: 1, borderColor: 'rgba(157, 78, 221, 0.08)' },
    esquerdaAlerta: { flexDirection: 'row', alignItems: 'center', gap: 12, flex: 1 },
    avatarContainer: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#0c0b12', overflow: 'hidden' },
    avatar: { width: '100%', height: '100%' },
    infoTexto: { gap: 2, flex: 1, paddingRight: 8 },
    username: { fontSize: 15, fontWeight: '700', color: '#ffffff' },
    subtexto: { fontSize: 12, color: '#8e8e93' },
    direitaBotoes: { flexDirection: 'row', alignItems: 'center', gap: 8 },
    botaoAceitar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#7b2cbf', alignItems: 'center', justifyContent: 'center' },
    botaoRecusar: { width: 36, height: 36, borderRadius: 18, backgroundColor: '#1f1c3a', alignItems: 'center', justifyContent: 'center' }
});
