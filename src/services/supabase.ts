import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";
import { Platform } from "react-native";

// As chaves estão no ficheiro .env (ver .env.example).
// Têm de ser lidas assim, com "process.env.NOME", para o Expo as conseguir incluir na app.
const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Faltam as variáveis EXPO_PUBLIC_SUPABASE_URL ou EXPO_PUBLIC_SUPABASE_ANON_KEY no ficheiro .env. Depois de as adicionares, reinicia o \"npx expo start\".",
  );
}

// No Expo Web as páginas são primeiro geradas no servidor (Node), onde não existe
// "window" nem armazenamento. Aí não guardamos a sessão, senão o servidor vai abaixo.
const geradoNoServidor = Platform.OS === "web" && typeof window === "undefined";

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: geradoNoServidor ? undefined : AsyncStorage,
    persistSession: !geradoNoServidor, // Mantém a sessão iniciada no telemóvel entre aberturas da app
    autoRefreshToken: !geradoNoServidor,
    detectSessionInUrl: false,
  },
});
