// Canonical, already reviewed and publicly hosted proposal media shared with home.
// No subtype or SKU is inferred from the video; catalogue parameters remain authoritative.
import { PROPOSAL_CHAPTERS } from '../components/home/r35/homeHeroChapters.js';
const APPROVED_FAMILY_IDS=Object.freeze({
  'ostrev-city':'ostrev',
  'mlzna-brana-gate':'gate',
});
const TITLE=Object.freeze({
  ostrev:'OSTŘEV · ilustrační vizualizace v parku',
  gate:'GATE TUBE U · ilustrační vizualizace průchodu',
});
export function approvedFamilyMotion(slug, desktop=true) {
  const id=APPROVED_FAMILY_IDS[slug];
  const chapter=PROPOSAL_CHAPTERS.find(c=>c.id===id);
  if(!chapter)return null;
  const source=desktop?chapter.wide:chapter.tall||chapter.wide;
  if(!source?.video||!source?.poster||!source.width||!source.height)return null;
  return {...source,title:TITLE[id]+' · konfigurace dle technických údajů',kind:'proposal',familyOnly:true};
}
export function familyMotionFrame(item) {
  if(!item?.width||!item?.height)return 'wide';
  return item.height>item.width?'portrait':'wide';
}
