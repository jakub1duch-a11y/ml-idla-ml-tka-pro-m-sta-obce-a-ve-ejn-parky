// User-entered advisor text never belongs in a URL or persistent browser storage.
let pending = null;
export function prepareInquiryDraft(product, message) {
  pending = { product: String(product).trim().slice(0,200), message: String(message).slice(0,8000), expiresAt: Date.now()+30000 };
}
export function peekInquiryDraft() {
  if (!pending || Date.now()>pending.expiresAt) { pending=null; return null; }
  return { product:pending.product, message:pending.message };
}
export function clearInquiryDraft() { pending=null; }
export function buildSpatialInquiryQuery(product, title, count) {
  return new URLSearchParams({produkt:product,sestava:'1',pocet:String(count),rozmisteni:title}).toString();
}
export function operatingInquiryDescription(params) {
  const mode=params.get('rezim');
  const label={continuous:'Souvislé mlžení',interval:'Intervalové mlžení',sessions:'Počet spuštění'}[mode];
  if (!['continuous','interval','sessions'].includes(mode)) return '';
  const bounded=(key,min,max)=>{
    const raw=params.get(key);
    if (!raw || !/^\d+(?:\.\d+)?$/.test(raw)) return '';
    const n=Number(raw);return n>=min&&n<=max?String(n):'';
  };
  const hours=bounded('doba_h',.5,24), on=bounded('mlzeni_min',1,240), pause=bounded('pauza_min',0,240), sessions=bounded('pocet_spusteni',1,200);
  const range=params.get('spotreba_model_l')?.match(/^(\d{1,9})-(\d{1,9})$/);
  return ['Požadovaný provoz (orientační údaje z kalkulátoru, nikoli garantované hodnoty):',
    'Režim: '+label,
    hours?'Doba akce: '+hours+' h':'',
    mode!=='continuous'&&on?'Mlžení v cyklu: '+on+' min':'',
    mode==='interval'&&pause?'Pauza: '+pause+' min':'',
    mode==='sessions'&&sessions?'Počet spuštění: '+sessions:'',
    range&&Number(range[1])<=Number(range[2])?'Modelová spotřeba: '+range[1]+'–'+range[2]+' l':'',
  ].filter(Boolean).join('\n');
}
