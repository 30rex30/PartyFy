import AsyncStorage from "@react-native-async-storage/async-storage";
import { createClient } from "@supabase/supabase-js";

// Chaves na .env
const supabaseUrl = "https://wrjmydqamjgjqmxtpjhx.supabase.co";
const supabaseAnonKey = "sb_publishable_ekU2sV1mGm-672UMN6QGvA_5IGPjmMn";

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn(
    "⚠️ ALERTA BACKEND: As variáveis EXPO_PUBLIC_SUPABASE_URL ou EXPO_PUBLIC_SUPABASE_ANON_KEY não foram encontradas no teu ficheiro .env!",
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    storage: AsyncStorage,
    persistSession: true, // Da login automatico no ultimo login no telemovel
    autoRefreshToken: true,
    detectSessionInUrl: false,
  },
});
