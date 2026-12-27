import React from 'react';
import { InspirationGallery } from '@/components/produkt/simple/ProductInspirationGallery';
const root='/media/smart/';
const entries=[
 {url:root+'smart-control-system.webp',kind:'image',label:'Sestava chytrého řízení'},
 {url:root+'mlzidla-cabinet-open-close-poster.webp',motionImage:root+'mlzidla-cabinet-open-close.gif',kind:'image',label:'Rozvodový box'},
 {url:root+'mlzidla-supla-phone-v4-poster.webp',motionImage:root+'mlzidla-supla-phone-v4.gif',kind:'image',label:'Ovládání v mobilu'},
 {url:root+'mlzidla-valves-zones-poster.webp',motionImage:root+'mlzidla-valves-zones.gif',kind:'image',label:'Ventily a zóny'},
 {url:root+'mlzidla-filter-focus-poster.webp',motionImage:root+'mlzidla-filter-focus.gif',kind:'image',label:'Filtrace'},
];
export default function SmartInspirationGallery(){
 return <InspirationGallery entries={entries} name="Chytré ovládání" title="Inspirace pro chytré ovládání" intro="Ilustrační pohledy na řízení, rozvod vody a nastavení jednotlivých zón." />;
}
