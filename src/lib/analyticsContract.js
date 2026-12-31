// R26. Analytics must never count previews, private routes or unconfirmed writes.
const HOSTS = new Set(['mlzidla.cz', 'www.mlzidla.cz']);
const PRIVATE_ROUTE = /^\/(?:admin(?:[-\/]|$)|portal(?:[-\/]|$)|oauth(?:[-\/]|$)|auth(?:[-\/]|$)|login(?:[-\/]|$)|reset(?:[-\/]|$)|account(?:[-\/]|$)|klient-prihlaseni(?:\/|$)|klientsky-portal(?:\/|$)|forgot-password(?:\/|$)|register(?:\/|$)|(?:obrazove-nabidky|obchodni-nabidky|search-analytics|vyvoj-systemu|muj-projekt|connect)(?:\/|$))/i;
const CAMPAIGN = /^(?:utm_(?:source|medium|campaign|id|term|content)|gclid|dclid|gbraid|wbraid|fbclid)$/i;
const ROUTE_KEYS = new Set(['produkt','reseni','model','pouziti','varianta','sestava','pocet','roztec','rozmisteni','prostor','delka','sirka','supla','voda','kotveni','trysky_na_kus','trysky_celkem','prutok_l_h_tryska','cena_vody_m3','zdroj','page','category','tema','topic']);
const SAFE_VALUE = /^[a-z0-9._~-]{1,150}$/i;
export function publicAnalyticsUrl(href) {
  try {
    const url = new URL(href);
    if (url.protocol !== 'https:' || !HOSTS.has(url.hostname) || PRIVATE_ROUTE.test(url.pathname) || url.username || url.password) return null;
    // Meta can observe the real address; refuse unknown/free-text query values instead of just masking them.
    for (const [k,v] of url.searchParams) {
      if (!(CAMPAIGN.test(k) || ROUTE_KEYS.has(k.toLowerCase())) || (v && (!SAFE_VALUE.test(v) || (/(?:^|\D)\d{7,15}(?:\D|$)/.test(v) && !/^(?:gclid|dclid|gbraid|wbraid|fbclid)$/i.test(k))))) return null;
    }
    const clean = new URL(url.origin + url.pathname);
    for (const [k,v] of url.searchParams) if (CAMPAIGN.test(k) && v) clean.searchParams.set(k,v);
    return {href:clean.href,path:clean.pathname,origin:clean.origin};
  } catch { return null; }
}
export function hasPublicAnalyticsConsent(storage, href) {
  try { return storage?.getItem('cookie_consent') === 'accepted' && !!publicAnalyticsUrl(href); }
  catch { return false; }
}
export function validLeadId(value) {
  const id = String(value ?? '').trim();
  return /^(?:[a-f0-9]{24}|[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12})$/i.test(id) ? id.toLowerCase() : '';
}
// Same browser, document/reload; a backend/GA4 comparison remains necessary for cross-device and delivery failures.
export function createLeadTracker({canTrack,emit,sendAds,storage,now=Date.now,prefix='mlz-analytics-lead:v1:'}) {
  const pending=new Set(), sent=new Map(), ttl=24*60*60*1000;
  return async function track({id,properties,score=0}) {
    const key=validLeadId(id);
    if (!key || !canTrack() || pending.has(key)) return false;
    const time=now();
    for(const [k,v] of sent) if(time-v>=ttl) sent.delete(k);
    if(sent.has(key)) return false;
    try{const prior=Number(storage?.()?.getItem(prefix+key)||0);if(prior>0&&time-prior<ttl)return false;}catch{}
    pending.add(key);
    try {
      if(!canTrack())return false;
      const delivered=await emit('generate_lead',{...properties,lead_score:score,lead_id:key});
      if(!delivered)return false;
      sent.set(key,time);
      if(canTrack()){
        try{const st=storage?.(); if(st){for(let i=st.length-1;i>=0;i--){const k=st.key(i);if(k?.startsWith(prefix)&&time-Number(st.getItem(k)||0)>=ttl)st.removeItem(k);}st.setItem(prefix+key,String(time));}}catch{}
        if(score>=75) { try { sendAds({transactionId:key,value:1}); } catch {} }
      }
      return true;
    } finally {pending.delete(key);}
  };
}
