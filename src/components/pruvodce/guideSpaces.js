import { Building2, Trees, Trophy, GraduationCap, UtensilsCrossed, PartyPopper } from 'lucide-react';

// Typy prostoru průvodce — klíče odpovídají SPACE_RECOMMENDATIONS v katalogu.
export const GUIDE_SPACES = [
  { value: 'city', icon: Building2, title: 'Město nebo obec', text: 'Náměstí, park, promenáda, pěší zóna' },
  { value: 'garden', icon: Trees, title: 'Zahrada nebo terasa', text: 'Soukromá zahrada, terasa, bazén' },
  { value: 'school', icon: GraduationCap, title: 'Škola, školka, hřiště', text: 'Školní zahrada a pobytové zóny dětí' },
  { value: 'sport', icon: Trophy, title: 'Sportoviště', text: 'Hřiště, tribuny, areály a koupaliště' },
  { value: 'gastro', icon: UtensilsCrossed, title: 'Restaurace nebo hotel', text: 'Zahrádka, terasa, wellness, resort' },
  { value: 'event', icon: PartyPopper, title: 'Akce a festival', text: 'Slavnosti, letní akce, dočasná instalace' },
];