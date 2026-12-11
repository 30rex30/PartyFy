import { useState } from "react";
import { Text, TextInput, View } from "react-native";
import { campoCodigoStyles as estilos } from "./campoCodigoStyles";

interface CampoCodigoProps {
  valor: string;
  onChange: (codigo: string) => void;
  comprimento?: number;
  onCompleto?: (codigo: string) => void; // chamado quando todos os dígitos estão preenchidos
}

// Código de verificação com uma caixa por dígito (ex.: 8 dígitos do e-mail).
// Por baixo há um único TextInput invisível, por isso colar o código e o
// preenchimento automático do teclado funcionam normalmente.
export function CampoCodigo({
  valor,
  onChange,
  comprimento = 8,
  onCompleto,
}: CampoCodigoProps) {
  const [focado, setFocado] = useState(false);

  function aoEscrever(texto: string) {
    const soDigitos = texto.replace(/\D/g, "").slice(0, comprimento);
    onChange(soDigitos);
    if (soDigitos.length === comprimento) onCompleto?.(soDigitos);
  }

  // A caixa onde vai entrar o próximo dígito
  const indiceAtual = Math.min(valor.length, comprimento - 1);

  return (
    <View>
      <View style={estilos.linha}>
        {Array.from({ length: comprimento }, (_, i) => (
          <View
            key={i}
            style={[
              estilos.caixa,
              i < valor.length && estilos.caixaPreenchida,
              focado && i === indiceAtual && estilos.caixaAtual,
            ]}
          >
            <Text style={estilos.digito}>{valor[i] ?? ""}</Text>
          </View>
        ))}
      </View>

      <TextInput
        value={valor}
        onChangeText={aoEscrever}
        maxLength={comprimento}
        keyboardType="number-pad"
        textContentType="oneTimeCode"
        autoComplete="one-time-code"
        autoFocus
        caretHidden
        onFocus={() => setFocado(true)}
        onBlur={() => setFocado(false)}
        style={estilos.inputInvisivel}
        accessibilityLabel={`Código de ${comprimento} dígitos`}
      />
    </View>
  );
}
