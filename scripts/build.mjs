import { cp, mkdir, readFile, writeFile, readdir } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import './generate-quiz.mjs';
const root = fileURLToPath(new URL('../', import.meta.url));
const web = path.join(root, 'web'), dist = path.join(root, 'dist');
let local = {};
try {
  for (const line of (await readFile(path.join(root, '.env'), 'utf8')).split(/\r?\n/)) {
    const match = line.match(/^([A-Z_]+)=(.*)$/); if (match) local[match[1]] = match[2].trim();
  }
} catch (error) { if (error.code !== 'ENOENT') throw error; }
const env = { ...local, ...process.env };
const defaults = JSON.parse(await readFile(path.join(root, 'deploy/public-config.json'), 'utf8'));
const supabaseUrl = (env.SUPABASE_URL || defaults.supabaseUrl || '').trim().replace(/\/$/, '');
const supabaseKey = (env.SUPABASE_PUBLISHABLE_KEY || defaults.supabaseKey || '').trim();
if (Boolean(supabaseUrl) !== Boolean(supabaseKey)) throw Error('Provide both public Supabase settings, or neither for local preview.');
if (supabaseUrl && !/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(supabaseUrl)) throw Error('Invalid Supabase URL.');
if (supabaseKey && !supabaseKey.startsWith('sb_publishable_')) {
  let claims;
  try { claims = JSON.parse(Buffer.from(supabaseKey.split('.')[1], 'base64url').toString()); } catch {}
  if (claims?.role !== 'anon') throw Error('Only a public publishable/anon key may enter the frontend. Never use service_role or sb_secret keys.');
}
await mkdir(dist, { recursive: true });
await cp(web, dist, { recursive: true });
await writeFile(path.join(dist, 'config.js'), 'window.FEELING_CONFIG = ' + JSON.stringify({ supabaseUrl, supabaseKey, icpNumber: env.ICP_NUMBER || defaults.icpNumber || '' }) + ';\n');
await writeFile(path.join(dist, '.nojekyll'), '');
await cp(path.join(web, 'quiz-data.js'), path.join(root, 'supabase/functions/quiz-reports/quiz-data.js'));
await cp(path.join(web, 'quiz-v2.js'), path.join(root, 'supabase/functions/quiz-reports/quiz-v2.js'));
const assets = (await readdir(dist)).filter(name => !['sw.js', '.nojekyll'].includes(name)).sort();
const digest = createHash('sha256');
for (const name of assets) digest.update(name).update(await readFile(path.join(dist, name)));
const version = digest.digest('hex').slice(0, 16);
const sw = `const CACHE='feeling-${version}';
const ROOT=new URL('./',self.location).href;
const ASSETS=${JSON.stringify(assets)}.map(p=>new URL(p,ROOT).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(ASSETS)).then(()=>self.skipWaiting())));
// Upgrade open homepages after the complete asset set is cached. In-progress
// tests/reports stay in memory; the backend continues to accept version 2.
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('feeling-')&&k!==CACHE).map(k=>caches.delete(k)));
 await self.clients.claim();
 for(const client of await self.clients.matchAll({type:'window'})){
   const url=new URL(client.url);
   if(url.href.startsWith(ROOT)&&(!url.hash||url.hash==='#home'))await client.navigate(client.url);
 }
})()));
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin||!url.href.startsWith(ROOT))return;
 if(request.mode==='navigate'){
   event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(new URL('index.html',ROOT)))||fetch(request)));return;
 }
 if(ASSETS.includes(url.href))event.respondWith(caches.open(CACHE).then(async cache=>(await cache.match(request))||fetch(request)));
});\n`;
await writeFile(path.join(dist, 'sw.js'), sw);
console.log(`Built ${assets.length} assets, revision ${version}. Cloud: ${Boolean(supabaseUrl)}.`);
