import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import {
    ActivityIndicator,
    Image,
    ImageBackground,
    ScrollView,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { profileStyles } from "./profileStyles";
// BackEnd
import { useProfile } from "./useProfile";

const imgBanner = require("../../../assets/img/BannerPartyFY.png");
const imgAvatarDefault = require("../../../assets/img/Perfil.png");

export function ProfileScreen() {
  const { username, loading } = useProfile();

  return (
    <ScrollView
      style={profileStyles.container}
      showsVerticalScrollIndicator={false}
    >
      <ImageBackground
        source={imgBanner}
        style={profileStyles.banner}
        resizeMode="cover"
      >
        <View style={profileStyles.bannerOverlay}>
          <TouchableOpacity
            style={profileStyles.botaoHeader}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={24} color="#ffffff" />
          </TouchableOpacity>

          <TouchableOpacity
            style={profileStyles.botaoHeader}
            onPress={() => router.push("/settings" as any)}
          >
            <Ionicons name="settings-outline" size={22} color="#ffffff" />
          </TouchableOpacity>
        </View>
      </ImageBackground>

      <View style={profileStyles.conteudoContainer}>
        <View style={profileStyles.avatarContainer}>
          <Image source={imgAvatarDefault} style={profileStyles.avatar} />
        </View>

        {loading ? (
          <ActivityIndicator
            color="#8a4fff"
            size="small"
            style={{ marginBottom: 8 }}
          />
        ) : (
          <>
            <Text style={profileStyles.username}>{username}</Text>
            <Text style={profileStyles.arroba}>@{username.toLowerCase()}</Text>
          </>
        )}
      </View>
    </ScrollView>
  );
}
