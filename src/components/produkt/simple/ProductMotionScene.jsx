import React from 'react';
import ScrollFilmStage from '@/components/motion/ScrollFilmStage';

// The scene is photographic and uses only existing reviewed images of this exact model.
// Do not substitute neighbouring MRAK catalogue variants or call this a 3D model.
const MRAK1414=[
 {id:'mrak1414-sun',portrait:true,poster:'/media/reference-stills/r02/mrak-related-2.webp',kicker:'MRAK 1414 · zahradní realizace',title:'Křivka mezi stromy.',text:'Pohled do zeleně ukazuje charakter skutečného nerezového tvaru a jeho vztah k zahradnímu prostoru.',alt:'MRAK 1414 v zeleni a slunečním světle'},
 {id:'mrak1414-mist',portrait:true,poster:'/media/reference-stills/r02/mrak-related-3.webp',kicker:'MRAK 1414 · skutečná mlha',title:'Mlha a letní světlo.',text:'Záběr ukazuje mlhu v místních podmínkách. Nejde o měření výkonu ani makro trysky.',alt:'Dokumentární záběr mlhy v okolí MRAK 1414'}
];
export default function ProductMotionScene({product}){
 if(product.slug!=='mlzny-mrak-1414')return null;
 return <ScrollFilmStage chapters={MRAK1414} title="Zahradní příběh · fotografická prezentace" id="mrak-1414-photo-story"/>;
}
