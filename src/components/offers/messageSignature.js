export const MESSAGE_SIGNATURE = `S pozdravem,

Ing. Radek Meduna
Technická řešení na míru vašim projektům
meduna@holmtec.cz · +420 774 700 390
https://www.holmtec.cz/ · https://www.mlzidla.cz/
HolmTec, s.r.o. | Horní Staré Město 698 | 541 02 Trutnov | Czech Republic`;

export const withSignature = (text = '') => text.includes('Ing. Radek Meduna')
  ? text.trim()
  : `${text.trim()}\n\n${MESSAGE_SIGNATURE}`.trim();