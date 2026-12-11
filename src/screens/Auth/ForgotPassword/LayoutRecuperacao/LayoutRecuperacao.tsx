import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import type { ComponentProps, ReactNode } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { cores } from "../../../../theme/cores";
import { layoutRecuperacaoStyles as estilos } from "./layoutRecuperacaoStyles";

const TOTAL_PASSOS = 3;

interface LayoutRecuperacaoProps {
  passo: number; // 1, 2 ou 3
  icone: ComponentProps<typeof Ionicons>["name"];
  titulo: string;
  descricao: ReactNode; // pode ter texto em destaque (ex.: o e-mail)
  children: ReactNode; // campos e botão
  rodape?: {
    texto: string;
    link: string;
    onPress: () => void;
    desativado?: boolean;
  };
}

// Estrutura comum dos 3 ecrãs de recuperar a palavra-passe
export function LayoutRecuperacao({
  passo,
  icone,
  titulo,
  descricao,
  children,
  rodape,
}: LayoutRecuperacaoProps) {
  const insets = useSafeAreaInsets();

  function voltar() {
    if (router.canGoBack()) router.back();
    else router.replace("/login");
  }

  return (
    <KeyboardAvoidingView
      style={estilos.container}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <ScrollView
        contentContainerStyle={[
          estilos.scroll,
          { paddingTop: insets.top + 8, paddingBottom: insets.bottom + 8 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable
          onPress={voltar}
          style={estilos.botaoVoltar}
          accessibilityRole="button"
          accessibilityLabel="Voltar"
          hitSlop={8}
        >
          <Ionicons name="chevron-back" size={22} color={cores.texto} />
        </Pressable>

        <View style={estilos.cabecalho}>
          <View style={estilos.iconeCaixa}>
            <Ionicons name={icone} size={26} color={cores.roxoSuave} />
          </View>
          <Text style={estilos.passo}>
            PASSO {passo} DE {TOTAL_PASSOS}
          </Text>
          <Text style={estilos.titulo} accessibilityRole="header">
            {titulo}
          </Text>
          <Text style={estilos.descricao}>{descricao}</Text>
        </View>

        <View style={estilos.conteudo}>{children}</View>

        <View style={estilos.espaco} />
        {rodape && (
          <View style={estilos.rodape}>
            <Text style={estilos.textoRodape}>{rodape.texto} </Text>
            <Pressable
              onPress={rodape.onPress}
              disabled={rodape.desativado}
              accessibilityRole="link"
              hitSlop={8}
            >
              <Text style={[estilos.linkRodape, rodape.desativado && estilos.linkDesativado]}>
                {rodape.link}
              </Text>
            </Pressable>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
