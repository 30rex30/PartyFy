// O Supabase devolve os erros em inglês. Aqui traduzimos os mais comuns
// para português de Portugal, através do "code" de cada erro.
const MENSAGENS: Record<string, string> = {
  invalid_credentials: "E-mail ou palavra-passe incorretos.",
  email_not_confirmed:
    "Ainda não confirmaste o teu e-mail. Vê a tua caixa de correio.",
  user_already_exists: "Já existe uma conta com este e-mail.",
  email_exists: "Já existe uma conta com este e-mail.",
  weak_password:
    "A palavra-passe é demasiado fraca. Usa pelo menos 6 caracteres.",
  email_address_invalid: "Este e-mail não é válido.",
  validation_failed: "Os dados introduzidos não são válidos.",
  otp_expired: "O código é inválido ou já expirou.",
  otp_disabled: "Não existe nenhuma conta com este e-mail.",
  user_not_found: "Não existe nenhuma conta com este e-mail.",
  same_password: "A nova palavra-passe tem de ser diferente da anterior.",
  over_email_send_rate_limit:
    "Pediste demasiados e-mails. Espera um pouco e tenta novamente.",
  over_request_rate_limit:
    "Demasiadas tentativas. Espera um pouco e tenta novamente.",
  // Erro do Postgres quando um valor único (ex.: username) já existe
  "23505": "Este nome de utilizador já está a ser usado.",
};

export function mensagemErro(error: unknown, alternativa: string): string {
  if (
    error &&
    typeof error === "object" &&
    "code" in error &&
    typeof error.code === "string" &&
    MENSAGENS[error.code]
  ) {
    return MENSAGENS[error.code];
  }
  return alternativa;
}
