import type { Ionicons } from "@expo/vector-icons";
import type { ImageProps } from "expo-image";
import type { ComponentProps } from "react";

export interface ItemInfo {
  icone: ComponentProps<typeof Ionicons>["name"];
  titulo: string;
  descricao: string;
}

export interface SlideInfoDados {
  id: string;
  foto: ImageProps["source"];
  // > 1 aproxima a foto e mostra a parte de baixo (ex.: 1.9 = só a multidão)
  zoomFoto: number;
  titulo: string;
  itens: ItemInfo[];
}

const fotoConcerto = require("@/assets/img/FotoSlide.jpg");

// Slides 2 e 3 do onboarding. Para mudar textos ou fotos, basta editar aqui.
// Dica: se tiveres outra foto real (ex.: amigos num jantar), troca a "foto" do 2.º.
export const SLIDES_INFO: SlideInfoDados[] = [
  {
    id: "eventos",
    foto: fotoConcerto,
    zoomFoto: 1,
    titulo: "Organiza as tuas saídas",
    itens: [
      {
        icone: "calendar-outline",
        titulo: "Cria eventos",
        descricao: "Jantares, festas ou concertos, com data, hora e local.",
      },
      {
        icone: "people-outline",
        titulo: "Convida os teus amigos",
        descricao: "Vês logo quem vai, quem talvez vá e quem não vai.",
      },
      {
        icone: "lock-closed-outline",
        titulo: "Só entre amigos",
        descricao: "Os teus eventos são privados. Ninguém de fora os vê.",
      },
    ],
  },
  {
    id: "amigos",
    foto: fotoConcerto,
    zoomFoto: 1.9,
    titulo: "Encontra os teus amigos",
    itens: [
      {
        icone: "search-outline",
        titulo: "Procura pelo @username",
        descricao: "Encontra qualquer pessoa no PartyFy em segundos.",
      },
      {
        icone: "person-add-outline",
        titulo: "Envia pedidos de amizade",
        descricao: "Só quem aceitas passa a ver os teus eventos.",
      },
      {
        icone: "notifications-outline",
        titulo: "Recebe alertas",
        descricao: "Sabes logo quando alguém te adiciona ou convida.",
      },
    ],
  },
];
