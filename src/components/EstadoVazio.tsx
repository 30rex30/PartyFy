import { Ionicons } from "@expo/vector-icons";
import type { ComponentProps, ReactNode } from "react";
import { Text, View } from "react-native";
import { cores } from "../theme/cores";
import { estadoVazioStyles as estilos } from "./estadoVazioStyles";

interface EstadoVazioProps {
  icone: ComponentProps<typeof Ionicons>["name"];
  titulo: string;
  descricao: string;
  children?: ReactNode; // ação opcional por baixo (ex.: um botão)
}

// Mensagem para quando ainda não há nada para mostrar (lista vazia, ecrã em construção…)
export function EstadoVazio({ icone, titulo, descricao, children }: EstadoVazioProps) {
  return (
    <View style={estilos.contentor}>
      <View style={estilos.iconeCaixa}>
        <Ionicons name={icone} size={26} color={cores.roxoSuave} />
      </View>
      <Text style={estilos.titulo}>{titulo}</Text>
      <Text style={estilos.descricao}>{descricao}</Text>
      {children && <View style={estilos.acao}>{children}</View>}
    </View>
  );
}
