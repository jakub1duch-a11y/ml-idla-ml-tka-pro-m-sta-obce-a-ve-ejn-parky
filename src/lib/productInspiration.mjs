import { approvedSmallMotion } from './approvedFamilyMotion.js';
import { APPROVED_INSPIRATION } from './productInspirationCatalog.mjs';
export const ENVIRONMENT_LABELS = {
  rezidencni_zahrada:'zahrada', maly_mestsky_park:'menší městský park', mestsky_park:'městský park',
  namesti:'náměstí', promenada:'promenáda', skola_skolka:'školní zahrada', sportoviste:'sportoviště',
  hriste:'hřiště', gastro_terasa:'terasa', hotel_wellness:'hotel a wellness', koupaliste:'koupaliště',
  event:'venkovní akce', custom:'návrh prostoru'
};
// Only exact public media still present and independently approved in admin.
export function getProductInspirations(slug, mediaFiles) {
  const available = new Map((mediaFiles || []).filter(r => r?.product_slug === slug && r?.file_url).map(r => [r.file_url,r]));
  const exact = APPROVED_INSPIRATION.filter(r => r.slug === slug && available.has(r.url));
<<<<<<< HEAD
  const images = exact.filter(r=>r.kind==='image');
  // Use the reviewed single LINEA park proposal first, not an arbitrary older scene.
  if(slug==='linea-mlzitko') images.sort((a,b)=>Number(b.url.includes('338049a24_generated_image.png'))-Number(a.url.includes('338049a24_generated_image.png')));
=======
  const rank = r=>{const m=available.get(r.url)||{};const w=Number(m.width||m.image_width||0),h=Number(m.height||m.image_height||0);return {quality:w>=1920&&h>=1080&&w/h>1.68?2:w>=1200&&h>=720?1:0,date:Date.parse(m.updated_date||m.created_date||'')||0};};
  const images = exact.filter(r=>r.kind==='image').sort((a,b)=>{const x=rank(a),y=rank(b);return y.quality-x.quality||y.date-x.date;});
>>>>>>> e24403582900f5e4c65d12b95c91989e835b178e
  const seen = new Set();
  const first = images.filter(r=>{if(seen.has(r.environment))return false; seen.add(r.environment);return true;});
  const ordered = [...first, ...images.filter(r=>!first.includes(r))];
  const video = exact.filter(r=>r.kind==='video').map(r=>{
    const checked=approvedSmallMotion(slug,r.url);
    const poster=checked&&images.some(x=>x.url===checked.poster)?checked.poster:r.poster||images.find(x=>x.environment===r.environment)?.url||images[0]?.url;
    return {...r,...checked,poster};
  });
  return [...ordered.slice(0,1), ...video, ...ordered.slice(1)];
}
