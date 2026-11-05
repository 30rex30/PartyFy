import React from 'react';
import { View, Text, StyleSheet, TextInput, FlatList, Image, ActivityIndicator, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useProcurar } from './useProcurar';
import { styles } from './PorcurarStyle';

export function SearchScreen() {
    const { pesquisa, setPesquisa, usuarios, carregando, mandarPedido, aceitarPedido, recusarPedido } = useProcurar();

    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>Procurar Pessoas</Text>
            
            <View style={styles.containerInput}>
                <Ionicons name="search-outline" size={20} color="#55555e" style={{ marginRight: 12 }} />
                <TextInput
                    style={styles.input}
                    placeholder="Digita o @username..."
                    placeholderTextColor="#55555e"
                    value={pesquisa}
                    onChangeText={setPesquisa}
                    autoCapitalize="none"
                    autoCorrect={false}
                />
            </View>

            {carregando ? (
                <ActivityIndicator color="#9d4edd" size="large" style={{ marginTop: 40 }} />
            ) : (
                <FlatList
                    data={usuarios}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={{ paddingBottom: 120 }}
                    showsVerticalScrollIndicator={false}
                    ListEmptyComponent={() => (
                        <Text style={styles.textoVazio}>
                            {pesquisa.trim() ? "Nenhum utilizador encontrado ...." : "Encontra os teus amigos na PartyFy"}
                        </Text>
                    )}
                    renderItem={({ item }) => (
                        <View style={styles.cartaoUsuario}>
                            <View style={styles.esquerda}>
                                <View style={styles.avatarContainer}>
                                    <Image source={{ uri: `https://dicebear.com{item.username}` }} style={styles.avatar} />
                                </View>
                                <Text style={styles.nomeUsuario}>{item.username}</Text>
                            </View>

                            {/* aceitar pedido no pesquisar*/}

                            {item.statusAmizade === 'none' && (
                                <TouchableOpacity style={styles.botaoRoxo} onPress={() => mandarPedido(item.id)}>
                                    <Text style={styles.textoBotao}>Adicionar</Text>
                                </TouchableOpacity>
                            )}

                            {item.statusAmizade === 'pending_sent' && (
                                <TouchableOpacity style={styles.botaoCinza} onPress={() => item.idRelacao && recusarPedido(item.idRelacao)}>
                                    <Text style={styles.textoBotao}>Cancelar</Text>
                                </TouchableOpacity>
                            )}

                            {item.statusAmizade === 'pending_received' && (
                                <View style={{ flexDirection: 'row', gap: 8 }}>
                                    <TouchableOpacity style={styles.botaoVerde} onPress={() => item.idRelacao && aceitarPedido(item.idRelacao)}>
                                        <Ionicons name="checkmark" size={16} color="#fff" />
                                    </TouchableOpacity>
                                    <TouchableOpacity style={styles.botaoVermelho} onPress={() => item.idRelacao && recusarPedido(item.idRelacao)}>
                                        <Ionicons name="close" size={16} color="#fff" />
                                    </TouchableOpacity>
                                </View>
                            )}

                            {item.statusAmizade === 'accepted' && (
                                <TouchableOpacity style={[styles.botaoCinza, { backgroundColor: '#1c1d24' }]} disabled>
                                    <Text style={[styles.textoBotao, { color: '#55555e' }]}>Amigos</Text>
                                </TouchableOpacity>
                            )}
                        </View>
                    )}
                />
            )}
        </View>
    );
}

