import React from 'react';
import { View, Text, Image, ImageBackground, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { profileStyles } from './profileStyles';
import { useProfile } from './useProfile';

const imgBanner = require("@/assets/img/BannerPartyFY.png")
const imgPrefil = require("@/assets/img/Perfil.png")


export function ProfileScreen() {
    // Puxa o teu utilizador em tempo real a partir da base de dados do Supabase
    const { username, loading } = useProfile();

    return (
        <ScrollView style={profileStyles.container} showsVerticalScrollIndicator={false}>
            
            {/* 1️⃣ Banner de Alta Qualidade com Filtro e Controlos */}
            <ImageBackground 
                source={imgBanner} // Link premium de um concerto/festa
                style={profileStyles.banner} 
                resizeMode="cover"
            >
                <View style={profileStyles.bannerOverlay}>
                    <TouchableOpacity style={profileStyles.botaoHeader} onPress={() => router.back()}>
                        <Ionicons name="chevron-back" size={24} color="#ffffff" />
                    </TouchableOpacity>
                    
                    <TouchableOpacity style={profileStyles.botaoHeader} onPress={() => router.push('/settings')}>
                        <Ionicons name="settings-outline" size={22} color="#ffffff" />
                    </TouchableOpacity>
                </View>
            </ImageBackground>

            {/* 2️⃣ Informações de Perfil Centradas e Alinhadas à Elite */}
            <View style={profileStyles.conteudoContainer}>
                
                {/* Foto Circular Premium */}
                <View style={profileStyles.avatarContainer}>
                    <Image 
                        source={imgPrefil} // Avatar sofisticado de teste
                        style={profileStyles.avatar} 
                    />
                </View>

                {/* Validação de Carregamento da Base de Dados */}
                {loading ? (
                    <ActivityIndicator color="#9d4edd" size="small" style={{ marginBottom: 20 }} />
                ) : (
                    <>
                        <Text style={profileStyles.username}>{username || 'Bart Peterman'}</Text>
                        <Text style={profileStyles.arroba}>@{username ? username.toLowerCase() : 'bartpeterman'}</Text>
                    </>
                )}

                {/* 3️⃣ Cartão de Estatísticas em Duas Colunas Impecável */}
                <View style={profileStyles.statsContainer}>
                    
                    {/* Coluna 1: Eventos */}
                    <View style={profileStyles.statBox}>
                        <Text style={profileStyles.statNumero}>12</Text>
                        <Text style={profileStyles.statLabel}>Eventos criados</Text>
                    </View>

                    {/* Divisória Vertical Delicada */}
                    <View style={profileStyles.linhaDivisoriaVertical} />

                    {/* Coluna 2: Amizades */}
                    <View style={profileStyles.statBox}>
                        <Text style={profileStyles.statNumero}>8</Text>
                        <Text style={profileStyles.statLabel}>Amizades</Text>
                    </View>

                </View>

            </View>
        </ScrollView>
    );
}
