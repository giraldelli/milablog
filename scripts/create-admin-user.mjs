/**
 * Cria o usuário admin do blog (psicóloga) no Supabase.
 * Usa ADMIN_EMAIL e ADMIN_PASSWORD em .env.local.
 * Com SUPABASE_SERVICE_ROLE_KEY: cria já confirmado. Sem ela: usa signUp (anon).
 *
 * npm run create-admin
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');

function loadEnv(file) {
  const p = path.join(root, file);
  if (!fs.existsSync(p)) return;
  const raw = fs.readFileSync(p, 'utf8');
  for (const line of raw.split('\n')) {
    const t = line.trim();
    if (!t || t.startsWith('#')) continue;
    const m = t.match(/^([A-Za-z_][A-Za-z0-9_]*)=(.*)$/);
    if (!m) continue;
    let v = m[2].trim();
    if ((v.startsWith('"') && v.endsWith('"')) || (v.startsWith("'") && v.endsWith("'")))
      v = v.slice(1, -1).replace(/\\"/g, '"');
    if (!process.env[m[1]]) process.env[m[1]] = v;
  }
}

loadEnv('.env.local');
loadEnv('.env');

const url = process.env.VITE_SUPABASE_URL?.trim().replace(/\/$/, '');
const anonKey = process.env.VITE_SUPABASE_ANON_KEY?.trim();
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();
const email = process.env.ADMIN_EMAIL?.trim();
const password = process.env.ADMIN_PASSWORD?.trim();

if (!url || !anonKey || !email || !password) {
  console.error('❌ Configure em .env.local: VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY, ADMIN_EMAIL, ADMIN_PASSWORD');
  process.exit(1);
}

async function main() {
  if (serviceRoleKey) {
    const supabase = createClient(url, serviceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
    const { data, error } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true,
    });
    if (error) {
      if (error.message?.includes('already been registered') || error.message?.includes('already exists')) {
        console.log('✅ Usuário já existe. Use esse e-mail e senha em /blog/login (Área da autora).');
        return;
      }
      console.error('❌ Erro ao criar usuário:', error.message);
      process.exit(1);
    }
    console.log('✅ Usuário admin criado:', data.user?.email);
    console.log('   Use esse e-mail e senha em /blog/login (Área da autora).');
    return;
  }

  const supabase = createClient(url, anonKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await supabase.auth.signUp({ email, password });
  if (error) {
    if (error.message?.includes('already registered') || error.message?.includes('already exists')) {
      console.log('✅ Usuário já existe. Use esse e-mail e senha em /blog/login (Área da autora).');
      return;
    }
    console.error('❌ Erro ao criar usuário:', error.message);
    process.exit(1);
  }
  console.log('✅ Usuário admin criado:', data.user?.email);
  if (!data.session) {
    console.log('   Se o Supabase exige confirmação de e-mail, confirme o e-mail antes de fazer login.');
  }
  console.log('   Use esse e-mail e senha em /blog/login (Área da autora).');
}

main();
