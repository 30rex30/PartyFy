// Paleta de cores do PartyFy — usa sempre estas cores para a app ficar coerente.
// Estilo sóbrio: fundos cinzento-escuro lisos, texto branco e pouca cor.
export const cores = {
  fundo: "#121214",
  cartao: "#1c1c1f",
  cartaoElevado: "#232327",
  borda: "rgba(255,255,255,0.08)",
  bordaForte: "rgba(255,255,255,0.14)",
  separador: "rgba(255,255,255,0.06)",
  esqueleto: "rgba(255,255,255,0.08)",

  texto: "#f5f5f7",
  textoSecundario: "#8e8e93",
  textoApagado: "#5a5a60",
  textoNoBotao: "#0b0b0c",

  // Cor da marca — usar com moderação (estados selecionados, detalhes)
  roxo: "#8a4fff",
  roxoSuave: "#b49aff", // ícones sobre fundo escuro
  roxoFundo: "rgba(138,79,255,0.14)", // fundo discreto atrás dos ícones

  // Cores de estado
  vermelho: "#ff453a", // ações destrutivas (ex.: sair da conta)
  verde: "#32d74b",
  amarelo: "#ffd60a",
} as const;
