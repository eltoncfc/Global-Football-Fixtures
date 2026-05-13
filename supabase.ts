import "react-native-url-polyfill/auto";
import { createClient } from "@supabase/supabase-js";

const normalizeSupabaseUrl = (url?: string) =>
  url?.trim().replace(/\/rest\/v1\/?$/, "").replace(/\/+$/, "");

const supabaseUrl = normalizeSupabaseUrl(process.env.EXPO_PUBLIC_SUPABASE_URL);
const supabaseAnonKey = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY?.trim();

export const supabaseConfig = {
  url: supabaseUrl,
  hasUrl: Boolean(supabaseUrl),
  hasAnonKey: Boolean(supabaseAnonKey),
  isConfigured: Boolean(supabaseUrl && supabaseAnonKey),
};

if (!supabaseConfig.isConfigured) {
  console.error("[Supabase] Configuracao incompleta.");
  console.log(
    "[Supabase] Confira se o .env contem EXPO_PUBLIC_SUPABASE_URL e EXPO_PUBLIC_SUPABASE_ANON_KEY.",
  );
}

export const supabase = createClient(
  supabaseUrl || "https://example.supabase.co",
  supabaseAnonKey || "missing-anon-key",
);
