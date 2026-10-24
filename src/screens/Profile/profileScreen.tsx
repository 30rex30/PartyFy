import React from 'react';
import { View, Text, Image, ImageBackground, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { profileStyles } from './profileStyles';
import { useProfile } from './useProfile';

const imgBanner = require("@/assets/img/BannerPartyFY.png")
const imgPrefil = require("@/assets/img/Perfil.png")


export function ProfileScreen() {
  
    const { username, loading } = useProfile();

    return (
        <ScrollView style={profileStyles.container} showsVerticalScrollIndicator={false}>
            
          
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

           
            <View style={profileStyles.conteudoContainer}>
                
             
                <View style={profileStyles.avatarContainer}>
                    <Image 
                        source={imgPrefil}
                        style={profileStyles.avatar} 
                    />
                </View>

               
                {loading ? (
                    <ActivityIndicator color="#9d4edd" size="small" style={{ marginBottom: 20 }} />
                ) : (
                    <>
                        <Text style={profileStyles.username}>{username || 'Bart Peterman'}</Text>
                        <Text style={profileStyles.arroba}>@{username ? username.toLowerCase() : 'bartpeterman'}</Text>
                    </>
                )}

               
                <View style={profileStyles.statsContainer}>
                    
                
                    <View style={profileStyles.statBox}>
                        <Text style={profileStyles.statNumero}>12</Text>
                        <Text style={profileStyles.statLabel}>Eventos criados</Text>
                    </View>

                 
                    <View style={profileStyles.linhaDivisoriaVertical} />

                  
                    <View style={profileStyles.statBox}>
                        <Text style={profileStyles.statNumero}>8</Text>
                        <Text style={profileStyles.statLabel}>Amizades</Text>
                    </View>

                </View>

            </View>
        </ScrollView>
    );
}
