
import { createClient } from '@supabase/supabase-js';

/**
 * Função para limpar strings de configuração que venham com espaços 
 * ou prefixos acidentais (comum em cópia e cola).
 */
const sanitizeConfig = (val: string | undefined, fallback: string): string => {
  if (!val) return fallback;
  // Remove espaços e limpa prefixos "https: https://" acidentais
  let cleaned = val.trim().replace(/^https?:\s+https?:\/\//, 'https://');
  // Se ainda assim não começar com http, usa o fallback ou limpa mais
  if (!cleaned.startsWith('http')) return fallback;
  return cleaned;
};

const rawUrl = process.env.VITE_SUPABASE_URL || process.env.SUPABASE_URL;
const rawKey = process.env.VITE_SUPABASE_ANON_KEY || process.env.SUPABASE_ANON_KEY;

const supabaseUrl = sanitizeConfig(rawUrl, 'https://tbgijlxeozetpvmvivvq.supabase.co');

// Para a chave, apenas removemos espaços e caracteres estranhos de separação no início
const supabaseAnonKey = (rawKey || '').trim().replace(/^[:=]\s*/, '') || 
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRiZ2lqbHhlb3pldHB2bXZpdnZxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njg5NjI3MTAsImV4cCI6MjA4NDUzODcxMH0.L4BNfNMc09tHFIljcko8HYKRShdqKxF0buQEy5KlDxA';

// Inicialização do cliente
export const supabase = createClient(supabaseUrl, supabaseAnonKey);

console.info("Supabase Client inicializado para:", supabaseUrl);
