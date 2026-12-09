import { createHandler } from './handler.mjs';

const url = Deno.env.get('SUPABASE_URL')!;
const publicKey = Deno.env.get('SUPABASE_ANON_KEY')!;
const serviceKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const origins = (Deno.env.get('ALLOWED_ORIGINS') || 'https://liuxinl-ai.github.io,https://dogai.shop,https://www.dogai.shop').split(',').map(value => value.trim()).filter(Boolean);

Deno.serve(createHandler({ url, publicKey, serviceKey, origins }));
