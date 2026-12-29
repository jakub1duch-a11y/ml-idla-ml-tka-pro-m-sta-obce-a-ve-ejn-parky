import React from 'react';
import {InspirationGallery} from '@/components/produkt/simple/ProductInspirationGallery';
import {SPACE_SLIDES} from '@/components/home/r35/homeFilmData';
import {JICIN_WIDE,TEEPEE_WIDE,GARDEN_WIDE} from '@/lib/verifiedProductMotion';
const entries=[
 {kind:'image',url:JICIN_WIDE.poster,href:'/produkt/mlzitko-bendy',label:'BENDY · Jičín'},
 {kind:'image',url:TEEPEE_WIDE.poster,href:'/produkt/teepee',label:'TÝPÍ · Nové Město na Moravě'},
 {kind:'image',url:GARDEN_WIDE.poster,href:'/produkt/linea-mlzitko',label:'BENDY + LINEA · zahrada'},
 {kind:'image',url:'https://media.base44.com/images/public/6a3ee88c10959cd3588c4d68/2b28c3e80a4798de4a314116fe1ad8db_MLZ_LIZATKO_Park_Promenada_FHD_R042_NAVRH.webp',href:'/produkt/mlzitko-lizatko',label:'LÍZÁTKO · návrh pro parkovou promenádu'},
 ...SPACE_SLIDES.filter(x=>!x.real).map(s=>({kind:'image',url:s.poster,href:s.to,label:s.title}))
];
export default function HomeSpaceReel(){return <InspirationGallery entries={entries} name="MLŽIDLA.cz" title="Galerie venkovních prostorů" intro="Skutečné realizace a návrhové inspirace pro města, parky, školy i zahrady."/>}
