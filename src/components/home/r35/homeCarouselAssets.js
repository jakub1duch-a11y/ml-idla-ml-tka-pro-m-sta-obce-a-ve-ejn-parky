// Reviewed family-level media; no claim that an atmospheric image proves variant dimensions.
// New images supplied by Jakub 29.12.2026 and cleared for use. Catalogue data remains authoritative.
const IMG='https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/';
const scene=(filename,width,height,origin='Návrhová vizualizace')=>({src:IMG+filename,width,height,kind:'proposal',origin});
const fromExisting=(src,width,height,kind,origin)=>({src,width,height,kind,origin});
const S={
 bendyTall:scene('6db86f271e29b1da7d773cd015db5bf4_RAW_04_IG_REELS_BENDY_Namesti_9x16_clean.jpg',756,1344),
 bendyWide:scene('e505532e0711e76a1231cc617f1f6f17_02_WEB_HERO_BENDY_Namesti_1920x1080_R03_NAVRH__1_.png',1920,1080),
 gateTall:scene('e6831bc6a09a7dbb31f80ab78a0b3125_MLZIDLA_HERO_01_GATE_TUBE_U_Promenada_Mobil_9x16_1080p_R01_VIZUALIZACE_POSTER.jpg',1080,1920),
 lineaWide:scene('2bf0ef8aafd42cf07e13c62224c7c19f_NB3_04_LINEA_TR_Park_Zahrada_Hero_16x9_R01_VIZUALIZACE.jpg',1344,756),
 stebloWide:scene('c3218171932027d7246c636a027cbb3f_05_WEB_HERO_STEBLO_Promenada_1920x1080_R03_NAVRH.jpg',1920,1080),
 teepeeWide:scene('1a4082776ad6924f932133e798d9ebda_04_WEB_HERO_TEEPEE_Namesti_1920x1080_R03_NAVRH.png',1920,1080),
 teepeeGarden:scene('13c2719d7_generated_image.png',1024,1024),
 mrakPark:scene('16e95cac2_generated_image.png',1024,1024),
 mrakParkAlt:scene('0831b2659_generated_image.png',1024,1024),
 lineaPark:scene('c84f50637_generated_image.png',1024,1024),
 lineaParkAlt:scene('338049a24_generated_image.png',1024,1024),
 kruhPark:scene('767ccaa2f_generated_image.png',1024,1024),
 kruhParkAlt:scene('2ebf5fe35_generated_image.png',1024,1024),
 auraGarden:scene('500ad4ec8_generated_image.png',1024,1024),
 auraGardenAlt:scene('1827cf284_generated_image.png',1024,1024),
 lizatkoPark:scene('1ba0e89f1_generated_image.png',1024,1024),
};
const P={
 'BENDY':{portrait:S.bendyTall,wide:S.bendyWide,shots:[]},
 'STÉBLO':{wide:S.stebloWide,shots:[]},
 'TEEPEE':{wide:S.teepeeWide,shots:[S.teepeeGarden]},
 'MRAK':{portrait:S.mrakPark,shots:[S.mrakParkAlt]},
 'LINEA':{portrait:S.lineaPark,wide:S.lineaWide,shots:[S.lineaParkAlt]},
 'KRUH':{portrait:S.kruhPark,shots:[S.kruhParkAlt]},
 'GATE':{portrait:S.gateTall,shots:[]},
 'AURA':{portrait:S.auraGarden,shots:[S.auraGardenAlt]},
 'LÍZÁTKO':{portrait:S.lizatkoPark,shots:[]},
};
export function chooseCarouselMedia(product,media,desktop,active){
 const entry=P[product.name];
 if(!entry)return {...media,alternates:[]};
 const wide=desktop&&active&&Boolean(entry.wide || (media.width/media.height>1.5));
 const primary=wide?(entry.wide||media):(entry.portrait||media);
 const original=fromExisting(media.src,media.width,media.height,media.kind,media.origin);
 const isCompatible=photo=>wide ? photo.width/photo.height>=1.3 : photo.width/photo.height<=1.35;
 const alternates=[...(entry.shots||[]),original,wide?entry.wide:entry.portrait]
   .filter(photo=>photo?.src&&photo.src!==primary.src&&isCompatible(photo))
   .filter((photo,i,all)=>all.findIndex(p=>p.src===photo.src)===i);
 // Borrow only the same-product, already reviewed fallback and the native film originally mapped.
 return {...media,...primary,fallback:primary.src===media.src?media.fallback:original,alternates};
}
