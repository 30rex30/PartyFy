import { Text, View } from "react-native";
import { BotaoPrincipal } from "../../../../components/BotaoPrincipal";
import { CampoCodigo } from "../../../../components/CampoCodigo";
import { LayoutRecuperacao } from "../LayoutRecuperacao/LayoutRecuperacao";
import { verifyCodeStyles as estilos } from "./VerifyCodeStyle";
import { TAMANHO_CODIGO, useVerifyCode } from "./useVerifyCode";

// Passo 2: a pessoa escreve o código que recebeu por e-mail
export function VerifyCodeScreen() {
  const { email, code, setCode, loading, reenviando, handleVerifyCode, reenviarCodigo } =
    useVerifyCode();

  return (
    <LayoutRecuperacao
      passo={2}
      icone="keypad-outline"
      titulo="Verifica o teu e-mail"
      descricao={
        <>
          Insere o código de {TAMANHO_CODIGO} dígitos que enviámos para{" "}
          <Text style={estilos.emailDestaque}>{email || "o teu e-mail"}</Text>.
        </>
      }
      rodape={{
        texto: "Não recebeste o código?",
        link: reenviando ? "A reenviar…" : "Reenviar",
        onPress: reenviarCodigo,
        desativado: reenviando,
      }}
    >
      <CampoCodigo
        valor={code}
        onChange={setCode}
        comprimento={TAMANHO_CODIGO}
        onCompleto={handleVerifyCode}
      />
      <View style={estilos.botao}>
        <BotaoPrincipal
          titulo="Verificar código"
          onPress={() => handleVerifyCode()}
          carregando={loading}
        />
      </View>
    </LayoutRecuperacao>
  );
}
