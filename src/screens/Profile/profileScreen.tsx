import React from 'react';
import { View, Text, Image, ImageBackground, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { profileStyles } from './profileStyles';
import { useProfile } from './useProfile';

const imgBanner = require("@/assets/img/BannerPartyFY.png");
const imgPrefil = require("@/assets/img/Perfil.png");

export function ProfileScreen() {
    // 🟢 Extraímos o totalAmizades atualizado em tempo real do teu hook
    const { username, totalAmizades, loading } = useProfile();

    return (
        <ScrollView style={profileStyles.container} showsVerticalScrollIndicator={false}>
            
            {/* Banner de Cabeçalho */}
            <ImageBackground 
                source={imgBanner} 
                style={profileStyles.banner} 
                resizeMode="cover"
            >
                <View style={profileStyles.bannerOverlay}>
                    <TouchableOpacity style={profileStyles.botaoHeader} onPress={() => router.back()}>
                        <Ionicons name="chevron-back" size={24} color="#fff" />
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={profileStyles.botaoHeader} onPress={() => router.push('/settings')}>
                        <Ionicons name="menu" size={22} color="#fff" />
                    </TouchableOpacity>
                </View>
            </ImageBackground>

            {/* Conteúdo Principal do Perfil */}
            <View style={profileStyles.conteudoContainer}>
                
                {/* Avatar */}
                <View style={profileStyles.avatarContainer}>
                    <Image 
                        source={imgPrefil}
                        style={profileStyles.avatar} 
                    />
                </View>

                {/* Loading ou Textos de Identificação */}
                {loading ? (
                    <ActivityIndicator color="#9d4edd" size="small" style={{ marginBottom: 20 }} />
                ) : (
                    <>
                        <Text style={profileStyles.username}>{username || 'Bart Peterman'}</Text>
                        <Text style={profileStyles.arroba}>@{username ? username.toLowerCase() : 'bartpeterman'}</Text>
                    </>
                )}

                {/* Bloco Estatístico */}
                <View style={profileStyles.statsContainer}>
                    
                    {/* Eventos (Ainda estático) */}
                    <View style={profileStyles.statBox}>
                        <Text style={profileStyles.statNumero}>12</Text>
                        <Text style={profileStyles.statLabel}>Eventos criados</Text>
                    </View>

                    <View style={profileStyles.linhaDivisoriaVertical} />

                    {/* Amizades Reais Dinâmicas */}
                    <View style={profileStyles.statBox}>
                        {/* 🟢 CORRIGIDO: Mostra o número dinâmico que vem do Supabase! */}
                        <Text style={profileStyles.statNumero}>{totalAmizades}</Text>
                        <Text style={profileStyles.statLabel}>Amizades</Text>
                    </View>

                </View>

            </View>
        </ScrollView>
    );
}
