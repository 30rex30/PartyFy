import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps } from "react";
import { Pressable, Text } from "react-native";
import { cores } from "../theme/cores";
import { botaoPequenoStyles as estilos } from "./botaoPequenoStyles";

interface BotaoPequenoProps {
  titulo?: string; // sem título fica um botão redondo só com o ícone
  icone?: ComponentProps<typeof Ionicons>["name"];
  variante?: "principal" | "contorno"; // branco cheio ou só com contorno
  onPress?: () => void;
  desativado?: boolean;
  descricaoAcessivel?: string; // obrigatório na prática quando só tem ícone
}

// Botão pequeno em pílula, para ações dentro de listas (ex.: "Aceitar", "Adicionar")
export function BotaoPequeno({
  titulo,
  icone,
  variante = "principal",
  onPress,
  desativado = false,
  descricaoAcessivel,
}: BotaoPequenoProps) {
  const ePrincipal = variante === "principal";
  const corConteudo = ePrincipal ? cores.textoNoBotao : cores.texto;

  return (
    <Pressable
      onPress={onPress}
      disabled={desativado}
      accessibilityRole="button"
      accessibilityLabel={descricaoAcessivel ?? titulo}
      accessibilityState={{ disabled: desativado }}
      hitSlop={4}
      style={({ pressed }) => [
        estilos.botao,
        ePrincipal ? estilos.principal : estilos.contorno,
        !titulo && estilos.soIcone,
        pressed && estilos.pressionado,
        desativado && estilos.desativado,
      ]}
    >
      {icone && <Ionicons name={icone} size={16} color={corConteudo} />}
      {titulo && (
        <Text style={ePrincipal ? estilos.textoPrincipal : estilos.textoContorno}>{titulo}</Text>
      )}
    </Pressable>
  );
}
