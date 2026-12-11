import { Ionicons } from "@expo/vector-icons";
import { type ComponentProps, useState } from "react";
import { Pressable, Text, TextInput, type TextInputProps, View } from "react-native";
import { cores } from "../theme/cores";
import { campoTextoStyles as estilos } from "./campoTextoStyles";

interface CampoTextoProps
  extends Omit<TextInputProps, "style" | "secureTextEntry" | "placeholderTextColor"> {
  icone: ComponentProps<typeof Ionicons>["name"];
  rotulo?: string; // nome do campo, por cima da caixa (ex.: "E-mail")
  secreto?: boolean; // palavra-passe: esconde o texto e mostra o botão do olho
  ajuda?: string; // texto pequeno por baixo (ex.: "Mínimo 6 caracteres")
}

// Campo de texto da app: fundo escuro, ícone à esquerda e borda que acende ao escrever
export function CampoTexto({
  icone,
  rotulo,
  secreto = false,
  ajuda,
  onFocus,
  onBlur,
  ...propsInput
}: CampoTextoProps) {
  const [focado, setFocado] = useState(false);
  const [mostrarTexto, setMostrarTexto] = useState(false);

  return (
    <View>
      {rotulo && <Text style={estilos.rotulo}>{rotulo}</Text>}
      <View style={[estilos.caixa, focado && estilos.caixaFocada]}>
        <Ionicons
          name={icone}
          size={20}
          color={focado ? cores.texto : cores.textoSecundario}
          style={estilos.icone}
        />
        <TextInput
          accessibilityLabel={rotulo}
          {...propsInput}
          style={estilos.input}
          placeholderTextColor={cores.textoApagado}
          secureTextEntry={secreto && !mostrarTexto}
          onFocus={(e) => {
            setFocado(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setFocado(false);
            onBlur?.(e);
          }}
        />
        {secreto && (
          <Pressable
            onPress={() => setMostrarTexto(!mostrarTexto)}
            style={estilos.botaoOlho}
            accessibilityRole="button"
            accessibilityLabel={mostrarTexto ? "Esconder palavra-passe" : "Mostrar palavra-passe"}
            hitSlop={8}
          >
            <Ionicons
              name={mostrarTexto ? "eye-off-outline" : "eye-outline"}
              size={20}
              color={cores.textoSecundario}
            />
          </Pressable>
        )}
      </View>
      {ajuda && <Text style={estilos.ajuda}>{ajuda}</Text>}
    </View>
  );
}
