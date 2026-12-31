// Recommended browsing only; never imply compatibility, identical variant or approval for use.
const COMMON=['mlzitko-bendy','mlzitko-steblo','mlzny-mrak-1414','teepee','mlzitko-kruh'];
const GROUPS=[
 ['mlzny-mrak-1414','mlzny-mrak-1413','mlzny-mrak-1480','mlzny-mrak-2424'],
 ['mlzitko-bendy','bendy-radius-s','bendy-radius-m','bendy-radius-l','mlzitko-bendy-field'],
 ['linea-mlzitko','Linea-ce','linea-avenue','linea-CE-gate'],
 ['mlzitko-steblo','bendy-alej','bendy-back-to-back','mlzitko-2-stebla','mlzna-brana-steblo'],
 ['mlzitko-kruh','mlzna-brana-gate','mlzna-brana-steblo','linea-CE-gate'],
 ['mlzitko-mrkev','mlzitko-kvet-4','mlzitko-kapr','mlzitko-lizatko'],
 ['y-armist-tr60','y-armist-j70','ostrev-city','mlzitko-volavka']
];
export function relatedProductSlugs(slug){
 const group=GROUPS.find(rows=>rows.includes(slug))||[];
 return [...new Set([...group,...COMMON])].filter(item=>item!==slug).slice(0,4);
}
