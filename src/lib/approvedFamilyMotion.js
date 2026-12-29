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

// Smaller approved editorial motion: inspected native 720×1280 frames, family only.
// Its matching public park proposal is used as the static illustration, not a SKU proof.
const SMALL_MOTION=Object.freeze({
  'https://media.base44.com/videos/public/6a3ee88c10959cd3588c4d68/e0b2c8021_video_6ad2c825f10149d511fb9537.mp4':Object.freeze({
    slug:'teepee',width:720,height:1280,smallCardMotion:true,
    poster:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/217cded3e_generated_image.png',
    label:'TEEPEE · ilustrační vizualizace, konfigurace dle technických údajů',
  }),
});
export function approvedSmallMotion(slug,url) {
  const item=SMALL_MOTION[url];
  return item?.slug===slug?{...item,mobileVideo:url}:null;
}
export function canPlayEditorialMotion(item,wide) {
  const nativeWide=item?.width>=1920&&item?.height>=1080&&Math.abs(item.width/item.height-16/9)<.02;
  return Boolean(item?.kind==='video'&&(wide?(nativeWide||item.smallCardMotion):item.mobileVideo));
}
