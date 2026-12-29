import {preparePublicCatalogProducts} from '@/lib/publicCatalogProducts';
export const USAGE_PACKAGES={
  "city": {
    "title": "Města a obce",
    "rec": [
      "mlzitko-bendy",
      "mlzitko-steblo",
      "linea-avenue",
      "mlzna-brana-gate",
      "mlzny-mrak-2424",
      "ostrev-city"
    ],
    "sets": [
      [
        "Náměstí a pěší trasa",
        [
          "mlzitko-bendy",
          "linea-avenue"
        ],
        "Dvojice typů pro místa zastavení a delší pěší osu."
      ],
      [
        "Vstupní mlhoviště",
        [
          "mlzna-brana-gate",
          "mlzitko-steblo"
        ],
        "Průchozí zóna se samostatným osvěžovacím bodem."
      ]
    ]
  },
  "parks": {
    "title": "Parky a hřiště",
    "rec": [
      "mlzitko-steblo",
      "mlzitko-lizatko",
      "mlzny-mrak-1414",
      "mlzitko-volavka",
      "mlzitko-kruh",
      "mlzitko-bendy"
    ],
    "sets": [
      [
        "Parková cesta",
        [
          "mlzitko-steblo",
          "mlzitko-volavka"
        ],
        "Doplnění stezky a klidové zóny."
      ],
      [
        "Rodinná zóna",
        [
          "mlzitko-lizatko",
          "mlzny-mrak-1414"
        ],
        "Dva odlišné tvary pro pobytový prostor; posouzení okolí a bezpečnosti."
      ]
    ]
  },
  "pools": {
    "title": "Koupaliště a aquaparky",
    "rec": [
      "mlzna-brana-gate",
      "mlzitko-kruh",
      "mlzitko-lizatko",
      "teepee",
      "mlzitko-bendy",
      "linea-mlzitko"
    ],
    "sets": [
      [
        "Vstup a pobyt",
        [
          "mlzna-brana-gate",
          "mlzitko-lizatko"
        ],
        "Návrh mimo rizikové a kluzké plochy."
      ],
      [
        "Letní odpočinek",
        [
          "teepee",
          "mlzitko-bendy"
        ],
        "Výběr podle polohy posezení a přívodu vody."
      ]
    ]
  },
  "transport": {
    "title": "Dopravní uzly a nádraží",
    "rec": [
      "linea-avenue",
      "mlzitko-steblo",
      "mlzitko-bendy",
      "mlzna-brana-gate",
      "mlzitko-kruh"
    ],
    "sets": [
      [
        "Čekání a průchod",
        [
          "linea-avenue",
          "mlzitko-steblo"
        ],
        "Zóny podél pěších tras a místa čekání."
      ],
      [
        "Přednádražní prostor",
        [
          "mlzitko-bendy",
          "mlzna-brana-gate"
        ],
        "Orientace a průchodnost podle pohybu cestujících."
      ]
    ]
  },
  "public": {
    "title": "Veřejné instituce a budovy",
    "rec": [
      "mlzitko-steblo",
      "linea-mlzitko",
      "mlzitko-bendy",
      "mlzna-brana-gate",
      "mlzitko-kvet-4"
    ],
    "sets": [
      [
        "Vstupní nádvoří",
        [
          "mlzna-brana-gate",
          "mlzitko-steblo"
        ],
        "Průchod a klidný pobytový bod."
      ],
      [
        "Předprostor budovy",
        [
          "linea-mlzitko",
          "mlzitko-bendy"
        ],
        "Doplňkové tvary pro samostatné zóny."
      ]
    ]
  },
  "garden": {
    "title": "Zahrady a terasy",
    "rec": [
      "mlzitko-bendy",
      "linea-mlzitko",
      "aura-mlzitko",
      "mlzitko-volavka",
      "mlzitko-steblo",
      "mlzny-mrak-1414"
    ],
    "sets": [
      [
        "Zahradní dvojice",
        [
          "mlzitko-bendy",
          "linea-mlzitko"
        ],
        "Oblouk a štíhlý sloup v jedné kompozici."
      ],
      [
        "Terasa a zeleň",
        [
          "aura-mlzitko",
          "mlzitko-volavka"
        ],
        "Osvěžení posezení a výtvarný prvek v zahradě."
      ]
    ]
  },
  "art": {
    "title": "Autorské instalace",
    "rec": [
      "mlzitko-volavka",
      "mlzitko-kvet-4",
      "mlzitko-mrkev",
      "mlzna-spirála",
      "ostrev-city",
      "mlzitko-kapr"
    ],
    "sets": [
      [
        "Botanický příběh",
        [
          "mlzitko-kvet-4",
          "mlzitko-volavka"
        ],
        "Koncepční návrh dvou organických tvarů."
      ],
      [
        "Místní identita",
        [
          "mlzitko-mrkev",
          "mlzna-spirála"
        ],
        "Příklad výtvarného seskupení, upravitelného podle zadání."
      ]
    ]
  },
  "schools": {
    "title": "Školy a školky",
    "rec": [
      "mlzitko-lizatko",
      "mlzny-mrak-1480",
      "mlzny-mrak-1414",
      "mlzny-mrak-1413",
      "mlzny-mrak-2424",
      "teepee",
      "mlzna-brana-gate",
      "mlzna-brana-steblo"
    ],
    "sets": [
      [
        "Malá školní zahrada",
        [
          "mlzitko-lizatko",
          "mlzny-mrak-1480"
        ],
        "Klidná osvěžovací zóna mimo herní konstrukce, dle odborného posouzení."
      ],
      [
        "Větší venkovní areál",
        [
          "mlzny-mrak-1414",
          "teepee"
        ],
        "Kombinace pobytových bodů s individuálním provozním režimem."
      ],
      [
        "Průchozí zóna",
        [
          "mlzna-brana-gate",
          "mlzitko-lizatko"
        ],
        "Průchod a samostatný bod; kotvení, dohled i bezpečné povrchy podle projektu."
      ]
    ]
  },
  "architects": {
    "title": "Architekti a projektanti",
    "rec": [
      "mlzitko-steblo",
      "linea-mlzitko",
      "Linea-ce",
      "mlzitko-kruh",
      "ostrev-city",
      "mlzna-brana-gate",
      "mlzitko-volavka"
    ],
    "sets": [
      [
        "Lineární kompozice",
        [
          "linea-avenue",
          "mlzitko-steblo"
        ],
        "Modulární osa doplněná organickým prvkem."
      ],
      [
        "Architektonický akcent",
        [
          "mlzitko-kruh",
          "ostrev-city"
        ],
        "Dvě tvarově výrazné možnosti; varianty se ověří v projektu."
      ]
    ]
  },
  "commercial": {
    "title": "Gastro, hotely a komerční provozy",
    "rec": [
      "linea-mlzitko",
      "aura-mlzitko",
      "mlzitko-bendy",
      "mlzitko-steblo",
      "teepee",
      "mlzitko-volavka"
    ],
    "sets": [
      [
        "Terasa a přístup",
        [
          "linea-mlzitko",
          "mlzitko-bendy"
        ],
        "Osvěžení pobytové a přístupové zóny."
      ],
      [
        "Letní gastro",
        [
          "aura-mlzitko",
          "teepee"
        ],
        "Samostatné zóny podle umístění stolů a provozu."
      ]
    ]
  },
  "sports": {
    "title": "Sportoviště a rekreační areály",
    "rec": [
      "mlzna-brana-gate",
      "mlzitko-kruh",
      "linea-avenue",
      "mlzitko-bendy",
      "mlzitko-lizatko",
      "teepee"
    ],
    "sets": [
      [
        "Zóna u sportoviště",
        [
          "mlzna-brana-gate",
          "mlzitko-bendy"
        ],
        "Osvěžení v návaznosti na průchod a odpočinek."
      ],
      [
        "Delší rekreační trasa",
        [
          "linea-avenue",
          "mlzitko-steblo"
        ],
        "Rozmístění podle intenzity pohybu a provozu areálu."
      ]
    ]
  },
  "hotels": {
    "title": "Hotely, resorty a wellness",
    "rec": [
      "aura-mlzitko",
      "mlzitko-volavka",
      "linea-mlzitko",
      "mlzitko-steblo",
      "mlzitko-bendy",
      "Linea-ce"
    ],
    "sets": [
      [
        "Wellness zahrada",
        [
          "aura-mlzitko",
          "mlzitko-volavka"
        ],
        "Osvěžení a vizuální akcent v zeleni."
      ],
      [
        "Hotelový vstup",
        [
          "Linea-ce",
          "mlzitko-steblo"
        ],
        "Architektonické propojení vstupu a venkovního posezení."
      ]
    ]
  },
  "events": {
    "title": "Eventy a festivaly",
    "rec": [
      "teepee",
      "mlzna-brana-gate",
      "mlzna-brana-steblo",
      "mlzitko-kruh",
      "linea-CE-gate",
      "mlzitko-bendy"
    ],
    "sets": [
      [
        "Festivalový vstup",
        [
          "mlzna-brana-gate",
          "teepee"
        ],
        "Vstupní zóna a samostatné osvěžovací místo."
      ],
      [
        "Letní akce",
        [
          "teepee",
          "mlzitko-kruh"
        ],
        "Varianty podle možnosti kotvení, vody a dočasného provozu."
      ]
    ]
  }
};
export function usageKey(title=''){let t=String(title).toLocaleLowerCase('cs');if(/škol|dětsk/.test(t))return 'schools';if(/architekt|projektant/.test(t))return 'architects';if(/gastro|komerč/.test(t))return 'commercial';if(/hotel|resort|wellness/.test(t))return 'hotels';if(/event|festival/.test(t))return 'events';if(/sport|rekreační/.test(t))return 'sports';if(/doprav|nádraž/.test(t))return 'transport';if(/instituce|budov/.test(t))return 'public';if(/koupali|aquapark/.test(t))return 'pools';if(/autorsk|umělec/.test(t))return 'art';if(/zahrad|teras|reziden/.test(t))return 'garden';if(/park|hřišt/.test(t))return 'parks';return 'city';}
export function selectUsageProducts(rows,key){let all=preparePublicCatalogProducts(rows||[]);let ids=USAGE_PACKAGES[key]?.rec||[];return ids.map(slug=>all.find(p=>p.slug===slug)).filter(Boolean);}
