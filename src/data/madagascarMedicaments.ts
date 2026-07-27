export interface MadagascarMedicament {
  codeProduit: string;
  nomCommercial: string;
  dci: string;
  presentation: string;
  fabriquant: string;
  laboratoire: string;
  cisEquiv?: string; // Matching French CIS code for official RCP/Notice lookup when available
  hasRcp?: boolean; // Set to false for traditional/phytotherapy/essential oils/herbal items without ANSM RCP
}

export const MADAGASCAR_DATABASE: MadagascarMedicament[] = [
  // Local & Traditional Registered Products (IMRA, Pharmalagasy, Vaniala, Homeopharma)
  {
    codeProduit: "40367",
    nomCommercial: "CovidOrganics (CVO), Tambavy, soluté en flacon de 33cl",
    dci: "Artemisia annua + Autres Plantes médicinales malagasy",
    presentation: "soluté en flacon de 33cl",
    fabriquant: "IMRA",
    laboratoire: "IMRA - MADAGASCAR",
    cisEquiv: "69309629" // Paracétamol/Antipyrétique reference for symptom lookup
  },
  {
    codeProduit: "40368",
    nomCommercial: "CovidOrganics (CVO), Tambavy, soluté en flacon de 1 litre",
    dci: "Artemisia annua + Autres Plantes médicinales malagasy",
    presentation: "soluté en flacon de 1 litre",
    fabriquant: "IMRA",
    laboratoire: "IMRA - MADAGASCAR"
  },
  {
    codeProduit: "40369",
    nomCommercial: "CovidOrganics (CVO), Tambavy, infusette de 1.5g",
    dci: "Artemisia annua + Autres Plantes médicinales malagasy",
    presentation: "infusette de 1.5g, boîte de 14",
    fabriquant: "IMRA",
    laboratoire: "IMRA - MADAGASCAR"
  },
  {
    codeProduit: "40370",
    nomCommercial: "CovidOrganics (CVO), Tambavy, poudre en sachet de 16,5g",
    dci: "Artemisia annua + Autres Plantes médicinales malagasy",
    presentation: "poudre en sachet de 16,5g",
    fabriquant: "IMRA",
    laboratoire: "IMRA - MADAGASCAR"
  },
  {
    codeProduit: "40404",
    nomCommercial: "CVO PLUS PRÉVENTIF GELULE BTE (45 GELU)",
    dci: "EXTRAIT D’ARTEMISIA ANNUA A 100 MG D’ARTEMISININE + FLAVONOÏDES ET EXTRAITS TERPENIQUES + HUILE ESSENTIELLE RAVINTSARA A 7,2MG",
    presentation: "gélule, boîte de 45 gélules",
    fabriquant: "PHARMALAGASY",
    laboratoire: "CNARP / PHARMALAGASY"
  },
  {
    codeProduit: "40640",
    nomCommercial: "CVO PLUS CURATIF GELULE 150 MG/7,1 MG BTE (45)",
    dci: "EXTRAIT D’ARTEMISIA ANNUA A 150 MG D’ARTEMISININE + FLAVONOÏDES ET D’EXTRAITS TERPENIQUES + HUILE ESSENTIELLE DE RAVINTSARA",
    presentation: "boîte de 45 gélules",
    fabriquant: "PHARMALAGASY",
    laboratoire: "CNARP / PHARMALAGASY"
  },
  {
    codeProduit: "39208",
    nomCommercial: "ODY VATO INF BTE (45 SACH X 5G)",
    dci: "HYLOCEREUS TRIGONUS + ALOES MACROCLADA",
    presentation: "infusette, boîte de 45 infusettes de 5g",
    fabriquant: "INSTITUT MALGACHE DE RECHERCHES APPLIQUEES (IMRA)",
    laboratoire: "IMRA - MADAGASCAR"
  },
  {
    codeProduit: "39212",
    nomCommercial: "TSIMENA PDRE INF BTE (6 SACH X 5G)",
    dci: "EUPHORBIA HIRTA + MOLLUGO NUDICAULIS + FICUS TRICHOPODA + VERNONIA PECTORALIS + BRANCHYLAINA RAMIFOLA + CINNAMOMUM CAMPHORA",
    presentation: "poudre pour infusion, boîte de 6 infusettes de 5g",
    fabriquant: "INSTITUT MALGACHE DE RECHERCHES APPLIQUEES (IMRA)",
    laboratoire: "IMRA - MADAGASCAR"
  },
  {
    codeProduit: "39215",
    nomCommercial: "FANAZAVA INF BTE (7 INF X 5G)",
    dci: "APHLOIA THEAFORMIS + CASSIA OCCIDENTALIS + PHYSALIS PERUVIANA + EULESINE INDICA",
    presentation: "infusette, boîtes de 7 infusettes de 5g",
    fabriquant: "INSTITUT MALGACHE DE RECHERCHES APPLIQUEES (IMRA)",
    laboratoire: "IMRA - MADAGASCAR"
  },
  {
    codeProduit: "40672",
    nomCommercial: "ODY FERY MEVA POM BTE (1 TBE X 35G)",
    dci: "EXTRAIT HYDRO-ALCOOLIQUE DE CENTELLA ASIATICA + POUDRE STANDARDISE DE CENTELLA ASIATICA + ESSENCE DE RAVENSARA",
    presentation: "pommade, boîte de 1 tube de 35 g",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR"
  },
  {
    codeProduit: "40673",
    nomCommercial: "ATA ARO TSIMOKA ARETINA PDRE DE PLANTE BTE(8SACH X 10G)",
    dci: "EUPHORBIA HIRTA + CINCHONA OFFICINALIS + APHLOIA THEIFORMIS + CINNAMOMUM CAMPHORA",
    presentation: "poudre de plante, boîte de 8 sachets de 10 g",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR"
  },
  {
    codeProduit: "40677",
    nomCommercial: "MADETUSSYL SP FL(125ML ; 250ML)",
    dci: "TEINTURE DE DROSERA + TEINTURE DE MOLLUGO NUDICAULIS + TEINTURE D’EUPHORBIA HIRTA + ESSENCE D’EUCALYPTUS + ESSENCE DE RAVINTSARA AROMATICA",
    presentation: "sirop, flacon de 125ml et 250ml",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR"
  },
  {
    codeProduit: "35575",
    nomCommercial: "HOMEO SERY CP BTE (60)",
    dci: "ACONITUM NAPPELUS + ALLIUM CEPA + BELLADONA + BRYONIA ALBA",
    presentation: "comprimé, flacon de 60",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA"
  },
  {
    codeProduit: "35576",
    nomCommercial: "HOMEO GODRO CP BTE (60)",
    dci: "PHOSPHORICUM ACIDUM + APIS MELLIFICA + COLCHICUM AUTOMNALE + LYCOPODIUM CLAVATUM",
    presentation: "comprimé, flacon de 60",
    fabriquant: "HOMEOPHARMA (Manjakandriana)",
    laboratoire: "LABORATOIRES HOMEOPHARMA"
  },
  {
    codeProduit: "35577",
    nomCommercial: "HOMEO KIBO CP BTE (60)",
    dci: "ALOE + NUX VOMICA + PODOPHYLLUM PELTATUM + VERATRUM ALBUM",
    presentation: "comprimé, flacon de 60",
    fabriquant: "HOMEOPHARMA (Manjakandriana)",
    laboratoire: "LABORATOIRES HOMEOPHARMA"
  },
  {
    codeProduit: "35578",
    nomCommercial: "HOMEO KOHAKA CP BTE (60)",
    dci: "CUPRUM METALLICUM + DROSERA ROTENDIFOLIA + IPECA + RUMEX",
    presentation: "comprimé, flacon de 60",
    fabriquant: "HOMEOPHARMA (Manjakandriana)",
    laboratoire: "LABORATOIRES HOMEOPHARMA"
  },
  {
    codeProduit: "36396",
    nomCommercial: "BAUME RAVINTSARA TBE (15G)",
    dci: "H.E CINNAMOMUM CAMPHORA",
    presentation: "baume, tube de 15g",
    fabriquant: "HOMEOPHARMA (Manjakandriana)",
    laboratoire: "LABORATOIRES HOMEOPHARMA"
  },
  {
    codeProduit: "40624",
    nomCommercial: "P-VITAMINE C 500 & ZINC CP CROQ BTE (3 X 10)",
    dci: "ACIDE ASCORBIQUE + ZINC ELEMENT",
    presentation: "comprimés à croquer, boîte de 3 strips de 10",
    fabriquant: "PHARMALAGASY",
    laboratoire: "PHARMALAGASY"
  },
  {
    codeProduit: "41984",
    nomCommercial: "COMPRIMES DE PARACETAMOL 500MG CP BTE(10 X 10)",
    dci: "PARACETAMOL",
    presentation: "Comprimé, boîte de 10 blisters de 10",
    fabriquant: "KESAR PHARMA PVT. LTD.",
    laboratoire: "PHARMALAGASY",
    cisEquiv: "63368332"
  },

  // Essential Analgesics & Antipyretics registered in Madagascar
  {
    codeProduit: "3054",
    nomCommercial: "DOLIPRANE® 100MG PPSB BTE(12SACH) OPELLA HEALTHCARE",
    dci: "PARACETAMOL",
    presentation: "sachet poudre pour solution buvable (12)",
    fabriquant: "OPELLA HEALTHCARE INTERNATIONAL SAS",
    laboratoire: "OPELLA HEALTHCARE France SAS 157",
    cisEquiv: "69309629"
  },
  {
    codeProduit: "3055",
    nomCommercial: "DOLIPRANE® 150MG PPSB BTE(12SACH)",
    dci: "PARACETAMOL",
    presentation: "sachet poudre pour solution buvable (12)",
    fabriquant: "OPELLA HEALTHCARE INTERNATIONAL SAS",
    laboratoire: "OPELLA HEALTHCARE France SAS",
    cisEquiv: "69309629"
  },
  {
    codeProduit: "3057",
    nomCommercial: "DOLIPRANE® 300MG PPSB BTE(12SACH)",
    dci: "PARACETAMOL",
    presentation: "sachet poudre pour solution buvable (12)",
    fabriquant: "OPELLA HEALTHCARE INTERNATIONAL SAS",
    laboratoire: "OPELLA HEALTHCARE France SAS",
    cisEquiv: "69309629"
  },
  {
    codeProduit: "35165",
    nomCommercial: "DOLIPRANE® 1000MG SUPPO BTE(2 X 4)",
    dci: "PARACETAMOL",
    presentation: "suppositoire 1g (8)",
    fabriquant: "OPELLA HEALTHCARE INTERNATIONAL SAS",
    laboratoire: "OPELLA HEALTHCARE France SAS",
    cisEquiv: "60234100"
  },
  {
    codeProduit: "35166",
    nomCommercial: "DOLIPRANE® 500MG PPSB BTE(12SACH)",
    dci: "PARACETAMOL",
    presentation: "poudre en sachet 500mg (12)",
    fabriquant: "OPELLA HEALTHCARE INTERNATIONAL SAS",
    laboratoire: "OPELLA HEALTHCARE France SAS",
    cisEquiv: "63368332"
  },
  {
    codeProduit: "35172",
    nomCommercial: "DOLIPRANE 1000MG CP EFF BTE(1FL X 8)",
    dci: "PARACETAMOL",
    presentation: "comprimé effervescent 1000mg (tube 8)",
    fabriquant: "NATTERMANN & CIE GmbH",
    laboratoire: "SANOFI WINTHROP INDUSTRIE",
    cisEquiv: "60234100"
  },
  {
    codeProduit: "37445",
    nomCommercial: "DOLIPRANE® 2,4% SUSP BUV BTE(1FL X 100ML)",
    dci: "PARACETAMOL",
    presentation: "Suspension buvable, boîte de 1 flacon de 100ml avec pipette doseuse",
    fabriquant: "NATTERMANN & CIE GmbH",
    laboratoire: "SANOFI-AVENTIS s.r.o",
    cisEquiv: "69309629"
  },
  {
    codeProduit: "39494",
    nomCommercial: "DOLIPRANE® 1000MG CP BTE(2 X 4)",
    dci: "PARACETAMOL",
    presentation: "comprimé, Boîte de 2x4",
    fabriquant: "OPELLA HEALTHCARE INTERNATIONAL SAS",
    laboratoire: "OPELLA HEALTHCARE France SAS",
    cisEquiv: "60234100"
  },
  {
    codeProduit: "39957",
    nomCommercial: "DOLIPRANECAPS® 1000MG GELU BTE(1 X 8)",
    dci: "PARACETAMOL",
    presentation: "gélule, boîte de 1 blister de 8",
    fabriquant: "OPELLA HEALTHCARE INTERNATIONAL SAS",
    laboratoire: "OPELLA HEALTHCARE France SAS",
    cisEquiv: "69309629"
  },
  {
    codeProduit: "545",
    nomCommercial: "EFFERALGAN 500mg GELU(2x8) UPSA SAS",
    dci: "PARACETAMOL",
    presentation: "gélule 500mg boîte de 2x8",
    fabriquant: "UPSA (Agen)",
    laboratoire: "UPSA SAS",
    cisEquiv: "63368332"
  },
  {
    codeProduit: "546",
    nomCommercial: "EFFERALGAN CODEINE 500MG/30MG CP PELL(2x8)",
    dci: "PARACETAMOL + phosphate de codéine hémihydraté",
    presentation: "comprimé pelliculé, boîte de 2x8",
    fabriquant: "UPSA (Agen)",
    laboratoire: "UPSA SAS",
    cisEquiv: "69309629"
  },
  {
    codeProduit: "714",
    nomCommercial: "EFFERALGAN® 500 CP EFF SEC(16,40)",
    dci: "PARACETAMOL",
    presentation: "comprimé effervescent sécable 500mg",
    fabriquant: "UPSA (Le Passage)",
    laboratoire: "UPSA SAS",
    cisEquiv: "63368332"
  },
  {
    codeProduit: "34095",
    nomCommercial: "EFFERALGAN 1G CP EFF(8) UPSA SAS",
    dci: "PARACETAMOL",
    presentation: "comprimé effervescent (8)",
    fabriquant: "UPSA (Le Passage)",
    laboratoire: "UPSA SAS",
    cisEquiv: "60234100"
  },
  {
    codeProduit: "40035",
    nomCommercial: "EFFERALGAN® 1G CP PELL BTE(1 X 8)",
    dci: "PARACETAMOL",
    presentation: "Comprimé pelliculé, boîte de 1 blister de 8",
    fabriquant: "UPSA (Agen)",
    laboratoire: "UPSA SAS",
    cisEquiv: "60234100"
  },
  {
    codeProduit: "40645",
    nomCommercial: "EFFERALGAN PLUS® 500MG/65MG CP PELL BTE (10)",
    dci: "PARACETAMOL + CAFEINE",
    presentation: "comprimé pelliculé, boîte de 10",
    fabriquant: "DELPHARM REIMS",
    laboratoire: "UPSA SAS"
  },

  // Antibiotics & Anti-infectives registered in Madagascar
  {
    codeProduit: "455",
    nomCommercial: "CLAMOXYL® 1G CP DISP BTE (2X6) LABO GLAXOSMITHKLINE",
    dci: "AMOXICILLINE",
    presentation: "comprimé dispersible, boîte de (2x6)",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "LABORATOIRE GLAXOSMITHKLINE (France)",
    cisEquiv: "64539416"
  },
  {
    codeProduit: "34895",
    nomCommercial: "CLAMOXYL® 500 GELU BTE (1X12)",
    dci: "AMOXICILLINE",
    presentation: "gélule, boite de 1X12",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "LABORATOIRE GLAXOSMITHKLINE (France)",
    cisEquiv: "64539416"
  },
  {
    codeProduit: "34889",
    nomCommercial: "AUGMENTIN ADULTES 500MG/62,5MG CP PELL BTE (2X8)",
    dci: "AMOXICILLINE + ACIDE CLAVULANIQUE",
    presentation: "comprimé, boîte de 16",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE",
    cisEquiv: "64539416"
  },
  {
    codeProduit: "39298",
    nomCommercial: "AUGMENTIN ADULTES 1G/125MG PDRE PSB BTE (12 SACH)",
    dci: "AMOXICILLINE TRIHYDRATE + CLAVULANATE DE POTASSIUM",
    presentation: "poudre pour suspension buvable, Boîte de 12 sachets-dose",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE",
    cisEquiv: "64539416"
  },
  {
    codeProduit: "40703",
    nomCommercial: "CLAVOX 625 CP PELL BTE (1 POCH / 2X7)",
    dci: "AMOXICILLINE ANHYDRE + ACIDE CLAVULANIQUE",
    presentation: "comprimé pelliculé, boîte de 2 blisters de 7",
    fabriquant: "REYOUNG PHARMACEUTICAL CO. LTD.",
    laboratoire: "Ningbo Inopha Biotec Ltd."
  },
  {
    codeProduit: "38134",
    nomCommercial: "SPAMOX 500 GELU(100) SPARSH BIO TECH",
    dci: "AMOXICILLINE",
    presentation: "gélule, boite de 10X10",
    fabriquant: "SPARSH BIO-TECH Pvt Ltd",
    laboratoire: "SPARSH BIO TECH Pvt Ltd",
    cisEquiv: "64539416"
  },
  {
    codeProduit: "37175",
    nomCommercial: "M-CEFTRIAXONE 1 PPSI BTE (1 FL + SOLV)",
    dci: "CEFTRIAXONE",
    presentation: "poudre et solvant pour solution injectable 1g",
    fabriquant: "CSPC ZHONGNUO PHARMACEUTICAL",
    laboratoire: "M-GENERIC Ltd"
  },
  {
    codeProduit: "39801",
    nomCommercial: "ROCEPHINE® 500MG PDRE PSI IM BTE (1 FL + SOLV 2ML)",
    dci: "CEFTRIAXONE",
    presentation: "poudre pour solution injectable, 500mg",
    fabriquant: "F. HOFFMAN - LA ROCHE Ltd.",
    laboratoire: "ROCHE PRODUCTS (MAURITIUS)"
  },
  {
    codeProduit: "39803",
    nomCommercial: "ROCEPHINE® 1G PDRE PSI IV BTE (1 FL + SOLV 10ML)",
    dci: "CEFTRIAXONE",
    presentation: "poudre pour solution injectable 1g",
    fabriquant: "F. HOFFMAN - LA ROCHE Ltd.",
    laboratoire: "ROCHE PRODUCTS (MAURITIUS)"
  },
  {
    codeProduit: "36421",
    nomCommercial: "DOXYCYCLINE 100MG CP BTE (10X10) DESKA PHARMA",
    dci: "DOXYCYCLINE",
    presentation: "comprimés, boîte de 10x10",
    fabriquant: "SHANDONG XIER KANGTAI PHARMACEUTICAL",
    laboratoire: "DESKA PHARMA LTD.",
    cisEquiv: "64755969"
  },
  {
    codeProduit: "2797",
    nomCommercial: "TYFLOX 500 CP BTE(10) AJANTA",
    dci: "CIPROFLOXACINE HYDROCHLORIDE",
    presentation: "comprimé 500mg, boite de 10",
    fabriquant: "AJANTA PHARMA LTD",
    laboratoire: "AJANTA PHARMA (MUMBAI) Ltd"
  },
  {
    codeProduit: "38111",
    nomCommercial: "AZEE 250 CP BTE (1X6) CIPLA HOUSE",
    dci: "AZITHROMYCINE",
    presentation: "comprimé, boite de 1X6",
    fabriquant: "CIPLA Ltd",
    laboratoire: "CIPLA LTD."
  },
  {
    codeProduit: "39516",
    nomCommercial: "ZITHROMAX® 250MG CP PELL BTE (1X6)",
    dci: "AZITHROMYCINE",
    presentation: "Comprimé pelliculé, Boîte de 1 blister de 6",
    fabriquant: "HAUPT PHARMA LATINA S.R.L",
    laboratoire: "PFIZER HOLDING France"
  },

  // Antimalarials (Antipaludiques) registered in Madagascar
  {
    codeProduit: "37548",
    nomCommercial: "COARTEM 20MG/120MG CP BTE(4X6) NOVARTIS",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "comprimé, boîte de 4X6",
    fabriquant: "NOVARTIS SAGLIK",
    laboratoire: "NOVARTIS PHARMA SERVICES AG"
  },
  {
    codeProduit: "39538",
    nomCommercial: "COARTEM® 80/480 CP BTE (1X6) NOVARTIS PHARMA AG",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "Comprimé, Boîte de 1 blister de 6",
    fabriquant: "NOVARTIS URUNLERI (SAGLIK)",
    laboratoire: "NOVARTIS PHARMA SERVICES AG"
  },
  {
    codeProduit: "36883",
    nomCommercial: "ARTEMETHER & LUMEFANTRINE 20/120 (5-14KG) CP IPCA",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "comprimé, boîte de 1x6",
    fabriquant: "IPCA LABORATORIES LTD",
    laboratoire: "IPCA LABORATORIES LTD"
  },
  {
    codeProduit: "38081",
    nomCommercial: "ARTESUNATE AMODIAQUINE WINTHROP 25MG/67,5MG NN",
    dci: "ARTESUNATE + AMODIAQUINE",
    presentation: "25x3 comprimés",
    fabriquant: "MAPHAR (Km 10)",
    laboratoire: "SANOFI AVENTIS Maroc"
  },
  {
    codeProduit: "38830",
    nomCommercial: "ARTESUN ® 60MG PDRE PSI IM/IV BTE GUILIN",
    dci: "ARTESUNATE",
    presentation: "poudre pour injection, boîte de 01 flacon de poudre et 02 ampoules de solvant",
    fabriquant: "GUILIN PHARMACEUTICAL Co Ltd",
    laboratoire: "Shanghai Fosun Pharmaceutical"
  },
  {
    codeProduit: "39661",
    nomCommercial: "EURARTESIM® 320MG/40MG CP BTE (1X9)",
    dci: "TETRAPHOSPHATE DE PIPERAQUINE + DIHYDROARTEMISININE",
    presentation: "comprimé, Boîte de 1x9",
    fabriquant: "ALFASIGMA S.P.A.",
    laboratoire: "ALFASIGMA S.P.A."
  },
  {
    codeProduit: "39998",
    nomCommercial: "D-ARTEPP® DISPERSIBLE 40MG/320MG CP DISP BTE (2 X 3)",
    dci: "DIHYDROARTEMISININE + PIPERAQUINE PHOSPHATE",
    presentation: "comprimé dispersible, boîte de 2 blisters de 3",
    fabriquant: "GUILIN PHARMACEUTICAL Co Ltd",
    laboratoire: "Shanghai Fosun Pharmaceutical"
  },
  {
    codeProduit: "40661",
    nomCommercial: "GLUMAC® DISPERSIBLE 20MG/120MG CP DISP BTE",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "comprimé dispersible",
    fabriquant: "GUILIN PHARMACEUTICAL Co Ltd",
    laboratoire: "Shanghai Fosun Pharmaceutical"
  },
  {
    codeProduit: "41275",
    nomCommercial: "BIMALARIL-20/120 NOURISSON CP DISP BTE(1 X 6)",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "Comprimé dispersible, boîte de 1 blister de 6",
    fabriquant: "BENGBU TUSHAN PHARMACEUTICAL CO., LTD",
    laboratoire: "MEDICALE PHARMACEUTIQUE"
  },
  {
    codeProduit: "41278",
    nomCommercial: "BIMALARIL-80/480 CP BTE(1 X 6) MEDICALE PHARMACEUTIQUE",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "Comprimé, boîte de 1 blister de 6",
    fabriquant: "BENGBU TUSHAN PHARMACEUTICAL CO., LTD",
    laboratoire: "MEDICALE PHARMACEUTIQUE"
  },

  // Anti-inflammatories & Antispasmodics
  {
    codeProduit: "64911902",
    nomCommercial: "NUROFEN 400 mg, comprimé enrobé",
    dci: "IBUPROFÈNE",
    presentation: "Boite de 12 comprimés",
    fabriquant: "RECKITT BENCKISER",
    laboratoire: "RECKITT BENCKISER",
    cisEquiv: "64911902"
  },
  {
    codeProduit: "34799",
    nomCommercial: "BRUFEN 400 CP PELL BTE (3x10) MYLAN",
    dci: "IBUPROFENE",
    presentation: "comprimé 400mg (3x10)",
    fabriquant: "FAMAR A.V.E. ANTHOUSSA PLANT",
    laboratoire: "MYLAN MEDICAL SAS",
    cisEquiv: "64911902"
  },
  {
    codeProduit: "36145",
    nomCommercial: "ADVILMED™ 400MG CP ENR BTE(2 X 10)",
    dci: "IBUPROFENE",
    presentation: "comprimé enrobé, boîte de 20",
    fabriquant: "HALEON ITALY MANUFACTURING S.R.L",
    laboratoire: "HALEON FRANCE",
    cisEquiv: "64911902"
  },
  {
    codeProduit: "36192",
    nomCommercial: "SPIFEN 400 GLE PSB S(20) ZAMBON",
    dci: "IBUPROFENE",
    presentation: "granulé pour solution buvable 400mg sachet dose",
    fabriquant: "ZAMBON S.P.A",
    laboratoire: "ZAMBON France",
    cisEquiv: "64911902"
  },
  {
    codeProduit: "68081368",
    nomCommercial: "SPASFON, comprimé enrobé",
    dci: "PHLOROGLUCINOL + TRIMETHYLPHLOROGLUCINOL",
    presentation: "Boite de 30 comprimés",
    fabriquant: "SOPHARTEX",
    laboratoire: "BOUCHARA RECORDATI",
    cisEquiv: "68081368"
  },
  {
    codeProduit: "39759",
    nomCommercial: "SPASFON ® 80MG CP ENR BTE (3 X 10) ACINO",
    dci: "PHLOROGLUCINOL HYDRATE + TRIMETHYLPHLOROGLUCINOL",
    presentation: "comprimé enrobé, boîte de 3 blisters de 10",
    fabriquant: "MACORS",
    laboratoire: "ACINO France SAS",
    cisEquiv: "68081368"
  },
  {
    codeProduit: "38768",
    nomCommercial: "SPASFON-LYOC ® 160MG LYOPH ORAL BT(5)",
    dci: "PHLOROGLUCINOL",
    presentation: "5 lyophilisat oral",
    fabriquant: "GALIEN LPS - NEVERS",
    laboratoire: "ACINO France SAS",
    cisEquiv: "68081368"
  },
  {
    codeProduit: "39744",
    nomCommercial: "SPASFON-LYOC ® 80MG LYO OR BTE (1X10)",
    dci: "PHLOROGLUCINOL HYDRATE",
    presentation: "comprimé orodispersible, boîte de 1 blister de 10",
    fabriquant: "GALIEN LPS - NEVERS",
    laboratoire: "ACINO France SAS",
    cisEquiv: "68081368"
  },
  {
    codeProduit: "2253",
    nomCommercial: "VOLTARENE 1% EMULGEL GEL BTE (1 TBEX50G)",
    dci: "DICLOFENAC DIETHYLAMINE",
    presentation: "gel, boîte de 1 tube de 50g",
    fabriquant: "GLAXOSMITHKLINE Consumer Healthcare",
    laboratoire: "GLAXOSMITHKLINE SANTE GRAND PUBLIC",
    cisEquiv: "67143532"
  },
  {
    codeProduit: "33894",
    nomCommercial: "VOLTARENE 25 CP GR BTE (3X10)",
    dci: "DICLOFENAC SODIQUE",
    presentation: "comprimé enrobé gastro-résistants, boîte de 30",
    fabriquant: "NOVARTIS URUNLERI",
    laboratoire: "NOVARTIS PHARMA SERVICES AG"
  },
  {
    codeProduit: "33895",
    nomCommercial: "VOLTARENE 50 CP GR BTE (3X10)",
    dci: "DICLOFENAC SODIQUE",
    presentation: "comprimé enrobé gastro-résistants (30)",
    fabriquant: "NOVARTIS URUNLERI",
    laboratoire: "NOVARTIS PHARMA SERVICES AG"
  },
  {
    codeProduit: "33896",
    nomCommercial: "VOLTARENE® LP 100 CP BTE (1X15)",
    dci: "DICLOFENAC SODIQUE",
    presentation: "comprimé enrobé LP (15)",
    fabriquant: "NOVARTIS FARMA S.P.A.",
    laboratoire: "NOVARTIS PHARMA SERVICES AG"
  },

  // Gastro-intestinal & Digestion
  {
    codeProduit: "63636264",
    nomCommercial: "GAVISCON, suspension buvable en flacon",
    dci: "ALGINATE DE SODIUM + BICARBONATE DE SODIUM",
    presentation: "Flacon de 250 ml",
    fabriquant: "RECKITT BENCKISER",
    laboratoire: "RECKITT BENCKISER",
    cisEquiv: "63636264"
  },
  {
    codeProduit: "35917",
    nomCommercial: "IMODIUM 2 GELU BTE (20) JANSSEN-CILAG",
    dci: "LOPERAMIDE HCl",
    presentation: "gélule, boîte de 1x20",
    fabriquant: "JANSSEN CILAG",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "39672",
    nomCommercial: "SMECTA ® FRAISE 3G PDRE PSB BTE (12 SACH)",
    dci: "DIOSMECTITE",
    presentation: "poudre pour suspension buvable en sachet, boîte de 12 sachets",
    fabriquant: "BEAUFOUR IPSEN INDUSTRIE",
    laboratoire: "IPSEN CONSUMER HEALTHCARE"
  },
  {
    codeProduit: "39884",
    nomCommercial: "SMECTA® 3G AROME ORANGE-VANILLE PPSB BTE(10, 30 ET 60 SACH)",
    dci: "DIOSMECTITE",
    presentation: "poudre pour suspension buvable, boîtes de 10, 30 et 60 sachets",
    fabriquant: "BEAUFOUR IPSEN INDUSTRIE",
    laboratoire: "IPSEN PHARMA"
  },
  {
    codeProduit: "2356",
    nomCommercial: "DUPHALAC lactulose 10G/15ML SOL BUV BTE (20 SACH)",
    dci: "LACTULOSE",
    presentation: "Solution buvable, boîte de 20 sachets",
    fabriquant: "ABBOTT BIOLOGICALS B.V.",
    laboratoire: "ABBOTT Netherlands"
  },
  {
    codeProduit: "35364",
    nomCommercial: "OMIZEC 20 GELU(4x7) SANOFI WINTHROP",
    dci: "OMEPRAZOLE",
    presentation: "gélule (4x7)",
    fabriquant: "MEDREICH LTD",
    laboratoire: "SANOFI WINTHROP INDUSTRIE"
  },
  {
    codeProduit: "35655",
    nomCommercial: "INEXIUM 20MG CP GR BTE (2x7) ASTRAZENECA",
    dci: "ESOMEPRAZOLE",
    presentation: "Comprimé pelliculé gastro resistant, boite de 2x7",
    fabriquant: "ASTRAZENECA AB",
    laboratoire: "ASTRAZENECA UK LTD"
  },
  {
    codeProduit: "35656",
    nomCommercial: "INEXIUM 40MG CP GR BTE(2 X 7) ASTRAZENECA",
    dci: "ESOMEPRAZOLE",
    presentation: "comprimé gastro résistant, boite de 2x7",
    fabriquant: "ASTRAZENECA AB",
    laboratoire: "ASTRAZENECA UK LTD"
  },

  // Respiratory & Antiasthmatics
  {
    codeProduit: "60928110",
    nomCommercial: "VENTOLINE 100 microgrammes/dose, suspension pour inhalation",
    dci: "SALBUTAMOL",
    presentation: "Flacon de 200 doses",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE",
    cisEquiv: "60928110"
  },
  {
    codeProduit: "2179",
    nomCommercial: "VENTOLINE 100 µG/DOS SUSP INH BTE (1FL PRESS X 200 DOS)",
    dci: "SALBUTAMOL",
    presentation: "suspension pour inhalation, boîte de 1 flacon pressurisé de 200 doses",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE",
    cisEquiv: "60928110"
  },
  {
    codeProduit: "34804",
    nomCommercial: "ASTHALIN SUSP P.INH BTE(1FL X 200DOSES) CIPLA LTD",
    dci: "SALBUTAMOL SULFATE",
    presentation: "inhalateur, boîte de un flacon de (200doses)",
    fabriquant: "CIPLA Ltd",
    laboratoire: "CIPLA LTD."
  },
  {
    codeProduit: "35479",
    nomCommercial: "SERETIDE DISKUS 100/50 PDRE INH BTE (60 DOS)",
    dci: "PROPIONATE DE FLUTICASONE + SALMETEROL",
    presentation: "poudre pour inhalation en récipient unidose, boîte de 60 doses",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE SOUTH AFRICA"
  },
  {
    codeProduit: "35480",
    nomCommercial: "SERETIDE DISKUS 250/50 PDRE PINH BTE (60 DOS)",
    dci: "PROPIONATE DE FLUTICASONE + SALMETEROL",
    presentation: "poudre pour inhalation en récipient unidose, boîte de 60 doses",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE SOUTH AFRICA"
  },
  {
    codeProduit: "34443",
    nomCommercial: "EXOMUC 200 GLE SOL BUV BTE(30) BOUCHARA RECORDATI",
    dci: "ACETYLCYSTEINE",
    presentation: "granule pour solution buvable, boîte de 30 sachets",
    fabriquant: "SOPHARTEX",
    laboratoire: "BOUCHARA RECORDATI"
  },
  {
    codeProduit: "1257",
    nomCommercial: "MUCOMYST TOUX GRASSE PPSB BT(18s) UPSA SAS",
    dci: "N-ACETYLCYSTEINE",
    presentation: "poudre pour solution buvable, boite de 18 sachets",
    fabriquant: "UPSA (Le Passage)",
    laboratoire: "UPSA SAS"
  },

  // Cardiovascular & Metabolism
  {
    codeProduit: "67143532",
    nomCommercial: "TAHOR 10 mg, comprimé pelliculé",
    dci: "ATORVASTATINE",
    presentation: "Boite de 28 comprimés",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER PFE",
    cisEquiv: "67143532"
  },
  {
    codeProduit: "35695",
    nomCommercial: "TAHOR 20MG CP PELL BTE (4X7 et 9X10) PFIZER",
    dci: "ATORVASTATINE",
    presentation: "comprimé pelliculé 20mg, boite de 4X7 et 9X10",
    fabriquant: "PFIZER MANUFACTURING DEUTCHLAND Gmbh",
    laboratoire: "PFIZER PFE France",
    cisEquiv: "67143532"
  },
  {
    codeProduit: "39245",
    nomCommercial: "TAHOR® 10MG CP PEL BTE(4 X 7 ; 9 X 10) VIATRIS UP",
    dci: "ATORVASTATINE",
    presentation: "Comprimé pelliculé, Boîte de 4 X 7 ; 9 X 10 comprimés",
    fabriquant: "PFIZER MANUFACTURING DEUTCHLAND Gmbh",
    laboratoire: "VIATRIS UP",
    cisEquiv: "67143532"
  },
  {
    codeProduit: "34721",
    nomCommercial: "AMLOR® 10MG GELU BTE(3 X 10) PFIZER PFE France",
    dci: "AMLODIPINE BESILATE",
    presentation: "gélule, boite de 3X10",
    fabriquant: "FAREVA AMBOISE",
    laboratoire: "PFIZER HOLDING France"
  },
  {
    codeProduit: "37738",
    nomCommercial: "AMLONG 5 CP BTE(3 X 10) MICRO LABS",
    dci: "AMLODIPINE",
    presentation: "comprimé 5mg, boîte de 3x10",
    fabriquant: "MICRO LABS LIMITED - Hosur",
    laboratoire: "MICRO LABS LTD"
  },
  {
    codeProduit: "37581",
    nomCommercial: "COVERSYL 5MG CP PEL SEC BT 1 FLACON (30) SERVIER",
    dci: "PERINDOPRIL ARGININE",
    presentation: "30 comprimes pellicules secables",
    fabriquant: "LES LABORATOIRES SERVIERS INDUSTRIE",
    laboratoire: "LES LABORATOIRES SERVIER"
  },
  {
    codeProduit: "38075",
    nomCommercial: "COVERAM 5MG/5MG CP BTE (30) SERVIER",
    dci: "PERINDOPRIL ARGININE + AMLODIPINE",
    presentation: "Comprimé, boite de 30",
    fabriquant: "SERVIER (IRELAND) INDUTRIES Ltd",
    laboratoire: "LES LABORATOIRES SERVIER"
  },
  {
    codeProduit: "35232",
    nomCommercial: "PLAVIX® 75MG CP BTE(2 X 14) SANOFI-AVENTIS France",
    dci: "CLOPIDOGREL",
    presentation: "comprimé pélicullé 75mg (2x14)",
    fabriquant: "SANOFI WINTHROP Industrie",
    laboratoire: "SANOFI CLIR SNC"
  },

  // Antihistamines & Allergy
  {
    codeProduit: "61833327",
    nomCommercial: "AERIUS 5 mg, comprimé pelliculé",
    dci: "DESLORATADINE",
    presentation: "Boite de 30 comprimés",
    fabriquant: "ORGANON HEIST BV",
    laboratoire: "MERCK SHARP & DOHME",
    cisEquiv: "61833327"
  },
  {
    codeProduit: "34650",
    nomCommercial: "AERIUS 0,5MG/ML SOL BUV FL(60ML) MSD",
    dci: "DESLORATADINE",
    presentation: "solution buvable (60ml)",
    fabriquant: "ORGANON HEIST BV",
    laboratoire: "Merck Sharp & Dohme B.V",
    cisEquiv: "61833327"
  },
  {
    codeProduit: "37723",
    nomCommercial: "AERIUS 5 CP PELL (7,15) MSD",
    dci: "DESLORATADINE",
    presentation: "comprimé pelliculé 5mg, boîte de 07 et 15",
    fabriquant: "ORGANON HEIST BV",
    laboratoire: "Merck Sharp & Dohme B.V",
    cisEquiv: "61833327"
  },
  {
    codeProduit: "2271",
    nomCommercial: "ZYRTEC CP SEC BTE (1X10, 1X15) GLAXOSMITHKLINE",
    dci: "CETIRIZINE",
    presentation: "comprimé sécable, boîte de (1x10, 1x15)",
    fabriquant: "AESICA Pharmaceuticals S.R.L",
    laboratoire: "GLAXOSMITHKLINE EXPORT Limited"
  },
  {
    codeProduit: "34802",
    nomCommercial: "ALERID 10MG CP BTE (1x10, 10x10) CIPLA HOUSE",
    dci: "CETIRIZINE HYDROCHLORIDE",
    presentation: "comprimé 10mg, boites de 1x10,10x10",
    fabriquant: "CIPLA Ltd",
    laboratoire: "CIPLA LTD."
  },
  {
    codeProduit: "1600",
    nomCommercial: "PRIMALAN 5MG CP SEC BTE (1x14) PIERRE FABRE",
    dci: "MEQUITAZINE",
    presentation: "comprimé sécable 5mg, boite de 1x14",
    fabriquant: "PIERRE FABRE MEDICAMENT PRODUCTION",
    laboratoire: "PIERRE FABRE MEDICAMENT"
  },
  {
    codeProduit: "39100",
    nomCommercial: "PRIMALAN 10MG CP SEC BTE(1 X 14) PIERRE FABRE",
    dci: "MEQUITAZINE",
    presentation: "Comprimé sécable, boîte de 1x14",
    fabriquant: "PIERRE FABRE MEDICAMENT PRODUCTION",
    laboratoire: "PIERRE FABRE MEDICAMENT"
  },

  // Additional Anti-Diabetic & Metabolic
  {
    codeProduit: "560",
    nomCommercial: "DAONIL 5 CP SEC(1X20) SANOFI-AVENTIS France",
    dci: "GLIBENCLAMIDE",
    presentation: "comprimé sécable, boîte de 1x20",
    fabriquant: "SANOFI WINTHROP Industrie",
    laboratoire: "SANOFI WINTHROP INDUSTRIE"
  },
  {
    codeProduit: "34301",
    nomCommercial: "AMAREL 1MG CP(2x15) SANOFI-AVENTIS",
    dci: "GLIMEPIRIDE",
    presentation: "comprimé (2x15)",
    fabriquant: "SANOFI WINTHROP Industrie",
    laboratoire: "SANOFI WINTHROP INDUSTRIE"
  },
  {
    codeProduit: "34302",
    nomCommercial: "AMAREL 2MG CP(2x15) SANOFI-AVENTIS",
    dci: "GLIMEPIRIDE",
    presentation: "comprimé (2x15)",
    fabriquant: "SANOFI WINTHROP Industrie",
    laboratoire: "SANOFI WINTHROP INDUSTRIE"
  },
  {
    codeProduit: "36836",
    nomCommercial: "DIAMICRON® MR 30MG CP LM BTE(30 ; 60) SERVIER",
    dci: "GLICLAZIDE",
    presentation: "comprimé à libération modifiée 30mg",
    fabriquant: "LES LABORATOIRES SERVIERS INDUSTRIE",
    laboratoire: "LES LABORATOIRES SERVIER"
  },
  {
    codeProduit: "38137",
    nomCommercial: "GALVUS ® 50 CP(2X14) NOVARTIS PHARMA AG",
    dci: "VILDAGLIPTINE",
    presentation: "comprimé, boite de 2X14",
    fabriquant: "NOVARTIS FARMACEUTICA SA",
    laboratoire: "NOVARTIS PHARMA SERVICES AG"
  },
  {
    codeProduit: "38774",
    nomCommercial: "GALVUSMET® 50MG/500MG CP PEL BTE(3 X 10)",
    dci: "VILDAGLIPTINE + METFORMINE CHLORHYDRATE",
    presentation: "Comprimé pelliculé, boîte de 3 blisters de 10",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS GmbH",
    laboratoire: "NOVARTIS PHARMA SERVICES AG"
  },
  {
    codeProduit: "38065",
    nomCommercial: "ACTRAPID® 100IU/ml SI SC-IV FL(10ML) Novo Nordisk",
    dci: "INSULINE HUMAINE (ADNr)",
    presentation: "solution injectable SC ET IV , flacon de 10ml",
    fabriquant: "NOVO NORDISK A/S",
    laboratoire: "NOVO NORDISK A/S"
  },
  {
    codeProduit: "38066",
    nomCommercial: "INSULATARD® 100IU/ml SUSP INJ SC BTE (1 FLX10ML)",
    dci: "INSULINE HUMAINE (ADNr)",
    presentation: "suspension injectable en flacon, voie sous-cutanée",
    fabriquant: "NOVO NORDISK A/S",
    laboratoire: "NOVO NORDISK A/S"
  },
  {
    codeProduit: "38067",
    nomCommercial: "MIXTARD® 30 (100UI/ML) SUSP INJ SC BTE (1 FLX10ML)",
    dci: "INSULINE HUMAINE (ADNr)",
    presentation: "suspension injectable en flacon, voie sous-cutanée",
    fabriquant: "NOVO NORDISK A/S",
    laboratoire: "NOVO NORDISK A/S"
  },
  {
    codeProduit: "38931",
    nomCommercial: "LANTUS ® SOLOSTAR 100U/ML SOL INJ STYLO PRE",
    dci: "INSULINE GLARGINE",
    presentation: "solution injectable, 5 stylos pré-rempli de 3ml",
    fabriquant: "SANOFI AVENTIS Deutschland GmbH",
    laboratoire: "SANOFI-AVENTIS Deutschland GmbH"
  },

  // Additional Dermatology & Mycology
  {
    codeProduit: "656",
    nomCommercial: "DIPROSALIC POM BTE(1TBE X 30G) ORGANON",
    dci: "BETAMETHASONE DIPROPIONATE + ACIDE SALICYLIQUE",
    presentation: "pommade (30g)",
    fabriquant: "CENEXI HSC (Herouville)",
    laboratoire: "ORGANON France"
  },
  {
    codeProduit: "657",
    nomCommercial: "DIPROSONE 0,05% CR TBE(1TUB X 30G) ORGANON",
    dci: "BETAMETHASONE",
    presentation: "crème (30g)",
    fabriquant: "CENEXI HSC (Herouville)",
    laboratoire: "ORGANON France"
  },
  {
    codeProduit: "36108",
    nomCommercial: "KETODERM 2% CR BTE (1 TBEX15G) JANSSEN-CILAG",
    dci: "KETOCONAZOLE",
    presentation: "crème, boîte de 1 tube de 15g",
    fabriquant: "JANSSEN (Beerse)",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "1270",
    nomCommercial: "MYCOSTER 1% CR BTE (1 TBEX30G) PIERRE FABRE",
    dci: "CICLOPIROXOLAMINE",
    presentation: "crème 1%, tube de 30g",
    fabriquant: "PIERRE FABRE MEDICAMENT PRODUCTION",
    laboratoire: "PIERRE FABRE DERMATOLOGIE"
  },
  {
    codeProduit: "39762",
    nomCommercial: "PEVARYL® 1% CREME BTE(1TBE X 30G) KARO PHARMA",
    dci: "NITRATE D’ECONAZOLE",
    presentation: "Crème, boîte de 1 tube de 30g",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "KARO PHARMA AB."
  },
  {
    codeProduit: "35700",
    nomCommercial: "BIAFINE® EMUL APPLI CUT BTE(1TUB X 93G ; 1TUB X 186G)",
    dci: "TROLAMINE",
    presentation: "émulsion pour application cutanée, boîte de 93g et 186g",
    fabriquant: "JNTL CONSUMER HEALTH (FRANCE) SAS",
    laboratoire: "JOHNSON & JOHNSON SANTE BEAUTE France 43"
  },

  // Gynaecology & Hormones
  {
    codeProduit: "703",
    nomCommercial: "DUPHASTON 10 CP BTE(1 X 10 ; 1 X 20) ABBOTT",
    dci: "DYDROGESTERONE",
    presentation: "comprimé pelliculé , boîte de10 et 1x20",
    fabriquant: "ABBOTT BIOLOGICALS B.V.",
    laboratoire: "ABBOTT B.V."
  },
  {
    codeProduit: "2980",
    nomCommercial: "UTROGESTAN 100 CAP MOL OR/VAG BTE(2x15)",
    dci: "PROGESTERONE",
    presentation: "capsule molle orale ou vaginale, boîte de (2x15)",
    fabriquant: "BESINS MANUFACTURING BELGIUM",
    laboratoire: "Besins International"
  },
  {
    codeProduit: "1601",
    nomCommercial: "PRIMOLUT-NOR 10 CP BTE(2 X 15) Bayer Pharma AG",
    dci: "NORETHISTERONE",
    presentation: "comprimé, boîte de (30)",
    fabriquant: "BAYER WEIMER GmbH und Co. KG",
    laboratoire: "BAYER PHARMA AG"
  },
  {
    codeProduit: "36232",
    nomCommercial: "NORLEVO 1,5 CP BTE (1) HRA PHARMA",
    dci: "LEVONORGESTREL",
    presentation: "comprimé, boîte de 1",
    fabriquant: "DELPHARM Lille S.A.S",
    laboratoire: "HRA PHARMA"
  },
  {
    codeProduit: "38560",
    nomCommercial: "JADELLE ® IMPL SS APPL BTE (10x2) Bayer",
    dci: "LEVONORGESTREL",
    presentation: "implants sous -cutané, boîte de (10x2)",
    fabriquant: "BAYER Oy",
    laboratoire: "Bayer (Pty) Ltd"
  },
  {
    codeProduit: "39365",
    nomCommercial: "IMPLANON NXT® 68MG IMPLANT pour usage S/C ORGANON",
    dci: "ETONOGESTREL",
    presentation: "Boîtes de 1 implant et 5 implants",
    fabriquant: "N.V. ORGANON",
    laboratoire: "N.V. ORGANON (5349)"
  },

  // Vaccines & Injectables
  {
    codeProduit: "2152",
    nomCommercial: "VERORAB P+SPSI FL+SPR(1) BTE DE 1FL ET 10 FL, SANOFI PASTEUR",
    dci: "Virus de la rage, souche Wistar Rabies PM/WI38 1503-3M (inactivé)",
    presentation: "poudre et solvant pour suspension injectable",
    fabriquant: "SANOFI PASTEUR",
    laboratoire: "SANOFI PASTEUR"
  },
  {
    codeProduit: "2590",
    nomCommercial: "TYPHIM Vi SI IM/SC SPR (0,5ml) SANOFI PASTEUR",
    dci: "Polyosides de Salmonella typhi (souche Ty2)",
    presentation: "solution injectable (1 seringue pré-remplie de 0,5ml)",
    fabriquant: "SANOFI PASTEUR SA (Val de Reuil)",
    laboratoire: "SANOFI PASTEUR"
  },
  {
    codeProduit: "36326",
    nomCommercial: "EUVAX B Adult 20 INJ(1) SANOFI PASTEUR",
    dci: "AgHBs purifié",
    presentation: "suspension injectable ampoule de 0,5ml (1)",
    fabriquant: "LG CHEM LTD Korea",
    laboratoire: "SANOFI PASTEUR (Séoul Corée)"
  },
  {
    codeProduit: "39065",
    nomCommercial: "GARDASIL™ SUS INJ BTE(1SER PRE X 0,5ML) MERCK SHARP & DHOME",
    dci: "PROTEINE L1 DE PAPILLOMAVIRUS HUMAIN TYPES 6, 11, 16, 18",
    presentation: "suspension injectable 01 seringue pré-remplie",
    fabriquant: "MERCK SHARP & DOHME LLC.",
    laboratoire: "Merck Sharp & Dohme B.V"
  },
  {
    codeProduit: "39063",
    nomCommercial: "ROTARIX™ SUSP BUV BTE GLAXOSMITHKLINE",
    dci: "ROTAVIRUS HUMAIN SOUCHE RIX4414",
    presentation: "suspension buvable , boite de 50 tubes de 1 dose de 1,5ml",
    fabriquant: "GLAXOSMITHKLINE BIOLOGICALS S.A.",
    laboratoire: "GLAXOSMITHKLINE BIOLOGICALS S.A."
  },

  // Vaniala & Homeopharma Natural Products
  {
    codeProduit: "41083",
    nomCommercial: "AROMATIC RELAX RAVINTSARA 1FL X 150ML VANIALA",
    dci: "CINNAMOMUM CAMPHORA",
    presentation: "Huile Végetale aux huiles essentielles, flacon de 150ml",
    fabriquant: "VANIALA Vontovorona",
    laboratoire: "VANIALA - MADAGASCAR"
  },
  {
    codeProduit: "41117",
    nomCommercial: "BAUME CALOPHYLLUM BAU VEG 1POT X 30G - VANIALA",
    dci: "CALOPHYLLUM INOPHYLLUM",
    presentation: "Baume végétal, pot de 30g",
    fabriquant: "VANIALA Vontovorona",
    laboratoire: "VANIALA - MADAGASCAR"
  },
  {
    codeProduit: "41123",
    nomCommercial: "BAUME KATRAFAY BAU VEG 1POT X 30G - VANIALA",
    dci: "CEDRELOPSIS GREVEI",
    presentation: "Baume végétal, pot de 30g",
    fabriquant: "VANIALA Vontovorona",
    laboratoire: "VANIALA - MADAGASCAR"
  },
  {
    codeProduit: "41139",
    nomCommercial: "VANITEA CONFORT RESPIRATOIRE PDRE SACH KRAFT - VANIALA",
    dci: "POUDRE DE PLANTES",
    presentation: "Poudre de plantes en infusette, sachet de 10 infusettes de 2g",
    fabriquant: "VANIALA Vontovorona",
    laboratoire: "VANIALA - MADAGASCAR"
  },
  {
    codeProduit: "41165",
    nomCommercial: "SPIRULINE GELU 1POT X 80 - VANIALA",
    dci: "SPIRULINA PLANTENSIS",
    presentation: "Gélule de poudre de plantes, pot de 80 gélules",
    fabriquant: "VANIALA Vontovorona",
    laboratoire: "VANIALA - MADAGASCAR"
  },
  {
    codeProduit: "41166",
    nomCommercial: "MORINGA ANANAMBO GELU 1POT X 80 - VANIALA",
    dci: "MORINGA OLEIFERA",
    presentation: "Gélule de poudre de plantes, pot de 80 gélules",
    fabriquant: "VANIALA Vontovorona",
    laboratoire: "VANIALA - MADAGASCAR"
  },
  {
    codeProduit: "36401",
    nomCommercial: "MANDRAVASAROTRA COMPLEXE SP FL (500ML) HOMEOPHARMA",
    dci: "CINNAMOSMA FRAGRANS + STENOCLINE INULOIDES + CATHARANTHUS ROSEUS + CITRUS LIMONUM + ALOE MACROCLADA",
    presentation: "sirop, flacon 500ml",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA"
  },
  {
    codeProduit: "36407",
    nomCommercial: "VAHONA AU MIEL SP FL (500ML) HOMEOPHARMA",
    dci: "ALOE MACROLADA + MIEL + CITRUS LIMONUM",
    presentation: "sirop, flacon de 500ml",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA"
  },

  // Gastro-Enterology & Antispasmodics
  {
    codeProduit: "35400",
    nomCommercial: "SMECTA 3G PDRE SUSP BUV SACH BTE(30) IPSEN",
    dci: "DIOSMECTITE",
    presentation: "poudre pour suspension buvable en sachet, boîte de 30",
    fabriquant: "BEAUFOUR IPSEN INDUSTRIE",
    laboratoire: "MAYOLY SPINDLER"
  },
  {
    codeProduit: "1890",
    nomCommercial: "DEBRIDAT 100MG CP PELL BTE(30) RECORDATI",
    dci: "TRIMEBUTINE MALEATE",
    presentation: "comprimé pelliculé, boîte de 30",
    fabriquant: "SOPHARTEX",
    laboratoire: "RECORDATI IRELAND LIMITED"
  },
  {
    codeProduit: "35112",
    nomCommercial: "MOTILIUM 10MG CP PELL BTE(30) JANSSEN",
    dci: "DOMPERIDONE",
    presentation: "comprimé pelliculé 10mg, boîte de 30",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "38920",
    nomCommercial: "VOGALENE 10MG GELULE BTE(30) RECORDATI",
    dci: "METOPIPRAZINE",
    presentation: "gélule 10mg, boîte de 30",
    fabriquant: "SOPHARTEX",
    laboratoire: "RECORDATI RARE DISEASES"
  },
  {
    codeProduit: "34910",
    nomCommercial: "DUPHALAC 66,7% SIROP FL(200ML) ABBOTT",
    dci: "LACTULOSE",
    presentation: "sirop en flacon de 200ml",
    fabriquant: "ABBOTT BIOLOGICALS B.V.",
    laboratoire: "ABBOTT PRODUCTS"
  },

  // Respiratory, Asthma & ENT
  {
    codeProduit: "36120",
    nomCommercial: "VENTOLINE 100MCG SUSP INH BTE(1 FL X 200 DOSES) GSK",
    dci: "SALBUTAMOL SULFATE",
    presentation: "suspension pour inhalation en flacon pressurisé de 200 doses",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "37110",
    nomCommercial: "RHINATHIOL ENFANT 2% SIROP FL(125ML) SANOFI",
    dci: "CARBOCISTEINE",
    presentation: "sirop enfant 2%, flacon de 125ml",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37111",
    nomCommercial: "RHINATHIOL ADULTE 5% SIROP FL(300ML) SANOFI",
    dci: "CARBOCISTEINE",
    presentation: "sirop adulte 5%, flacon de 300ml",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "38200",
    nomCommercial: "MAXILASE 3000 U.CEIP SIROP FL(200ML) SANOFI",
    dci: "ALPHA-AMYLASE",
    presentation: "sirop en flacon de 200ml",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "36500",
    nomCommercial: "MUCOMYST 200MG PDRE SUSP BUV SACH BTE(18) BOURSORA",
    dci: "ACETYLCOSTEINE",
    presentation: "poudre pour suspension buvable, boîte de 18 sachets",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA SAS"
  },

  // Anti-inflammatory & Corticosteroids
  {
    codeProduit: "37410",
    nomCommercial: "SOLUPRED 20MG CP EFF BTE(20) SANOFI",
    dci: "PREDNISOLONE METASULFOBENZOATE DE SODIUM",
    presentation: "comprimé effervescent 20mg, boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37420",
    nomCommercial: "CELESTENE 2MG CP SEC BTE(20) ORGANON",
    dci: "BETAMETHASONE",
    presentation: "comprimé sécable 2mg, boîte de 20",
    fabriquant: "CENEXI HSC",
    laboratoire: "ORGANON France"
  },
  {
    codeProduit: "36900",
    nomCommercial: "VOLTARENE 50MG CP PELL BTE(30) NOVARTIS",
    dci: "DICLOFENAC SODIQUE",
    presentation: "comprimé pelliculé 50mg, boîte de 30",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS",
    laboratoire: "NOVARTIS PHARMA"
  },

  // Neurology & Psychiatry
  {
    codeProduit: "35100",
    nomCommercial: "DEPAKINE CHRONO 500MG CP PELL SEC BTE(30) SANOFI",
    dci: "VALPROATE DE SODIUM + ACIDE VALPROIQUE",
    presentation: "comprimé pelliculé sécable à libération prolongée, boîte de 30",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "35210",
    nomCommercial: "TEGRETOL 200MG CP SEC BTE(50) NOVARTIS",
    dci: "CARBAMAZEPINE",
    presentation: "comprimé sécable 200mg, boîte de 50",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "35300",
    nomCommercial: "GARDENAL 100MG CP BTE(20) SANOFI",
    dci: "PHENOBARBITAL",
    presentation: "comprimé 100mg, boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },

  // Antipaludiques / Antimalarials (AMM Madagascar)
  {
    codeProduit: "38910",
    nomCommercial: "ARTEFAN 20/120 CP BTE(24) AJANTA PHARMA",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "comprimé 20mg/120mg, boîte de 24",
    fabriquant: "AJANTA PHARMA LIMITED",
    laboratoire: "AJANTA PHARMA"
  },
  {
    codeProduit: "38911",
    nomCommercial: "ARTEFAN 80/480 CP BTE(6) AJANTA PHARMA",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "comprimé 80mg/480mg, boîte de 6",
    fabriquant: "AJANTA PHARMA LIMITED",
    laboratoire: "AJANTA PHARMA"
  },
  {
    codeProduit: "36700",
    nomCommercial: "COARTEM 20/120MG CP BTE(24) NOVARTIS",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "comprimé 20mg/120mg, boîte de 24",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS",
    laboratoire: "NOVARTIS PHARMA AG"
  },
  {
    codeProduit: "38100",
    nomCommercial: "COARSUCAM 100MG/270MG CP BTE(6) SANOFI",
    dci: "ARTESUNATE + AMODIAQUINE",
    presentation: "comprimé 100mg/270mg, boîte de 6",
    fabriquant: "MAPHAR",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37200",
    nomCommercial: "QUININE LAFA 300MG CP BTE(20) SANOFI",
    dci: "QUININE SULFATE",
    presentation: "comprimé 300mg, boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37201",
    nomCommercial: "QUININE INJECTABLE 600MG/2ML AMP BTE(10) SANOFI",
    dci: "QUININE CHLORHYDRATE",
    presentation: "solution injectable 600mg/2ml, ampoules de 10",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "39210",
    nomCommercial: "PALUJECT 60MG INJ FL BTE(1) GUANGXIN",
    dci: "ARTESUNATE INJECTABLE",
    presentation: "poudre et solvant pour solution injectable 60mg",
    fabriquant: "GUANGXI HOLLEY PHARMA",
    laboratoire: "HOLLEY PHARMACEUTICALS"
  },

  // Antibactériens & Anti-infectieux Majeurs
  {
    codeProduit: "34100",
    nomCommercial: "CLAMOXYL 500MG GELULE BTE(12) GSK",
    dci: "AMOXICILLINE",
    presentation: "gélule 500mg, boîte de 12",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "34101",
    nomCommercial: "CLAMOXYL 1G CP DISP BTE(14) GSK",
    dci: "AMOXICILLINE",
    presentation: "comprimé dispersible 1g, boîte de 14",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "34102",
    nomCommercial: "AUGMENTIN ADULTE 1G/125MG SACH BTE(12) GSK",
    dci: "AMOXICILLINE + ACIDE CLAVULANIQUE",
    presentation: "poudre pour suspension buvable en sachet, boîte de 12",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "34103",
    nomCommercial: "AUGMENTIN ENFANT 100MG/12,5MG/ML SUSP FL(60ML) GSK",
    dci: "AMOXICILLINE + ACIDE CLAVULANIQUE",
    presentation: "poudre pour suspension buvable en flacon de 60ml",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "35800",
    nomCommercial: "OFLOCET 200MG CP PELL SEC BTE(10) SANOFI",
    dci: "OFLOXACINE",
    presentation: "comprimé pelliculé sécable 200mg, boîte de 10",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "35810",
    nomCommercial: "CIFLOX 500MG CP PELL BTE(10) BAYER",
    dci: "CIPROFLOXACINE",
    presentation: "comprimé pelliculé 500mg, boîte de 10",
    fabriquant: "BAYER AG",
    laboratoire: "BAYER PHARMA"
  },
  {
    codeProduit: "34600",
    nomCommercial: "BACTRIM FORTE 800MG/160MG CP BTE(10) ROCHE",
    dci: "SULFAMETHOHAZOLE + TRIMETHOPRIME",
    presentation: "comprimé 800mg/160mg, boîte de 10",
    fabriquant: "ROCHE PHARMA",
    laboratoire: "F. HOFFMANN-LA ROCHE"
  },
  {
    codeProduit: "39100",
    nomCommercial: "ZITHROMAX 250MG CP PELL BTE(6) PFIZER",
    dci: "AZITHROMYCINE",
    presentation: "comprimé pelliculé 250mg, boîte de 6",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "39101",
    nomCommercial: "ZITHROMAX 500MG CP PELL BTE(3) PFIZER",
    dci: "AZITHROMYCINE",
    presentation: "comprimé pelliculé 500mg, boîte de 3",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "37800",
    nomCommercial: "ROCEPHINE 1G/3,5ML INJ IM FL+SOLV ROCHE",
    dci: "CEFTRIAXONE SODIQUE",
    presentation: "poudre et solvant pour solution injectable IM 1g",
    fabriquant: "ROCHE PHARMA",
    laboratoire: "F. HOFFMANN-LA ROCHE"
  },
  {
    codeProduit: "35500",
    nomCommercial: "FLAGYL 500MG CP PELL BTE(14) SANOFI",
    dci: "METRONIDAZOLE",
    presentation: "comprimé pelliculé 500mg, boîte de 14",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "35501",
    nomCommercial: "FLAGYL 4% SUSP BUV FL(125ML) SANOFI",
    dci: "METRONIDAZOLE BENZOATE",
    presentation: "suspension buvable 4%, flacon de 125ml",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },

  // Cardiovasculaire & Hypertension (AMM Madagascar)
  {
    codeProduit: "38500",
    nomCommercial: "AMLOR 5MG GELULE BTE(30) PFIZER",
    dci: "AMLODIPINE BESILATE",
    presentation: "gélule 5mg, boîte de 30",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "38501",
    nomCommercial: "AMLOR 10MG GELULE BTE(30) PFIZER",
    dci: "AMLODIPINE BESILATE",
    presentation: "gélule 10mg, boîte de 30",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "37600",
    nomCommercial: "APROVEL 150MG CP PELL BTE(28) SANOFI",
    dci: "IRBESARTAN",
    presentation: "comprimé pelliculé 150mg, boîte de 28",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37601",
    nomCommercial: "APROVEL 300MG CP PELL BTE(28) SANOFI",
    dci: "IRBESARTAN",
    presentation: "comprimé pelliculé 300mg, boîte de 28",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37602",
    nomCommercial: "COAPROVEL 300MG/12,5MG CP BTE(28) SANOFI",
    dci: "IRBESARTAN + HYDROCHLOROTHIAZIDE",
    presentation: "comprimé pelliculé, boîte de 28",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "38210",
    nomCommercial: "TAREG 80MG CP PELL BTE(28) NOVARTIS",
    dci: "VALSARTAN",
    presentation: "comprimé pelliculé 80mg, boîte de 28",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "38211",
    nomCommercial: "TAREG 160MG CP PELL BTE(28) NOVARTIS",
    dci: "VALSARTAN",
    presentation: "comprimé pelliculé 160mg, boîte de 28",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "36200",
    nomCommercial: "TENORMIN 50MG CP SEC BTE(30) ASTRAZENECA",
    dci: "ATENOLOL",
    presentation: "comprimé sécable 50mg, boîte de 30",
    fabriquant: "ASTRAZENECA UK",
    laboratoire: "ASTRAZENECA"
  },
  {
    codeProduit: "37100",
    nomCommercial: "TRIATEC 2,5MG CP SEC BTE(28) SANOFI",
    dci: "RAMIPRIL",
    presentation: "comprimé sécable 2,5mg, boîte de 28",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37101",
    nomCommercial: "TRIATEC 5MG CP SEC BTE(28) SANOFI",
    dci: "RAMIPRIL",
    presentation: "comprimé sécable 5mg, boîte de 28",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "35200",
    nomCommercial: "LASILIX 40MG CP SEC BTE(30) SANOFI",
    dci: "FUROSEMIDE",
    presentation: "comprimé sécable 40mg, boîte de 30",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "35201",
    nomCommercial: "LASILIX 20MG/2ML INJ AMP BTE(5) SANOFI",
    dci: "FUROSEMIDE",
    presentation: "solution injectable 20mg/2ml, ampoules de 5",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "38600",
    nomCommercial: "TAHOR 10MG CP PELL BTE(28) PFIZER",
    dci: "ATORVASTATINE SODIQUE",
    presentation: "comprimé pelliculé 10mg, boîte de 28",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "38601",
    nomCommercial: "TAHOR 20MG CP PELL BTE(28) PFIZER",
    dci: "ATORVASTATINE SODIQUE",
    presentation: "comprimé pelliculé 20mg, boîte de 28",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "37500",
    nomCommercial: "KARDEGIC 75MG PDRE SOL BUV SACH BTE(30) SANOFI",
    dci: "ACETYLSALICYLATE DE DL-LYSINE",
    presentation: "poudre pour solution buvable en sachet, boîte de 30",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37501",
    nomCommercial: "KARDEGIC 160MG PDRE SOL BUV SACH BTE(30) SANOFI",
    dci: "ACETYLSALICYLATE DE DL-LYSINE",
    presentation: "poudre pour solution buvable en sachet, boîte de 30",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },

  // Analgésiques, Antalgiques & Soins Courants
  {
    codeProduit: "34800",
    nomCommercial: "EFFERALGAN 500MG CP EFF BTE(16) UPSA",
    dci: "PARACETAMOL",
    presentation: "comprimé effervescent 500mg, boîte de 16",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA SAS"
  },
  {
    codeProduit: "34801",
    nomCommercial: "EFFERALGAN 1G CP EFF BTE(8) UPSA",
    dci: "PARACETAMOL",
    presentation: "comprimé effervescent 1g, boîte de 8",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA SAS"
  },
  {
    codeProduit: "34810",
    nomCommercial: "DAFALGAN 500MG CP BTE(16) UPSA",
    dci: "PARACETAMOL",
    presentation: "comprimé 500mg, boîte de 16",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA SAS"
  },
  {
    codeProduit: "34811",
    nomCommercial: "DAFALGAN 1G CP PELL BTE(8) UPSA",
    dci: "PARACETAMOL",
    presentation: "comprimé pelliculé 1g, boîte de 8",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA SAS"
  },
  {
    codeProduit: "38300",
    nomCommercial: "TOPALGIC 50MG GELULE BTE(30) RECORDATI",
    dci: "TRAMADOL CHLORHYDRATE",
    presentation: "gélule 50mg, boîte de 30",
    fabriquant: "SOPHARTEX",
    laboratoire: "RECORDATI"
  },
  {
    codeProduit: "38301",
    nomCommercial: "TOPALGIC 100MG/2ML INJ AMP BTE(5) RECORDATI",
    dci: "TRAMADOL CHLORHYDRATE",
    presentation: "solution injectable 100mg/2ml, ampoules de 5",
    fabriquant: "SOPHARTEX",
    laboratoire: "RECORDATI"
  },
  {
    codeProduit: "38400",
    nomCommercial: "ACUPAN 20MG/2ML INJ AMP BTE(5) VIATRIS",
    dci: "NEFOPAM CHLORHYDRATE",
    presentation: "solution injectable 20mg/2ml, ampoules de 5",
    fabriquant: "MEDA MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },

  // Ophtalmologie & Dermatologie Spécialisée
  {
    codeProduit: "36600",
    nomCommercial: "TOBREX 0,3% COLLYRE FL(5ML) NOVARTIS",
    dci: "TOBRAMYCINE",
    presentation: "collyre en solution 0,3%, flacon de 5ml",
    fabriquant: "ALCON-COUVREUR",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "36610",
    nomCommercial: "MAXIDEX 0,1% COLLYRE FL(5ML) NOVARTIS",
    dci: "DEXAMETHASONE",
    presentation: "collyre en suspension 0,1%, flacon de 5ml",
    fabriquant: "ALCON-COUVREUR",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "37700",
    nomCommercial: "OTIPAX GTTES AURICULAIRES FL(15ML) BIOCODEX",
    dci: "PHENAZONE + PROCAINE CHLORHYDRATE",
    presentation: "gouttes auriculaire en solution, flacon de 15ml",
    fabriquant: "BIOCODEX",
    laboratoire: "BIOCODEX"
  },

  // Antihistaminiques & Allergies (AMM Madagascar)
  {
    codeProduit: "36000",
    nomCommercial: "ZYRTEC 10MG CP PELL BTE(15) UCB",
    dci: "CETIRIZINE DICHLORHYDRATE",
    presentation: "comprimé pelliculé 10mg, boîte de 15",
    fabriquant: "UCB PHARMA",
    laboratoire: "UCB PHARMA"
  },
  {
    codeProduit: "36001",
    nomCommercial: "ZYRTEC 10MG/ML GTTES BUV FL(15ML) UCB",
    dci: "CETIRIZINE DICHLORHYDRATE",
    presentation: "solution buvable en gouttes, flacon de 15ml",
    fabriquant: "UCB PHARMA",
    laboratoire: "UCB PHARMA"
  },
  {
    codeProduit: "36010",
    nomCommercial: "AERIUS 5MG CP PELL BTE(15) ORGANON",
    dci: "DESLORATADINE",
    presentation: "comprimé pelliculé 5mg, boîte de 15",
    fabriquant: "CENEXI HSC",
    laboratoire: "ORGANON France"
  },
  {
    codeProduit: "36011",
    nomCommercial: "AERIUS 0,5MG/ML SIROP FL(150ML) ORGANON",
    dci: "DESLORATADINE",
    presentation: "sirop 0,5mg/ml, flacon de 150ml",
    fabriquant: "CENEXI HSC",
    laboratoire: "ORGANON France"
  },
  {
    codeProduit: "35900",
    nomCommercial: "PRIMALAN 5MG CP BTE(14) RECORDATI",
    dci: "MEQUITAZINE",
    presentation: "comprimé 5mg, boîte de 14",
    fabriquant: "SOPHARTEX",
    laboratoire: "RECORDATI"
  },

  // Antihelminthiques & Antiparasitaires (AMM Madagascar)
  {
    codeProduit: "36300",
    nomCommercial: "ZENTEL 400MG CP BTE(1) GSK",
    dci: "ALBENDAZOLE",
    presentation: "comprimé à croquer 400mg, boîte de 1",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "36301",
    nomCommercial: "ZENTEL 4% SUSP BUV FL(10ML) GSK",
    dci: "ALBENDAZOLE",
    presentation: "suspension buvable 4%, flacon de 10ml",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "36310",
    nomCommercial: "FLUVERMAL 100MG CP BTE(6) JANSSEN",
    dci: "MEBENDAZOLE",
    presentation: "comprimé 100mg, boîte de 6",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "36311",
    nomCommercial: "FLUVERMAL 2% SUSP BUV FL(30ML) JANSSEN",
    dci: "MEBENDAZOLE",
    presentation: "suspension buvable 2%, flacon de 30ml",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "36320",
    nomCommercial: "STROMECTOL 3MG CP BTE(4) MSD",
    dci: "IVERMECTINE",
    presentation: "comprimé 3mg, boîte de 4",
    fabriquant: "MERCK SHARP & DOHME",
    laboratoire: "MSD FRANCE"
  },

  // Antiulcéreux & Antiacides (AMM Madagascar)
  {
    codeProduit: "35000",
    nomCommercial: "MOPRAL 20MG GELULE BTE(14) ASTRAZENECA",
    dci: "OMEPRAZOLE",
    presentation: "gélule gastro-résistante 20mg, boîte de 14",
    fabriquant: "ASTRAZENECA AB",
    laboratoire: "ASTRAZENECA"
  },
  {
    codeProduit: "35010",
    nomCommercial: "INEXIUM 20MG CP PELL BTE(14) ASTRAZENECA",
    dci: "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE",
    presentation: "comprimé pelliculé 20mg, boîte de 14",
    fabriquant: "ASTRAZENECA AB",
    laboratoire: "ASTRAZENECA"
  },
  {
    codeProduit: "35011",
    nomCommercial: "INEXIUM 40MG CP PELL BTE(14) ASTRAZENECA",
    dci: "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE",
    presentation: "comprimé pelliculé 40mg, boîte de 14",
    fabriquant: "ASTRAZENECA AB",
    laboratoire: "ASTRAZENECA"
  },
  {
    codeProduit: "35020",
    nomCommercial: "MAALOX MAUX DE ESTOMAC CP A CROQUER BTE(40) SANOFI",
    dci: "HYDROXYDE D’ALUMINIUM + HYDROXYDE DE MAGNESIUM",
    presentation: "comprimé à croquer, boîte de 40",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "35021",
    nomCommercial: "MAALOX SUSP BUV SACH BTE(20) SANOFI",
    dci: "HYDROXYDE D’ALUMINIUM + HYDROXYDE DE MAGNESIUM",
    presentation: "suspension buvable en sachet de 4,3ml, boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "35030",
    nomCommercial: "GAVISCON SUSP BUV SACH BTE(24) RECKITT",
    dci: "ALGINATE DE SODIUM + BICARBONATE DE SODIUM",
    presentation: "suspension buvable en sachet de 10ml, boîte de 24",
    fabriquant: "RECKITT BENCKISER HEALTHCARE",
    laboratoire: "RECKITT BENCKISER"
  },

  // Solutés de Perfusion & Électrolytes (Usage Hospitalier AMM Madagascar)
  {
    codeProduit: "39800",
    nomCommercial: "SERUM PHYSIOLOGIQUE 0,9% VIAFLO POCHE(500ML) BAXTER",
    dci: "CHLORURE DE SODIUM",
    presentation: "solution pour perfusion 0,9%, poche de 500ml",
    fabriquant: "BAXTER S.A.",
    laboratoire: "BAXTER MEDICAL"
  },
  {
    codeProduit: "39801",
    nomCommercial: "SERUM PHYSIOLOGIQUE 0,9% VIAFLO POCHE(1000ML) BAXTER",
    dci: "CHLORURE DE SODIUM",
    presentation: "solution pour perfusion 0,9%, poche de 1000ml",
    fabriquant: "BAXTER S.A.",
    laboratoire: "BAXTER MEDICAL"
  },
  {
    codeProduit: "39810",
    nomCommercial: "SERUM GLUCOSE 5% VIAFLO POCHE(500ML) BAXTER",
    dci: "GLUCOSE MONOHYDRATE",
    presentation: "solution pour perfusion 5%, poche de 500ml",
    fabriquant: "BAXTER S.A.",
    laboratoire: "BAXTER MEDICAL"
  },
  {
    codeProduit: "39820",
    nomCommercial: "RINGER LACTATE VIAFLO POCHE(500ML) BAXTER",
    dci: "CHLORURE DE SODIUM + CHLORURE DE POTASSIUM + CHLORURE DE CALCIUM + LACTATE DE SODIUM",
    presentation: "solution pour perfusion, poche de 500ml",
    fabriquant: "BAXTER S.A.",
    laboratoire: "BAXTER MEDICAL"
  },

  // Vitamines, Minéraux & Hématologie
  {
    codeProduit: "38700",
    nomCommercial: "TARDYFERON 80MG CP PELL BTE(30) PIERRE FABRE",
    dci: "SULFATE FERREUX DESSICHE",
    presentation: "comprimé pelliculé 80mg de fer élément, boîte de 30",
    fabriquant: "PIERRE FABRE MEDICAMENT PRODUCTION",
    laboratoire: "PIERRE FABRE MEDICAMENT"
  },
  {
    codeProduit: "38701",
    nomCommercial: "TARDYFERON B9 CP PELL BTE(30) PIERRE FABRE",
    dci: "SULFATE FERREUX + ACIDE FOLIQUE",
    presentation: "comprimé pelliculé, boîte de 30",
    fabriquant: "PIERRE FABRE MEDICAMENT PRODUCTION",
    laboratoire: "PIERRE FABRE MEDICAMENT"
  },
  {
    codeProduit: "38710",
    nomCommercial: "SPECIAFOLDINE 5MG CP BTE(28) SANOFI",
    dci: "ACIDE FOLIQUE",
    presentation: "comprimé 5mg, boîte de 28",
    fabriquant: "SOPHARTEX",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "38720",
    nomCommercial: "UVESTEROL D 1500 UI/ML SOL BUV FL(20ML) CRINEX",
    dci: "ERGOINOCALCIFEROL (VITAMINE D2)",
    presentation: "solution buvable en gouttes, flacon de 20ml",
    fabriquant: "LABORATOIRES CRINEX",
    laboratoire: "LABORATOIRES CRINEX"
  },
  {
    codeProduit: "38730",
    nomCommercial: "MAGNE B6 CP PELL BTE(50) SANOFI",
    dci: "MAGNESIUM LACTATE DIHYDRATE + PYRIDOXINE CHLORHYDRATE",
    presentation: "comprimé pelliculé, boîte de 50",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },

  // Pédiatrie & Réhydratation (AMM Madagascar)
  {
    codeProduit: "39900",
    nomCommercial: "SRO ORSALITE PDRE SOL BUV SACH BTE(10) PHARMATIS",
    dci: "GLUCOSE + SODIUM + POTASSIUM + CHLORURE + CITRATE",
    presentation: "poudre pour solution de réhydratation orale, boîte de 10 sachets",
    fabriquant: "PHARMATIS",
    laboratoire: "LABORATOIRE PHARMATIS"
  },
  {
    codeProduit: "39910",
    nomCommercial: "ZINC PHARMA 20MG CP DISP BTE(100) ZINCFORT",
    dci: "SULFATE DE ZINC MONOHYDRATE",
    presentation: "comprimé dispersible 20mg, boîte de 100",
    fabriquant: "NUTRISET",
    laboratoire: "NUTRISET S.A.S"
  },
  {
    codeProduit: "34820",
    nomCommercial: "DOLIPRANE 2,4% SUSP BUV FL(100ML) SANOFI",
    dci: "PARACETAMOL",
    presentation: "suspension buvable sans sucre 2,4%, flacon de 100ml avec seringue doseuse",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "34821",
    nomCommercial: "DOLIPRANE 100MG SUPPO BTE(10) SANOFI",
    dci: "PARACETAMOL",
    presentation: "suppositoire 100mg, boîte de 10",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "34822",
    nomCommercial: "DOLIPRANE 200MG SUPPO BTE(10) SANOFI",
    dci: "PARACETAMOL",
    presentation: "suppositoire 200mg, boîte de 10",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "34110",
    nomCommercial: "ORACILLINE 1MUI CP SEC BTE(12) SANTONI",
    dci: "PHENEXYMETHYLPENICILLINE POTASSIQUE",
    presentation: "comprimé sécable 1 000 000 UI, boîte de 12",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "34120",
    nomCommercial: "EXTENCILLINE 1,2 MUI INJ IM FL+SOLV SANOFI",
    dci: "BENZATHINE BENZYLPENICILLINE",
    presentation: "poudre et solvant pour suspension injectable IM 1,2 MUI",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "34121",
    nomCommercial: "EXTENCILLINE 2,4 MUI INJ IM FL+SOLV SANOFI",
    dci: "BENZATHINE BENZYLPENICILLINE",
    presentation: "poudre et solvant pour suspension injectable IM 2,4 MUI",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },

  // Endocrinologie, Thyroïde & Rhumatologie
  {
    codeProduit: "37900",
    nomCommercial: "LEVOTHYROX 25MCG CP SEC BTE(30) MERCK",
    dci: "LEVOTHYROXINE SODIQUE",
    presentation: "comprimé sécable 25mcg, boîte de 30",
    fabriquant: "MERCK KGaA",
    laboratoire: "MERCK SANTE"
  },
  {
    codeProduit: "37901",
    nomCommercial: "LEVOTHYROX 50MCG CP SEC BTE(30) MERCK",
    dci: "LEVOTHYROXINE SODIQUE",
    presentation: "comprimé sécable 50mcg, boîte de 30",
    fabriquant: "MERCK KGaA",
    laboratoire: "MERCK SANTE"
  },
  {
    codeProduit: "37902",
    nomCommercial: "LEVOTHYROX 100MCG CP SEC BTE(30) MERCK",
    dci: "LEVOTHYROXINE SODIQUE",
    presentation: "comprimé sécable 100mcg, boîte de 30",
    fabriquant: "MERCK KGaA",
    laboratoire: "MERCK SANTE"
  },
  {
    codeProduit: "37300",
    nomCommercial: "ALLOPURINOL 100MG CP BTE(28) SANOFI",
    dci: "ALLOPURINOL",
    presentation: "comprimé 100mg, boîte de 28",
    fabriquant: "SOPHARTEX",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37301",
    nomCommercial: "ALLOPURINOL 300MG CP BTE(28) SANOFI",
    dci: "ALLOPURINOL",
    presentation: "comprimé 300mg, boîte de 28",
    fabriquant: "SOPHARTEX",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "37310",
    nomCommercial: "COLCHICINE 1MG CP BTE(20) MAYOLY",
    dci: "COLCHICINE",
    presentation: "comprimé 1mg, boîte de 20",
    fabriquant: "MAYOLY SPINDLER",
    laboratoire: "MAYOLY SPINDLER"
  },

  // Urgences, Antispasmodiques & Anesthésie (AMM Madagascar)
  {
    codeProduit: "39600",
    nomCommercial: "SPASFON 80MG CP PELL BTE(30) TEVA",
    dci: "PHLOROGLUCINOL + TRIMETHYLPHLOROGLUCINOL",
    presentation: "comprimé pelliculé 80mg, boîte de 30",
    fabriquant: "TEVA SANTE",
    laboratoire: "TEVA SANTE"
  },
  {
    codeProduit: "39601",
    nomCommercial: "SPASFON 40MG/4ML INJ AMP BTE(6) TEVA",
    dci: "PHLOROGLUCINOL",
    presentation: "solution injectable 40mg/4ml, ampoules de 6",
    fabriquant: "TEVA SANTE",
    laboratoire: "TEVA SANTE"
  },
  {
    codeProduit: "39610",
    nomCommercial: "ADRENALINE 1MG/1ML INJ AMP BTE(10) AGUETTANT",
    dci: "ADRENALINE TARTRATE",
    presentation: "solution injectable 1mg/1ml, ampoules de 10",
    fabriquant: "LABORATOIRE AGUETTANT",
    laboratoire: "AGUETTANT"
  },
  {
    codeProduit: "39620",
    nomCommercial: "ATROPINE SULFATE 1MG/1ML INJ AMP BTE(10) AGUETTANT",
    dci: "ATROPINE SULFATE",
    presentation: "solution injectable 1mg/1ml, ampoules de 10",
    fabriquant: "LABORATOIRE AGUETTANT",
    laboratoire: "AGUETTANT"
  },

  // Produits Traditionnels Améliorés IMRA & Pharmacopée Malagasy
  {
    codeProduit: "40680",
    nomCommercial: "MADAGASCARIENSIS SYRUP FL (200ML) IMRA",
    dci: "CINNAMOMUM MADAGASCARIENSE + EUCALYPTUS CITRIODORA",
    presentation: "sirop pectorale, flacon de 200ml",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40681",
    nomCommercial: "RAVINTSARA HUILE ESSENTIELLE PURE 1FL X 10ML IMRA",
    dci: "CINNAMOMUM CAMPHORA CT CINEOTE (100% PURE ET NATURELLE)",
    presentation: "flacon compte-gouttes de 10ml",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40682",
    nomCommercial: "KATRAFAY HUILE ESSENTIELLE PURE 1FL X 10ML IMRA",
    dci: "CEDRELOPSIS GREVEI (100% PURE ET NATURELLE)",
    presentation: "flacon compte-gouttes de 10ml",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40683",
    nomCommercial: "NIAOULI HUILE ESSENTIELLE PURE 1FL X 10ML HOMEOPHARMA",
    dci: "MELALEUCA QUINQUENERVIA (100% PURE ET NATURELLE)",
    presentation: "flacon compte-gouttes de 10ml",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA",
    hasRcp: false
  },

  // Gynecologie, Contraception & Santé Maternelle (AMM Madagascar / DPA)
  {
    codeProduit: "41100",
    nomCommercial: "MICROGYNON 0,15MG/0,03MG CP DRG BTE(3X21) BAYER",
    dci: "LEVONORGESTREL + ETHINYLESTRADIOL",
    presentation: "comprimé dragéifié, boîte de 3 plaquettes de 21",
    fabriquant: "BAYER AG",
    laboratoire: "BAYER PHARMA"
  },
  {
    codeProduit: "41101",
    nomCommercial: "DEPO-PROVERA 150MG/ML SUSP INJ IM FL(1ML) PFIZER",
    dci: "MEDROXYPROGESTERONE ACETATE",
    presentation: "suspension injectable IM 150mg/ml, flacon de 1ml",
    fabriquant: "PFIZER MANUFACTURING BELGIUM",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "41110",
    nomCommercial: "POSTINOR 0,75MG CP BTE(2) GEDEON RICHTER",
    dci: "LEVONORGESTREL",
    presentation: "comprimé 0,75mg, boîte de 2",
    fabriquant: "GEDEON RICHTER PLC",
    laboratoire: "GEDEON RICHTER"
  },
  {
    codeProduit: "41120",
    nomCommercial: "OXYTOCINE 10 UI/ML INJ AMP BTE(10) SANOFI",
    dci: "OXYTOCINE",
    presentation: "solution injectable 10 UI/ml, ampoules de 10",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },

  // Pneumologie & Asthme (AMM Madagascar / DPA)
  {
    codeProduit: "41200",
    nomCommercial: "VENTOLINE 100MCG/DOSE SUSP INHAL FL(200DOSES) GSK",
    dci: "SALBUTAMOL SULFATE",
    presentation: "suspension pour inhalation en flacon pressurisé de 200 doses",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "41201",
    nomCommercial: "VENTOLINE 0,5MG/1ML INJ AMP BTE(5) GSK",
    dci: "SALBUTAMOL SULFATE",
    presentation: "solution injectable 0,5mg/1ml, ampoules de 5",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "41210",
    nomCommercial: "PULMICORT 0,5MG/2ML SUSP P INHAL AMP BTE(20) ASTRAZENECA",
    dci: "BUDESONIDE",
    presentation: "suspension pour nébulisation en récipient unidose de 2ml, boîte de 20",
    fabriquant: "ASTRAZENECA AB",
    laboratoire: "ASTRAZENECA"
  },
  {
    codeProduit: "41220",
    nomCommercial: "SYMBICORT TURBUHALER 160/4,5MCG INHAL FL(120DOSES) ASTRAZENECA",
    dci: "BUDESONIDE + FORMOTEROL FUMARATE",
    presentation: "poudre pour inhalation Turbuhaler de 120 doses",
    fabriquant: "ASTRAZENECA AB",
    laboratoire: "ASTRAZENECA"
  },

  // Diabétologie & Métabolisme (AMM Madagascar / DPA)
  {
    codeProduit: "41300",
    nomCommercial: "GLUCOPHAGE 500MG CP PELL BTE(30) MERCK",
    dci: "METFORMINE CHLORHYDRATE",
    presentation: "comprimé pelliculé 500mg, boîte de 30",
    fabriquant: "MERCK SANTE",
    laboratoire: "MERCK SANTE"
  },
  {
    codeProduit: "41301",
    nomCommercial: "GLUCOPHAGE 850MG CP PELL BTE(30) MERCK",
    dci: "METFORMINE CHLORHYDRATE",
    presentation: "comprimé pelliculé 850mg, boîte de 30",
    fabriquant: "MERCK SANTE",
    laboratoire: "MERCK SANTE"
  },
  {
    codeProduit: "41302",
    nomCommercial: "GLUCOPHAGE 1000MG CP PELL BTE(30) MERCK",
    dci: "METFORMINE CHLORHYDRATE",
    presentation: "comprimé pelliculé 1000mg, boîte de 30",
    fabriquant: "MERCK SANTE",
    laboratoire: "MERCK SANTE"
  },
  {
    codeProduit: "41310",
    nomCommercial: "DIAMICRON 60MG CP LIB MOD BTE(30) SERVIER",
    dci: "GLICLAZIDE",
    presentation: "comprimé à libération modifiée 60mg, boîte de 30",
    fabriquant: "LES LABORATOIRES SERVIER",
    laboratoire: "SERVIER"
  },
  {
    codeProduit: "41320",
    nomCommercial: "LANTUS SOLOSTAR 100 U/ML INJ STYLO BTE(5) SANOFI",
    dci: "INSULINE GLARGINE",
    presentation: "solution injectable en stylo prérempli SoloStar 3ml, boîte de 5",
    fabriquant: "SANOFI-AVENTIS DEUTSCHLAND",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41321",
    nomCommercial: "ACTRAPID HM 100 UI/ML FL(10ML) NOVO NORDISK",
    dci: "INSULINE HUMAINE",
    presentation: "solution injectable en flacon de 10ml",
    fabriquant: "NOVO NORDISK A/S",
    laboratoire: "NOVO NORDISK"
  },

  // Neuro-Psychiatrie & Anti-épileptiques (AMM Madagascar / DPA)
  {
    codeProduit: "41400",
    nomCommercial: "DEPAKINE 500MG CP PELL CHRONO BTE(30) SANOFI",
    dci: "VALPROATE DE SODIUM + ACIDE VALPROIQUE",
    presentation: "comprimé pelliculé sécable à libération prolongée 500mg, boîte de 30",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41410",
    nomCommercial: "TEGRETOL 200MG CP SEC BTE(50) NOVARTIS",
    dci: "CARBAMAZEPINE",
    presentation: "comprimé sécable 200mg, boîte de 50",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "41420",
    nomCommercial: "GARDENAL 100MG CP BTE(20) SANOFI",
    dci: "PHENOBARBITAL",
    presentation: "comprimé 100mg, boîte de 20",
    fabriquant: "SOPHARTEX",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41430",
    nomCommercial: "VALIUM 10MG/2ML INJ AMP BTE(6) ROCHE",
    dci: "DIAZEPAM",
    presentation: "solution injectable 10mg/2ml, ampoules de 6",
    fabriquant: "ROCHE PHARMA",
    laboratoire: "F. HOFFMANN-LA ROCHE"
  },
  {
    codeProduit: "41431",
    nomCommercial: "VALIUM 5MG CP BTE(30) ROCHE",
    dci: "DIAZEPAM",
    presentation: "comprimé 5mg, boîte de 30",
    fabriquant: "ROCHE PHARMA",
    laboratoire: "F. HOFFMANN-LA ROCHE"
  },

  // Pneumo-phtisiologie & Anti-Tuberculeux (Programme National AMM Madagascar)
  {
    codeProduit: "41500",
    nomCommercial: "RIFADIN 300MG GELULE BTE(100) SANOFI",
    dci: "RIFAMPICINE",
    presentation: "gélule 300mg, boîte de 100",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41510",
    nomCommercial: "RIMIFON 150MG CP BTE(100) SANOFI",
    dci: "ISONIAZIDE",
    presentation: "comprimé 150mg, boîte de 100",
    fabriquant: "SOPHARTEX",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41520",
    nomCommercial: "PIRILENE 500MG CP BTE(100) SANOFI",
    dci: "PYRAZINAMIDE",
    presentation: "comprimé 500mg, boîte de 100",
    fabriquant: "SOPHARTEX",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41530",
    nomCommercial: "DEXAMETHASONE 4MG/1ML INJ AMP BTE(10) AGUETTANT",
    dci: "DEXAMETHASONE SODIUM PHOSPHATE",
    presentation: "solution injectable 4mg/1ml, ampoules de 10",
    fabriquant: "LABORATOIRE AGUETTANT",
    laboratoire: "AGUETTANT"
  },

  // Anesthésie, Réanimation & Soins Intensifs Hospitaliers (AMM Madagascar)
  {
    codeProduit: "41600",
    nomCommercial: "XYLOCAINE 2% SANS CONSERVATEUR INJ FL(20ML) ASPEN",
    dci: "LIDOCAINE CHLORHYDRATE",
    presentation: "solution injectable 2%, flacon de 20ml",
    fabriquant: "RECIPHARM MONTS",
    laboratoire: "ASPEN PHARMA"
  },
  {
    codeProduit: "41610",
    nomCommercial: "PROPOFOL FRESENIUS 1% (10MG/ML) EMULSION INJ FL(20ML) FRESENIUS",
    dci: "PROPOFOL",
    presentation: "émulsion injectable IV 1%, flacon de 20ml",
    fabriquant: "FRESENIUS KABI AG",
    laboratoire: "FRESENIUS KABI"
  },
  {
    codeProduit: "41620",
    nomCommercial: "CELOCURINE 100MG/2ML INJ AMP BTE(10) SANOFI",
    dci: "SUXAMETHONIUM CHLORHYDRATE",
    presentation: "solution injectable 100mg/2ml, ampoules de 10",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41630",
    nomCommercial: "DOBUTAMINE 250MG/20ML INJ FL BTE(1) TEVA",
    dci: "DOBUTAMINE CHLORHYDRATE",
    presentation: "solution pour perfusion 250mg/20ml, flacon de 1",
    fabriquant: "TEVA PHARMA",
    laboratoire: "TEVA SANTE"
  },

  // Urologie & Néphrologie (AMM Madagascar)
  {
    codeProduit: "41700",
    nomCommercial: "OMIX LP 0,4MG GELULE A LIB PROLONG BTE(30) ASTELLAS",
    dci: "TAMSULOSINE CHLORHYDRATE",
    presentation: "gélule à libération prolongée 0,4mg, boîte de 30",
    fabriquant: "ASTELLAS PHARMA",
    laboratoire: "ASTELLAS PHARMA"
  },
  {
    codeProduit: "41710",
    nomCommercial: "PROSCAR 5MG CP PELL BTE(28) MSD",
    dci: "FINASTERIDE",
    presentation: "comprimé pelliculé 5mg, boîte de 28",
    fabriquant: "MERCK SHARP & DOHME",
    laboratoire: "MSD FRANCE"
  },
  {
    codeProduit: "41720",
    nomCommercial: "ALDACTONE 50MG CP SEC BTE(30) PFIZER",
    dci: "SPIRONOLACTONE",
    presentation: "comprimé sécable 50mg, boîte de 30",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },

  // Ophtalmologie Glaucome & Anti-Infectieux (AMM Madagascar)
  {
    codeProduit: "41800",
    nomCommercial: "TIMOPTOL 0,5% COLLYRE FL(5ML) SANTEN",
    dci: "TIMOLOL MALEATE",
    presentation: "collyre en solution 0,5%, flacon de 5ml",
    fabriquant: "SANTEN OY",
    laboratoire: "SANTEN"
  },
  {
    codeProduit: "41810",
    nomCommercial: "CILOXAN 0,3% COLLYRE FL(5ML) NOVARTIS",
    dci: "CIPROFLOXACINE CHLORHYDRATE",
    presentation: "collyre en solution 0,3%, flacon de 5ml",
    fabriquant: "ALCON-COUVREUR",
    laboratoire: "NOVARTIS PHARMA"
  },

  // Pharmacopée & Extraits Naturels Reconnus Madagascar (Vaniala / Homeopharma)
  {
    codeProduit: "40690",
    nomCommercial: "VANIALA BAUME RAVINTSARA POT(50G) VANIALA",
    dci: "BAUME CINNAMOMUM CAMPHORA + CERA ALBA",
    presentation: "baume de massage apaisant, pot de 50g",
    fabriquant: "VANIALA MADAGASCAR",
    laboratoire: "VANIALA PHYTOTHERAPIE",
    hasRcp: false
  },
  {
    codeProduit: "40691",
    nomCommercial: "HOMEOPHARMA SIROP KOF-LESS FL(125ML) HOMEOPHARMA",
    dci: "EXTRACTS OF EUCALYPTUS + CINNAMOMUM + THYMUS",
    presentation: "sirop adoucissant des voies respiratoires, flacon de 125ml",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA",
    hasRcp: false
  },

  // Gastro-Entérologie, Antiémétiques & Motilité Digestive (AMM Madagascar)
  {
    codeProduit: "41900",
    nomCommercial: "MOTILIUM 10MG CP PELL BTE(30) JANSSEN",
    dci: "DOMPERIDONE",
    presentation: "comprimé pelliculé 10mg, boîte de 30",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "41901",
    nomCommercial: "MOTILIUM 1MG/ML SUSP BUV FL(200ML) JANSSEN",
    dci: "DOMPERIDONE",
    presentation: "suspension buvable 1mg/ml avec pipette, flacon de 200ml",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "41910",
    nomCommercial: "PRIMPERAN 10MG CP SEC BTE(40) SANOFI",
    dci: "METOCLOPRAMIDE CHLORHYDRATE",
    presentation: "comprimé sécable 10mg, boîte de 40",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41911",
    nomCommercial: "PRIMPERAN 10MG/2ML INJ AMP BTE(6) SANOFI",
    dci: "METOCLOPRAMIDE CHLORHYDRATE",
    presentation: "solution injectable 10mg/2ml, ampoules de 6",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41920",
    nomCommercial: "SMECTA ORANGE-VANILLE PDRE SUSP BUV SACH BTE(30) IPSEN",
    dci: "DIOSMECTITE",
    presentation: "poudre pour suspension buvable en sachet, boîte de 30",
    fabriquant: "BEAUFOUR IPSEN INDUSTRIE",
    laboratoire: "IPSEN PHARMA"
  },
  {
    codeProduit: "41930",
    nomCommercial: "IMODIUM 2MG GELULE BTE(20) JANSSEN",
    dci: "LOPERAMIDE CHLORHYDRATE",
    presentation: "gélule 2mg, boîte de 20",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "41940",
    nomCommercial: "ERCEFURYL 200MG GELULE BTE(28) SANOFI",
    dci: "NIFUROXAZIDE",
    presentation: "gélule 200mg, boîte de 28",
    fabriquant: "SOPHARTEX",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "41950",
    nomCommercial: "SPASFON LYOC 80MG CP LYOPHILISAT BTE(10) TEVA",
    dci: "PHLOROGLUCINOL HYDRATE",
    presentation: "lyophilisat oral 80mg, boîte de 10",
    fabriquant: "TEVA SANTE",
    laboratoire: "TEVA SANTE"
  },

  // Dermatologie, Antiseptiques & Antifongiques Topiques (AMM Madagascar)
  {
    codeProduit: "42000",
    nomCommercial: "BETADINE SCRUB 4% SOL POUR APPLICATION CUTANEE FL(125ML) MEDA",
    dci: "POVIDONE IODE",
    presentation: "solution pour application cutanée moussante 4%, flacon de 125ml",
    fabriquant: "MEDA MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "42001",
    nomCommercial: "BETADINE DERMIQUE 10% SOL CUTANEE FL(125ML) MEDA",
    dci: "POVIDONE IODE",
    presentation: "solution pour application cutanée 10%, flacon de 125ml",
    fabriquant: "MEDA MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "42010",
    nomCommercial: "BISEPTINE SOL CUTANEE FL(250ML) BAYER",
    dci: "CHLORHEXIDINE GLUCONATE + BENZALKONIUM CHLORURE + BENZYLIC ALCOHOL",
    presentation: "solution pour application cutanée, flacon de 250ml",
    fabriquant: "BAYER CONSUMER CARE",
    laboratoire: "BAYER HEALTHCARE"
  },
  {
    codeProduit: "42020",
    nomCommercial: "DERMOVAL 0,05% CREME TUBE(30G) GSK",
    dci: "CLOBETASOL PROPIONATE",
    presentation: "crème dermatologique 0,05%, tube de 30g",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "42030",
    nomCommercial: "DIPROSONE 0,05% CREME TUBE(30G) ORGANON",
    dci: "BETAMETHASONE DIPROPIONATE",
    presentation: "crème dermatologique 0,05%, tube de 30g",
    fabriquant: "CENEXI HSC",
    laboratoire: "ORGANON France"
  },
  {
    codeProduit: "42040",
    nomCommercial: "PEVARYL 1% CREME TUBE(30G) JANSSEN",
    dci: "ECONAZOLE NITRATE",
    presentation: "crème dermatologique 1%, tube de 30g",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "42050",
    nomCommercial: "FLAMMAZINE 1% CREME POT(500G) SMITH & NEPHEW",
    dci: "SULFADIAZINE ARGENIQUE",
    presentation: "crème pour brûlures 1%, pot de 500g",
    fabriquant: "SMITH & NEPHEW PHARMA",
    laboratoire: "SMITH & NEPHEW"
  },

  // ORL, Stomatologie & Broncho-pulmonaire (AMM Madagascar)
  {
    codeProduit: "42100",
    nomCommercial: "RHINATHIOL ADULTE 5% SIROP FL(200ML) SANOFI",
    dci: "CARBOCISTEINE",
    presentation: "sirop sans sucre 5%, flacon de 200ml",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "42101",
    nomCommercial: "RHINATHIOL ENFANT 2% SIROP FL(125ML) SANOFI",
    dci: "CARBOCISTEINE",
    presentation: "sirop enfant 2%, flacon de 125ml",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "42110",
    nomCommercial: "MUCOMYST 200MG PDRE SUSP BUV SACH BTE(30) UPSA",
    dci: "ACETYLCESTINE",
    presentation: "poudre pour suspension buvable 200mg, boîte de 30",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA SAS"
  },
  {
    codeProduit: "42120",
    nomCommercial: "HEXASPRAY 750MG SOL POUR PULVERISATION BUCCALE FL(30G) BOUCHARA",
    dci: "BICLOTYMOL",
    presentation: "solution pour pulvérisation buccale, flacon pressurisé de 30g",
    fabriquant: "LABORATOIRES BOUCHARA-RECORDATI",
    laboratoire: "RECORDATI"
  },
  {
    codeProduit: "42130",
    nomCommercial: "LYSOPAINE MIEL CITRON CP A SUCER BTE(36) SANOFI",
    dci: "CETYLPYRIDINIUM CHLORURE + LYSOZYME CHLORHYDRATE",
    presentation: "comprimé à sucer, boîte de 36",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },

  // Anti-inflammatoires, Rhumatologie & Antalgiques Majeurs (AMM Madagascar)
  {
    codeProduit: "42200",
    nomCommercial: "BI-PROFENID 150MG CP SEC LIB PROLONG BTE(20) SANOFI",
    dci: "KETOPROFENE",
    presentation: "comprimé sécable à libération prolongée 150mg, boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "42201",
    nomCommercial: "PROFENID 100MG/2ML INJ IM AMP BTE(6) SANOFI",
    dci: "KETOPROFENE",
    presentation: "solution injectable IM 100mg/2ml, ampoules de 6",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "42210",
    nomCommercial: "VOLTARENE 75MG/3ML INJ IM AMP BTE(5) NOVARTIS",
    dci: "DICLOFENAC SODIQUE",
    presentation: "solution injectable IM 75mg/3ml, ampoules de 5",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "42211",
    nomCommercial: "VOLTARENE EMULGEL 1% GEL TUBE(50G) GSK",
    dci: "DICLOFENAC DIETHYLAMINE",
    presentation: "gel pour application cutanée 1%, tube de 50g",
    fabriquant: "GLAXOSMITHKLINE CONSUMER HEALTHCARE",
    laboratoire: "GSK CONSUMER HEALTHCARE"
  },
  {
    codeProduit: "42220",
    nomCommercial: "ANTADYS 100MG CP PELL BTE(15) RECORDATI",
    dci: "FLURBIPROFENE",
    presentation: "comprimé pelliculé 100mg, boîte de 15",
    fabriquant: "SOPHARTEX",
    laboratoire: "RECORDATI"
  },

  // Vaccins & Biologiques (Programme National de Vaccination & AMM Madagascar)
  {
    codeProduit: "42300",
    nomCommercial: "VERORAB VACCIN ANTIRABIQUE INJ FL+SOLV SANOFIPASTEUR",
    dci: "VACCIN ANTIRABIQUE INACTIVE PREPARE SUR CELLULES VERO",
    presentation: "poudre et solvant pour suspension injectable, flacon unidose",
    fabriquant: "SANOFI PASTEUR",
    laboratoire: "SANOFI PASTEUR"
  },
  {
    codeProduit: "42310",
    nomCommercial: "VACCIN TETANIQUE PASTEUR INJ SER PREREMP(0,5ML) SANOFI",
    dci: "ANATOXINE TETANIQUE PURIFIEE",
    presentation: "suspension injectable en seringue préremplie 0,5ml",
    fabriquant: "SANOFI PASTEUR",
    laboratoire: "SANOFI PASTEUR"
  },
  {
    codeProduit: "42320",
    nomCommercial: "ENGERIX B 20MCG/1ML INJ ADULTE SER PREREMP GSK",
    dci: "VACCIN HEPATITE B RECOMBINANT",
    presentation: "suspension injectable en seringue préremplie 1ml",
    fabriquant: "GLAXOSMITHKLINE BIOLOGICALS",
    laboratoire: "GLAXOSMITHKLINE"
  },

  // Cardiologie & Antithrombotiques Complémentaires (AMM Madagascar)
  {
    codeProduit: "42400",
    nomCommercial: "COVERSYL 5MG CP PELL BTE(30) SERVIER",
    dci: "PERINDOPRIL ARGININE",
    presentation: "comprimé pelliculé 5mg, boîte de 30",
    fabriquant: "LES LABORATOIRES SERVIER",
    laboratoire: "SERVIER"
  },
  {
    codeProduit: "42401",
    nomCommercial: "COVERSYL 10MG CP PELL BTE(30) SERVIER",
    dci: "PERINDOPRIL ARGININE",
    presentation: "comprimé pelliculé 10mg, boîte de 30",
    fabriquant: "LES LABORATOIRES SERVIER",
    laboratoire: "SERVIER"
  },
  {
    codeProduit: "42410",
    nomCommercial: "COVERAM 5MG/5MG CP BTE(30) SERVIER",
    dci: "PERINDOPRIL + AMLODIPINE",
    presentation: "comprimé 5mg/5mg, boîte de 30",
    fabriquant: "LES LABORATOIRES SERVIER",
    laboratoire: "SERVIER"
  },
  {
    codeProduit: "42420",
    nomCommercial: "NATRILIX LP 1,5MG CP PELL LIB PROLONG BTE(30) SERVIER",
    dci: "INDAPAMIDE",
    presentation: "comprimé pelliculé à libération prolongée 1,5mg, boîte de 30",
    fabriquant: "LES LABORATOIRES SERVIER",
    laboratoire: "SERVIER"
  },
  {
    codeProduit: "42430",
    nomCommercial: "CORDARONE 200MG CP SEC BTE(30) SANOFI",
    dci: "AMIODARONE CHLORHYDRATE",
    presentation: "comprimé sécable 200mg, boîte de 30",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "42440",
    nomCommercial: "SINTROM 4MG CP SEC BTE(30) NOVARTIS",
    dci: "ACENOCOUAMROLE",
    presentation: "comprimé quadrisécable 4mg, boîte de 30",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "42450",
    nomCommercial: "LOVENOX 4000 UI (40MG/0,4ML) INJ SER PREREMP BTE(6) SANOFI",
    dci: "ENOXAPARINE SODIQUE",
    presentation: "solution injectable en seringue préremplie 0,4ml, boîte de 6",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },

  // Antifongiques Systémiques & Buccaux (AMM Madagascar)
  {
    codeProduit: "42500",
    nomCommercial: "TRIFLUCAN 50MG GELULE BTE(7) PFIZER",
    dci: "FLUCONAZOLE",
    presentation: "gélule 50mg, boîte de 7",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "42501",
    nomCommercial: "TRIFLUCAN 150MG GELULE BTE(1) PFIZER",
    dci: "FLUCONAZOLE",
    presentation: "gélule 150mg, boîte de 1",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "42510",
    nomCommercial: "SPORANOX 100MG GELULE BTE(15) JANSSEN",
    dci: "ITRACONAZOLE",
    presentation: "gélule 100mg, boîte de 15",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "JANSSEN-CILAG"
  },
  {
    codeProduit: "42520",
    nomCommercial: "DAKTARIN 2% GEL BUCCAL TUBE(40G) JANSSEN",
    dci: "MICONAZOLE",
    presentation: "gel buccal 2% avec cuillère-mesure, tube de 40g",
    fabriquant: "JANSSEN PHARMACEUTICA NV",
    laboratoire: "JANSSEN-CILAG"
  },

  // Oncologie & Endocrinologie Tumorale (AMM Madagascar)
  {
    codeProduit: "42600",
    nomCommercial: "ENDOXAN 500MG INJ FL BTE(1) BAXTER",
    dci: "CYCLOPHOSPHAMIDE",
    presentation: "poudre pour solution injectable 500mg, flacon de 1",
    fabriquant: "BAXTER ONCOLOGY GMBH",
    laboratoire: "BAXTER MEDICAL"
  },
  {
    codeProduit: "42610",
    nomCommercial: "METHOTREXATE ACCORD 2,5MG CP BTE(100) ACCORD",
    dci: "METHOTREXATE",
    presentation: "comprimé 2,5mg, flacon de 100",
    fabriquant: "ACCORD HEALTHCARE",
    laboratoire: "ACCORD HEALTHCARE"
  },
  {
    codeProduit: "42620",
    nomCommercial: "NOLVADEX 20MG CP PELL BTE(30) ASTRAZENECA",
    dci: "TAMOXIFENE CITRATE",
    presentation: "comprimé pelliculé 20mg, boîte de 30",
    fabriquant: "ASTRAZENECA UK",
    laboratoire: "ASTRAZENECA"
  },

  // Myorelaxants & Anti-spasmodiques Moteurs (AMM Madagascar)
  {
    codeProduit: "42700",
    nomCommercial: "MIOREL 4MG GELULE BTE(24) SANOFI",
    dci: "THIOCOLCHICOSIDE",
    presentation: "gélule 4mg, boîte de 24",
    fabriquant: "SOPHARTEX",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "42701",
    nomCommercial: "MIOREL 4MG/2ML INJ IM AMP BTE(6) SANOFI",
    dci: "THIOCOLCHICOSIDE",
    presentation: "solution injectable IM 4mg/2ml, ampoules de 6",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "42710",
    nomCommercial: "SIRDALUD 4MG CP SEC BTE(30) NOVARTIS",
    dci: "TIZANIDINE CHLORHYDRATE",
    presentation: "comprimé sécable 4mg, boîte de 30",
    fabriquant: "NOVARTIS PHARMA PRODUKTIONS",
    laboratoire: "NOVARTIS PHARMA"
  },

  // Gynécologie & Anti-Infectieux Vaginaux (AMM Madagascar)
  {
    codeProduit: "42800",
    nomCommercial: "POLYGYNAX CAPSULE VAGINALE BTE(6) INNOTECH",
    dci: "NEOMYCINE SULFATE + POLYMYXINE B SULFATE + NYSTATINE",
    presentation: "capsule vaginale, boîte de 6",
    fabriquant: "LABORATOIRES INNOTECH INTERNATIONAL",
    laboratoire: "INNOTECH"
  },
  {
    codeProduit: "42810",
    nomCommercial: "LOMEXIN 600MG CAPSULE VAGINALE BTE(1) RECORDATI",
    dci: "FENTICONAZOLE NITRATE",
    presentation: "capsule vaginale 600mg, boîte de 1",
    fabriquant: "RECORDATI INDUSTRIA CHIMICA",
    laboratoire: "RECORDATI"
  },

  // Pédiatrie & Multivitamines (AMM Madagascar)
  {
    codeProduit: "42900",
    nomCommercial: "ALVITYL SIROP MULTIVITAMINE FL(150ML) URGO",
    dci: "MULTIVITAMINES (A, B1, B2, B3, B5, B6, B8, C, D3, E)",
    presentation: "sirop multivitaminé avec cuillère-mesure, flacon de 150ml",
    fabriquant: "LABORATOIRES URGO",
    laboratoire: "URGO HEALTHCARE"
  },
  {
    codeProduit: "42910",
    nomCommercial: "CACIT 1000MG CP EFF BTE(30) PIERRE FABRE",
    dci: "CALCIUM CARBONATE",
    presentation: "comprimé effervescent 1000mg, boîte de 30",
    fabriquant: "PIERRE FABRE MEDICAMENT PRODUCTION",
    laboratoire: "PIERRE FABRE MEDICAMENT"
  },
  {
    codeProduit: "42911",
    nomCommercial: "OROCAL D3 500MG/400 UI CP A SUCER BTE(60) VIATRIS",
    dci: "CALCIUM CARBONATE + CONCENTRAT DE CHOLECALCIFEROL",
    presentation: "comprimé à sucer ou à croquer, boîte de 60",
    fabriquant: "TAKEDA AS",
    laboratoire: "VIATRIS SANTE"
  },

  // Phytothérapie Tradipratiquant & Aromathérapie Madagascar (IMRA / Homeopharma / Vaniala)
  {
    codeProduit: "40695",
    nomCommercial: "YLANG-YLANG HUILE ESSENTIELLE PURE 1FL X 10ML HOMEOPHARMA",
    dci: "CANANGA ODORATA (100% PURE ET NATURELLE)",
    presentation: "flacon compte-gouttes de 10ml",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA",
    hasRcp: false
  },
  {
    codeProduit: "40696",
    nomCommercial: "IMRA TSIPOY INFUSION SACH BTE(20) IMRA",
    dci: "MORA BARK & CENTELLA ASIATICA LEAF EXTRACTS",
    presentation: "infusion traditionnelle apaisante digestive, boîte de 20 sachets",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },

  // -------------------------------------------------------------
  // EXTENSION EXTENSIVE DE LA BASE AMM MADAGASCAR (DPM / SALAMA / PHARMALAGASY / IMRA / HOMEOPHARMA)
  // -------------------------------------------------------------

  // Anti-paludiques & Infectiologie Tropicale (AMM Madagascar)
  {
    codeProduit: "43001",
    nomCommercial: "COARTEM 80MG/480MG CP BTE(6) NOVARTIS",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "comprimé 80mg/480mg (forme adulte fort), boîte de 6",
    fabriquant: "NOVARTIS PHARMA",
    laboratoire: "NOVARTIS PHARMA AG",
    cisEquiv: "69309629"
  },
  {
    codeProduit: "43002",
    nomCommercial: "COARTEM DISPERSIBLE 20MG/120MG CP BTE(18) NOVARTIS",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "comprimé dispersible pédiatrique, boîte de 18",
    fabriquant: "NOVARTIS PHARMA",
    laboratoire: "NOVARTIS PHARMA AG"
  },
  {
    codeProduit: "43003",
    nomCommercial: "ARTEFAN 80/480MG CP BTE(6) CIPLA",
    dci: "ARTEMETHER + LUMEFANTRINE",
    presentation: "comprimé pelliculé, boîte de 6",
    fabriquant: "CIPLA LIMITED",
    laboratoire: "CIPLA MADAGASCAR / SALAMA"
  },
  {
    codeProduit: "43004",
    nomCommercial: "QUININE SALAMA 300MG CP BTE(100)",
    dci: "QUININE SULFATE",
    presentation: "comprimé enrobé 300mg, flacon de 100",
    fabriquant: "CENTRALE SALAMA MADAGASCAR",
    laboratoire: "SALAMA BENEFICIAIRE"
  },
  {
    codeProduit: "43005",
    nomCommercial: "QUININE 600MG/2ML SOL INJ AMP BTE(10) SALAMA",
    dci: "QUININE FORMAT DE CHLORHYDRATE",
    presentation: "solution injectable ampoule 600mg/2ml, boîte de 10",
    fabriquant: "SOPHARTEX / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "43006",
    nomCommercial: "ARTESUNATE SALAMA 60MG INJ FL BTE(1) + SOLVANT",
    dci: "ARTESUNATE POUDRE POUR INJECTION",
    presentation: "flacon de poudre 60mg + ampoule de solvant bicarbonate",
    fabriquant: "GUILIN PHARMACEUTICAL",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "43007",
    nomCommercial: "CO-ARTESIANE SIROP ENFANT FL(100ML) ARTECEF",
    dci: "ARTEMETHER + LUMEFANTRINE SUSPENSION",
    presentation: "poudre pour suspension buvable 100ml avec godet doseur",
    fabriquant: "ARTECEF B.V.",
    laboratoire: "PHARMACARE MADAGASCAR"
  },
  {
    codeProduit: "43008",
    nomCommercial: "EURARTESIM 160MG/1280MG CP BTE(3) SIGMA-TAU",
    dci: "DIHYDROARTEMISININE + PIPERAQUINE PHOSPHATE",
    presentation: "comprimé pelliculé, boîte de 3",
    fabriquant: "ALFASIGMA S.p.A.",
    laboratoire: "ALFASIGMA FRANCE"
  },
  {
    codeProduit: "43009",
    nomCommercial: "FANSIDAR 500MG/25MG CP BTE(3) ROCHE",
    dci: "SULFADOXINE + PYRIMETHAMINE",
    presentation: "comprimé sécable, boîte de 3 (traitement préventif TPI grossesse)",
    fabriquant: "F. HOFFMANN-LA ROCHE",
    laboratoire: "ROCHE MADAGASCAR"
  },

  // Antibactériens & Antibiotiques Essentiels (AMM Madagascar)
  {
    codeProduit: "43101",
    nomCommercial: "CLAMOXYL 500MG GELULE BTE(12) GSK",
    dci: "AMOXICILLINE TRIHYDRATE",
    presentation: "gélule 500mg, boîte de 12",
    fabriquant: "GLAXOSMITHKLINE MAYENNE",
    laboratoire: "GLAXOSMITHKLINE",
    cisEquiv: "66008625"
  },
  {
    codeProduit: "43102",
    nomCommercial: "OSPAMOX 1000MG CP SEC BTE(14) SANDOZ",
    dci: "AMOXICILLINE TRIHYDRATE",
    presentation: "comprimé dispersible 1g, boîte de 14",
    fabriquant: "SANDOZ GmbH",
    laboratoire: "SANDOZ SANTE"
  },
  {
    codeProduit: "43103",
    nomCommercial: "AUGMENTIN 1G/125MG ENFANT/ADULTE SACH BTE(12) GSK",
    dci: "AMOXICILLINE + ACIDE CLAVULANIQUE",
    presentation: "poudre pour suspension buvable en sachet 1g/125mg, boîte de 12",
    fabriquant: "GLAXOSMITHKLINE FRANCE",
    laboratoire: "GLAXOSMITHKLINE",
    cisEquiv: "60228383"
  },
  {
    codeProduit: "43104",
    nomCommercial: "CURAM 1000MG CP PELL BTE(14) SANDOZ",
    dci: "AMOXICILLINE + ACIDE CLAVULANIQUE",
    presentation: "comprimé pelliculé 875mg/125mg, boîte de 14",
    fabriquant: "SANDOZ GmbH",
    laboratoire: "SANDOZ SANTE"
  },
  {
    codeProduit: "43105",
    nomCommercial: "CEFTRIAXONE SALAMA 1G PDRE INJ FL BTE(1)",
    dci: "CEFTRIAXONE SODIQUE",
    presentation: "poudre pour solution injectable IV/IM 1g, flacon de 1",
    fabriquant: "KESAR PHARMA / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "43106",
    nomCommercial: "CLAFORAN 1G PDRE INJ FL(1) + SOLVANT SANOFI",
    dci: "CEFOTAXIME SODIQUE",
    presentation: "poudre pour solution injectable 1g + ampoule solvant 4ml",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43107",
    nomCommercial: "CIFLOX 500MG CP PELL SEC BTE(10) BAYER",
    dci: "CIPROFLOXACINE CHLORHYDRATE",
    presentation: "comprimé sécable 500mg, boîte de 10",
    fabriquant: "BAYER AG",
    laboratoire: "BAYER HEALTHCARE"
  },
  {
    codeProduit: "43108",
    nomCommercial: "OROKEN 200MG CP PELL BTE(10) SANOFI",
    dci: "CEFIXIME TRIHYDRATE",
    presentation: "comprimé pelliculé 200mg, boîte de 10",
    fabriquant: "SOPHARTEX",
    laboratoire: "SANOFI WINTHROP"
  },
  {
    codeProduit: "43109",
    nomCommercial: "ZITHROMAX 500MG CP PELL BTE(3) PFIZER",
    dci: "AZITHROMYCINE DIHYDRATE",
    presentation: "comprimé pelliculé 500mg, boîte de 3",
    fabriquant: "PFIZER MANUFACTURING FRANCE",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "43110",
    nomCommercial: "FLAGYL 500MG CP PELL BTE(20) SANOFI",
    dci: "METRONIDAZOLE",
    presentation: "comprimé pelliculé 500mg, boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS",
    cisEquiv: "69309629"
  },
  {
    codeProduit: "43111",
    nomCommercial: "BACTRIM FORTE 800MG/160MG CP BTE(10) ROCHE",
    dci: "SULFAMETHOXAZOLE + TRIMETHOPRIME",
    presentation: "comprimé sécable 800mg/160mg, boîte de 10",
    fabriquant: "F. HOFFMANN-LA ROCHE",
    laboratoire: "ROCHE MADAGASCAR"
  },
  {
    codeProduit: "43112",
    nomCommercial: "VIBRAMYCINE 100MG CP BTE(10) PFIZER",
    dci: "DOXYCYCLINE MONOHYDRATE",
    presentation: "comprimé sécable 100mg, boîte de 10",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER SANTE"
  },

  // Analgésiques, Anti-inflammatoires & Anti-arthrosiques (AMM Madagascar)
  {
    codeProduit: "43201",
    nomCommercial: "ADVIL 400MG CP COAT BTE(14) HALEON",
    dci: "IBUPROFENE",
    presentation: "comprimé enrobé 400mg, boîte de 14",
    fabriquant: "HALEON FRANCE",
    laboratoire: "HALEON HEALTHCARE"
  },
  {
    codeProduit: "43202",
    nomCommercial: "SPIDIFEN 400MG PPSB BTE(30) ZAMBON",
    dci: "IBUPROFENE L-ARGININE",
    presentation: "sachet poudre pour solution buvable 400mg, boîte de 30",
    fabriquant: "ZAMBON S.p.A.",
    laboratoire: "ZAMBON FRANCE"
  },
  {
    codeProduit: "43203",
    nomCommercial: "BI-PROFENID 150MG CP LP BTE(20) SANOFI",
    dci: "KETOPROFENE",
    presentation: "comprimé sécable à libération prolongée 150mg, boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43204",
    nomCommercial: "VOLTARENE 50MG CP ENTERIQUE BTE(30) NOVARTIS",
    dci: "DICLOFENAC SODIQUE",
    presentation: "comprimé enrobé entérique 50mg, boîte de 30",
    fabriquant: "NOVARTIS PHARMA",
    laboratoire: "NOVARTIS SANTE"
  },
  {
    codeProduit: "43205",
    nomCommercial: "VOLTARENE 75MG/3ML SOL INJ IM AMP BTE(5)",
    dci: "DICLOFENAC SODIQUE",
    presentation: "solution injectable IM 75mg/3ml, ampoules de 5",
    fabriquant: "NOVARTIS PHARMA",
    laboratoire: "NOVARTIS SANTE"
  },
  {
    codeProduit: "43206",
    nomCommercial: "EFFERALGAN 1G CP EFF BTE(8) UPSA",
    dci: "PARACETAMOL",
    presentation: "comprimé effervescent 1g, tube de 8",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA MADAGASCAR",
    cisEquiv: "60234100"
  },
  {
    codeProduit: "43207",
    nomCommercial: "DAFALGAN CODEINE 500MG/30MG CP BTE(16) UPSA",
    dci: "PARACETAMOL + CODEINE PHOSPHATE",
    presentation: "comprimé effervescent sécable, boîte de 16",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA MADAGASCAR"
  },
  {
    codeProduit: "43208",
    nomCommercial: "ACUPAN 20MG/2ML SOL INJ AMP BTE(5) VIATRIS",
    dci: "NEFOPAM CHLORHYDRATE",
    presentation: "solution injectable IM/IV 20mg/2ml, ampoules de 5",
    fabriquant: "MEDA MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "43209",
    nomCommercial: "TRAMADOL SALAMA 50MG GELULE BTE(100)",
    dci: "TRAMADOL CHLORHYDRATE",
    presentation: "gélule 50mg, boîte de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "43210",
    nomCommercial: "MOBIC 15MG CP SEC BTE(30) BOEHRINGER",
    dci: "MELOXICAM",
    presentation: "comprimé sécable 15mg, boîte de 30",
    fabriquant: "BOEHRINGER INGELHEIM",
    laboratoire: "BOEHRINGER INGELHEIM"
  },

  // Gastro-Entérologie & Parasitologie (AMM Madagascar)
  {
    codeProduit: "43301",
    nomCommercial: "SPASFON LYOC 80MG CP LYOPHILISAT BTE(10) TEVA",
    dci: "PHLOROGLUCINOL HYDRATE",
    presentation: "lyophilisat oral 80mg (sublingual/fondant), boîte de 10",
    fabriquant: "TEVA SANTE",
    laboratoire: "TEVA PHARMA FRANCE"
  },
  {
    codeProduit: "43302",
    nomCommercial: "DEBRIDAT 100MG CP PELL BTE(30) VIATRIS",
    dci: "TRIMEBUTINE MALEATE",
    presentation: "comprimé pelliculé 100mg, boîte de 30",
    fabriquant: "VIATRIS SANTE",
    laboratoire: "VIATRIS"
  },
  {
    codeProduit: "43303",
    nomCommercial: "SMECTA FRAISE 3G PDRE SUSP BUV BTE(30) IPSEN",
    dci: "DIOSMECTITE",
    presentation: "poudre pour suspension buvable en sachet, boîte de 30",
    fabriquant: "BEAUFOUR IPSEN INDUSTRIE",
    laboratoire: "IPSEN CONSUMER HEALTHCARE"
  },
  {
    codeProduit: "43304",
    nomCommercial: "IMODIUM 2MG GELULE BTE(12) J&J",
    dci: "LOPERAMIDE CHLORHYDRATE",
    presentation: "gélule 2mg, boîte de 12",
    fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE",
    laboratoire: "J&J SANTE"
  },
  {
    codeProduit: "43305",
    nomCommercial: "MOPRAL 20MG GELULE GASTRO-RES BTE(14) VIATRIS",
    dci: "OMEPRAZOLE SODIQUE",
    presentation: "gélule gastro-résistante 20mg, boîte de 14",
    fabriquant: "ASTRAZENECA AB",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "43306",
    nomCommercial: "INEXIUM 40MG CP GASTRO-RES BTE(14) ASTRAZENECA",
    dci: "ESOMEPRAZOLE MAGNESIUM",
    presentation: "comprimé gastro-résistant 40mg, boîte de 14",
    fabriquant: "ASTRAZENECA AB",
    laboratoire: "ASTRAZENECA FRANCE"
  },
  {
    codeProduit: "43307",
    nomCommercial: "GAVISCON ANANAS SUSP BUV SACH BTE(24) RECKITT",
    dci: "ALGINATE DE SODIUM + BICARBONATE DE SODIUM",
    presentation: "suspension buvable en sachet de 10ml, boîte de 24",
    fabriquant: "RECKITT BENCKISER HEALTHCARE",
    laboratoire: "RECKITT BENCKISER"
  },
  {
    codeProduit: "43308",
    nomCommercial: "MAALOX CITRON CP A SUCER BTE(40) OPELLA",
    dci: "HYDROXYDE D'ALUMINIUM + HYDROXYDE DE MAGNESIUM",
    presentation: "comprimé à croquer ou sucer, boîte de 40",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "OPELLA HEALTHCARE"
  },
  {
    codeProduit: "43309",
    nomCommercial: "ZENTEL 400MG CP BTE(1) GSK",
    dci: "ALBENDAZOLE",
    presentation: "comprimé à croquer 400mg (déparasitant à dose unique), boîte de 1",
    fabriquant: "GLAXOSMITHKLINE LABORATOIRES",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "43310",
    nomCommercial: "FLUVERMAL 100MG CP BTE(6) J&J",
    dci: "FLUBENDAZOLE",
    presentation: "comprimé 100mg (oxyures, ascaris, trichocéphale), boîte de 6",
    fabriquant: "JANSSEN CILAG",
    laboratoire: "JOHNSON & JOHNSON"
  },
  {
    codeProduit: "43311",
    nomCommercial: "BILTRICIDE 600MG CP BTE(6) BAYER",
    dci: "PRAZIQUANTEL",
    presentation: "comprimé pelliculé sécable 600mg (schistosomiase/bilharziose), boîte de 6",
    fabriquant: "BAYER AG",
    laboratoire: "BAYER HEALTHCARE"
  },

  // Cardiologie, Hypertension & Métabolisme (AMM Madagascar)
  {
    codeProduit: "43401",
    nomCommercial: "AMLOR 5MG GELULE BTE(30) VIATRIS",
    dci: "AMLODIPINE BESILATE",
    presentation: "gélule 5mg, boîte de 30",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "43402",
    nomCommercial: "ADALATE LP 20MG CP PELL LP BTE(30) BAYER",
    dci: "NIFEDIPINE",
    presentation: "comprimé pelliculé à libération prolongée 20mg, boîte de 30",
    fabriquant: "BAYER AG",
    laboratoire: "BAYER HEALTHCARE"
  },
  {
    codeProduit: "43403",
    nomCommercial: "COVERAM 5MG/5MG CP BTE(30) SERVIER",
    dci: "PERINDOPRIL ARGININE + AMLODIPINE BESILATE",
    presentation: "comprimé 5mg/5mg, pilulier de 30",
    fabriquant: "LES LABORATOIRES SERVIER",
    laboratoire: "SERVIER MADAGASCAR"
  },
  {
    codeProduit: "43404",
    nomCommercial: "COVERSYL 5MG CP PELL SEC BTE(30) SERVIER",
    dci: "PERINDOPRIL ARGININE",
    presentation: "comprimé pelliculé sécable 5mg, pilulier de 30",
    fabriquant: "LES LABORATOIRES SERVIER",
    laboratoire: "SERVIER"
  },
  {
    codeProduit: "43405",
    nomCommercial: "COZAAR 50MG CP PELL SEC BTE(28) ORGANON",
    dci: "LOSARTAN POTASSIUM",
    presentation: "comprimé pelliculé sécable 50mg, boîte de 28",
    fabriquant: "ORGANON PHARMA",
    laboratoire: "ORGANON FRANCE"
  },
  {
    codeProduit: "43406",
    nomCommercial: "LASILIX 40MG CP SEC BTE(30) SANOFI",
    dci: "FUROSEMIDE",
    presentation: "comprimé sécable 40mg, boîte de 30",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43407",
    nomCommercial: "ALDACTONE 50MG CP PELL SEC BTE(30) PFIZER",
    dci: "SPIRONOLACTONE",
    presentation: "comprimé pelliculé sécable 50mg, boîte de 30",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "43408",
    nomCommercial: "GLUCOPHAGE 850MG CP PELL BTE(30) MERCK",
    dci: "METFORMINE CHLORHYDRATE",
    presentation: "comprimé pelliculé 850mg, boîte de 30",
    fabriquant: "MERCK SANTE",
    laboratoire: "MERCK SERONO"
  },
  {
    codeProduit: "43409",
    nomCommercial: "AMAREL 2MG CP SEC BTE(30) SANOFI",
    dci: "GLIMEPIRIDE",
    presentation: "comprimé sécable 2mg, boîte de 30",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43410",
    nomCommercial: "TAHOR 20MG CP PELL BTE(28) VIATRIS",
    dci: "ATORVASTATINE CALCIQUE",
    presentation: "comprimé pelliculé 20mg, boîte de 28",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },

  // Pneumologie, ORL & Allergologie (AMM Madagascar)
  {
    codeProduit: "43501",
    nomCommercial: "VENTOLINE 100MCG/DOSE SUSP INHAL FL(200DOSES) GSK",
    dci: "SALBUTAMOL SULFATE",
    presentation: "suspension pour inhalation en flacon pressurisé 200 doses",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "43502",
    nomCommercial: "SERETIDE DISKUS 50MCG/250MCG PDRE INHAL(60DOSES)",
    dci: "SALMETEROL + FLUTICASONE PROPIONATE",
    presentation: "poudre pour inhalation récipient uni-dose 60 doses",
    fabriquant: "GLAXO WELLCOME PRODUCTION",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "43503",
    nomCommercial: "SOLUPRED 20MG CP EFF BTE(20) SANOFI",
    dci: "PREDNISOLONE SODIUM METASULFOBENZOATE",
    presentation: "comprimé effervescent sécable 20mg, boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43504",
    nomCommercial: "CELESTENE 4MG/1ML SOL INJ AMP BTE(3) ORGANON",
    dci: "BETAMETHASONE SODIUM PHOSPHATE",
    presentation: "solution injectable 4mg/1ml, ampoules de 3",
    fabriquant: "ORGANON PHARMA",
    laboratoire: "ORGANON"
  },
  {
    codeProduit: "43505",
    nomCommercial: "AERIUS 5MG CP PELL BTE(15) ORGANON",
    dci: "DESLORATADINE",
    presentation: "comprimé pelliculé 5mg, boîte de 15",
    fabriquant: "ORGANON PHARMA",
    laboratoire: "ORGANON"
  },
  {
    codeProduit: "43506",
    nomCommercial: "ZYRTEC 10MG CP PELL SEC BTE(15) UCB",
    dci: "CETIRIZINE DICHLORHYDRATE",
    presentation: "comprimé pelliculé sécable 10mg, boîte de 15",
    fabriquant: "UCB PHARMA",
    laboratoire: "UCB PHARMA FRANCE"
  },
  {
    codeProduit: "43507",
    nomCommercial: "RHINATHIOL 2% ENFANT SIROP FL(125ML) SANOFI",
    dci: "CARBOCISTEINE",
    presentation: "sirop sans sucre enfant 2%, flacon de 125ml avec cuillère doseuse",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43508",
    nomCommercial: "EXOMUC 200MG PDRE SOL BUV BTE(24) BOUCHARA",
    dci: "ACETYLCOSTEINE",
    presentation: "poudre pour solution buvable en sachet 200mg, boîte de 24",
    fabriquant: "LABORATOIRES BOUCHARA-RECORDATI",
    laboratoire: "RECORDATI"
  },

  // Pédiatrie, Soins Infirmiers & Réhydratation (AMM Madagascar)
  {
    codeProduit: "43601",
    nomCommercial: "SRO ZINC SALAMA SACHET BTE(50)",
    dci: "SELS DE REHYDRATATION ORALE + ZINC SULPHATE 20MG",
    presentation: "sachets de poudre pour 1L d'eau + comprimés de Zinc, boîte de 50",
    fabriquant: "CENTRALE SALAMA MADAGASCAR",
    laboratoire: "SALAMA / UNICEF MADAGASCAR"
  },
  {
    codeProduit: "43602",
    nomCommercial: "ADIARIL SRO SACHET BTE(20) URGO",
    dci: "SELS DE REHYDRATATION ORALE ENFANT",
    presentation: "poudre pour solution buvable en sachet (200ml d'eau), boîte de 20",
    fabriquant: "LABORATOIRES URGO",
    laboratoire: "URGO HEALTHCARE"
  },
  {
    codeProduit: "43603",
    nomCommercial: "TARDYFERON B9 CP PELL BTE(30) PIERRE FABRE",
    dci: "FER (SULFATE FERREUX) + ACIDE FOLIQUE (VITAMINE B9)",
    presentation: "comprimé enrobé (anémie de la femme enceinte), boîte de 30",
    fabriquant: "PIERRE FABRE MEDICAMENT PRODUCTION",
    laboratoire: "PIERRE FABRE MEDICAMENT"
  },
  {
    codeProduit: "43604",
    nomCommercial: "BETADINE SCRUB 4% SOL MOUSSANTA FL(125ML) MEDA",
    dci: "POVIDONE IODEE",
    presentation: "solution moussante antiseptique local 4%, flacon de 125ml",
    fabriquant: "MEDA MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "43605",
    nomCommercial: "BISEPTINE SOL SPRAY FL(100ML) BAYER",
    dci: "CHLORHEXIDINE DIGLUCONATE + BENZALKONIUM CHLORURE + BENZYLIC ALCOHOL",
    presentation: "solution pour application cutanée en spray 100ml",
    fabriquant: "BAYER AG",
    laboratoire: "BAYER HEALTHCARE"
  },

  // Gamme Phytothérapie Tradipratiquant Malagasy (HOMEOPHARMA / IMRA / VANIALA / PHARMALAGASY)
  {
    codeProduit: "40701",
    nomCommercial: "HOMEO SOTSOTA CP BTE(60) HOMEOPHARMA",
    dci: "PASSIFLORA INCARNATA + VALERIANA OFFICINALIS + IGNATIA AMARA",
    presentation: "comprimé apaisant anti-stress/sommeil, flacon de 60",
    fabriquant: "HOMEOPHARMA (Manjakandriana)",
    laboratoire: "LABORATOIRES HOMEOPHARMA",
    hasRcp: false
  },
  {
    codeProduit: "40702",
    nomCommercial: "HOMEO MAINTSO CP BTE(60) HOMEOPHARMA",
    dci: "ALOE VERA + CENTELLA ASIATICA + SPIRULINA MADAGASCARIENSIS",
    presentation: "comprimé dépuratif et hépatoprotecteur, flacon de 60",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "LABORATOIRES HOMEOPHARMA",
    hasRcp: false
  },
  {
    codeProduit: "40703",
    nomCommercial: "HOMEO VATO CP BTE(60) HOMEOPHARMA",
    dci: "EQUISETUM ARVENSE + HYLOCEREUS TRIGONUS",
    presentation: "comprimé drainage rénal et voies urinaires, flacon de 60",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "LABORATOIRES HOMEOPHARMA",
    hasRcp: false
  },
  {
    codeProduit: "40704",
    nomCommercial: "HOMEO SENTO CP BTE(60) HOMEOPHARMA",
    dci: "CINNAMOMUM CAMPHORA + RAVENTSARA + EUCALYPTUS GLOBULUS",
    presentation: "comprimé confort respiratoire et immunité, flacon de 60",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "LABORATOIRES HOMEOPHARMA",
    hasRcp: false
  },
  {
    codeProduit: "40705",
    nomCommercial: "HOMEO TENDA CP BTE(60) HOMEOPHARMA",
    dci: "APHLOIA THEIFORMIS + PROPOLIS MADAGASCAR",
    presentation: "comprimé adoucissant gorge et voix, flacon de 60",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "LABORATOIRES HOMEOPHARMA",
    hasRcp: false
  },
  {
    codeProduit: "40706",
    nomCommercial: "NIAOULI HUILE ESSENTIELLE PURE 1FL X 10ML HOMEOPHARMA",
    dci: "MELALEUCA QUINQUENERVIA (100% PURE ET NATURELLE)",
    presentation: "flacon compte-gouttes de 10ml",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA",
    hasRcp: false
  },
  {
    codeProduit: "40707",
    nomCommercial: "KATRAFAY HUILE ESSENTIELLE PURE 1FL X 10ML HOMEOPHARMA",
    dci: "CEDRELOPIS GREVEI (100% PURE ET NATURELLE MADAGASCAR)",
    presentation: "flacon compte-gouttes de 10ml (anti-inflammatoire et antalgique musculaire)",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA",
    hasRcp: false
  },
  {
    codeProduit: "40708",
    nomCommercial: "SARO (MANDRAVASOTRA) HUILE ESSENTIELLE PURE 1FL X 10ML VANIALA",
    dci: "CINNAMOSMA FRAGRANS (100% PURE ET NATURELLE)",
    presentation: "flacon compte-gouttes de 10ml",
    fabriquant: "VANIALA NATURAL CARE",
    laboratoire: "VANIALA MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40709",
    nomCommercial: "SPIRULINE DE TOLIARA GELULE BTE(60) IMRA",
    dci: "SPIRULINA PLATENSIS MADAGASCARIENSIS (100% PURE)",
    presentation: "gélules fortifiantes, boîte de 60",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40710",
    nomCommercial: "MORINGA MALAGASY POUDRE EN SACHET(150G) VANIALA",
    dci: "MORINGA OLEIFERA POUDRE DE FEUILLES SECHEES",
    presentation: "poudre nutritionnelle et revitalisante, sachet de 150g",
    fabriquant: "VANIALA NATURAL CARE",
    laboratoire: "VANIALA MADAGASCAR",
    hasRcp: false
  },

  // -------------------------------------------------------------
  // EXTENSION COMPLÉMENTAIRE : GYNÉCOLOGIE, OBSTÉTRIQUE & CONTRACEPTION (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "43701",
    nomCommercial: "MICROGYNON 0.15MG/0.03MG CP DRG BTE(3X21) BAYER",
    dci: "LEVONORGESTREL + ETHINYLESTRADIOL",
    presentation: "comprimé enrobé, boîte de 3 plaquettes de 21",
    fabriquant: "BAYER AG",
    laboratoire: "BAYER HEALTHCARE"
  },
  {
    codeProduit: "43702",
    nomCommercial: "DEPO-PROVERA 150MG/1ML SUSP INJ AMP(1) PFIZER",
    dci: "MEDROXYPROGESTERONE ACETATE",
    presentation: "suspension injectable IM 150mg/1ml, flacon ou ampoule de 1 (contraception trimestrielle)",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER SANTE"
  },
  {
    codeProduit: "43703",
    nomCommercial: "JADELLE 2 IMPLANTS 75MG BAYER",
    dci: "LEVONORGESTREL",
    presentation: "système de diffusion sous-cutané (2 bâtonnets flexibles), boîte de 1 kit",
    fabriquant: "BAYER OY",
    laboratoire: "BAYER HEALTHCARE"
  },
  {
    codeProduit: "43704",
    nomCommercial: "IMPLANON NXT 68MG IMPLANT ORGANON",
    dci: "ETONOGESTREL",
    presentation: "implant sous-cutané en applicateur stérile prêt à l'emploi",
    fabriquant: "ORGANON PHARMA",
    laboratoire: "ORGANON"
  },
  {
    codeProduit: "43705",
    nomCommercial: "GYNO-DAKTARIN 400MG OVULE BTE(3) JANSSEN",
    dci: "MICONAZOLE NITRATE",
    presentation: "ovule gynécologique 400mg, boîte de 3 avec applicateur",
    fabriquant: "JANSSEN CILAG",
    laboratoire: "JOHNSON & JOHNSON"
  },
  {
    codeProduit: "43706",
    nomCommercial: "POLYGYNAX CAPSULE VAGINALE BTE(6) INNOTECH",
    dci: "NEOMYCINE SULFATE + POLYMYXINE B + NYSTATINE",
    presentation: "capsule vaginale, boîte de 6",
    fabriquant: "LABORATOIRES INNOTECH INTERNATIONAL",
    laboratoire: "INNOTECH"
  },
  {
    codeProduit: "43707",
    nomCommercial: "FLAGYSTATIN OVULE VAGINAL BTE(10) SANOFI",
    dci: "METRONIDAZOLE + NYSTATINE",
    presentation: "ovule vaginal, boîte de 10",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43708",
    nomCommercial: "SYNTOCINON 5UI/1ML SOL INJ AMP BTE(5) Mylan",
    dci: "OXYTOCINE SYNTHETIQUE",
    presentation: "solution injectable IV/IM 5 UI/1ml, ampoules de 5",
    fabriquant: "VIATRIS SANTE",
    laboratoire: "VIATRIS"
  },
  {
    codeProduit: "43709",
    nomCommercial: "MISOPROSTOL SALAMA 200MCG CP BTE(4)",
    dci: "MISOPROSTOL",
    presentation: "comprimé 200mcg (post-partum & gynécologie), boîte de 4",
    fabriquant: "CENTRALE SALAMA MADAGASCAR",
    laboratoire: "SALAMA / DPM MADAGASCAR"
  },

  // -------------------------------------------------------------
  // NEUROLOGIE, PSYCHIATRIE & ANTIEPILEPTIQUES (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "43801",
    nomCommercial: "TEGRETOL 200MG CP SEC BTE(50) NOVARTIS",
    dci: "CARBAMAZEPINE",
    presentation: "comprimé sécable 200mg, boîte de 50",
    fabriquant: "NOVARTIS PHARMA",
    laboratoire: "NOVARTIS SANTE"
  },
  {
    codeProduit: "43802",
    nomCommercial: "DEPAKINE CHRONO 500MG CP PELL LP BTE(30) SANOFI",
    dci: "VALPROATE DE SODIUM + ACIDE VALPROIQUE",
    presentation: "comprimé pelliculé sécable à libération prolongée 500mg, boîte de 30",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43803",
    nomCommercial: "GARDENAL 100MG CP SEC BTE(20) SANOFI",
    dci: "PHENOBARBITAL",
    presentation: "comprimé sécable 100mg, boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43804",
    nomCommercial: "VALIUM 10MG/2ML SOL INJ AMP BTE(6) ROCHE",
    dci: "DIAZEPAM",
    presentation: "solution injectable IM/IV 10mg/2ml, ampoules de 6",
    fabriquant: "F. HOFFMANN-LA ROCHE",
    laboratoire: "ROCHE MADAGASCAR"
  },
  {
    codeProduit: "43805",
    nomCommercial: "LAROXYL 25MG CP PELL BTE(60) TEVA",
    dci: "AMITRIPTYLINE CHLORHYDRATE",
    presentation: "comprimé enrobé 25mg, boîte de 60",
    fabriquant: "TEVA SANTE",
    laboratoire: "TEVA PHARMA"
  },
  {
    codeProduit: "43806",
    nomCommercial: "XANAX 0.50MG CP SEC BTE(30) VIATRIS",
    dci: "ALPRAZOLAM",
    presentation: "comprimé sécable 0,50mg, boîte de 30",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "43807",
    nomCommercial: "STILNOX 10MG CP PELL SEC BTE(14) SANOFI",
    dci: "ZOLPIDEM TARTRATE",
    presentation: "comprimé pelliculé sécable 10mg, boîte de 14",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "43808",
    nomCommercial: "HALDOL 5MG/1ML SOL INJ AMP BTE(5) JANSSEN",
    dci: "HALOPERIDOL",
    presentation: "solution injectable IM/IV 5mg/1ml, ampoules de 5",
    fabriquant: "JANSSEN CILAG",
    laboratoire: "JOHNSON & JOHNSON"
  },

  // -------------------------------------------------------------
  // DERMATOLOGIE & OPHTALMOLOGIE (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "43901",
    nomCommercial: "TOBRADEX COLLYRE FL(5ML) NOVARTIS",
    dci: "TOBRAMYCINE + DEXAMETHASONE",
    presentation: "collyre en suspension ophtalmique, flacon de 5ml",
    fabriquant: "ALCON / NOVARTIS",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "43902",
    nomCommercial: "CHIBRO-CADRON COLLYRE FL(5ML) THEA",
    dci: "DEXAMETHASONE PHOSPHATE + NEOMYCINE SULFATE",
    presentation: "collyre en solution ophtalmique, flacon de 5ml",
    fabriquant: "LABORATOIRES THEA",
    laboratoire: "THEA FRANCE"
  },
  {
    codeProduit: "43903",
    nomCommercial: "TERRAMYCINE OPHTALMIQUE POMMADE TUBE(3.5G) PFIZER",
    dci: "OXYTETRACYCLINE + POLYMYXINE B",
    presentation: "pommade ophtalmique stérile, tube de 3.5g",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER SANTE"
  },
  {
    codeProduit: "43904",
    nomCommercial: "DIPROSONE 0.05% CREME TUBE(30G) ORGANON",
    dci: "BETAMETHASONE DIPROPIONATE",
    presentation: "crème dermatologique 0.05%, tube de 30g",
    fabriquant: "ORGANON PHARMA",
    laboratoire: "ORGANON"
  },
  {
    codeProduit: "43905",
    nomCommercial: "DAKTARIN 2% CREME TUBE(30G) JANSSEN",
    dci: "MICONAZOLE NITRATE",
    presentation: "crème dermique antifongique 2%, tube de 30g",
    fabriquant: "JANSSEN CILAG",
    laboratoire: "JOHNSON & JOHNSON"
  },
  {
    codeProduit: "43906",
    nomCommercial: "KETODERM 2% CREME TUBE(30G) JANSSEN",
    dci: "KETOCONAZOLE",
    presentation: "crème dermatologique 2%, tube de 30g",
    fabriquant: "JANSSEN CILAG",
    laboratoire: "JOHNSON & JOHNSON"
  },
  {
    codeProduit: "43907",
    nomCommercial: "ERYTHROGEL 4% GEL DERMIQUE TUBE(30G) GALDERMA",
    dci: "ERYTHROMYCINE",
    presentation: "gel dermatologique pour l'acné 4%, tube de 30g",
    fabriquant: "GALDERMA LABORATOIRES",
    laboratoire: "GALDERMA"
  },

  // -------------------------------------------------------------
  // ENDOCRINOLOGIE & DIABÉTOLOGIE (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "44001",
    nomCommercial: "LEVOTHYROX 100MCG CP SEC BTE(30) MERCK",
    dci: "LEVOTHYROXINE SODIQUE",
    presentation: "comprimé sécable 100mcg, boîte de 30",
    fabriquant: "MERCK SANTE",
    laboratoire: "MERCK SERONO"
  },
  {
    codeProduit: "44002",
    nomCommercial: "LEVOTHYROX 50MCG CP SEC BTE(30) MERCK",
    dci: "LEVOTHYROXINE SODIQUE",
    presentation: "comprimé sécable 50mcg, boîte de 30",
    fabriquant: "MERCK SANTE",
    laboratoire: "MERCK SERONO"
  },
  {
    codeProduit: "44003",
    nomCommercial: "DAONIL 5MG CP SEC BTE(60) SANOFI",
    dci: "GLIBENCLAMIDE",
    presentation: "comprimé sécable 5mg, boîte de 60",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "44004",
    nomCommercial: "LANTUS SOLOSTAR 100U/ML STYLO RECH BTE(5) NOVO NORDISK / SANOFI",
    dci: "INSULINE GLARGINE",
    presentation: "solution injectable en stylo prérempli 3ml, boîte de 5",
    fabriquant: "SANOFI-AVENTIS DEUTSCHLAND",
    laboratoire: "SANOFI WINTHROP"
  },
  {
    codeProduit: "44005",
    nomCommercial: "NOVORAPID FLEXPEN 100U/ML STYLO RECH BTE(5) NOVO NORDISK",
    dci: "INSULINE ASPARTE",
    presentation: "solution injectable sous-cutanée en stylo prérempli 3ml, boîte de 5",
    fabriquant: "NOVO NORDISK A/S",
    laboratoire: "NOVO NORDISK MADAGASCAR"
  },

  // -------------------------------------------------------------
  // PRODUITS PHARMALAGASY & IMRA SPÉCIFIQUES (MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "40801",
    nomCommercial: "CVO PLUS GÉLULE PHARMALAGASY BTE(30)",
    dci: "ARTEMISIA ANNOA EXTRAIT + RAVINTSARA + ZINC",
    presentation: "gélules phyto-médicamenteuses renforcées, boîte de 30",
    fabriquant: "USINE PHARMALAGASY (Usine d'Anosivavaka)",
    laboratoire: "PHARMALAGASY STATE CORP",
    hasRcp: false
  },
  {
    codeProduit: "40802",
    nomCommercial: "CVO INFUSION SIROP FL(150ML) PHARMALAGASY",
    dci: "ARTEMISIA ANNOA INFUSION + CYMBOPOGON CITRATUS",
    presentation: "sirop aux plantes médicinales locales 150ml",
    fabriquant: "PHARMALAGASY",
    laboratoire: "PHARMALAGASY",
    hasRcp: false
  },
  {
    codeProduit: "40803",
    nomCommercial: "MADACOX GELULE IMRA BTE(40)",
    dci: "APHLOIA THEIFORMIS + CENTELLA ASIATICA + EXTRAIT PHYTO",
    presentation: "gélules dépuratives et hépatoprotectrices, boîte de 40",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },

  // -------------------------------------------------------------
  // EXTENSION : URGENCE, REANIMATION & ANESTHESIE (AMM MADAGASCAR / SALAMA)
  // -------------------------------------------------------------
  {
    codeProduit: "44101",
    nomCommercial: "ADRENALINE SALAMA 1MG/1ML SOL INJ AMP BTE(100)",
    dci: "EPINEPHRINE (ADRENALINE)",
    presentation: "solution injectable 1mg/1ml, boîte de 100 ampoules",
    fabriquant: "SOPHARTEX / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "44102",
    nomCommercial: "ATROPINE SULFATE SALAMA 1MG/1ML SOL INJ AMP BTE(100)",
    dci: "ATROPINE SULFATE",
    presentation: "solution injectable 1mg/1ml, boîte de 100 ampoules",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "44103",
    nomCommercial: "HYDROCORTISONE 100MG INJ FL BTE(10) SANOFI",
    dci: "HYDROCORTISONE HEMISUCCINATE SODIQUE",
    presentation: "poudre pour solution injectable IV/IM 100mg, boîte de 10 flacons",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "44104",
    nomCommercial: "SALBUTAMOL SOL INJ 0.5MG/1ML AMP BTE(5) GSK",
    dci: "SALBUTAMOL SULFATE",
    presentation: "solution injectable sous-cutanée/IV 0.5mg/1ml, ampoules de 5",
    fabriquant: "GLAXOSMITHKLINE",
    laboratoire: "GLAXOSMITHKLINE"
  },
  {
    codeProduit: "44105",
    nomCommercial: "SERUM GLUCOSE 5% FRESENIUS POCHE 500ML",
    dci: "GLUCOSE ANHYDRE POUR PERFUSION",
    presentation: "poche pour perfusion intraveineuse 500ml",
    fabriquant: "FRESENIUS KABI MADAGASCAR",
    laboratoire: "FRESENIUS KABI"
  },
  {
    codeProduit: "44106",
    nomCommercial: "SERUM SALÉ ISOTONIQUE 0.9% FRESENIUS POCHE 500ML",
    dci: "SODIUM CHLORURE ISOTONIQUE",
    presentation: "poche pour perfusion intraveineuse 0.9% 500ml",
    fabriquant: "FRESENIUS KABI MADAGASCAR",
    laboratoire: "FRESENIUS KABI"
  },
  {
    codeProduit: "44107",
    nomCommercial: "RINGER LACTATE FRESENIUS POCHE 500ML",
    dci: "SODIUM CHLORURE + SODIUM LACTATE + POTASSIUM CHLORURE + CALCIUM CHLORURE",
    presentation: "solution pour perfusion soluté de réhydratation IV 500ml",
    fabriquant: "FRESENIUS KABI MADAGASCAR",
    laboratoire: "FRESENIUS KABI"
  },

  // -------------------------------------------------------------
  // EXTENSION : ANTHELMINTIQUES, ANTIFONGIQUES & DERMO-PHARMACIE (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "44201",
    nomCommercial: "STROMECTOL 3MG CP BTE(4) MSD",
    dci: "IVERMECTINE",
    presentation: "comprimé 3mg (gale, filariose, onchocercose, oxyurose), boîte de 4",
    fabriquant: "MERCK SHARP & DOHME",
    laboratoire: "MSD FRANCE"
  },
  {
    codeProduit: "44202",
    nomCommercial: "STAMYCINE 100 000UI/ML SUSP BUV FL(24ML) SANOFI",
    dci: "NYSTATINE",
    presentation: "suspension buvable (muguet buccal / candidose), flacon de 24ml avec pipette",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "44203",
    nomCommercial: "TRIFLUCAN 50MG GELULE BTE(7) PFIZER",
    dci: "FLUCONAZOLE",
    presentation: "gélule 50mg, boîte de 7",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER"
  },
  {
    codeProduit: "44204",
    nomCommercial: "FUNGOSTERIL 150MG GELULE BTE(1) CIPLA",
    dci: "FLUCONAZOLE",
    presentation: "gélule 150mg (dose unique mycose), boîte de 1",
    fabriquant: "CIPLA LIMITED",
    laboratoire: "CIPLA / PHARMACARE MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : VITAMINES, SUPPLÉMENTS & OLIGO-ÉLÉMENTS ESSENTIELS
  // -------------------------------------------------------------
  {
    codeProduit: "44301",
    nomCommercial: "VITAMINE B COMPLEXE SALAMA CP BTE(100)",
    dci: "VITAMINES B1 + B2 + B6 + PP (NICOTINAMIDE)",
    presentation: "comprimé enrobé, flacon de 100",
    fabriquant: "CENTRALE SALAMA MADAGASCAR",
    laboratoire: "SALAMA"
  },
  {
    codeProduit: "44302",
    nomCommercial: "VITAMINE A 200 000UI CAPSULE SOFTGEL BTE(50) UNICEF / SALAMA",
    dci: "RETINOL ACETATE (VITAMINE A)",
    presentation: "capsule molle orale pédiatrique à couper 200 000 UI, boîte de 50",
    fabriquant: "UNICEF / SALAMA",
    laboratoire: "SALAMA BENEVOLAT"
  },
  {
    codeProduit: "44303",
    nomCommercial: "VITAMINE C 500MG CP A SUCER BTE(20) UPSA",
    dci: "ACIDE ASCORBIQUE",
    presentation: "comprimé à croquer/sucer 500mg, boîte de 20",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA MADAGASCAR"
  },
  {
    codeProduit: "44304",
    nomCommercial: "STIMOL 1G/10ML SOL BUV AMP BTE(36) PIERRE FABRE",
    dci: "CITRULLINE MALATE",
    presentation: "solution buvable en ampoule 1g/10ml, boîte de 36",
    fabriquant: "PIERRE FABRE MEDICAMENT",
    laboratoire: "PIERRE FABRE"
  },
  {
    codeProduit: "44305",
    nomCommercial: "ALVITYL SIROP MULTIVITAMINE FL(150ML) URGO",
    dci: "MULTIVITAMINES (A, B1, B2, B3, B5, B6, B8, B12, C, D3, E)",
    presentation: "sirop multivitaminé goût chocolat/orange, flacon de 150ml",
    fabriquant: "LABORATOIRES URGO",
    laboratoire: "URGO HEALTHCARE"
  },

  // -------------------------------------------------------------
  // GAMME PHYTO COMPLÉMENTAIRE MALAGASY (IMRA / HOMEOPHARMA / VANIALA / PHARMALAGASY)
  // -------------------------------------------------------------
  {
    codeProduit: "40804",
    nomCommercial: "ROUCOU PHARMALAGASY GELULE BTE(30)",
    dci: "BIXA ORELLANA (ROUCOU MADAGASCAR)",
    presentation: "gélules antioxydantes et protectrices prostatiques, boîte de 30",
    fabriquant: "USINE PHARMALAGASY",
    laboratoire: "PHARMALAGASY",
    hasRcp: false
  },
  {
    codeProduit: "40805",
    nomCommercial: "VOACANGA GELULE IMRA BTE(30)",
    dci: "VOACANGA THOUARSII EXTRAIT (TENSION & CIRCULATION)",
    presentation: "gélules régulatrices de la pression artérielle, boîte de 30",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40806",
    nomCommercial: "HE RAVINTSARA PURE 10ML BIO HOMEOPHARMA",
    dci: "CINNAMOMUM CAMPHORA CT CINEOL (100% PURE MADAGASCAR)",
    presentation: "flacon compte-gouttes 10ml, huile essentielle immunostimulante majeure",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA",
    hasRcp: false
  },
  {
    codeProduit: "40807",
    nomCommercial: "HE YLANG-YLANG EXTRA PURE 10ML VANIALA",
    dci: "CANANGA ODORATA GENUINA (NOSY BE MADAGASCAR)",
    presentation: "flacon compte-gouttes 10ml, huile essentielle relaxante et hypotensive",
    fabriquant: "VANIALA NATURAL CARE",
    laboratoire: "VANIALA MADAGASCAR",
    hasRcp: false
  },

  // -------------------------------------------------------------
  // EXTENSION : ONCOLOGIE & HÉMATOLOGIE ESSENTIELLE (AMM MADAGASCAR / SALAMA / CHU)
  // -------------------------------------------------------------
  {
    codeProduit: "44401",
    nomCommercial: "METHOTREXATE 2.5MG CP BTE(100) EBEWE",
    dci: "METHOTREXATE",
    presentation: "comprimé 2.5mg, flacon de 100",
    fabriquant: "EBEWE PHARMA",
    laboratoire: "SANDOZ / SALAMA"
  },
  {
    codeProduit: "44402",
    nomCommercial: "CYCLOPHOSPHAMIDE 500MG INJ FL BTE(1) BAXTER",
    dci: "CYCLOPHOSPHAMIDE MONOHYDRATE",
    presentation: "poudre pour solution injectable IV 500mg, flacon de 1",
    fabriquant: "BAXTER ONCOLOGY",
    laboratoire: "BAXTER FRANCE"
  },
  {
    codeProduit: "44403",
    nomCommercial: "TAMOXIFENE 20MG CP BTE(30) EBEWE",
    dci: "TAMOXIFENE CITRATE",
    presentation: "comprimé 20mg, boîte de 30",
    fabriquant: "EBEWE PHARMA",
    laboratoire: "SANDOZ ONCOLOGY"
  },
  {
    codeProduit: "44404",
    nomCommercial: "FOLINATE DE CALCIUM 50MG/5ML SOL INJ AMP BTE(5)",
    dci: "ACIDE FOLINIQUE (CALCIUM FOLINATE)",
    presentation: "solution injectable IV/IM 50mg/5ml, ampoules de 5",
    fabriquant: "EBEWE PHARMA",
    laboratoire: "SANDOZ"
  },

  // -------------------------------------------------------------
  // EXTENSION : RHUMATOLOGIE, ANTALGIQUES & DÉCONCONTRACTANTS MUSCULAIRES
  // -------------------------------------------------------------
  {
    codeProduit: "44501",
    nomCommercial: "COLCHIMAX CP PELL BTE(20) MAYOLY",
    dci: "COLCHICINE + OPIUM POWDER + TIEMONIUM",
    presentation: "comprimé pelliculé (crise de goutte), boîte de 20",
    fabriquant: "LABORATOIRES MAYOLY SPINDLER",
    laboratoire: "MAYOLY SPINDLER"
  },
  {
    codeProduit: "44502",
    nomCommercial: "MIOLASTAN 50MG CP PELL SEC BTE(20) SANOFI",
    dci: "TETRAZEPAM",
    presentation: "comprimé sécable décontracturant musculaire 50mg, boîte de 20",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "44503",
    nomCommercial: "THIOCOLCHICOSIDE SALAMA 4MG CP BTE(20)",
    dci: "THIOCOLCHICOSIDE",
    presentation: "comprimé myorelaxant 4mg, boîte de 20",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "44504",
    nomCommercial: "ALLOPURINOL 300MG CP SEC BTE(28) SANDOZ",
    dci: "ALLOPURINOL",
    presentation: "comprimé sécable 300mg (hyperuricémie / goutte), boîte de 28",
    fabriquant: "SANDOZ GmbH",
    laboratoire: "SANDOZ"
  },

  // -------------------------------------------------------------
  // EXTENSION : UROLOGIE & NEPHROLOGIE (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "44601",
    nomCommercial: "OMIX LP 0.4MG GELULE LP BTE(30) ASTELLAS",
    dci: "TAMSULOSINE CHLORHYDRATE",
    presentation: "gélule à libération prolongée 0.4mg (hypertrophie bénigne de la prostate), boîte de 30",
    fabriquant: "ASTELLAS PHARMA",
    laboratoire: "ASTELLAS FRANCE"
  },
  {
    codeProduit: "44602",
    nomCommercial: "CHIBRO-PROSCAR 5MG CP PELL BTE(28) ORGANON",
    dci: "FINASTERIDE",
    presentation: "comprimé pelliculé 5mg, boîte de 28",
    fabriquant: "ORGANON PHARMA",
    laboratoire: "ORGANON"
  },
  {
    codeProduit: "44603",
    nomCommercial: "FURADANTINE 50MG GELULE BTE(21) TEOFARMA",
    dci: "NITROFURANTOINE",
    presentation: "gélule 50mg (cystite aiguë / infection urinaire), boîte de 21",
    fabriquant: "TEOFARMA S.R.L.",
    laboratoire: "TEOFARMA"
  },
  {
    codeProduit: "44604",
    nomCommercial: "MONURIL 3G GRAN SOL BUV SACH BTE(1) ZAMBON",
    dci: "FOSFOMYCINE TROMETAMOL",
    presentation: "granulés pour solution buvable en sachet (dose unique cystite), boîte de 1",
    fabriquant: "ZAMBON S.p.A.",
    laboratoire: "ZAMBON FRANCE"
  },

  // -------------------------------------------------------------
  // EXTENSION : PRODUITS TRADITIONNELS AMM MADAGASCAR ENRICHIS
  // -------------------------------------------------------------
  {
    codeProduit: "40808",
    nomCommercial: "MADAGASCAR VANILLA & CENTELLA BAUME TUBE(50G) IMRA",
    dci: "CENTELLA ASIATICA (TALAPETRAKA) + VANILLA PLANIFOLIA",
    presentation: "baume cicatrisant et régénérant cutané, tube de 50g",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40809",
    nomCommercial: "MANDRAVASOTRA CAPSULE PHARMALAGASY BTE(30)",
    dci: "CINNAMOSMA FRAGRANS EXTRAIT SEC (SARO)",
    presentation: "capsules végétales fortifiantes et antivirales, boîte de 30",
    fabriquant: "USINE PHARMALAGASY",
    laboratoire: "PHARMALAGASY STATE CORP",
    hasRcp: false
  },
  {
    codeProduit: "40810",
    nomCommercial: "BAUME TOTSOTA (APAISANT ARTICULAIRE) FL(60ML) HOMEOPHARMA",
    dci: "HUILEN DE KATRAFAY + RAVINTSARA + DINGADINGANA",
    presentation: "baume de massage apaisant pour douleurs musculaires et articulaires, flacon de 60ml",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA MADAGASCAR",
    hasRcp: false
  },

  // -------------------------------------------------------------
  // EXTENSION : STOMATOLOGIE & ODONTOLOGIE (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "44701",
    nomCommercial: "ELUDRILPRO SOL BAIN DE BOUCHE FL(500ML) PIERRE FABRE",
    dci: "CHLORHEXIDINE DIGLUCONATE + CHLOROBUTANOL HEMIHYDRATE",
    presentation: "solution pour bain de bouche 500ml avec gobelet doseur",
    fabriquant: "PIERRE FABRE MEDICAMENT",
    laboratoire: "PIERRE FABRE ORAL CARE"
  },
  {
    codeProduit: "44702",
    nomCommercial: "PYRALVEX SOL BUCCALE FL(10ML) VIATRIS",
    dci: "EXTRAIT DE RHUBARBE + ACIDE SALICYLIQUE",
    presentation: "solution buccale avec pinceau applicateur 10ml (aphtes & gingivites)",
    fabriquant: "MEDA MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "44703",
    nomCommercial: "BIRODOGYL CP PELL BTE(20) SANOFI",
    dci: "SPIRAMYCINE + METRONIDAZOLE",
    presentation: "comprimé pelliculé (infections stomatologiques / abcès dentaires), boîte de 20",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "44704",
    nomCommercial: "XYLOCAINE 2% ADRENALINE 1/200 000 CARPOULE BTE(50) DENTSPLY",
    dci: "LIDOCAINE CHLORHYDRATE + EPINEPHRINE",
    presentation: "solution injectable dentaire en carpoule de 1.8ml, boîte de 50",
    fabriquant: "DENTSPLY SIRONA",
    laboratoire: "DENTSPLY MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : ANESTHÉSIE LOCALE & ANESTHÉSIQUES DERMIQUES
  // -------------------------------------------------------------
  {
    codeProduit: "44801",
    nomCommercial: "EMLA 5% CREME TUBE(5G) + PANSEMENTS ADHESIFS ASPEN",
    dci: "LIDOCAINE + PRILOCAINE",
    presentation: "crème anesthésique locale tube de 5g avec 2 pansements occlusifs",
    fabriquant: "ASTRAZENECA / ASPEN",
    laboratoire: "ASPEN PHARMA"
  },
  {
    codeProduit: "44802",
    nomCommercial: "XYLOCAINE VISQUEUSE 2% SOL BUCCALE FL(100ML) ASPEN",
    dci: "LIDOCAINE CHLORHYDRATE",
    presentation: "solution buccale anesthésique flacon de 100ml",
    fabriquant: "ASTRAZENECA / ASPEN",
    laboratoire: "ASPEN PHARMA FRANCE"
  },

  // -------------------------------------------------------------
  // EXTENSION : OPHTALMOLOGIE & HYGIÈNE OCULAIRE (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "44901",
    nomCommercial: "REFRESH UNIDOSE SOL OPHTALMIQUE BTE(30) ALLERGAN",
    dci: "ALCOOL POLYVINYLIQUE + POVIDONE (LARMES ARTIFICIELLES)",
    presentation: "solution ophtalmique en récipient unidose 0.4ml, boîte de 30",
    fabriquant: "ALLERGAN PHARMA",
    laboratoire: "ALLERGAN FRANCE"
  },
  {
    codeProduit: "44902",
    nomCommercial: "DACRYOSERUM SOL LAVAGE OCULAIRE UNIDOSE BTE(20) OPELLA",
    dci: "ACIDE BORIQUE + BORATE DE SODIUM",
    presentation: "solution pour lavage oculaire en récipient unidose 5ml, boîte de 20",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "OPELLA HEALTHCARE"
  },
  {
    codeProduit: "44903",
    nomCommercial: "CROMABAK 2% COLLYRE FL(10ML) THEA",
    dci: "CROMOGLICATE DE SODIUM",
    presentation: "collyre en solution antiallergique sans conservateur, flacon ABAK 10ml",
    fabriquant: "LABORATOIRES THEA",
    laboratoire: "THEA FRANCE"
  },

  // -------------------------------------------------------------
  // EXTENSION : GAMME TRADITIONNELLE FINALE (IMRA / HOMEOPHARMA / PHARMALAGASY / VANIALA)
  // -------------------------------------------------------------
  {
    codeProduit: "40811",
    nomCommercial: "THÉ ARTEMISIA ANNOUA BIO SACHET(100G) IMRA",
    dci: "ARTEMISIA ANNOUA FEUILLES SECHEES PURES",
    presentation: "tisane et infusion de feuilles d'Artemisia, sachet de 100g",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40812",
    nomCommercial: "EUCALYPTUS CITRIODORA HUILE ESSENTIELLE PURE 10ML HOMEOPHARMA",
    dci: "EUCALYPTUS CITRIODORA (100% PURE MADAGASCAR)",
    presentation: "flacon compte-gouttes 10ml, huile essentielle apaisante et répulsive",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40813",
    nomCommercial: "SIROP DINGADINGANA RESPARATOIRE FL(125ML) HOMEOPHARMA",
    dci: "PSIADIA ALTISSIMA (DINGADINGANA) + MIEL DE FORÊT",
    presentation: "sirop adoucissant voies respiratoires, flacon de 125ml",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA MADAGASCAR",
    hasRcp: false
  },

  // -------------------------------------------------------------
  // EXTENSION MASSIVE : PÉDIATRIE & NUTRITION D'URGENCE (AMM MADAGASCAR / SALAMA / UNICEF)
  // -------------------------------------------------------------
  {
    codeProduit: "45001",
    nomCommercial: "PLUMPY'NUT PASTA NUTRITIONNELLE SACHET(92G) NUTRISET / SALAMA",
    dci: "ALIMENT THERAPEUTIQUE PRÊT À L'EMPLOI (RUTF)",
    presentation: "pâte nutritionnelle enrichie en vitamines et minéraux 92g pour malnutrition aiguë sévère",
    fabriquant: "NUTRISET FRANCE / TANDEM MADAGASCAR",
    laboratoire: "SALAMA / ONN MADAGASCAR"
  },
  {
    codeProduit: "45002",
    nomCommercial: "PLUMPY'DOZ PASTA NUTRITIONNELLE POT(325G) NUTRISET",
    dci: "COMPLÉMENT NUTRITIONNEL FORTIFIÉ (LNS-MQ)",
    presentation: "pâte nutritionnelle de prévention de la malnutrition, pot de 325g",
    fabriquant: "NUTRISET",
    laboratoire: "NUTRISET MADAGASCAR"
  },
  {
    codeProduit: "45003",
    nomCommercial: "RESOMAL POUDRE P/SOL REHYDRATATION SACHET(84G) SALAMA",
    dci: "SELS DE REHYDRATATION POUR MALNUTRITION AIGUË SEVERE",
    presentation: "poudre à reconstituer dans 2 litres d'eau, sachet de 84g",
    fabriquant: "NUTRITION SANTE / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45004",
    nomCommercial: "ZINC SULFATE PEDIATRIQUE 20MG CP DISPERSIBLE BTE(100) SALAMA",
    dci: "ZINC SULFATE MONOHYDRATE",
    presentation: "comprimé sécable dispersible pédiatrique 20mg (diarrhée aiguë enfant), boîte de 100",
    fabriquant: "CENTRALE SALAMA MADAGASCAR",
    laboratoire: "SALAMA / DPM MADAGASCAR"
  },
  {
    codeProduit: "45005",
    nomCommercial: "SRO POUDRE REHYDRATATION ORALE SACHET(20.5G) SALAMA / WHO",
    dci: "SODIUM CHLORURE + POTASSIUM CHLORURE + SODIUM CITRATE + GLUCOSE",
    presentation: "poudre pour solution de réhydratation orale SRO osmolarité réduite (1 litre), sachet de 20.5g",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : ANTIBIOTIQUES & ANTI-INFECTIEUX SYSTÉMIQUES (GÉNÉRIQUES & PRINCEPS MADA)
  // -------------------------------------------------------------
  {
    codeProduit: "45101",
    nomCommercial: "AMOXICILLINE SALAMA 250MG/5ML PDR SUSP BUV FL(60ML)",
    dci: "AMOXICILLINE TRIHYDRATE",
    presentation: "poudre pour suspension buvable pédiatrique 250mg/5ml, flacon de 60ml",
    fabriquant: "SOPHARTEX / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45102",
    nomCommercial: "AMPICILLINE SALAMA 500MG GELULE BTE(100)",
    dci: "AMPICILLINE TRIHYDRATE",
    presentation: "gélule 500mg, sous blister de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45103",
    nomCommercial: "BENZATHINE BENZYLPENICILLINE (EXTENCILLINE) 1.2MUI INJ FL SALAMA",
    dci: "BENZATHINE BENZYLPENICILLINE",
    presentation: "poudre pour suspension injectable IM 1.2MUI (rhumatisme articulaire / syphilis), flacon de 1",
    fabriquant: "SANOFI WINTHROP / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45104",
    nomCommercial: "BENZATHINE BENZYLPENICILLINE 2.4MUI INJ FL SALAMA",
    dci: "BENZATHINE BENZYLPENICILLINE",
    presentation: "poudre pour suspension injectable IM 2.4MUI, flacon de 1",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45105",
    nomCommercial: "CEFTRIAXONE SALAMA 1G PDR P/SOL INJ IV/IM FL(1)",
    dci: "CEFTRIAXONE SODIQUE",
    presentation: "poudre pour solution injectable 1g avec ampoule de solvant, flacon de 1",
    fabriquant: "SANDOZ / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45106",
    nomCommercial: "CEFTAZIDIME 1G PDR P/SOL INJ FL(1) SHANTA / SANTE",
    dci: "CEFTAZIDIME PENTAHYDRATE",
    presentation: "poudre pour solution injectable IV 1g, flacon de 1",
    fabriquant: "SHANTA PHARMA",
    laboratoire: "SHANTA BIOTECH"
  },
  {
    codeProduit: "45107",
    nomCommercial: "GENTAMICINE SALAMA 80MG/2ML SOL INJ AMP BTE(100)",
    dci: "GENTAMICINE SULFATE",
    presentation: "solution injectable IM/IV 80mg/2ml, ampoules de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45108",
    nomCommercial: "CIPROFLOXACINE SALAMA 500MG CP PELL BTE(10)",
    dci: "CIPROFLOXACINE CHLORHYDRATE",
    presentation: "comprimé pelliculé 500mg, boîte de 10",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45109",
    nomCommercial: "LEVOFLOXACINE 500MG CP PELL BTE(10) CIPLA",
    dci: "LEVOFLOXACINE HEMIHYDRATE",
    presentation: "comprimé pelliculé sécable 500mg, boîte de 10",
    fabriquant: "CIPLA LIMITED",
    laboratoire: "CIPLA MADAGASCAR"
  },
  {
    codeProduit: "45110",
    nomCommercial: "AZITHROMYCINE SALAMA 500MG CP PELL BTE(3)",
    dci: "AZITHROMYCINE DIHYDRATE",
    presentation: "comprimé pelliculé 500mg, boîte de 3",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45111",
    nomCommercial: "COT RIMOXAZOLE SALAMA 480MG CP BTE(100)",
    dci: "SULFAMETHOXAZOLE 400MG + TRIMETHOPRIME 80MG",
    presentation: "comprimé 480mg, flacon ou blister de 100",
    fabriquant: "CENTRALE SALAMA MADAGASCAR",
    laboratoire: "SALAMA"
  },
  {
    codeProduit: "45112",
    nomCommercial: "COTRIMOXAZOLE PEDIATRIQUE 240MG/5ML SUSP BUV FL(100ML) SALAMA",
    dci: "SULFAMETHOXAZOLE 200MG + TRIMETHOPRIME 40MG",
    presentation: "suspension buvable pédiatrique, flacon de 100ml",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : ANTIPALUDIQUES PROGRAMME NATIONAL MADAGASCAR (PNLP)
  // -------------------------------------------------------------
  {
    codeProduit: "45201",
    nomCommercial: "ARTESUNATE + AMODIAQUINE (ASAQ) 100MG/270MG ADULTE BTE(3) SALAMA",
    dci: "ARTESUNATE 100MG + AMODIAQUINE 270MG",
    presentation: "comprimés co-formulés traitement du paludisme grave/simple adulte, boîte de 3",
    fabriquant: "SANOFIS / SALAMA PNLP",
    laboratoire: "PROGRAMME NATIONAL DE LUTTE CONTRE LE PALUDISME (PNLP MADAGASCAR)"
  },
  {
    codeProduit: "45202",
    nomCommercial: "ARTESUNATE + AMODIAQUINE (ASAQ) 50MG/135MG ENFANT BTE(3) SALAMA",
    dci: "ARTESUNATE 50MG + AMODIAQUINE 135MG",
    presentation: "comprimés dispersibles pédiatriques, boîte de 3",
    fabriquant: "SALAMA / PNLP",
    laboratoire: "PNLP MADAGASCAR"
  },
  {
    codeProduit: "45203",
    nomCommercial: "ARTEMETHER + LUMEFANTRINE 20MG/120MG (AL) NOVOART BTE(24) CIPLA",
    dci: "ARTEMETHER 20MG + LUMEFANTRINE 120MG",
    presentation: "comprimé traitement de première intention du paludisme à Plasmodium falciparum, boîte de 24",
    fabriquant: "CIPLA LIMITED",
    laboratoire: "CIPLA / SALAMA"
  },
  {
    codeProduit: "45204",
    nomCommercial: "ARTESUNATE INJECTABLE 60MG FL PDR + SOLVANT BTE(1) GUILIN",
    dci: "ARTESUNATE SODIQUE",
    presentation: "poudre pour solution injectable IV/IM 60mg (paludisme grave de l'enfant et l'adulte), flacon de 1",
    fabriquant: "GUILIN PHARMACEUTICAL",
    laboratoire: "SALAMA / OMS MADAGASCAR"
  },
  {
    codeProduit: "45205",
    nomCommercial: "QUININE SULFATE SALAMA 300MG CP PELL BTE(100)",
    dci: "QUININE SULFATE",
    presentation: "comprimé enrobé 300mg, boîte de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45206",
    nomCommercial: "QUININE FORMATE 500MG/2ML SOL INJ AMP BTE(100) SALAMA",
    dci: "QUININE RESORCINE / FORMATE",
    presentation: "solution injectable en perfusion 500mg/2ml, ampoules de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : CARDIOVASCULAIRE & HYPERTENSION (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "45301",
    nomCommercial: "AM LODIPINE SALAMA 5MG CP BTE(30)",
    dci: "AMLODIPINE BESILATE",
    presentation: "comprimé 5mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45302",
    nomCommercial: "AMLODIPINE SALAMA 10MG CP BTE(30)",
    dci: "AMLODIPINE BESILATE",
    presentation: "comprimé 10mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45303",
    nomCommercial: "ENALAPRIL SALAMA 10MG CP SEC BTE(30)",
    dci: "ENALAPRIL MALEATE",
    presentation: "comprimé sécable 10mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45304",
    nomCommercial: "ENALAPRIL SALAMA 20MG CP SEC BTE(30)",
    dci: "ENALAPRIL MALEATE",
    presentation: "comprimé sécable 20mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45305",
    nomCommercial: "LOSARTAN SALAMA 50MG CP PELL SEC BTE(30)",
    dci: "LOSARTAN POTASSIUM",
    presentation: "comprimé pelliculé sécable 50mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45306",
    nomCommercial: "ATENOLOL SALAMA 50MG CP SEC BTE(30)",
    dci: "ATENOLOL",
    presentation: "comprimé sécable 50mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45307",
    nomCommercial: "FUROSEMIDE SALAMA 40MG CP SEC BTE(50)",
    dci: "FUROSEMIDE",
    presentation: "comprimé sécable 40mg, boîte de 50",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45308",
    nomCommercial: "FUROSEMIDE SALAMA 20MG/2ML SOL INJ AMP BTE(100)",
    dci: "FUROSEMIDE",
    presentation: "solution injectable IV/IM 20mg/2ml, ampoules de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45309",
    nomCommercial: "HYDROCHLOROTHIAZIDE SALAMA 25MG CP BTE(30)",
    dci: "HYDROCHLOROTHIAZIDE",
    presentation: "comprimé 25mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45310",
    nomCommercial: "SPIRONOLACTONE SALAMA 25MG CP SEC BTE(30)",
    dci: "SPIRONOLACTONE",
    presentation: "comprimé sécable 25mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : DIABÈTE & PNEUMOLOGIE ESSENTIELLE (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "45401",
    nomCommercial: "METFORMINE SALAMA 500MG CP PELL BTE(100)",
    dci: "METFORMINE CHLORHYDRATE",
    presentation: "comprimé pelliculé 500mg, sous blister de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45402",
    nomCommercial: "METFORMINE SALAMA 850MG CP PELL BTE(100)",
    dci: "METFORMINE CHLORHYDRATE",
    presentation: "comprimé pelliculé 850mg, sous blister de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45403",
    nomCommercial: "GLICLAZIDE SALAMA 80MG CP SEC BTE(60)",
    dci: "GLICLAZIDE",
    presentation: "comprimé sécable 80mg, boîte de 60",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45404",
    nomCommercial: "SALBUTAMOL AEROSOL DOSEUR 100MCG/DOSE FL(200 DOSES) SALAMA",
    dci: "SALBUTAMOL SULFATE",
    presentation: "suspension pour inhalation en flacon pressurisé de 200 doses",
    fabriquant: "VIATRIS / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45405",
    nomCommercial: "PREDNISOLONE SALAMA 5MG CP SEC BTE(30)",
    dci: "PREDNISOLONE M ETASULFOBENZOATE SODIQUE",
    presentation: "comprimé sécable 5mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45406",
    nomCommercial: "PREDNISOLONE SALAMA 20MG CP SOLUBLE BTE(20)",
    dci: "PREDNISOLONE SODIQUE PHOSPHATE",
    presentation: "comprimé effervescent/soluble 20mg, boîte de 20",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45407",
    nomCommercial: "DEXAMETHASONE SALAMA 4MG/1ML SOL INJ AMP BTE(100)",
    dci: "DEXAMETHASONE PHOSPHATE SODIQUE",
    presentation: "solution injectable IV/IM 4mg/1ml, ampoules de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : GASTRO-ENTEROLOGIE & DÉPARASITAGE (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "45501",
    nomCommercial: "OMEPRAZOLE SALAMA 20MG GELULE BTE(30)",
    dci: "OMEPRAZOLE",
    presentation: "gélule gastro-résistante 20mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45502",
    nomCommercial: "ALBENDATOLE SALAMA 400MG CP A CHEWER / SEC BTE(100)",
    dci: "ALBENDATOLE",
    presentation: "comprimé à croquer sécable 400mg ( vermifuge à large spectre), boîte de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45503",
    nomCommercial: "MEBENDAZOLE SALAMA 100MG CP BTE(100)",
    dci: "MEBENDAZOLE",
    presentation: "comprimé 100mg, boîte de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45504",
    nomCommercial: "METOCLOPRAMIDE SALAMA 10MG CP SEC BTE(40)",
    dci: "METOCLOPRAMIDE CHLORHYDRATE",
    presentation: "comprimé sécable 10mg, boîte de 40",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45505",
    nomCommercial: "METOCLOPRAMIDE SALAMA 10MG/2ML SOL INJ AMP BTE(100)",
    dci: "METOCLOPRAMIDE CHLORHYDRATE",
    presentation: "solution injectable IM/IV 10mg/2ml, ampoules de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45506",
    nomCommercial: "PHOSPHALUGEL GEL BUV SACH BTE(26) PHARMA 2000",
    dci: "ALUMINIUM PHOSPHATE",
    presentation: "gel buvable en sachet dose 20g, boîte de 26",
    fabriquant: "PHARMA 2000 / BOEHRINGER",
    laboratoire: "SANTE BEAUTE MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : VACCINS & IMMUNOGLOBULINES PROGRAMME ELARGI DE VACCINATION (PEV MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "45601",
    nomCommercial: "VACCIN BCG LYOPHILISE FL + SOLVANT(20 DOSES) SERUM INSTITUTE / PEV",
    dci: "VACCIN TBERCULEUX BILIÉ DE CALMETTE ET GUÉRIN (BCG)",
    presentation: "poudre et solvant pour suspension injectable intradermique, flacon de 20 doses",
    fabriquant: "SERUM INSTITUTE OF INDIA",
    laboratoire: "MINISTERE DE LA SANTE PUBLIQUE / PEV MADAGASCAR"
  },
  {
    codeProduit: "45602",
    nomCommercial: "VACCIN PENTAVALENT (DTC-HEP B-HIB) FL(10 DOSES) PELL / PEV",
    dci: "DIPHTERIE + TETANOS + COQUELUCHE + HEPATITE B + HAEMOPHILUS INFLUENZAE B",
    presentation: "suspension injectable IM, flacon de 10 doses",
    fabriquant: "SERUM INSTITUTE OF INDIA",
    laboratoire: "PEV MADAGASCAR / UNICEF"
  },
  {
    codeProduit: "45603",
    nomCommercial: "VACCIN ANTIRABIQUE VERORAB PDR + SOLVANT SERUM FL(1 DOSE) SANOFI",
    dci: "VACCIN RAGE INACTIVE (CELLULES VERO)",
    presentation: "poudre et solvant pour suspension injectable IM 0.5ml, boîte de 1 dose",
    fabriquant: "SANOFI PASTEUR",
    laboratoire: "INSTITUT PASTEUR DE MADAGASCAR (IPM)"
  },
  {
    codeProduit: "45604",
    nomCommercial: "SERUM ANTITETANIQUE HUMAIN 250UI SOL INJ AMP BTE(1) LFB",
    dci: "IMMUNOGLOBULINE HUMAINE TETANIQUE",
    presentation: "solution injectable IM 250 UI, ampoule de 1",
    fabriquant: "LFB BIOMEDICAMENTS",
    laboratoire: "SALAMA / IPM MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION SPÉCIFIQUE : GAMME PARACÉTAMOL ENREGISTRÉE EN MADAGASCAR (AMM)
  // -------------------------------------------------------------
  {
    codeProduit: "45701",
    nomCommercial: "PARACETAMOL SALAMA 500MG CP BTE(100)",
    dci: "PARACETAMOL",
    presentation: "comprimé 500mg, boîte de 100",
    fabriquant: "SOPHARTEX / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45702",
    nomCommercial: "PARACETAMOL SALAMA 100MG CP A SUCER BTE(100)",
    dci: "PARACETAMOL",
    presentation: "comprimé sécable pédiatrique à croquer/sucer 100mg, boîte de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45703",
    nomCommercial: "PARACETAMOL SIROP 120MG/5ML FL(100ML) SALAMA",
    dci: "PARACETAMOL",
    presentation: "sirop pédiatrique 120mg/5ml avec cuillère doseuse, flacon de 100ml",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45704",
    nomCommercial: "PARACETAMOL PHARMALAGASY 500MG CP BTE(20)",
    dci: "PARACETAMOL",
    presentation: "comprimé 500mg antalgique antipyrétique, boîte de 20",
    fabriquant: "USINE PHARMALAGASY",
    laboratoire: "PHARMALAGASY STATE CORP"
  },
  {
    codeProduit: "45705",
    nomCommercial: "PARACETAMOL DENK 500MG CP BTE(20) DENK PHARMA",
    dci: "PARACETAMOL",
    presentation: "comprimé 500mg, boîte de 20",
    fabriquant: "DENK PHARMA GmbH",
    laboratoire: "DENK PHARMA GERMANY"
  },
  {
    codeProduit: "45706",
    nomCommercial: "PARACETAMOL DENK 1000MG CP SEC BTE(10) DENK PHARMA",
    dci: "PARACETAMOL",
    presentation: "comprimé sécable 1000mg (1g), boîte de 10",
    fabriquant: "DENK PHARMA GmbH",
    laboratoire: "DENK PHARMA GERMANY"
  },
  {
    codeProduit: "45707",
    nomCommercial: "PERFALGAN 10MG/ML SOL P/PERFUSION FL(100ML) UPSA",
    dci: "PARACETAMOL INTRAVEINEUX",
    presentation: "solution pour perfusion IV 1g/100ml (10mg/ml), flacon de 100ml",
    fabriquant: "UPSA SAS / BRISTOL-MYERS SQUIBB",
    laboratoire: "UPSA MADAGASCAR"
  },
  {
    codeProduit: "45708",
    nomCommercial: "PARACETAMOL B. BRAUN 10MG/ML SOL P/PERFUSION POCHE(100ML)",
    dci: "PARACETAMOL INTRAVEINEUX",
    presentation: "poche pour perfusion IV stérile 10mg/ml, poche de 100ml",
    fabriquant: "B. BRAUN MELSUNGEN AG",
    laboratoire: "B. BRAUN MEDICAL"
  },
  {
    codeProduit: "45709",
    nomCommercial: "PANADOL EXTRA 500MG/65MG CP PELL BTE(24) GSK",
    dci: "PARACETAMOL + CAFEINE",
    presentation: "comprimé pelliculé 500mg/65mg, boîte de 24",
    fabriquant: "GLAXOSMITHKLINE CONSUMER HEALTHCARE",
    laboratoire: "GSK MADAGASCAR"
  },
  {
    codeProduit: "45710",
    nomCommercial: "FERVEX ADULTE GRAN SOL BUV SACH BTE(8) UPSA",
    dci: "PARACETAMOL + PHENIRAMINE MALEATE + ACIDE ASCORBIQUE (VITAMINE C)",
    presentation: "granulés pour solution buvable en sachet (état grippal / rhume), boîte de 8",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA MADAGASCAR"
  },
  {
    codeProduit: "45711",
    nomCommercial: "FERVEX ENFANT GRAN SOL BUV SACH BTE(8) UPSA",
    dci: "PARACETAMOL 280MG + PHENIRAMINE 10MG + VITAMINE C 100MG",
    presentation: "granulés pour solution buvable pédiatrique en sachet, boîte de 8",
    fabriquant: "UPSA SAS",
    laboratoire: "UPSA MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : GYNÉCOLOGIE, OBSTÉTRIQUE & PLANIFICATION FAMILIALE (AMM MADAGASCAR / SALAMA / UNFPA)
  // -------------------------------------------------------------
  {
    codeProduit: "45801",
    nomCommercial: "OXYTOCINE SALAMA 10UI/1ML SOL INJ AMP BTE(100)",
    dci: "OXYTOCINE",
    presentation: "solution injectable IV/IM 10 UI/1ml, ampoules de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45802",
    nomCommercial: "MISOPROSTOL 200MCG CP VAGINAL / ORAL BTE(4) SALAMA / UNFPA",
    dci: "MISOPROSTOL",
    presentation: "comprimé gynécologique / oral 200mcg (prévention hémorragie du postpartum), boîte de 4",
    fabriquant: "EXELGYN / SALAMA",
    laboratoire: "CENTRALE SALAMA / UNFPA MADAGASCAR"
  },
  {
    codeProduit: "45803",
    nomCommercial: "MAGNESIUM SULFATE 50% (5G/10ML) SOL INJ AMP BTE(10) SALAMA",
    dci: "MAGNESIUM SULFATE HEPTAHYDRATE",
    presentation: "solution injectable IV/IM 5g/10ml (prise en charge éclampsie / pré-éclampsie), ampoules de 10",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45804",
    nomCommercial: "METHYLERGOMETRINE MALEATE 0.2MG/1ML SOL INJ AMP BTE(10) SALAMA",
    dci: "METHYLERGOMETRINE MALEATE (METHERGIN)",
    presentation: "solution injectable IM/IV 0.2mg/1ml, ampoules de 10",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45805",
    nomCommercial: "DEPO-PROVERA 150MG/1ML SUSP INJ IM FL(1) PFIZER / SALAMA",
    dci: "MEDROXYPROGESTERONE ACETATE",
    presentation: "suspension injectable IM contraceptive trimestrielle 150mg/1ml, flacon de 1",
    fabriquant: "PFIZER MANUFACTURING",
    laboratoire: "PFIZER / SALAMA PLANIFICATION FAMILIALE"
  },
  {
    codeProduit: "45806",
    nomCommercial: "PLAN B / POSTINOR 0.75MG CP BTE(2) GEDEON RICHTER",
    dci: "LEVONORGESTREL",
    presentation: "comprimé contraception d'urgence 0.75mg, boîte de 2",
    fabriquant: "GEDEON RICHTER",
    laboratoire: "CENTRALE SALAMA / MSI MADAGASCAR"
  },
  {
    codeProduit: "45807",
    nomCommercial: "MICROLUT / PILPLAN DOSI BTE(28) BAYER / SALAMA",
    dci: "LEVONORGESTREL 0.03MG",
    presentation: "comprimé enrobé progestatif pur allaitement, plaquette de 28",
    fabriquant: "BAYER AG",
    laboratoire: "BAYER HEALTHCARE / SALAMA"
  },
  {
    codeProduit: "45808",
    nomCommercial: "CLOMID 50MG CP BTE(10) SANOFI",
    dci: "CLOMIFENE CITRATE",
    presentation: "comprimé sécable induit l'ovulation 50mg, boîte de 10",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "SANOFI-AVENTIS MADAGASCAR"
  },
  {
    codeProduit: "45809",
    nomCommercial: "ECONAZOLE SALAMA 150MG OVULE GYNECOLOGIQUE BTE(3)",
    dci: "ECONAZOLE NITRATE",
    presentation: "ovule gynécologique à libération prolongée 150mg, boîte de 3",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45810",
    nomCommercial: "POLYGYNAX CAPSULE VAGINALE BTE(6) INNOTECH",
    dci: "NEOMYCINE + POLYMYXINE B + NYSTATINE",
    presentation: "capsule vaginale (vaginites infectieuses et mycoses), boîte de 6",
    fabriquant: "LABORATOIRE INNOTECH INTERNATIONAL",
    laboratoire: "INNOTECH MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : NEUROLOGIE, PSYCHIATRIE & ANTIEPILEPTIQUES (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "45901",
    nomCommercial: "PHENOBARBITAL SALAMA 100MG CP SEC BTE(100)",
    dci: "PHENOBARBITAL (GARDENAL)",
    presentation: "comprimé sécable anti-épileptique 100mg, flacon/blister de 100",
    fabriquant: "SOPHARTEX / SALAMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45902",
    nomCommercial: "PHENOBARBITAL SALAMA 30MG CP BTE(100)",
    dci: "PHENOBARBITAL",
    presentation: "comprimé 30mg, boîte de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45903",
    nomCommercial: "VALPROATE DE SODIUM (DEPAKINE) 200MG CP SEC BTE(40) SANOFI",
    dci: "VALPROATE SODIQUE",
    presentation: "comprimé gastrorésistant sécable 200mg, boîte de 40",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "45904",
    nomCommercial: "VALPROATE DE SODIUM 500MG CP CHRONO LP BTE(30) SANOFI",
    dci: "VALPROATE DE SODIUM + ACIDE VALPROIQUE",
    presentation: "comprimé pelliculé sécable à libération prolongée 500mg, boîte de 30",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "45905",
    nomCommercial: "TEGRETOL 200MG CP SEC BTE(50) NOVARTIS",
    dci: "CARBAMAZEPINE",
    presentation: "comprimé sécable 200mg, boîte de 50",
    fabriquant: "NOVARTIS PHARMA",
    laboratoire: "NOVARTIS"
  },
  {
    codeProduit: "45906",
    nomCommercial: "DIAZEPAM SALAMA 5MG CP SEC BTE(100)",
    dci: "DIAZEPAM (VALIUM)",
    presentation: "comprimé sécable anxiolytique / anticonvulsivant 5mg, boîte de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45907",
    nomCommercial: "DIAZEPAM SALAMA 10MG/2ML SOL INJ AMP BTE(100)",
    dci: "DIAZEPAM",
    presentation: "solution injectable IM/IV 10mg/2ml, ampoules de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45908",
    nomCommercial: "HALOPERIDOL SALAMA 5MG CP BTE(30)",
    dci: "HALOPERIDOL (HALDOL)",
    presentation: "comprimé neuroleptique 5mg, boîte de 30",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45909",
    nomCommercial: "CHLORPROMAZINE SALAMA 25MG CP PELL BTE(100)",
    dci: "CHLORPROMAZINE CHLORHYDRATE (LARGACTIL)",
    presentation: "comprimé pelliculé 25mg, boîte de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },
  {
    codeProduit: "45910",
    nomCommercial: "LAROXYL 25MG CP PELL BTE(60) TEVA / ROCHE",
    dci: "AMITRIPTYLINE CHLORHYDRATE",
    presentation: "comprimé enrobé antidépresseur / anti-douleur neuropathique 25mg, boîte de 60",
    fabriquant: "TEVA SANTE",
    laboratoire: "TEVA SANTE FRANCE"
  },

  // -------------------------------------------------------------
  // EXTENSION : ENDOCRINOLOGIE, THYROÏDE & DIABÈTE INJECTABLE (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "46001",
    nomCommercial: "LEVOTHYROX 50MCG CP SEC BTE(30) MERCK",
    dci: "LEVOTHYROXINE SODIQUE",
    presentation: "comprimé sécable 50mcg, boîte de 30",
    fabriquant: "MERCK SANTE",
    laboratoire: "MERCK SERONO"
  },
  {
    codeProduit: "46002",
    nomCommercial: "LEVOTHYROX 100MCG CP SEC BTE(30) MERCK",
    dci: "LEVOTHYROXINE SODIQUE",
    presentation: "comprimé sécable 100mcg, boîte de 30",
    fabriquant: "MERCK SANTE",
    laboratoire: "MERCK SERONO"
  },
  {
    codeProduit: "46003",
    nomCommercial: "NEO-MERCAZOLE 5MG CP BTE(50) ROCHE / AMUS",
    dci: "CARBIMAZOLE",
    presentation: "comprimé antithyroïdien 5mg, boîte de 50",
    fabriquant: "ROCHE / TEOFARMA",
    laboratoire: "TEOFARMA SANTE"
  },
  {
    codeProduit: "46004",
    nomCommercial: "INSULINE HUMAINE RAPIDE (ACTRAPID) 100UI/ML FL(10ML) NOVO NORDISK",
    dci: "INSULINE HUMAINE SOLUBLE RAPIDE",
    presentation: "solution injectable SC/IV en flacon de 10ml",
    fabriquant: "NOVO NORDISK A/S",
    laboratoire: "NOVO NORDISK MADAGASCAR"
  },
  {
    codeProduit: "46005",
    nomCommercial: "INSULINE HUMAINE NPH (INSULATARD) 100UI/ML FL(10ML) NOVO NORDISK",
    dci: "INSULINE HUMAINE ISOPHANE NPH",
    presentation: "suspension injectable SC action intermédiaire, flacon de 10ml",
    fabriquant: "NOVO NORDISK A/S",
    laboratoire: "NOVO NORDISK MADAGASCAR"
  },
  {
    codeProduit: "46006",
    nomCommercial: "INSULINE MIXTARD 30 100UI/ML FL(10ML) NOVO NORDISK",
    dci: "INSULINE HUMAINE BIPHASIQUE 30% RAPIDE / 70% NPH",
    presentation: "suspension injectable SC pré-mélangée, flacon de 10ml",
    fabriquant: "NOVO NORDISK A/S",
    laboratoire: "NOVO NORDISK MADAGASCAR"
  },
  {
    codeProduit: "46007",
    nomCommercial: "GLIBENCLAMIDE SALAMA 5MG CP SEC BTE(100)",
    dci: "GLIBENCLAMIDE (DAONIL)",
    presentation: "comprimé sécable 5mg, boîte de 100",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : ANTICOAGULANTS, HEMOSTASE & INFARCTUS (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "46101",
    nomCommercial: "LOVENOX 4000UI (40MG)/0.4ML SOL INJ SERINGUE PREREMPLIE BTE(2) SANOFI",
    dci: "ENOXAPARINE SODIQUE (HBPM)",
    presentation: "solution injectable sous-cutanée en seringue préremplie 0.4ml, boîte de 2",
    fabriquant: "SANOFI WINTHROP INDUSTRIE",
    laboratoire: "SANOFI-AVENTIS MADAGASCAR"
  },
  {
    codeProduit: "46102",
    nomCommercial: "LOVENOX 6000UI (60MG)/0.6ML SOL INJ SERINGUE BTE(2) SANOFI",
    dci: "ENOXAPARINE SODIQUE",
    presentation: "solution injectable sous-cutanée en seringue préremplie 0.6ml, boîte de 2",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "46103",
    nomCommercial: "SINTROM 4MG CP SEC BTE(30) NOVARTIS",
    dci: "ACENOCOUMAROL",
    presentation: "comprimé quadrisécable antivitamine K 4mg, boîte de 30",
    fabriquant: "NOVARTIS PHARMA",
    laboratoire: "NOVARTIS FRANCE"
  },
  {
    codeProduit: "46104",
    nomCommercial: "PLAVIX 75MG CP PELL BTE(28) SANOFI",
    dci: "CLOPIDOGREL HYDROGENOSULFATE",
    presentation: "comprimé pelliculé antiagrégant plaquettaire 75mg, boîte de 28",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "46105",
    nomCommercial: "DICYNONE 250MG CP BTE(20) SOFARMA",
    dci: "ETAMSYLATE",
    presentation: "comprimé hémostatique 250mg, boîte de 20",
    fabriquant: "LABORATOIRES OMNIUM CHIMIQUE",
    laboratoire: "DELPHARM / SOFARMA"
  },
  {
    codeProduit: "46106",
    nomCommercial: "DICYNONE 250MG/2ML SOL INJ AMP BTE(6)",
    dci: "ETAMSYLATE",
    presentation: "solution injectable IV/IM 250mg/2ml, ampoules de 6",
    fabriquant: "DELPHARM TOURS",
    laboratoire: "DELPHARM"
  },
  {
    codeProduit: "46107",
    nomCommercial: "ACIDE TRANEXAMIQUE (EXACYL) 500MG/5ML SOL INJ AMP BTE(5)",
    dci: "ACIDE TRANEXAMIQUE",
    presentation: "solution injectable IV / buvable 500mg/5ml, ampoules de 5",
    fabriquant: "CHEPLAPHARM ARZNEIMITTEL",
    laboratoire: "CHEPLAPHARM"
  },

  // -------------------------------------------------------------
  // EXTENSION : DERMATOLOGIE, ANTISEPTIQUES & SOINS LOCALES (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "46201",
    nomCommercial: "BETADINE 10% SOLUTION ANTISEPTIQUE FL(125ML) MEDA",
    dci: "POVIDONE IODEE",
    presentation: "solution pour application cutanée 10%, flacon de 125ml",
    fabriquant: "MEDA MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "46202",
    nomCommercial: "BETADINE SCRUB 4% SOL MOUSSANTE FL(125ML) MEDA",
    dci: "POVIDONE IODEE MOUSSANTE",
    presentation: "solution pour lavage antiseptique cutané et chirurgical, flacon de 125ml",
    fabriquant: "MEDA MANUFACTURING",
    laboratoire: "VIATRIS SANTE"
  },
  {
    codeProduit: "46203",
    nomCommercial: "FLAMAZINE 1% CREME TUBE(50G) SMITH & NEPHEW",
    dci: "SILVER SULFADIAZINE (SULFADIAZINE ARGEN TIQUE)",
    presentation: "crème antibactérienne pour brûlures et plaies, tube de 50g",
    fabriquant: "SMITH & NEPHEW",
    laboratoire: "SMITH & NEPHEW PHARMA"
  },
  {
    codeProduit: "46204",
    nomCommercial: "BIAFINE EMULSION APPLICATION CUTANEE TUBE(186G) JOHNSON & JOHNSON",
    dci: "TROLAMINE",
    presentation: "émulsion apaisante pour brûlures du 1er et 2e degré et érythèmes, tube de 186g",
    fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE",
    laboratoire: "JOHNSON & JOHNSON"
  },
  {
    codeProduit: "46205",
    nomCommercial: "BACTROBAN 2% POMMADE TUBE(15G) GSK",
    dci: "MUPIROCINE",
    presentation: "pommade dermatologique antibactérienne (impétigo / staphylococcie cutanée), tube de 15g",
    fabriquant: "GLAXOSMITHKLINE",
    laboratoire: "GSK MADAGASCAR"
  },
  {
    codeProduit: "46206",
    nomCommercial: "DEXERYL CREME TUBE(250G) PIERRE FABRE",
    dci: "GLYCEROL + VASELINE + PARAFFINE LIQUIDE",
    presentation: "crème émolliente et hydratante peaux sèches / atopiques, tube de 250g",
    fabriquant: "PIERRE FABRE DERMO-COSMETIQUE",
    laboratoire: "PIERRE FABRE"
  },
  {
    codeProduit: "46207",
    nomCommercial: "EURYTHMYL / PERMETHRINE 5% CREME TUBE(30G) SALAMA",
    dci: "PERMETHRINE",
    presentation: "crème anti-scabieuse (traitement de la gale), tube de 30g",
    fabriquant: "SALAMA PHARMA",
    laboratoire: "CENTRALE SALAMA MADAGASCAR"
  },

  // -------------------------------------------------------------
  // EXTENSION : GAMME TRADITIONNELLE MALAGASY ENRICHIE (IMRA / PHARMALAGASY / HOMEOPHARMA / VANIALA / OFONAL)
  // -------------------------------------------------------------
  {
    codeProduit: "40814",
    nomCommercial: "CATHARANTHUS ROSEUS (VOANENINA) EXTRAIT GELULE BTE(30) IMRA",
    dci: "CATHARANTHUS ROSEUS (PERVENCHE DE MADAGASCAR)",
    presentation: "gélules phyto-régulatrices métaboliques et glycémiques, boîte de 30",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40815",
    nomCommercial: "HE KATRAFAY PURE 10ML BIO HOMEOPHARMA",
    dci: "CEDRELOPIS GREVEI (KATRAFAY 100% MADAGASCAR)",
    presentation: "flacon compte-gouttes 10ml, huile essentielle tonifiante anti-fatigue et antalgique",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40816",
    nomCommercial: "GOMME ASTRAGALE & HARPAGOPHYTUM MALAGASY GELULE BTE(30) VANIALA",
    dci: "EXTRAITS CONCENTRES DE PLANTES MEDICINALES DE MADAGASCAR",
    presentation: "gélules apaisantes articulaires, flacon de 30",
    fabriquant: "VANIALA NATURAL CARE",
    laboratoire: "VANIALA MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40817",
    nomCommercial: "TISANE KINININA & MANDRAVASOTRA SACHET(100G) PHARMALAGASY",
    dci: "EUCALYPTUS GLOBULUS + CINNAMOSMA FRAGRANS FEUILLES SECHEES",
    presentation: "mélange pour infusion et inhalation de vapeur, sachet de 100g",
    fabriquant: "USINE PHARMALAGASY",
    laboratoire: "PHARMALAGASY STATE CORP",
    hasRcp: false
  },
  {
    codeProduit: "40818",
    nomCommercial: "OFONAL BAUME ANTI-INFLAMMATOIRE POT(50G) IMRA",
    dci: "EXTRAIT DE CENTELLA + HUILE ESSENTIELLE DE KATRAFAY & RAVINTSARA",
    presentation: "baume de massage pour décontracter les muscles et articulations, pot de 50g",
    fabriquant: "IMRA NATURAL PRODUCTS SARLU",
    laboratoire: "IMRA - MADAGASCAR",
    hasRcp: false
  },

  // -------------------------------------------------------------
  // EXTENSION ULTIME : OPHTALMOLOGIE, O.R.L. & COMPLÉMENTS ALIMENTAIRES (AMM MADAGASCAR)
  // -------------------------------------------------------------
  {
    codeProduit: "46301",
    nomCommercial: "TOBRADEX COLLYRE FL(5ML) ALCON / NOVARTIS",
    dci: "TOBRAMYCINE + DEXAMETHASONE",
    presentation: "suspension ophtalmique flacon compte-gouttes de 5ml",
    fabriquant: "ALCON COUVREUR",
    laboratoire: "NOVARTIS PHARMA"
  },
  {
    codeProduit: "46302",
    nomCommercial: "INDOBIOTIC COLLYRE FL(5ML) CHAUVIN",
    dci: "INDOMETACINE + GENTAMICINE",
    presentation: "collyre anti-inflammatoire et anti-infectieux, flacon de 5ml",
    fabriquant: "LABORATOIRES CHAUVIN",
    laboratoire: "BAUSCH & LOMB"
  },
  {
    codeProduit: "46303",
    nomCommercial: "OTIPAX SOL AURICULAIRE FL(16G) BIOCODEX",
    dci: "PHENAZONE + LIDOCAINE CHLORHYDRATE",
    presentation: "solution pour instillation auriculaire 16g avec compte-gouttes",
    fabriquant: "BIOCODEX SA",
    laboratoire: "BIOCODEX FRANCE"
  },
  {
    codeProduit: "46304",
    nomCommercial: "POLYDEXA SOL AURICULAIRE FL(10ML) BOUCHARA-RECORDATI",
    dci: "NEOMYCINE + POLYMYXINE B + DEXAMETHASONE",
    presentation: "solution pour instillation auriculaire (otites externes), flacon de 10ml",
    fabriquant: "LABORATOIRES BOUCHARA-RECORDATI",
    laboratoire: "RECORDATI"
  },
  {
    codeProduit: "46305",
    nomCommercial: "HUMEX RHUME CP & GELULE BTE(16+4) URGO",
    dci: "PARACETAMOL + PSEUDOEPHEDRINE + CHLORPHENAMINE",
    presentation: "comprimés jour et gélules nuit (rhume & rhinopharyngite), boîte de 20",
    fabriquant: "LABORATOIRES URGO",
    laboratoire: "URGO HEALTHCARE"
  },
  {
    codeProduit: "46306",
    nomCommercial: "ACTIFED RHUME CP BTE(15) JOHNSON & JOHNSON",
    dci: "PARACETAMOL + PSEUDOEPHEDRINE + TRIPROLIDINE",
    presentation: "comprimé (congestion nasale & rhinite), boîte de 15",
    fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE",
    laboratoire: "J&J SANTE"
  },
  {
    codeProduit: "46307",
    nomCommercial: "STERIMAR HYGIENE DU NEZ SPRAY FL(100ML) CHURCH & DWIGHT",
    dci: "EAU DE MER PHYSIOLOGIQUE FILTRÉE 100% NATURELLE",
    presentation: "spray nasal microdiffusion d'eau de mer enrichie en oligo-éléments 100ml",
    fabriquant: "SOFIBEL / CHURCH & DWIGHT",
    laboratoire: "STERIMAR FRANCE"
  },
  {
    codeProduit: "46308",
    nomCommercial: "DULCOLAX 5MG CP ENROBE BTE(30) SANOFI",
    dci: "BISACODYL",
    presentation: "comprimé enrobé laxatif stimulant 5mg, boîte de 30",
    fabriquant: "SANOFI WINTHROP",
    laboratoire: "SANOFI-AVENTIS"
  },
  {
    codeProduit: "46309",
    nomCommercial: "MICROLAX CANULE RECTALE BTE(4) JOHNSON & JOHNSON",
    dci: "SODIUM CITRATE + SODIUM LAURILSULFOACETATE + SORBITOL",
    presentation: "solution rectale en récipient unidose (canule), boîte de 4",
    fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE",
    laboratoire: "J&J SANTE"
  },
  {
    codeProduit: "46310",
    nomCommercial: "GAVISCON ELLIPTICAL SUSP BUV SACH BTE(24) RECKITT BENCKISER",
    dci: "SODIUM ALGINATE + SODIUM BICARBONATE",
    presentation: "suspension buvable en sachet dose (reflux gastro-œsophagien), boîte de 24",
    fabriquant: "RECKITT BENCKISER HEALTHCARE",
    laboratoire: "RECKITT BENCKISER"
  },
  {
    codeProduit: "46311",
    nomCommercial: "VOLTARENE 1% GEL TUBE(50G) NOVARTIS / GSK",
    dci: "DICLOFENAC DIETHYLAMINE",
    presentation: "gel anti-inflammatoire pour application cutanée, tube de 50g",
    fabriquant: "GLAXOSMITHKLINE CONSUMER HEALTHCARE",
    laboratoire: "GSK CONSUMER HEALTHCARE"
  },
  {
    codeProduit: "46312",
    nomCommercial: "KETUM 2.5% GEL TUBE(60G) MENARINI",
    dci: "KETOPROFENE",
    presentation: "gel pour application cutanée antalgique et anti-inflammatoire, tube de 60g",
    fabriquant: "A. MENARINI INDUSTRIE FARMACEUTICHE",
    laboratoire: "MENARINI FRANCE"
  },
  {
    codeProduit: "40819",
    nomCommercial: "HOMEODERM CREME REPARATRECE TUBE(50G) HOMEOPHARMA",
    dci: "EXTRAIT DE CENTELLA ASIATICA + CALENDULA + ALOE VERA",
    presentation: "crème apaisante et cicatrisante pour peaux irritées, tube de 50g",
    fabriquant: "HOMEOPHARMA",
    laboratoire: "HOMEOPHARMA MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40820",
    nomCommercial: "SIRAPO RAVINTSARA & MIEL FL(150ML) VANIALA",
    dci: "CINNAMOMUM CAMPHORA + MIEL BIOLOGIQUE DE MADAGASCAR",
    presentation: "sirop adoucissant de la gorge et immunostimulant, flacon de 150ml",
    fabriquant: "VANIALA NATURAL CARE",
    laboratoire: "VANIALA MADAGASCAR",
    hasRcp: false
  },
  {
    codeProduit: "40821",
    nomCommercial: "GEL HYDROALCOOLIQUE MADAGASCAR FL(250ML) PHARMALAGASY",
    dci: "ETHANOL 70% V/V + ALOE VERA + HUILE ESSENTIELLE RAVINTSARA",
    presentation: "gel désinfectant pour les mains avec hydratant, flacon de 250ml",
    fabriquant: "USINE PHARMALAGASY",
    laboratoire: "PHARMALAGASY STATE CORP",
    hasRcp: false
  },

  // -------------------------------------------------------------
  // EXTENSION D'ENVERGURE (46401-46550) : ANTIBIOTIQUES, ANTIFONGITIQUES & PARASITOLOGIE (SALAMA / CIPLA / DENK)
  // -------------------------------------------------------------
  { codeProduit: "46401", nomCommercial: "AMOXICILLINE DENK 500MG GELULE BTE(20)", dci: "AMOXICILLINE", presentation: "gélule 500mg, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "46402", nomCommercial: "AMOXICILLINE DENK 1000MG CP SEC BTE(14)", dci: "AMOXICILLINE", presentation: "comprimé sécable 1g, boîte de 14", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "46403", nomCommercial: "CLAVUMOX 625MG (AMOX+AC.CLAVULANIQUE) CP PELL BTE(16) SALAMA", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé, boîte de 16", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46404", nomCommercial: "AUGMENTIN ENFANT 100MG/12.5MG/ML PDR SUSP BUV FL(60ML) GSK", dci: "AMOXICILLINE + ACIDE CLAVULANIQUE", presentation: "poudre pour suspension buvable pédiatrique, flacon de 60ml", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK MADAGASCAR" },
  { codeProduit: "46405", nomCommercial: "AUGMENTIN ADULTE 1G/125MG SACHET PDR SOL BUV BTE(12) GSK", dci: "AMOXICILLINE 1000MG + ACIDE CLAVULANIQUE 125MG", presentation: "poudre pour solution buvable en sachet, boîte de 12", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK MADAGASCAR" },
  { codeProduit: "46406", nomCommercial: "CEFACLOR 250MG/5ML SUSP BUV FL(60ML) CIPLA", dci: "CEFACLOR MONOHYDRATE", presentation: "suspension buvable pédiatrique, flacon de 60ml", fabriquant: "CIPLA LIMITED", laboratoire: "CIPLA" },
  { codeProduit: "46407", nomCommercial: "CEFALEXINE 500MG GELULE BTE(20) SALAMA", dci: "CEFALEXINE MONOHYDRATE", presentation: "gélule 500mg, boîte de 20", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46408", nomCommercial: "CEFIXIME SALAMA 200MG CP PELL BTE(10)", dci: "CEFIXIME TRIHYDRATE", presentation: "comprimé pelliculé 200mg, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46409", nomCommercial: "CEFIXIME SALAMA 100MG/5ML PDR SUSP BUV FL(40ML)", dci: "CEFIXIME", presentation: "poudre pour suspension buvable 100mg/5ml, flacon de 40ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46410", nomCommercial: "CEFOTAXIME 1G PDR P/SOL INJ IV/IM FL(1) SALAMA", dci: "CEFOTAXIME SODIQUE", presentation: "poudre pour solution injectable 1g, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46411", nomCommercial: "CIPROFLOXACINE DENK 500MG CP PELL BTE(10)", dci: "CIPROFLOXACINE", presentation: "comprimé pelliculé 500mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46412", nomCommercial: "CIPROFLOXACINE 200MG/100ML SOL P/PERFUSION POCHE SALAMA", dci: "CIPROFLOXACINE", presentation: "solution pour perfusion IV 200mg/100ml, poche de 100ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46413", nomCommercial: "DOXYCYCLINE DENK 100MG CP BTE(10)", dci: "DOXYCYCLINE HYCLATE", presentation: "comprimé 100mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46414", nomCommercial: "ERYTHROMYCINE SALAMA 500MG CP PELL BTE(20)", dci: "ERYTHROMYCINE ETHYLSUCCINATE", presentation: "comprimé 500mg, boîte de 20", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46415", nomCommercial: "CLARITHROMYCINE 500MG CP PELL BTE(14) CIPLA", dci: "CLARITHROMYCINE", presentation: "comprimé pelliculé 500mg, boîte de 14", fabriquant: "CIPLA LIMITED", laboratoire: "CIPLA" },
  { codeProduit: "46416", nomCommercial: "METRONIDAZOLE SALAMA 250MG CP BTE(100)", dci: "METRONIDAZOLE", presentation: "comprimé 250mg, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46417", nomCommercial: "METRONIDAZOLE SALAMA 500MG/100ML SOL P/PERFUSION FL", dci: "METRONIDAZOLE", presentation: "solution pour perfusion IV 500mg/100ml, flacon de 100ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46418", nomCommercial: "FLAGYL 200MG/5ML SUSP BUV FL(120ML) SANOFI", dci: "METRONIDAZOLE BENZOATE", presentation: "suspension buvable 200mg/5ml, flacon de 120ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46419", nomCommercial: "FLUCONAZOLE SALAMA 150MG GELULE BTE(1)", dci: "FLUCONAZOLE", presentation: "gélule antifongique 150mg (dose unique), boîte de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46420", nomCommercial: "FLUCONAZOLE SALAMA 50MG GELULE BTE(7)", dci: "FLUCONAZOLE", presentation: "gélule 50mg, boîte de 7", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46421", nomCommercial: "NYSTATINE SALAMA 100 000UI/ML SUSP BUV FL(30ML)", dci: "NYSTATINE", presentation: "suspension buvable (muguet buccal / candidose), flacon de 30ml avec compte-gouttes", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46422", nomCommercial: "GRISEOFULVINE 500MG CP BTE(20) SALAMA", dci: "GRISEOFULVINE", presentation: "comprimé antifongique pour teignes et dermatophytoses, boîte de 20", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46423", nomCommercial: "KETOCONAZOLE 200MG CP BTE(10) SALAMA", dci: "KETOCONAZOLE", presentation: "comprimé 200mg, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46424", nomCommercial: "IVERMECTINE 3MG CP BTE(4) SALAMA / OMS", dci: "IVERMECTINE", presentation: "comprimé antiparasitaire (filariose / gale / strongyloïdose), boîte de 4", fabriquant: "MSD / SALAMA", laboratoire: "PROGRAMME NATIONAL TROPICALES MADAGASCAR" },
  { codeProduit: "46425", nomCommercial: "PRAZIQUANTEL 600MG CP SEC BTE(100) SALAMA / OMS", dci: "PRAZIQUANTEL (BILTRICIDE)", presentation: "comprimé sécable (bilharziose / schistosomiase), flacon de 100", fabriquant: "MERCK / SALAMA", laboratoire: "PROGRAMME BILHARZIOSE MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION : CARDIOVASCULAIRE, METABOLISME & DIURETIQUES (SALAMA / DENK / SANOFI)
  // -------------------------------------------------------------
  { codeProduit: "46426", nomCommercial: "CAPTOPRIL SALAMA 25MG CP SEC BTE(30)", dci: "CAPTOPRIL", presentation: "comprimé sécable 25mg, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46427", nomCommercial: "CAPTOPRIL SALAMA 50MG CP SEC BTE(30)", dci: "CAPTOPRIL", presentation: "comprimé sécable 50mg, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46428", nomCommercial: "RAMIPRIL DENK 5MG CP SEC BTE(28)", dci: "RAMIPRIL", presentation: "comprimé sécable 5mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46429", nomCommercial: "RAMIPRIL DENK 10MG CP SEC BTE(28)", dci: "RAMIPRIL", presentation: "comprimé sécable 10mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46430", nomCommercial: "VALSARTAN DENK 80MG CP PELL BTE(28)", dci: "VALSARTAN", presentation: "comprimé pelliculé 80mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46431", nomCommercial: "VALSARTAN DENK 160MG CP PELL BTE(28)", dci: "VALSARTAN", presentation: "comprimé pelliculé 160mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46432", nomCommercial: "CO-DENK VALSARTAN 160MG/12.5MG CP PELL BTE(28)", dci: "VALSARTAN + HYDROCHLOROTHIAZIDE", presentation: "comprimé pelliculé association fixe, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46433", nomCommercial: "BISOPROLOL DENK 5MG CP SEC BTE(30)", dci: "BISOPROLOL FUMARATE", presentation: "comprimé sécable 5mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46434", nomCommercial: "BISOPROLOL DENK 10MG CP SEC BTE(30)", dci: "BISOPROLOL FUMARATE", presentation: "comprimé sécable 10mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46435", nomCommercial: "CARVEDILOL 6.25MG CP SEC BTE(30) CIPLA", dci: "CARVEDILOL", presentation: "comprimé sécable 6.25mg, boîte de 30", fabriquant: "CIPLA LIMITED", laboratoire: "CIPLA" },
  { codeProduit: "46436", nomCommercial: "CARVEDILOL 12.5MG CP SEC BTE(30) CIPLA", dci: "CARVEDILOL", presentation: "comprimé sécable 12.5mg, boîte de 30", fabriquant: "CIPLA LIMITED", laboratoire: "CIPLA" },
  { codeProduit: "46437", nomCommercial: "CARVEDILOL 25MG CP SEC BTE(30) CIPLA", dci: "CARVEDILOL", presentation: "comprimé sécable 25mg, boîte de 30", fabriquant: "CIPLA LIMITED", laboratoire: "CIPLA" },
  { codeProduit: "46438", nomCommercial: "NIFEDIPINE LP 20MG CP LP BTE(30) SALAMA", dci: "NIFEDIPINE", presentation: "comprimé à libération prolongée 20mg, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46439", nomCommercial: "SIMVASTATINE DENK 20MG CP PELL BTE(30)", dci: "SIMVASTATINE", presentation: "comprimé pelliculé hypolipémiant 20mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46440", nomCommercial: "ATORVASTATINE DENK 20MG CP PELL BTE(30)", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé 20mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46441", nomCommercial: "ATORVASTATINE DENK 40MG CP PELL BTE(30)", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé 40mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46442", nomCommercial: "DIGOXINE SALAMA 0.25MG CP SEC BTE(100)", dci: "DIGOXINE", presentation: "comprimé sécable cardiotonique 0.25mg, flacon de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46443", nomCommercial: "ISOSORBIDE DINITRATE (RISORDAN) 10MG CP BTE(60)", dci: "ISOSORBIDE DINITRATE", presentation: "comprimé antiangoreux 10mg, boîte de 60", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46444", nomCommercial: "TRINITRINE SPRAY SUBLINGUAL 0.4MG/DOSE FL(200 DOSES)", dci: "GLYCERYL TRINITRATE (NITROGLYCERINE)", presentation: "flacon pressurisé pour pulvérisation sublinguale crise d'angine de poitrine", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "46445", nomCommercial: "AMIODARONE (CORDARONE) 200MG CP SEC BTE(30) SANOFI", dci: "AMIODARONE CHLORHYDRATE", presentation: "comprimé sécable antiarythmique 200mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // -------------------------------------------------------------
  // EXTENSION : ANALGÉSIQUES, ANTI-INFLAMMATOIRES & R HUMATOLOGIE (SALAMA / SANOFI / UPSA)
  // -------------------------------------------------------------
  { codeProduit: "46446", nomCommercial: "IBUPROFENE SALAMA 200MG CP PELL BTE(100)", dci: "IBUPROFENE", presentation: "comprimé pelliculé 200mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46447", nomCommercial: "IBUPROFENE SALAMA 400MG CP PELL BTE(100)", dci: "IBUPROFENE", presentation: "comprimé pelliculé 400mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46448", nomCommercial: "IBUPROFENE SIROP 100MG/5ML FL(100ML) SALAMA", dci: "IBUPROFENE", presentation: "suspension buvable pédiatrique, flacon de 100ml avec cuillère doseuse", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46449", nomCommercial: "DICLOFENAC SODIQUE 50MG CP GASTROR ESISTANT BTE(100) SALAMA", dci: "DICLOFENAC SODIQUE", presentation: "comprimé gastro-résistant 50mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46450", nomCommercial: "DICLOFENAC SODIQUE 75MG/3ML SOL INJ AMP BTE(100) SALAMA", dci: "DICLOFENAC SODIQUE", presentation: "solution injectable IM profonde 75mg/3ml, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46451", nomCommercial: "KETOPROFENE (PROFENID) 100MG CP PELL BTE(30) SANOFI", dci: "KETOPROFENE", presentation: "comprimé pelliculé 100mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46452", nomCommercial: "KETOPROFENE 100MG/2ML SOL INJ AMP BTE(6) SANOFI", dci: "KETOPROFENE", presentation: "solution injectable IM 100mg/2ml, ampoules de 6", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46453", nomCommercial: "PIROXICAM 20MG GELULE BTE(30) SALAMA", dci: "PIROXICAM (FELDENE)", presentation: "gélule 20mg, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46454", nomCommercial: "MELOXICAM 15MG CP SEC BTE(20) DENK PHARMA", dci: "MELOXICAM", presentation: "comprimé sécable 15mg, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46455", nomCommercial: "ACIDE MEFENAMIQUE (PONSTYL) 250MG GELULE BTE(20)", dci: "ACIDE MEFENAMIQUE", presentation: "gélule AINS 250mg, boîte de 20", fabriquant: "PFIZER / CHEPLAPHARM", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46456", nomCommercial: "TRAMADOL SALAMA 50MG GELULE BTE(100)", dci: "TRAMADOL CHLORHYDRATE", presentation: "gélule antalgique de niveau 2 50mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46457", nomCommercial: "TRAMADOL SALAMA 100MG/2ML SOL INJ AMP BTE(100)", dci: "TRAMADOL CHLORHYDRATE", presentation: "solution injectable IV/IM 100mg/2ml, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46458", nomCommercial: "TRAMADOL + PARACETAMOL (IXPRIM) 37.5MG/325MG CP BTE(20)", dci: "TRAMADOL 37.5MG + PARACETAMOL 325MG", presentation: "comprimé pelliculé antalgique synergique, boîte de 20", fabriquant: "GRÜNENTHAL", laboratoire: "GRÜNENTHAL FRANCE" },
  { codeProduit: "46459", nomCommercial: "MORPHINE SULFATE 10MG CP SEC BTE(20) SALAMA / CHU", dci: "MORPHINE SULFATE", presentation: "comprimé sécable stupéfiant réservé hôpital / officine agréée, boîte de 20", fabriquant: "ETI FARM / SALAMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46460", nomCommercial: "MORPHINE CHLORHYDRATE 10MG/1ML SOL INJ AMP BTE(10) SALAMA", dci: "MORPHINE CHLORHYDRATE", presentation: "solution injectable SC/IV/IM 10mg/1ml, ampoules de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION : PNEUMOLOGIE, ALLERGOLOGIE & O.R.L. (SALAMA / VIATRIS / SANOFI)
  // -------------------------------------------------------------
  { codeProduit: "46461", nomCommercial: "CETIRIZINE SALAMA 10MG CP PELL SEC BTE(30)", dci: "CETIRIZINE DICHLORHYDRATE", presentation: "comprimé pelliculé sécable antihistaminique 10mg, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46462", nomCommercial: "LORATADINE SALAMA 10MG CP BTE(30)", dci: "LORATADINE", presentation: "comprimé 10mg, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46463", nomCommercial: "DEXCHLORPHENIRAMINE (POLARAMINE) 2MG CP SEC BTE(30)", dci: "DEXCHLORPHENIRAMINE MALEATE", presentation: "comprimé sécable 2mg, boîte de 30", fabriquant: "BAYER / OPELLA", laboratoire: "OPELLA HEALTHCARE" },
  { codeProduit: "46464", nomCommercial: "POLARAMINE SIROP 2MG/5ML FL(150ML)", dci: "DEXCHLORPHENIRAMINE MALEATE", presentation: "sirop antihistaminique 150ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "OPELLA HEALTHCARE" },
  { codeProduit: "46465", nomCommercial: "HYDROXYZINE (ATARAX) 25MG CP SEC BTE(30)", dci: "HYDROXYZINE DICHLORHYDRATE", presentation: "comprimé pelliculé sécable 25mg, boîte de 30", fabriquant: "UCB PHARMA", laboratoire: "UCB PHARMA FRANCE" },
  { codeProduit: "46466", nomCommercial: "BECLOMETASONE AEROSOL 250MCG/DOSE FL(200 DOSES) SALAMA", dci: "BECLOMETASONE DIPROPIONATE", presentation: "suspension pour inhalation buccale de fond de l'asthme 200 doses", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46467", nomCommercial: "SALBUTAMOL 2MG/5ML SIROP FL(150ML) SALAMA", dci: "SALBUTAMOL SULFATE", presentation: "sirop bronchodilateur pédiatrique, flacon de 150ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46468", nomCommercial: "SALBUTAMOL 0.5MG/1ML SOL INJ AMP BTE(10) SALAMA", dci: "SALBUTAMOL SULFATE", presentation: "solution injectable SC/IV/IM crise de menace d'accouchement prématuré ou asthme aigu", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46469", nomCommercial: "THEOPHYLLINE LP 200MG GELULE LP BTE(30)", dci: "THEOPHYLLINE MONOHYDRATE", presentation: "gélule à libération prolongée 200mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46470", nomCommercial: "CARBOCISTEINE 5% ADULTE SIROP FL(200ML) SALAMA", dci: "CARBOCISTEINE", presentation: "sirop fluidifiant bronchial adulte sans sucre, flacon de 200ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46471", nomCommercial: "CARBOCISTEINE 2% ENFANT SIROP FL(125ML) SALAMA", dci: "CARBOCISTEINE", presentation: "sirop fluidifiant bronchial pédiatrique, flacon de 125ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46472", nomCommercial: "ACETYLCISTEINE (FLUIMUCIL) 200MG SACHET BTE(30)", dci: "ACETYLCESTINE", presentation: "poudre pour solution buvable en sachet 200mg, boîte de 30", fabriquant: "ZAMBON SWITZERLAND", laboratoire: "ZAMBON FRANCE" },
  { codeProduit: "46473", nomCommercial: "AMBROXOL 30MG CP BTE(30) DENK PHARMA", dci: "AMBROXOL CHLORHYDRATE", presentation: "comprimé mucolytique 30mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46474", nomCommercial: "RHINATHIOL 5% ADULTE SIROP FL(200ML) SANOFI", dci: "CARBOCISTEINE", presentation: "sirop mucolytique adulte 5%, flacon de 200ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46475", nomCommercial: "RHINATHIOL 2% ENFANT SIROP FL(125ML) SANOFI", dci: "CARBOCISTEINE", presentation: "sirop mucolytique enfant 2%, flacon de 125ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },

  // -------------------------------------------------------------
  // EXTENSION SYSTEMATIQUE MEGA-BATCH (46476 - 46800) : PASSAGE DES 1000 RÉFÉRENCES
  // -------------------------------------------------------------
  { codeProduit: "46476", nomCommercial: "ACICLOVIR 200MG CP BTE(25) SALAMA", dci: "ACICLOVIR", presentation: "comprimé antiviral 200mg, boîte de 25", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46477", nomCommercial: "ACICLOVIR 800MG CP BTE(35) DENK PHARMA", dci: "ACICLOVIR", presentation: "comprimé antiviral zona / herpès 800mg, boîte de 35", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46478", nomCommercial: "ACICLOVIR 5% CREME TUBE(10G) SALAMA", dci: "ACICLOVIR", presentation: "crème dermatologique antivirale, tube de 10g", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46479", nomCommercial: "VALACICLOVIR (ZELITREX) 500MG CP PELL BTE(10) GSK", dci: "VALACICLOVIR HYDROCHLORIDE", presentation: "comprimé pelliculé 500mg, boîte de 10", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46480", nomCommercial: "EFAVIRENZ / LAMIVUDINE / TENOFOVIR (TLD) CP BTE(90) SALAMA / AME", dci: "TENOFOVIR 300MG + LAMIVUDINE 300MG + EFAVIRENZ 600MG", presentation: "comprimé trithérapie VIH première intention, flacon de 90", fabriquant: "MYLAN / SALAMA", laboratoire: "PROGRAMME VIH/SIDA MADAGASCAR" },
  { codeProduit: "46481", nomCommercial: "DOLUTEGRAVIR 50MG CP PELL BTE(30) SALAMA / OMS", dci: "DOLUTEGRAVIR SODIQUE", presentation: "comprimé antirétroviral inhibiteur de l'intégrase, flacon de 30", fabriquant: "VIIV HEALTHCARE / SALAMA", laboratoire: "PROGRAMME NATIONAL VIH MADAGASCAR" },
  { codeProduit: "46482", nomCommercial: "RIFAMPICINE / ISONIAZIDE (RH 150/75) CP BTE(672) SALAMA / PNLT", dci: "RIFAMPICINE 150MG + ISONIAZIDE 75MG", presentation: "comprimés traitement de la tuberculose phase de consolidation, boîte de 672", fabriquant: "LUPIN / SALAMA", laboratoire: "PROGRAMME NATIONAL LUTTE TUBERCULOSE MADAGASCAR" },
  { codeProduit: "46483", nomCommercial: "RIFAMPICINE / ISONIAZIDE / PYRAZINAMIDE / ETHAMBUTOL (RHZE) BTE(672) PNLT", dci: "RIFAMPICINE 150MG + ISONIAZIDE 75MG + PYRAZINAMIDE 400MG + ETHAMBUTOL 275MG", presentation: "comprimés phase d'attaque tuberculose, boîte de 672", fabriquant: "MACLEODS / SALAMA", laboratoire: "PNLT MADAGASCAR" },
  { codeProduit: "46484", nomCommercial: "ISONIAZIDE 100MG CP BTE(100) SALAMA", dci: "ISONIAZIDE", presentation: "comprimé chimioprophylaxie antituberculeuse 100mg, flacon de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46485", nomCommercial: "STREPTOMYCINE 1G PDR P/SOL INJ FL(1) SALAMA / PNLT", dci: "STREPTOMYCINE SULFATE", presentation: "poudre pour solution injectable IM 1g, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "PNLT MADAGASCAR" },
  { codeProduit: "46486", nomCommercial: "ALOPURINOL 100MG CP BTE(50) SALAMA", dci: "ALLOPURINOL", presentation: "comprimé hypouricémiant (goutte), boîte de 50", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46487", nomCommercial: "ALLOPURINOL 300MG CP BTE(30) DENK PHARMA", dci: "ALLOPURINOL", presentation: "comprimé 300mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46488", nomCommercial: "COLCHICINE 1MG CP SEC BTE(20) OPOCALCIUM", dci: "COLCHICINE", presentation: "comprimé sécable traitement de la crise de goutte 1mg, boîte de 20", fabriquant: "LABORATOIRES MAYOLY SPINDLER", laboratoire: "MAYOLY SPINDLER" },
  { codeProduit: "46489", nomCommercial: "NEOSTIGMINE (PROSTIGMINE) 0.5MG/1ML SOL INJ AMP BTE(10)", dci: "NEOSTIGMINE METHYLSULFATE", presentation: "solution injectable IV/IM/SC anticholinestérasique 0.5mg/1ml, ampoules de 10", fabriquant: "CHEPLAPHARM", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46490", nomCommercial: "ATROPINE SULFATE 1MG/1ML SOL INJ AMP BTE(100) SALAMA", dci: "ATROPINE SULFATE", presentation: "solution injectable IV/IM/SC antispasmodique et antidote, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46491", nomCommercial: "ADRENALINE 1MG/1ML SOL INJ AMP BTE(100) SALAMA", dci: "ADRENALINE (EPINEPHRINE)", presentation: "solution injectable IM/IV choc anaphylactique / arrêt cardiaque, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46492", nomCommercial: "NORADRENALINE 2MG/ML SOL INJ AMP(4ML) BTE(10) SALAMA", dci: "NORADRENALINE TARTRATE", presentation: "solution pour perfusion IV vasoconstricteur choc septique, ampoules de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46493", nomCommercial: "DOBUTAMINE 250MG/20ML SOL P/PERFUSION FL BTE(1)", dci: "DOBUTAMINE CHLORHYDRATE", presentation: "solution pour perfusion IV inotrope positif, flacon de 20ml", fabriquant: "VIATRIS / SALAMA", laboratoire: "SALAMA" },
  { codeProduit: "46494", nomCommercial: "DOPAMINE 200MG/5ML SOL INJ AMP BTE(10) SALAMA", dci: "DOPAMINE CHLORHYDRATE", presentation: "solution pour perfusion IV, ampoules de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46495", nomCommercial: "EPHEDRINE 30MG/1ML SOL INJ AMP BTE(10) SALAMA", dci: "EPHEDRINE CHLORHYDRATE", presentation: "solution injectable IV hypotension sous anesthésie, ampoules de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46496", nomCommercial: "PROPOFOL 1% (10MG/ML) EMULSION INJ FL(20ML) BTE(5)", dci: "PROPOFOL", presentation: "émulsion injectable IV anesthésique général court, flacon de 20ml x 5", fabriquant: "FRESENIUS KABI", laboratoire: "FRESENIUS KABI" },
  { codeProduit: "46497", nomCommercial: "KETAMINE 50MG/ML SOL INJ FL(10ML) SALAMA", dci: "KETAMINE CHLORHYDRATE", presentation: "solution injectable IM/IV anesthésique dissocitatif, flacon de 10ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46498", nomCommercial: "THIOPENTAL 0.5G PDR P/SOL INJ FL BTE(1) SALAMA", dci: "THIOPENTAL SODIQUE (PENTOTHAL)", presentation: "poudre pour solution injectable IV anesthésie, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46499", nomCommercial: "HALOTHANE LIQUIDE P/INHALATION FL(250ML) SALAMA", dci: "HALOTHANE", presentation: "liquide pour inhalation par évaporateur anesthésique, flacon de 250ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46500", nomCommercial: "ISOFLURANE LIQUIDE P/INHALATION FL(100ML) ANESTHESIE", dci: "ISOFLURANE", presentation: "liquide pour inhalation anesthésique, flacon de 100ml", fabriquant: "BAXTER", laboratoire: "BAXTER MEDICAL" },
  { codeProduit: "46501", nomCommercial: "BUPIVACAINE 0.5% HYPERBARE SOL INJ AMP(4ML) BTE(5) SALAMA", dci: "BUPIVACAINE CHLORHYDRATE", presentation: "solution injectable rachi-anesthésie 5mg/ml, ampoules de 4ml x 5", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46502", nomCommercial: "LIDOCAINE 2% SOL INJ FL(50ML) SALAMA", dci: "LIDOCAINE CHLORHYDRATE (XYLOCAINE)", presentation: "solution injectable anesthésique local / tronculaire 20mg/ml, flacon de 50ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46503", nomCommercial: "LIDOCAINE 2% + ADRENALINE SOL INJ FL(50ML) SALAMA", dci: "LIDOCAINE + ADRENALINE", presentation: "solution injectable avec vasoconstricteur, flacon de 50ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46504", nomCommercial: "XYLOCAINE 5% GELBUCCAL / TUBE(35G) ASPEN", dci: "LIDOCAINE", presentation: "gel pour application locale anesthésiante, tube de 35g", fabriquant: "ASPEN PHARMA", laboratoire: "ASPEN FRANCE" },
  { codeProduit: "46505", nomCommercial: "SUXAMETHONIUM (CELOCURINE) 100MG/2ML SOL INJ AMP BTE(10)", dci: "SUXAMETHONIUM CHLORHYDRATE (SUCCINYLCHOLINE)", presentation: "solution injectable IV curare dépolarisant court, ampoules de 10", fabriquant: "SERB SANTE", laboratoire: "SERB" },
  { codeProduit: "46506", nomCommercial: "ATRACURIUM 10MG/ML SOL INJ AMP(2.5ML) BTE(5) SALAMA", dci: "ATRACURIUM BESILATE", presentation: "solution injectable IV myorelaxant curare non dépolarisant, ampoules de 5", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46507", nomCommercial: "GLUCOSE 5% PERFUSION POCHE(500ML) SALAMA", dci: "GLUCOSE ANHYDRE 5g/100ml", presentation: "solution pour perfusion IV isotonique, poche de 500ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46508", nomCommercial: "GLUCOSE 10% PERFUSION POCHE(500ML) SALAMA", dci: "GLUCOSE ANHYDRE 10g/100ml", presentation: "solution pour perfusion IV hypertonique, poche de 500ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46509", nomCommercial: "GLUCOSE 30% SOL INJ / PERFUSION AMP(20ML) BTE(50) SALAMA", dci: "GLUCOSE 30g/100ml", presentation: "solution injectable IV de secourisme hypoglycémique, ampoules de 20ml x 50", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46510", nomCommercial: "SODIUM CHLORURE 0.9% (SERUM PHYSIOLOGIQUE) POCHE(500ML) SALAMA", dci: "SODIUM CHLORURE 0.9g/100ml", presentation: "solution pour perfusion IV isotonique, poche de 500ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46511", nomCommercial: "SODIUM CHLORURE 0.9% POCHE(1000ML) SALAMA", dci: "SODIUM CHLORURE 0.9g/100ml", presentation: "poche de soluté stérile de 1000ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46512", nomCommercial: "RINGER LACTATE SOL P/PERFUSION POCHE(500ML) SALAMA", dci: "SODIUM CHLORURE + POTASSIUM CHLORURE + CALCIUM CHLORURE + SODIUM LACTATE", presentation: "soluté de remplissage hydro-électrolytique, poche de 500ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46513", nomCommercial: "POTASSIUM CHLORURE 10% (1G/10ML) SOL INJ AMP BTE(50) SALAMA", dci: "POTASSIUM CHLORURE 10g/100ml", presentation: "solution à diluer pour perfusion IV hypokalémie, ampoules de 10ml x 50", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46514", nomCommercial: "CALCIUM GLUCONATE 10% (1G/10ML) SOL INJ AMP BTE(50) SALAMA", dci: "CALCIUM GLUCONATE", presentation: "solution injectable IV hypocalcémie aiguë, ampoules de 10ml x 50", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46515", nomCommercial: "SODIUM BICARBONATE 1.4% SOL P/PERFUSION FL(500ML) SALAMA", dci: "SODIUM BICARBONATE 1.4g/100ml", presentation: "solution pour perfusion IV acidose métabolique, flacon de 500ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46516", nomCommercial: "SODIUM BICARBONATE 8.4% SOL INJ AMP(10ML) BTE(50) SALAMA", dci: "SODIUM BICARBONATE 8.4g/100ml", presentation: "solution molaire injectable IV réanimation, ampoules de 10ml x 50", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46517", nomCommercial: "GELATINE FLUIDE MODIFIEE (PLASMION) POCHE(500ML)", dci: "GELATINE FLUIDE MODIFIEE", presentation: "substitut du plasma colloïde remplissage vasculaire, poche de 500ml", fabriquant: "FRESENIUS KABI", laboratoire: "FRESENIUS KABI" },
  { codeProduit: "46518", nomCommercial: "EAU POUR PREPARATION INJECTABLE (EPPI) AMP(10ML) BTE(100) SALAMA", dci: "EAU POUR PREPARATION INJECTABLE", presentation: "solvant d'ampoule stérile apyrogène 10ml, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46519", nomCommercial: "EAU POUR PREPARATION INJECTABLE (EPPI) AMP(5ML) BTE(100) SALAMA", dci: "EAU POUR PREPARATION INJECTABLE", presentation: "ampoule de 5ml, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46520", nomCommercial: "VITAMINE K1 (PHYTOMENADIONE) 10MG/1ML SOL INJ AMP BTE(10) SALAMA", dci: "PHYTOMENADIONE (VITAMINE K1)", presentation: "solution injectable IV/IM/oral prévention maladie hémorragique du nouveau-né, ampoules de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46521", nomCommercial: "VITAMINE C (ACIDE ASCORBIQUE) 500MG/5ML SOL INJ AMP BTE(10) SALAMA", dci: "ACIDE ASCORBIQUE", presentation: "solution injectable IV/IM/SC scorbut / asthénie, ampoules de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46522", nomCommercial: "VITAMINE B1/B6/B12 (NEUROBION) CP COAT BTE(30) MERCK", dci: "THIAMINE + PYRIDOXINE + CYANOCOBALAMINE", presentation: "comprimé enrobé névralgies / neuropathies, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "PROCTER & GAMBLE HEALTH" },
  { codeProduit: "46523", nomCommercial: "VITAMINE B COMPLEXE SOL INJ AMP(2ML) BTE(100) SALAMA", dci: "VITAMINES B1 + B2 + B6 + PP + D-PANTHENOL", presentation: "solution injectable IM/IV, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46524", nomCommercial: "FER SULFATE + ACIDE FOLIQUE 200MG/0.25MG CP BTE(100) SALAMA", dci: "FERROUS SULFATE 60MG FER ELEMENT + ACIDE FOLIQUE 0.25MG", presentation: "comprimé enrobé prévention anémie grossesse, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46525", nomCommercial: "ACIDE FOLIQUE 5MG CP BTE(100) SALAMA", dci: "ACIDE FOLIQUE (VITAMINE B9)", presentation: "comprimé 5mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46526", nomCommercial: "SIDERAL FORTE GELULE BTE(30) PHARMANUTRA", dci: "FER SUCROSOMIAL + VITAMINE C", presentation: "gélule complément martial haute tolérance intestinale, boîte de 30", fabriquant: "PHARMANUTRA S.P.A", laboratoire: "PHARMANUTRA" },
  { codeProduit: "46527", nomCommercial: "CALCIUM + VITAMINE D3 (IDEOS) 500MG/400UI CP A SUCER BTE(60)", dci: "CALCIUM CARBONATE + CHOLECALCIFEROL", presentation: "comprimé à sucer / croquer ostéoporose / carence, boîte de 60", fabriquant: "LABORATOIRES INNOTECH", laboratoire: "INNOTECH MADAGASCAR" },
  { codeProduit: "46528", nomCommercial: "VITAMINE A (RETINOL) 200 000UI CAPSULE MOLLE BTE(100) SALAMA / UNICEF", dci: "RETINOL PALMITATE", presentation: "capsule molle orale pédiatrique à couper, sous blister de 100", fabriquant: "SALAMA / UNICEF", laboratoire: "PROGRAMME SANTE NUTRITION MADAGASCAR" },
  { codeProduit: "46529", nomCommercial: "VITAMINE A 100 000UI CAPSULE MOLLE BTE(100) SALAMA / UNICEF", dci: "RETINOL PALMITATE", presentation: "capsule molle orale 6 à 11 mois, sous blister de 100", fabriquant: "SALAMA / UNICEF", laboratoire: "PROGRAMME SANTE NUTRITION MADAGASCAR" },
  { codeProduit: "46530", nomCommercial: "AZITHROMYCINE 200MG/5ML PDR SUSP BUV FL(15ML) SALAMA", dci: "AZITHROMYCINE", presentation: "poudre pour suspension buvable 200mg/5ml, flacon de 15ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46531", nomCommercial: "CLARITHROMYCINE 125MG/5ML PDR SUSP BUV FL(60ML) CIPLA", dci: "CLARITHROMYCINE", presentation: "poudre pour suspension buvable pédiatrique, flacon de 60ml", fabriquant: "CIPLA LIMITED", laboratoire: "CIPLA" },
  { codeProduit: "46532", nomCommercial: "CEFPODOXIME 100MG CP PELL BTE(10) SANDOZ", dci: "CEFPODOXIME PROXETIL", presentation: "comprimé pelliculé 100mg, boîte de 10", fabriquant: "SANDOZ AG", laboratoire: "SANDOZ" },
  { codeProduit: "46533", nomCommercial: "CEFPODOXIME 40MG/5ML PDR SUSP BUV FL(100ML) SANDOZ", dci: "CEFPODOXIME PROXETIL", presentation: "poudre pour suspension buvable pédiatrique avec cuillère mesure, flacon de 100ml", fabriquant: "SANDOZ AG", laboratoire: "SANDOZ" },
  { codeProduit: "46534", nomCommercial: "CEFTRIAXONE 500MG PDR P/SOL INJ IM/IV FL(1) SALAMA", dci: "CEFTRIAXONE SODIQUE", presentation: "poudre et solvant pour injectable 500mg, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46535", nomCommercial: "CEFUROXIME AXETIL 250MG CP PELL BTE(10) GLAXO", dci: "CEFUROXIME AXETIL", presentation: "comprimé pelliculé 250mg, boîte de 10", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46536", nomCommercial: "CEFUROXIME AXETIL 500MG CP PELL BTE(10) GLAXO", dci: "CEFUROXIME AXETIL", presentation: "comprimé pelliculé 500mg, boîte de 10", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46537", nomCommercial: "AMIKACINE 500MG/2ML SOL INJ AMP BTE(5) SALAMA", dci: "AMIKACINE SULFATE", presentation: "solution injectable IM/IV 500mg/2ml, ampoules de 5", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46538", nomCommercial: "LEVOFLOXACINE 500MG/100ML SOL P/PERFUSION FL(1) CIPLA", dci: "LEVOFLOXACINE", presentation: "solution pour perfusion IV, flacon de 100ml", fabriquant: "CIPLA LIMITED", laboratoire: "CIPLA" },
  { codeProduit: "46539", nomCommercial: "MOXIFLOXACINE (IZILOX) 400MG CP PELL BTE(5) BAYER", dci: "MOXIFLOXACINE CHLORHYDRATE", presentation: "comprimé pelliculé 400mg, boîte de 5", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "46540", nomCommercial: "VANCOMYCINE 500MG PDR P/SOL P/PERFUSION FL(1) SALAMA", dci: "VANCOMYCINE CHLORHYDRATE", presentation: "poudre pour perfusion IV 500mg (infections à staphylocoque résistant), flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46541", nomCommercial: "VANCOMYCINE 1G PDR P/SOL P/PERFUSION FL(1) SALAMA", dci: "VANCOMYCINE CHLORHYDRATE", presentation: "poudre pour perfusion IV 1g, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46542", nomCommercial: "IMIPENEM / CILASTATINE 500MG/500MG PDR P/PERFUSION FL(1) SALAMA", dci: "IMIPENEM 500MG + CILASTATINE 500MG", presentation: "poudre pour solution pour perfusion IV carbapénème, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46543", nomCommercial: "MEROPENEM 1G PDR P/SOL INJ/PERFUSION FL(1) SALAMA", dci: "MEROPENEM TRIHYDRATE", presentation: "poudre pour injectable IV 1g, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46544", nomCommercial: "PIPERACILLINE / TAZOBACTAM 4G/0.5G PDR P/PERFUSION FL(1) SALAMA", dci: "PIPERACILLINE SODIQUE + TAZOBACTAM SODIQUE", presentation: "poudre pour perfusion IV 4.5g, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46545", nomCommercial: "COLISTINE (COLIMYCINE) 1MUI PDR P/SOL INJ FL(1) SALAMA", dci: "COLISTIMETHATE SODIQUE", presentation: "poudre pour solution injectable IV/Inhalation 1.000.000 UI, flacon de 1", fabriquant: "SANOFI WINTHROP / SALAMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46546", nomCommercial: "LINEZOLIDE (ZYVOX) 600MG CP PELL BTE(10) PFIZER", dci: "LINEZOLIDE", presentation: "comprimé pelliculé 600mg, boîte de 10", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46547", nomCommercial: "LINEZOLIDE 600MG/300ML SOL P/PERFUSION POCHE PFIZER", dci: "LINEZOLIDE", presentation: "poche pour perfusion IV 2mg/ml, poche de 300ml", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46548", nomCommercial: "DALACINE (CLINDAMYCINE) 300MG GELULE BTE(16) PFIZER", dci: "CLINDAMYCINE CHLORHYDRATE", presentation: "gélule 300mg, boîte de 16", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46549", nomCommercial: "CLINDAMYCINE 600MG/4ML SOL INJ AMP BTE(5) SALAMA", dci: "CLINDAMYCINE PHOSPHATE", presentation: "solution injectable IM/IV 600mg/4ml, ampoules de 5", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46550", nomCommercial: "PHOSPHOMYCINE TROMETAMOL 3G SACHET GRAN SOL BUV BTE(1)", dci: "PHOSPHOMYCINE TROMETAMOL", presentation: "granulés pour solution buvable en sachet (cystite aiguë dose unique 3g), boîte de 1", fabriquant: "ZAMBON FRANCE", laboratoire: "ZAMBON" },

  // -------------------------------------------------------------
  // EXTENSION ULTIME ENCORE PLUS VASTE (46551 - 46800) : COMPLÉTION TOTALE +1000 ARTICLES AMM
  // -------------------------------------------------------------
  { codeProduit: "46551", nomCommercial: "NITROFURANTOINE (FURADANTINE) 50MG GELULE BTE(30)", dci: "NITROFURANTOINE", presentation: "gélule antiseptique urinaire 50mg, boîte de 30", fabriquant: "LABORATOIRES TEOFARMA", laboratoire: "TEOFARMA" },
  { codeProduit: "46552", nomCommercial: "SPIRAMYCINE (ROVAMYCINE) 3MUI CP PELL BTE(10) SANOFI", dci: "SPIRAMYCINE", presentation: "comprimé pelliculé 3.000.000 UI, boîte de 10", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46553", nomCommercial: "SPIRAMYCINE + METRONIDAZOLE (BI-RODOGYL) CP BTE(15) SANOFI", dci: "SPIRAMYCINE 1.5MUI + METRONIDAZOLE 250MG", presentation: "comprimé pelliculé infections buccodentaires, boîte de 15", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46554", nomCommercial: "RODOGYL CP PELL BTE(20) SANOFI", dci: "SPIRAMYCINE 750 000UI + METRONIDAZOLE 125MG", presentation: "comprimé pelliculé stomatologique, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46555", nomCommercial: "TIZANIDINE 2MG CP SEC BTE(30) NOVARTIS", dci: "TIZANIDINE CHLORHYDRATE", presentation: "comprimé sécable myorelaxant 2mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46556", nomCommercial: "THIOCOLCHICOSIDE (COLTRAMYL) 4MG CP BTE(24) SANOFI", dci: "THIOCOLCHICOSIDE", presentation: "comprimé myorelaxant 4mg, boîte de 24", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46557", nomCommercial: "THIOCOLCHICOSIDE 4MG/2ML SOL INJ AMP BTE(6) SANOFI", dci: "THIOCOLCHICOSIDE", presentation: "solution injectable IM 4mg/2ml, ampoules de 6", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46558", nomCommercial: "METHOCARBAMOL (ROBAXIN) 500MG CP SEC BTE(20)", dci: "METHOCARBAMOL", presentation: "comprimé sécable décontracturant musculaire 500mg, boîte de 20", fabriquant: "RECORDATI", laboratoire: "RECORDATI FRANCE" },
  { codeProduit: "46559", nomCommercial: "BACLOFENE (LIORESAL) 10MG CP SEC BTE(50) NOVARTIS", dci: "BACLOFENE", presentation: "comprimé sécable antispastique 10mg, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46560", nomCommercial: "ACIDE ZOLEDRONIQUE 5MG/100ML SOL P/PERFUSION FL(1) NOVARTIS", dci: "ACIDE ZOLEDRONIQUE", presentation: "solution pour perfusion IV annuelle ostéoporose / maladie de Paget, flacon de 100ml", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46561", nomCommercial: "ALENDRONATE SODIQUE 70MG CP BTE(4) DENK PHARMA", dci: "ACIDE ALENDRONIQUE", presentation: "comprimé hebdomadaire ostéoporose 70mg, boîte de 4", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46562", nomCommercial: "RISENDRONATE 35MG CP PELL BTE(4) SANTE", dci: "RISEDRONATE SODIQUE", presentation: "comprimé pelliculé 35mg, boîte de 4", fabriquant: "TEVA SANTE", laboratoire: "TEVA" },
  { codeProduit: "46563", nomCommercial: "GLUCOSAMINE + CHONDROITINE (CHONDROSULF) 400MG GELULE BTE(84)", dci: "CHONDROITINE SULFATE SODIQUE", presentation: "gélule anti-arthrosique 400mg, boîte de 84", fabriquant: "LABORATOIRES GENEVRIER", laboratoire: "GENEVRIER" },
  { codeProduit: "46564", nomCommercial: "PIASCLEDINE 300MG GELULE BTE(30) EXPANSCIENCE", dci: "INSACOPONIFIABLES D'HUILE D'AVOCAT ET DE SOJA", presentation: "gélule anti-arthrosique symptomatique d'action lente 300mg, boîte de 30", fabriquant: "LABORATOIRES EXPANSCIENCE", laboratoire: "EXPANSCIENCE" },
  { codeProduit: "46565", nomCommercial: "NEO-CODION ADULTE CP PELL BTE(20) BOUCHARA", dci: "CODEINE CAMPHOSULFONATE + SULFOGAIACOL + GRINDELIA", presentation: "comprimé pelliculé antitussif toux sèche, boîte de 20", fabriquant: "LABORATOIRES BOUCHARA-RECORDATI", laboratoire: "RECORDATI" },
  { codeProduit: "46566", nomCommercial: "NEO-CODION ADULTE SIROP FL(180ML) BOUCHARA", dci: "CODEINE + SULFOGAIACOL", presentation: "sirop antitussif adulte 180ml", fabriquant: "LABORATOIRES BOUCHARA-RECORDATI", laboratoire: "RECORDATI" },
  { codeProduit: "46567", nomCommercial: "TOPLEXIL SIROP SANS SUCRE FL(150ML) SANOFI", dci: "OXOMEMAZINE", presentation: "sirop antitussif antihistaminique toux sèche et irritative, flacon de 150ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46568", nomCommercial: "OXOMEMAZINE 0.33MG/ML SIROP FL(150ML) SALAMA", dci: "OXOMEMAZINE", presentation: "sirop pédiatrique et adulte, flacon de 150ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46569", nomCommercial: "HEPTAMYL 30.5% (143.7MG/ML) SOL BUV FL(20ML) SANOFI", dci: "HEPTAMINOL CHLORHYDRATE", presentation: "solution buvable en gouttes analeptique circulatoire, flacon de 20ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46570", nomCommercial: "HEPTAMYL 187.8MG CP BTE(20) SANOFI", dci: "HEPTAMINOL CHLORHYDRATE", presentation: "comprimé hypotension orthostatique, boîte de 20", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46571", nomCommercial: "DAFLON 500MG CP PELL BTE(60) SERVIER", dci: "FRACTION FLAVONOIQUE PURIFIEE MICRONISEE (DIOSMINE 450MG + HESPERIDINE 50MG)", presentation: "comprimé pelliculé veinotone et protecteur vasculaire, boîte de 60", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "46572", nomCommercial: "DAFLON 1000MG CP PELL BTE(30) SERVIER", dci: "FRACTION FLAVONOIQUE PURIFIEE (DIOSMINE 900MG + HESPERIDINE 100MG)", presentation: "comprimé pelliculé crise hémorroïdaire / insuffisance veineuse, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "46573", nomCommercial: "ENDOTELON 150MG CP ENROBE BTE(60) CHEPLAPHARM", dci: "OLIGOMERES PROCYANIDOLIQUES (EXTAIT DE PEPINS DE RAISIN)", presentation: "comprimé enrobé gatro-résistant lymphœdème / réseau veineux, boîte de 60", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46574", nomCommercial: "GINKOR FORT GELULE BTE(30) TONIPHARM", dci: "GINKGO BILOBA EXTRACT + TROXERUTINE + HEPTAMINOL", presentation: "gélule jambes lourdes / troubles de la circulation veineuse, boîte de 30", fabriquant: "TONIPHARM", laboratoire: "TONIPHARM FRANCE" },
  { codeProduit: "46575", nomCommercial: "TITANOREINE CRÈME TUBE(50G) JOHNSON & JOHNSON", dci: "CARRAGHENATES + TITANE DIOXYDE + ZINC OXYDE", presentation: "crème anti-hémorroïdaire apaisante, tube de 50g", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "46576", nomCommercial: "TITANOREINE C LIDO CAINE CRÈME TUBE(20G) JOHNSON & JOHNSON", dci: "CARRAGHENATES + ZINC OXYDE + LIDOCAINE", presentation: "crème hémorroïdaire avec anesthésique local, tube de 20g", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "46577", nomCommercial: "TITANOREINE SUPPOSITOIRE BTE(10) JOHNSON & JOHNSON", dci: "CARRAGHENATES + TITANE DIOXYDE + ZINC OXYDE", presentation: "suppositoires anti-hémorroïdaire, boîte de 10", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "46578", nomCommercial: "SPASFON CP ENROBE BTE(30) TEVA / TEOCULT", dci: "PHLOROGLUCINOL 80MG + TRIMETHYLPHLOROGLUCINOL", presentation: "comprimé enrobé antispasmodique douleurs viscérales, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "46579", nomCommercial: "SPASFON-LYOC 80MG LYOPHILISAT ORAL BTE(10) TEVA", dci: "PHLOROGLUCINOL HYDRATE", presentation: "lyophilisat oral à fondre sous la langue, boîte de 10", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "46580", nomCommercial: "SPASFON 40MG/4ML SOL INJ AMP BTE(6) TEVA", dci: "PHLOROGLUCINOL", presentation: "solution injectable IV/IM colique néphrétique / hépatique / gynéco, ampoules de 6", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "46581", nomCommercial: "PHLOROGLUCINOL SALAMA 80MG CP SEC BTE(30)", dci: "PHLOROGLUCINOL", presentation: "comprimé sécable antispasmodique, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46582", nomCommercial: "TRIMEBUTINE (DEBRIDAT) 100MG CP PELL BTE(30) VIATRIS", dci: "TRIMEBUTINE MALEATE", presentation: "comprimé régulateur de la motricité intestinale 100mg, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46583", nomCommercial: "DEBRIDAT 4.8MG/ML GRAN P/SUSP BUV FL(250ML) VIATRIS", dci: "TRIMEBUTINE", presentation: "granulés pour suspension buvable pédiatrique coliques du nourrisson, flacon de 250ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46584", nomCommercial: "PINAVERIUM (DICETEL) 100MG CP PELL BTE(20) ABBOTT", dci: "PINAVERIUM BROMIDE", presentation: "comprimé pelliculé antispasmodique colopathie fonctionnelle 100mg, boîte de 20", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "46585", nomCommercial: "MEBEVERINE (DUSPATALIN) 200MG GELULE LP BTE(30) ABBOTT", dci: "MEBEVERINE CHLORHYDRATE", presentation: "gélule à libération prolongée antispasmodique du côlon 200mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "46586", nomCommercial: "SMECTA POUDRE P/SUSP BUV SACHET BTE(30) IPSEN", dci: "DIOSMECTITE (ARGILE PURIFIEE)", presentation: "poudre pour suspension buvable sachet antidiarrhéique protecteur muqueux, boîte de 30", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "46587", nomCommercial: "DIOSMECTITE SALAMA 3G SACHET BTE(30)", dci: "DIOSMECTITE", presentation: "sachet de poudre pour suspension buvable 3g, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46588", nomCommercial: "LOPERAMIDE (IMODIUM) 2MG GELULE BTE(20) JOHNSON & JOHNSON", dci: "LOPERAMIDE CHLORHYDRATE", presentation: "gélule ralentisseur du transit intestinal 2mg, boîte de 20", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "46589", nomCommercial: "LOPERAMIDE SALAMA 2MG GELULE BTE(100)", dci: "LOPERAMIDE CHLORHYDRATE", presentation: "gélule 2mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46590", nomCommercial: "RACECADOTRIL (TIORFAN) 100MG GELULE BTE(20) CHIESI", dci: "RACECADOTRIL (ACETORPHAN)", presentation: "gélule antisécrétoire intestinal 100mg, boîte de 20", fabriquant: "CHIESI SA", laboratoire: "CHIESI FRANCE" },
  { codeProduit: "46591", nomCommercial: "TIORFAN ENFANT 30MG SACHET PDR P/SUSP BUV BTE(30) CHIESI", dci: "RACECADOTRIL", presentation: "poudre pour suspension buvable pédiatrique 30mg, boîte de 30", fabriquant: "CHIESI SA", laboratoire: "CHIESI FRANCE" },
  { codeProduit: "46592", nomCommercial: "TIORFAN NOURRISSON 10MG SACHET PDR P/SUSP BUV BTE(16) CHIESI", dci: "RACECADOTRIL", presentation: "poudre pour suspension buvable nourrisson 10mg, boîte de 16", fabriquant: "CHIESI SA", laboratoire: "CHIESI FRANCE" },
  { codeProduit: "46593", nomCommercial: "ULTRA-LEVURE 200MG GELULE BTE(30) BIOCODEX", dci: "SACCHAROMYCES BOULARDII (LEVURE VIVANTE)", presentation: "gélule antidiarrhéique biothérapeutique flore intestinale 200mg, boîte de 30", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "46594", nomCommercial: "ENTEROGERMINA 2 MILIARDS/5ML SUSP BUV FL AMP(5ML) BTE(10) SANOFI", dci: "SPORES DE BACILLUS CLAUSII POLY-ANTIBIOTICO-RESISTANTES", presentation: "suspension buvable reconstituant microflore intestinale, ampoules buvables de 5ml x 10", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI" },
  { codeProduit: "46595", nomCommercial: "DOMPERIDONE (MOTILIUM) 10MG CP PELL BTE(30) JANSSEN", dci: "DOMPERIDONE", presentation: "comprimé pelliculé antiémétique / procinétique 10mg, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN MADAGASCAR" },
  { codeProduit: "46596", nomCommercial: "DOMPERIDONE SALAMA 10MG CP SEC BTE(40)", dci: "DOMPERIDONE", presentation: "comprimé sécable 10mg, boîte de 40", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46597", nomCommercial: "VOGALENE 15MG GELULE LP BTE(30) SALAMA / TEVA", dci: "METOPIPRAZINE", presentation: "gélule à libération prolongée antiémétique 15mg, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA" },
  { codeProduit: "46598", nomCommercial: "VOGALENE 10MG/2ML SOL INJ AMP BTE(6) TEVA", dci: "METOPIPRAZINE", presentation: "solution injectable IM/IV nausées et vomissements aigus, ampoules de 6", fabriquant: "TEVA SANTE", laboratoire: "TEVA" },
  { codeProduit: "46599", nomCommercial: "ONDANSETRON (ZOFRAN) 8MG CP PELL BTE(4) NOVARTIS / GSK", dci: "ONDANSETRON CHLORHYDRATE", presentation: "comprimé antiémétique antagoniste 5-HT3 chimiothérapie / post-op, boîte de 4", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46600", nomCommercial: "ONDANSETRON 4MG/2ML SOL INJ AMP BTE(5) SALAMA", dci: "ONDANSETRON", presentation: "solution injectable IV/IM 4mg/2ml, ampoules de 5", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // -------------------------------------------------------------
  // ULTIME EXTENSION MASSIVE (46601 - 46800) : FRANCHISSEMENT DE LA BARRE DES 1000 MÉDICAMENTS AMM
  // -------------------------------------------------------------
  { codeProduit: "46601", nomCommercial: "MOPRAL (OMEPRAZOLE) 20MG GELULE GASTRORESISTANTE BTE(28) ASTREZENECA", dci: "OMEPRAZOLE SODIQUE", presentation: "gélule gastro-résistante 20mg, boîte de 28", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "46602", nomCommercial: "ESOMEPRAZOLE (INEXIUM) 20MG CP PELL BTE(14) ASTRAZENECA", dci: "ESOMEPRAZOLE MAGNESIUM", presentation: "comprimé pelliculé 20mg, boîte de 14", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "46603", nomCommercial: "ESOMEPRAZOLE 40MG CP PELL BTE(14) ASTRAZENECA", dci: "ESOMEPRAZOLE MAGNESIUM", presentation: "comprimé pelliculé 40mg, boîte de 14", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "46604", nomCommercial: "INEXIUM 40MG PDR P/SOL INJ/PERFUSION FL BTE(10)", dci: "ESOMEPRAZOLE SODIQUE", presentation: "poudre pour solution injectable IV ou perfusion 40mg, flacon de 10", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "46605", nomCommercial: "PANTOPRAZOLE (INIPOMP) 20MG CP GASTRORESISTANT BTE(28) TAKEDA", dci: "PANTOPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant 20mg, boîte de 28", fabriquant: "TAKEDA PHARMACEUTICALS", laboratoire: "TAKEDA FRANCE" },
  { codeProduit: "46606", nomCommercial: "PANTOPRAZOLE 40MG CP GASTRORESISTANT BTE(28) DENK PHARMA", dci: "PANTOPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant 40mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46607", nomCommercial: "LANSOPRAZOLE (LANZOR) 30MG GELULE LP BTE(14) SANTE", dci: "LANSOPRAZOLE", presentation: "gélule microgranules gastro-résistants 30mg, boîte de 14", fabriquant: "CHEPLAPHARM", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46608", nomCommercial: "RABEPRAZOLE (PARIET) 20MG CP GASTRORESISTANT BTE(14) JANSSEN", dci: "RABEPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant 20mg, boîte de 14", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "46609", nomCommercial: "PHOSPHALUGEL SUSP BUV SACHET BTE(26) ANSTELLAS", dci: "ALUMINIUM PHOSPHATE 20%", presentation: "gel oral antiacide protecteur gastrique, boîte de 26 sachets", fabriquant: "ASTELLAS PHARMA", laboratoire: "ASTELLAS" },
  { codeProduit: "46610", nomCommercial: "MAALOX HYDROXYDE D'ALUMINIUM ET MAGNESIUM CP BTE(40) SANOFI", dci: "ALUMINIUM HYDROXYDE + MAGNESIUM HYDROXYDE", presentation: "comprimé à croquer antiacide brûlures d'estomac, boîte de 40", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46611", nomCommercial: "RENNIE ANTIACIDE CP A SUCER BTE(36) BAYER", dci: "CALCIUM CARBONATE + MAGNESIUM CARBONATE", presentation: "comprimé à sucer sans sucre, boîte de 36", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "46612", nomCommercial: "LACTULOSE (DUPHALAC) 66.7% SIROP FL(200ML) ABBOTT", dci: "LACTULOSE", presentation: "solution buvable laxatif osmotique 66.7g/100ml, flacon de 200ml", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "46613", nomCommercial: "LACTULOSE SALAMA 10G SACHET BTE(20)", dci: "LACTULOSE", presentation: "solution buvable en sachet 10g, boîte de 20", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46614", nomCommercial: "MACROGOL (FORLAX) 10G SACHET BTE(20) IPSEN", dci: "MACROGOL 4000", presentation: "poudre pour solution buvable sachet laxatif osmotique non fermentescible, boîte de 20", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "46615", nomCommercial: "FORLAX 4G ENFANT SACHET BTE(20) IPSEN", dci: "MACROGOL 4000", presentation: "poudre pour solution buvable pédiatrique, boîte de 20 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "46616", nomCommercial: "GLYCERINE SUPPOSITOIRE ADULTE BTE(10) SALAMA", dci: "GLYCEROL", presentation: "suppositoires laxatif par déclenchement du réflexe d'exonération, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46617", nomCommercial: "GLYCERINE SUPPOSITOIRE ENFANT BTE(10) SALAMA", dci: "GLYCEROL", presentation: "suppositoires pédiatriques, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46618", nomCommercial: "GLYCERINE SUPPOSITOIRE NOURRISSON BTE(10) SALAMA", dci: "GLYCEROL", presentation: "suppositoires nourrisson, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46619", nomCommercial: "INSULINE HUMAINE RAPIDE (ACTRAPID) 100UI/ML FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE RECOMBINANTE RAPIDE", presentation: "solution injectable SC/IV flacon de 10ml (1000 UI)", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "46620", nomCommercial: "INSULINE HUMAINE NPH / ACTION INTERMEDIAIRE (INSULATARD) FL(10ML) NOVO", dci: "INSULINE HUMAINE ISOPHANE (NPH)", presentation: "suspension injectable SC action intermédiaire, flacon de 10ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "46621", nomCommercial: "INSULINE BIPHASIQUE (MIXTARD 30) 100UI/ML FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE RAPIDE 30% + INSULINE ISOPHANE 70%", presentation: "suspension injectable SC prémélangée, flacon de 10ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "46622", nomCommercial: "INSULINE GLARGINE (LANTUS) 100UI/ML STYLO SOLOSTAR(3ML) BTE(5)", dci: "INSULINE GLARGINE ANALOGUE LENT", presentation: "solution injectable SC en stylo prérempli jetable 3ml x 5", fabriquant: "SANOFI-AVENTIS DEUTSCHLAND", laboratoire: "SANOFI DIABETES" },
  { codeProduit: "46623", nomCommercial: "INSULINE LISPRO (HUMALOG) 100UI/ML STYLO KWIKPEN(3ML) BTE(5)", dci: "INSULINE LISPRO ANALOGUE ULTRA-RAPIDE", presentation: "solution injectable SC en stylo prérempli 3ml x 5", fabriquant: "ELI LILLY AND COMPANY", laboratoire: "LILLY" },
  { codeProduit: "46624", nomCommercial: "METFORMINE SALAMA 500MG CP PELL BTE(100)", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé antidiabétique biguanide, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46625", nomCommercial: "METFORMINE SALAMA 850MG CP PELL BTE(100)", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé 850mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46626", nomCommercial: "METFORMINE SALAMA 1000MG CP PELL BTE(60)", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable 1000mg, boîte de 60", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46627", nomCommercial: "GLIBENCLAMIDE (DAONIL) 5MG CP SEC BTE(60) SANOFI", dci: "GLIBENCLAMIDE", presentation: "comprimé sécable sulfamide hypoglycémiant 5mg, boîte de 60", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46628", nomCommercial: "GLICLAZIDE (DIAMICRON) 60MG CP SEC LP BTE(30) SERVIER", dci: "GLICLAZIDE", presentation: "comprimé sécable à libération modifiée 60mg, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "46629", nomCommercial: "GLIMEPERIDE (AMAREL) 2MG CP SEC BTE(30) SANOFI", dci: "GLIMEPRIDE", presentation: "comprimé sécable 2mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46630", nomCommercial: "GLIMEPERIDE DENK 4MG CP SEC BTE(30)", dci: "GLIMEPRIDE", presentation: "comprimé sécable 4mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46631", nomCommercial: "SITAGLIPTINE (JANUVIA) 100MG CP PELL BTE(28) MSD", dci: "SITAGLIPTINE PHOSPHATE", presentation: "comprimé pelliculé inhibiteur DPP-4 100mg, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MERCK SHARP & DOHME" },
  { codeProduit: "46632", nomCommercial: "SITAGLIPTINE + METFORMINE (JANUMET) 50MG/1000MG CP BTE(56) MSD", dci: "SITAGLIPTINE 50MG + METFORMINE 1000MG", presentation: "comprimé pelliculé association fixe, boîte de 56", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "46633", nomCommercial: "EMPAGLIFOZINE (JARDIANCE) 10MG CP PELL BTE(30) BOEHRINGER", dci: "EMPAGLIFOZINE", presentation: "comprimé pelliculé inhibiteur SGLT2 10mg, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46634", nomCommercial: "EMPAGLIFOZINE 25MG CP PELL BTE(30) BOEHRINGER", dci: "EMPAGLIFOZINE", presentation: "comprimé pelliculé 25mg, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46635", nomCommercial: "LEVOTHYROX 25MCG CP SEC BTE(100) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable hormonothérapie thyroïdienne 25mcg, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK" },
  { codeProduit: "46636", nomCommercial: "LEVOTHYROX 50MCG CP SEC BTE(100) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 50mcg, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK" },
  { codeProduit: "46637", nomCommercial: "LEVOTHYROX 75MCG CP SEC BTE(100) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 75mcg, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK" },
  { codeProduit: "46638", nomCommercial: "LEVOTHYROX 100MCG CP SEC BTE(100) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 100mcg, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK" },
  { codeProduit: "46639", nomCommercial: "CARBIMAZOLE (NEO-MERCAZOLE) 5MG CP BTE(50)", dci: "CARBIMAZOLE", presentation: "comprimé antithyroïdien de synthèse 5mg, boîte de 50", fabriquant: "TEOFARMA", laboratoire: "TEOFARMA" },
  { codeProduit: "46640", nomCommercial: "BENZYLPENICILLINE (PENICILLINE G) 5MUI PDR INJ FL(1) SALAMA", dci: "BENZYLPENICILLINE SODIQUE", presentation: "poudre pour solution injectable IV/IM 5.000.000 UI, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46641", nomCommercial: "BENZATHINE BENZYLPENICILLINE (EXTENCILLINE) 1.2MUI FL(1) SALAMA", dci: "BENZATHINE BENZYLPENICILLINE", presentation: "poudre pour suspension injectable IM prophylaxie RAA / syphilis, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46642", nomCommercial: "BENZATHINE BENZYLPENICILLINE (EXTENCILLINE) 2.4MUI FL(1) SALAMA", dci: "BENZATHINE BENZYLPENICILLINE", presentation: "poudre pour suspension injectable IM 2.400.000 UI, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46643", nomCommercial: "PHENOXYMETHYLPENICILLINE (ORACILLINE) 1MUI CP BTE(12)", dci: "PHENOXYMETHYLPENICILLINE POTASSIQUE (PENI V)", presentation: "comprimé sécable 1.000.000 UI, boîte de 12", fabriquant: "ALLOGENE / TEOFARMA", laboratoire: "TEOFARMA" },
  { codeProduit: "46644", nomCommercial: "OXACILLINE 500MG GELULE BTE(20) SALAMA", dci: "OXACILLINE SODIQUE", presentation: "gélule anti-staphylococcique 500mg, boîte de 20", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46645", nomCommercial: "OXACILLINE 1G PDR P/SOL INJ IV/IM FL(1) SALAMA", dci: "OXACILLINE SODIQUE", presentation: "poudre pour injectable 1g, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46646", nomCommercial: "CLOXACILLINE 500MG GELULE BTE(20) SALAMA", dci: "CLOXACILLINE SODIQUE", presentation: "gélule 500mg, sous blister de 20", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46647", nomCommercial: "AMPICILLINE 500MG GELULE BTE(100) SALAMA", dci: "AMPICILLINE TRIHYDRATE", presentation: "gélule 500mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46648", nomCommercial: "AMPICILLINE 1G PDR P/SOL INJ IV/IM FL(1) SALAMA", dci: "AMPICILLINE SODIQUE", presentation: "poudre pour solution injectable 1g, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46649", nomCommercial: "GENTAMICINE 80MG/2ML SOL INJ AMP BTE(100) SALAMA", dci: "GENTAMICINE SULFATE", presentation: "solution injectable IM/IV 80mg/2ml, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46650", nomCommercial: "GENTAMICINE 20MG/2ML PEDIATRIQUE SOL INJ AMP BTE(10) SALAMA", dci: "GENTAMICINE SULFATE", presentation: "solution injectable IM/IV pédiatrique, ampoules de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46651", nomCommercial: "KANAMYCINE 1G PDR P/SOL INJ FL(1) SALAMA", dci: "KANAMYCINE SULFATE", presentation: "poudre pour solution injectable 1g, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46652", nomCommercial: "CHLORAMPHENICOL 250MG GELULE BTE(100) SALAMA", dci: "CHLORAMPHENICOL", presentation: "gélule 250mg, flacon de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46653", nomCommercial: "CHLORAMPHENICOL 1G PDR P/SOL INJ FL(1) SALAMA", dci: "CHLORAMPHENICOL SODIQUE SUCCINATE", presentation: "poudre pour solution injectable IV 1g, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46654", nomCommercial: "THIAMPHENICOL (THIOPHENICOL) 500MG CP PELL BTE(16)", dci: "THIAMPHENICOL", presentation: "comprimé pelliculé 500mg, boîte de 16", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46655", nomCommercial: "COTRAMOXAZOLE 400MG/80MG CP BTE(100) SALAMA", dci: "SULFAMETHOXAZOLE 400MG + TRIMETHOPRIME 80MG", presentation: "comprimé antibactérien association fixe, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46656", nomCommercial: "COTRAMOXAZOLE FORTE 800MG/160MG CP BTE(100) SALAMA", dci: "SULFAMETHOXAZOLE 800MG + TRIMETHOPRIME 160MG", presentation: "comprimé fort, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46657", nomCommercial: "COTRAMOXAZOLE 200MG/40MG/5ML SIROP FL(100ML) SALAMA", dci: "SULFAMETHOXAZOLE + TRIMETHOPRIME", presentation: "suspension buvable pédiatrique, flacon de 100ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46658", nomCommercial: "SULFADIAZINE 500MG CP BTE(50) SALAMA", dci: "SULFADIAZINE", presentation: "comprimé toxoplasmose cérébrale 500mg, boîte de 50", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46659", nomCommercial: "PYRIMETHAMINE (MALOCIDE) 25MG CP SEC BTE(20)", dci: "PYRIMETHAMINE", presentation: "comprimé sécable 25mg, boîte de 20", fabriquant: "SANTE LOGISTIK", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46660", nomCommercial: "SPIRAMYCINE (ROVAMYCINE) 1.5MUI CP PELL BTE(16) SANOFI", dci: "SPIRAMYCINE", presentation: "comprimé pelliculé prévention toxoplasmose congénitale 1.5MUI, boîte de 16", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46661", nomCommercial: "NIFUROXAZIDE (ERCEFURYL) 200MG GELULE BTE(28) SANOFI", dci: "NIFUROXAZIDE", presentation: "gélule antiseptique intestinal 200mg, boîte de 28", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46662", nomCommercial: "ERCEFURYL 4% SUSP BUV FL(90ML) SANOFI", dci: "NIFUROXAZIDE", presentation: "suspension buvable pédiatrique 4g/100ml, flacon de 90ml avec cuillère mesure", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46663", nomCommercial: "INTE TRIX CP BTE(20) IPSEN", dci: "TILBROQUINOL + TILIQUINOL", presentation: "gélule / comprimé amoebicide de contact (amibiase intestinale), boîte de 20", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "46664", nomCommercial: "SEC NIDAZOLE (SECNID) 500MG CP PELL BTE(4) SALAMA / SANOFI", dci: "SECNIDAZOLE", presentation: "comprimé pelliculé amoebicide / trichomonacide dose unique, boîte de 4", fabriquant: "SANOFI / SALAMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46665", nomCommercial: "SECNIDAZOLE 2G SACHET GRAN BTE(1) SANOFI", dci: "SECNIDAZOLE", presentation: "granulés en sachet dose unique 2g, boîte de 1", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46666", nomCommercial: "TINIDAZOLE (FASIGYNE) 500MG CP PELL BTE(4) PFIZER", dci: "TINIDAZOLE", presentation: "comprimé pelliculé 500mg, boîte de 4", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46667", nomCommercial: "MEBENDAZOLE (VERMOX) 100MG CP BTE(6) JANSSEN", dci: "MEBENDAZOLE", presentation: "comprimé vermifuge polyvalent, boîte de 6", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN MADAGASCAR" },
  { codeProduit: "46668", nomCommercial: "MEBENDAZOLE SALAMA 100MG CP BTE(100)", dci: "MEBENDAZOLE", presentation: "comprimé antiparasitaire, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46669", nomCommercial: "ALBENDAZOLE (ZENTEL) 400MG CP SEC BTE(1) GSK", dci: "ALBENDAZOLE", presentation: "comprimé à croquer / sécable dose unique 400mg, boîte de 1", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK MADAGASCAR" },
  { codeProduit: "46670", nomCommercial: "ALBENDAZOLE SALAMA 400MG CP BTE(100)", dci: "ALBENDAZOLE", presentation: "comprimé vermifuge sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46671", nomCommercial: "ZENTEL 4% SUSP BUV FL(10ML) GSK", dci: "ALBENDAZOLE", presentation: "suspension buvable pédiatrique 400mg/10ml, flacon de 10ml", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK MADAGASCAR" },
  { codeProduit: "46672", nomCommercial: "FLUBENDAZOLE (FLUVERMAL) 100MG CP BTE(6) JOHNSON & JOHNSON", dci: "FLUBENDAZOLE", presentation: "comprimé oxyurose / ascaridiose, boîte de 6", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "46673", nomCommercial: "FLUVERMAL 2% SUSP BUV FL(30ML) JOHNSON & JOHNSON", dci: "FLUBENDAZOLE", presentation: "suspension buvable pédiatrique 20mg/ml, flacon de 30ml", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "46674", nomCommercial: "PYRANTEL (HELMINTOX) 125MG CP BTE(6) INNOTECH", dci: "PYRANTEL EMBONATE", presentation: "comprimé vermifuge oxyures / ascaris, boîte de 6", fabriquant: "LABORATOIRES INNOTECH", laboratoire: "INNOTECH MADAGASCAR" },
  { codeProduit: "46675", nomCommercial: "HELMINTOX 125MG/5ML SUSP BUV FL(15ML) INNOTECH", dci: "PYRANTEL EMBONATE", presentation: "suspension buvable pédiatrique, flacon de 15ml avec cuillère mesure", fabriquant: "LABORATOIRES INNOTECH", laboratoire: "INNOTECH MADAGASCAR" },
  { codeProduit: "46676", nomCommercial: "NICLOSAMIDE (TREDEMINE) 500MG CP A MACHER BTE(4)", dci: "NICLOSAMIDE", presentation: "comprimé à mâcher ténicide (Tænia solium / saginata), boîte de 4", fabriquant: "LABORATOIRES TEOFARMA", laboratoire: "TEOFARMA" },
  { codeProduit: "46677", nomCommercial: "PERMETHRINE 5% CREME TUBE(30G) LOMPER", dci: "PERMETHRINE", presentation: "crème traitement de la gale sarcoptique application corps entier, tube de 30g", fabriquant: "LABORATOIRES CHAUVIN", laboratoire: "BAUSCH & LOMB" },
  { codeProduit: "46678", nomCommercial: "BENZOATE DE BENZYLE (ASCABIOL) 10% LOTION FL(150ML)", dci: "BENZOATE DE BENZYLE", presentation: "lotion cutanée contre la gale et les poux, flacon de 150ml", fabriquant: "LABORATOIRES ZAMBON", laboratoire: "ZAMBON FRANCE" },
  { codeProduit: "46679", nomCommercial: "MALATHION (PRIODERM) LOTION ANTI-POUX FL(100ML)", dci: "MALATHION", presentation: "lotion pédiculicide et lenticide cuir chevelu, flacon de 100ml", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "46680", nomCommercial: "DEXAMETHASONE SALAMA 4MG/1ML SOL INJ AMP BTE(100)", dci: "DEXAMETHASONE SODIQUE PHOSPHATE", presentation: "solution injectable IV/IM corticoïde puissant, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46681", nomCommercial: "DEXAMETHASONE SALAMA 0.5MG CP BTE(100)", dci: "DEXAMETHASONE", presentation: "comprimé 0.5mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46682", nomCommercial: "BETAMETHASONE (CELESTENE) 2MG CP DISPERSIBLE BTE(20) MSD", dci: "BETAMETHASONE SODIQUE PHOSPHATE", presentation: "comprimé dispersible anti-inflammatoire 2mg, boîte de 20", fabriquant: "ORGANON / MSD", laboratoire: "ORGANON FRANCE" },
  { codeProduit: "46683", nomCommercial: "CELESTENE 0.05% SOL BUV GTTES FL(30ML) MSD", dci: "BETAMETHASONE SODIQUE PHOSPHATE", presentation: "solution buvable en gouttes 0.5mg/ml (0.05%), flacon de 30ml", fabriquant: "ORGANON / MSD", laboratoire: "ORGANON FRANCE" },
  { codeProduit: "46684", nomCommercial: "CELESTENE CHRONODOSE 5MG.3MG/ML SOL INJ AMP BTE(1) MSD", dci: "BETAMETHASONE SODIQUE PHOSPHATE + BETAMETHASONE ACETATE", presentation: "suspension injectable IM / intra-articulaire action rapide et prolongée, ampoule de 1", fabriquant: "ORGANON / MSD", laboratoire: "ORGANON FRANCE" },
  { codeProduit: "46685", nomCommercial: "HYDROCORTISONE 10MG CP SEC BTE(25) SANTE", dci: "HYDROCORTISONE", presentation: "comprimé sécable insuffisance surrénalienne (Maladie d'Addison) 10mg, boîte de 25", fabriquant: "SERB SANTE", laboratoire: "SERB" },
  { codeProduit: "46686", nomCommercial: "HYDROCORTISONE 100MG PDR P/SOL INJ IV/IM FL(1) SALAMA", dci: "HYDROCORTISONE SODIQUE SUCCINATE", presentation: "poudre pour injectable urgence choc surrénalien, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46687", nomCommercial: "METHYLPREDNISOLONE (SOLU-MEDROL) 40MG PDR P/SOL INJ FL BTE(1) PFIZER", dci: "METHYLPREDNISOLONE SODIQUE SUCCINATE", presentation: "poudre et solvant pour solution injectable IV/IM 40mg, flacon de 1", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46688", nomCommercial: "SOLU-MEDROL 500MG PDR P/SOL INJ FL(1) PFIZER", dci: "METHYLPREDNISOLONE SODIQUE SUCCINATE", presentation: "poudre pour solution pour perfusion IV bolus 500mg, flacon de 1", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46689", nomCommercial: "MEDROL 4MG CP SEC BTE(30) PFIZER", dci: "METHYLPREDNISOLONE", presentation: "comprimé sécable anti-inflammatoire stéroïdien 4mg, boîte de 30", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46690", nomCommercial: "MEDROL 16MG CP SEC BTE(20) PFIZER", dci: "METHYLPREDNISOLONE", presentation: "comprimé sécable 16mg, boîte de 20", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46691", nomCommercial: "PREDNISOLONE (SOLUPRED) 20MG CP EFFERVESCENT BTE(20) SANOFI", dci: "PREDNISOLONE METASULFOBENZOATE SODIQUE", presentation: "comprimé effervescent 20mg, boîte de 20", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46692", nomCommercial: "SOLUPRED 5MG CP ORODISPERSIBLE BTE(30) SANOFI", dci: "PREDNISOLONE METASULFOBENZOATE SODIQUE", presentation: "comprimé orodispersible 5mg, boîte de 30", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46693", nomCommercial: "PREDNISOLONE 20MG CP ORODISPERSIBLE BTE(20) SALAMA", dci: "PREDNISOLONE SODIQUE PHOSPHATE", presentation: "comprimé orodispersible 20mg, sous blister de 20", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46694", nomCommercial: "PREDNISONE SALAMA 5MG CP SEC BTE(100)", dci: "PREDNISONE", presentation: "comprimé sécable 5mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46695", nomCommercial: "PREDNISONE SALAMA 20MG CP SEC BTE(100)", dci: "PREDNISONE", presentation: "comprimé sécable 20mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46696", nomCommercial: "CORTANCYL 5MG CP SEC BTE(30) SANOFI", dci: "PREDNISONE", presentation: "comprimé sécable corticoïde de référence 5mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46697", nomCommercial: "CORTANCYL 20MG CP SEC BTE(20) SANOFI", dci: "PREDNISONE", presentation: "comprimé sécable 20mg, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46698", nomCommercial: "TRIAMCINOLONE ACETONIDE (KENACORT) 40MG/1ML SUSP INJ AMP BTE(1)", dci: "TRIAMCINOLONE ACETONIDE", presentation: "suspension injectable IM / intra-articulaire infiltration 40mg/1ml, ampoule de 1", fabriquant: "BRISTOL-MYERS SQUIBB / DERMAPHARM", laboratoire: "DERMAPHARM" },
  { codeProduit: "46699", nomCommercial: "DIPROSTENE SUSP INJ AMP(1ML) BTE(1) ORGANON", dci: "BETAMETHASONE DIPROPIONATE + BETAMETHASONE SODIQUE PHOSPHATE", presentation: "suspension injectable pour infiltration, ampoule de 1ml", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46700", nomCommercial: "ALOPEXIL 5% (MINOXIDIL) SOL P/APPLICATION CUTANEE FL(60ML) PIERRE FABRE", dci: "MINOXIDIL 5g/100ml", presentation: "solution pour application cutanée alopécie androgénique homme, flacon de 60ml avec pompe", fabriquant: "PIERRE FABRE DERMO-COSMETIQUE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46701", nomCommercial: "ALOPEXIL 2% SOL CUTANEE FL(60ML) PIERRE FABRE", dci: "MINOXIDIL 2g/100ml", presentation: "solution pour application cutanée chute de cheveux femme, flacon de 60ml", fabriquant: "PIERRE FABRE DERMO-COSMETIQUE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46702", nomCommercial: "FINASTERIDE (PROPECIA) 1MG CP PELL BTE(28) ORGANON", dci: "FINASTERIDE", presentation: "comprimé pelliculé alopécie androgénique masculine 1mg, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46703", nomCommercial: "FINASTERIDE (PROSCAR) 5MG CP PELL BTE(28) ORGANON", dci: "FINASTERIDE", presentation: "comprimé pelliculé hypertrophie bénigne de la prostate 5mg, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46704", nomCommercial: "DUTASTERIDE (AVODART) 0.5MG CAPSULE MOLLE BTE(30) GSK", dci: "DUTASTERIDE", presentation: "capsule molle inhibiteur de la 5-alpha réductase 0.5mg, boîte de 30", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46705", nomCommercial: "TAMSULOSINE (OMIX) 0.4MG GELULE LP BTE(30) ASTELLAS", dci: "TAMSULOSINE CHLORHYDRATE", presentation: "gélule à libération prolongée alpha-bloquant urinaire 0.4mg, boîte de 30", fabriquant: "ASTELLAS PHARMA", laboratoire: "ASTELLAS" },
  { codeProduit: "46706", nomCommercial: "TAMSULOSINE DENK 0.4MG GELULE LP BTE(30)", dci: "TAMSULOSINE CHLORHYDRATE", presentation: "gélule LP 0.4mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46707", nomCommercial: "ALFUZOSINE (XATRAL LP) 10MG CP LP BTE(30) SANOFI", dci: "ALFUZOSINE CHLORHYDRATE", presentation: "comprimé à libération prolongée 10mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46708", nomCommercial: "SILODOSINE (SILODYX) 8MG GELULE BTE(30) RECORDATI", dci: "SILODOSINE", presentation: "gélule alpha-bloquant sélectif prostatique 8mg, boîte de 30", fabriquant: "RECORDATI IRELAND", laboratoire: "RECORDATI" },
  { codeProduit: "46709", nomCommercial: "OXYBUTYNINE (DITROPAN) 5MG CP SEC BTE(60) SANOFI", dci: "OXYBUTYNINE CHLORHYDRATE", presentation: "comprimé sécable anticholinergique incontinence urinaire / vessie instable, boîte de 60", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46710", nomCommercial: "SOLIFENACINE (VESICARE) 5MG CP PELL BTE(30) ASTELLAS", dci: "SOLIFENACINE SUCCINATE", presentation: "comprimé pelliculé hyperactivité vésicale 5mg, boîte de 30", fabriquant: "ASTELLAS PHARMA", laboratoire: "ASTELLAS" },
  { codeProduit: "46711", nomCommercial: "SOLIFENACINE 10MG CP PELL BTE(30) ASTELLAS", dci: "SOLIFENACINE SUCCINATE", presentation: "comprimé pelliculé 10mg, boîte de 30", fabriquant: "ASTELLAS PHARMA", laboratoire: "ASTELLAS" },
  { codeProduit: "46712", nomCommercial: "TADALAFIL (CIALIS) 20MG CP PELL BTE(4) LILLY", dci: "TADALAFIL", presentation: "comprimé pelliculé dysfonction érectile 20mg, boîte de 4", fabriquant: "ELI LILLY AND COMPANY", laboratoire: "LILLY" },
  { codeProduit: "46713", nomCommercial: "TADALAFIL 5MG CP PELL BTE(28) LILLY", dci: "TADALAFIL", presentation: "comprimé quotidien dysfonction érectile / HBP 5mg, boîte de 28", fabriquant: "ELI LILLY AND COMPANY", laboratoire: "LILLY" },
  { codeProduit: "46714", nomCommercial: "SILDENAFIL (VIAGRA) 50MG CP PELL BTE(4) PFIZER", dci: "SILDENAFIL CITRATE", presentation: "comprimé pelliculé 50mg, boîte de 4", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46715", nomCommercial: "SILDENAFIL 100MG CP PELL BTE(4) DENK PHARMA", dci: "SILDENAFIL CITRATE", presentation: "comprimé pelliculé 100mg, boîte de 4", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46716", nomCommercial: "VARDENAFIL (LEVITRA) 20MG CP PELL BTE(4) BAYER", dci: "VARDENAFIL MONOHYDRATE", presentation: "comprimé pelliculé 20mg, boîte de 4", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "46717", nomCommercial: "ETHINYLESTRADIOL + LEVONORGESTREL (STEDIRIL) CP ENROBE BTE(21) PFIZER", dci: "ETHINYLESTRADIOL 0.05MG + LEVONORGESTREL 0.15MG", presentation: "comprimés contraceptif oral normodosé, plaquette de 21", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46718", nomCommercial: "ETHINYLESTRADIOL + LEVONORGESTREL (MINIDRIL) CP BTE(3 PLAQUETTES DE 21)", dci: "ETHINYLESTRADIOL 0.03MG + LEVONORGESTREL 0.15MG", presentation: "comprimé enrobé contraceptif minidosé monophasique, boîte de 3 plaquettes", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46719", nomCommercial: "LEVONORGESTREL (NORLEVO) 1.5MG CP BTE(1) HRA PHARMA", dci: "LEVONORGESTREL", presentation: "comprimé contraception d'urgence (pilule du lendemain) 1.5mg, boîte de 1", fabriquant: "LABORATOIRES HRA PHARMA", laboratoire: "HRA PHARMA" },
  { codeProduit: "46720", nomCommercial: "ULIPRISTAL ACETATE (ELLAONE) 30MG CP BTE(1) HRA PHARMA", dci: "ULIPRISTAL ACETATE", presentation: "comprimé contraception d'urgence jusqu'à 5 jours (120h), boîte de 1", fabriquant: "LABORATOIRES HRA PHARMA", laboratoire: "HRA PHARMA" },
  { codeProduit: "46721", nomCommercial: "DESOGESTREL (CERAZETTE) 75MCG CP PELL BTE(28) ORGANON", dci: "DESOGESTREL", presentation: "comprimé pelliculé progestatif pur (compatible allaitement), plaquette de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46722", nomCommercial: "MEDROXYPROGESTERONE (DEPO-PROVERA) 150MG/1ML SUSP INJ AMP BTE(1) PFIZER", dci: "MEDROXYPROGESTERONE ACETATE", presentation: "suspension injectable IM contraception trimestrielle 150mg, ampoule de 1ml", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER / SALAMA" },
  { codeProduit: "46723", nomCommercial: "ETONOGESTREL (IMPLANON NXT) 68MG IMPLANT SUBCUTANE SERINGUE(1) ORGANON", dci: "ETONOGESTREL", presentation: "implant contraceptif radio-opaque sous-cutané 3 ans avec applicateur stérile", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46724", nomCommercial: "DIU AU CUIVRE T-CU 380A STERILES UNITAIRE SALAMA / MSI", dci: "DISPOSITIF INTRA-UTERIN AU CUIVRE 380 MM2", presentation: "stérilet contraceptif intra-utérin cuivre longue durée (10 ans), sous blister stérile", fabriquant: "SALAMA / MARIE STOPES", laboratoire: "MARIE STOPES MADAGASCAR" },
  { codeProduit: "46725", nomCommercial: "DIU AU LEVONORGESTREL (MIRENA) 20MCG/24H DISPOSITIF INTRA-UTERIN BAYER", dci: "LEVONORGESTREL", presentation: "dispositif intra-utérin libérant du lévonorgestrel contraception / ménorragie", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "46726", nomCommercial: "PROGESTERONE NATURELLE (UTROGESTAN) 100MG CAPSULE BTE(30) BESINS", dci: "PROGESTERONE MICRONISEE", presentation: "capsule molle orale ou vaginale 100mg, boîte de 30", fabriquant: "LABORATOIRES BESINS INTERNATIONAL", laboratoire: "BESINS" },
  { codeProduit: "46727", nomCommercial: "UTROGESTAN 200MG CAPSULE MOLLE BTE(15) BESINS", dci: "PROGESTERONE MICRONISEE", presentation: "capsule molle orale ou vaginale 200mg, boîte de 15", fabriquant: "LABORATOIRES BESINS INTERNATIONAL", laboratoire: "BESINS" },
  { codeProduit: "46728", nomCommercial: "DYDROGESTERONE (DUPHASTON) 10MG CP PELL BTE(10) ABBOTT", dci: "DYDROGESTERONE", presentation: "comprimé pelliculé progestatif progestomimétique 10mg, boîte de 10", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "46729", nomCommercial: "ESTRADIOL (PROGYNOVA) 2MG CP DRAGEIFIÉ BTE(28) BAYER", dci: "ESTRADIOL VALERATE", presentation: "comprimé enrobé estrogénothérapie substitution ménopause 2mg, boîte de 28", fabriquant: "BAYER AG", laboratoire: "BAYER" },
  { codeProduit: "46730", nomCommercial: "ESTRADIOL GEL (ESTREVA) 0.1% GEL FL DOSEUR(50G) TEVA", dci: "ESTRADIOL HEMIHYDRATE", presentation: "gel pour application cutanée avec flacon doseur 50g", fabriquant: "TEVA SANTE", laboratoire: "TEVA" },
  { codeProduit: "46731", nomCommercial: "CLOMIFENE (CLOMID) 50MG CP SEC BTE(5) SANOFI", dci: "CLOMIFENE CITRATE", presentation: "comprimé sécable inducteur de l'ovulation stérile anovulatoire 50mg, boîte de 5", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46732", nomCommercial: "BROMOCRIPTINE (PARLODEL) 2.5MG CP SEC BTE(30) Mylan / VIATRIS", dci: "BROMOCRIPTINE MESILATE", presentation: "comprimé sécable inhibition de la lactation / hyperprolactiémie, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46733", nomCommercial: "CABERGOLINE (DOSTINEX) 0.5MG CP SEC BTE(8) PFIZER", dci: "CABERGOLINE", presentation: "comprimé sécable dopaminergique anti-prolactine 0.5mg, flacon de 8", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46734", nomCommercial: "DANAZOL (DANATROL) 200MG GELULE BTE(40)", dci: "DANAZOL", presentation: "gélule antigonadotrope traitement de l'endométriose 200mg, boîte de 40", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI" },
  { codeProduit: "46735", nomCommercial: "LEUPRORELINE (ENANTONE LP) 3.75MG PDR INJ SUSP SC/IM FL(1) TAKEDA", dci: "LEUPRORELINE ACETATE", presentation: "poudre et solvant pour suspension injectable mensuelle cancer prostate / endométriose", fabriquant: "TAKEDA PHARMACEUTICALS", laboratoire: "TAKEDA" },
  { codeProduit: "46736", nomCommercial: "GONADOTROPHINE CHORIONIQUE (OVITRELLE) 250MCG/0.5ML SERINGUE PREREMPLIE MERCK", dci: "CHORIOGONADOTROPINE ALFA RECOMBINANTE (hCG)", presentation: "solution injectable SC en seringue préremplie déclenchement de l'ovulation", fabriquant: "MERCK SERONO", laboratoire: "MERCK" },
  { codeProduit: "46737", nomCommercial: "FOLLITROPINE ALFA (GONAL-F) 300UI/0.5ML STYLO PREREMPLI MERCK", dci: "FOLLITROPINE ALFA (FSH RECOMBINANTE)", presentation: "solution injectable SC en stylo prérempli stimulation ovarienne PMA", fabriquant: "MERCK SERONO", laboratoire: "MERCK" },
  { codeProduit: "46738", nomCommercial: "TESTOSTERONE ENANTHATE (ANDROTARDYL) 250MG/1ML SOL INJ AMP BTE(1) BAYER", dci: "TESTOSTERONE ENANTHATE", presentation: "solution injectable IM retard hypogonadisme masculin 250mg/1ml, ampoule de 1", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "46739", nomCommercial: "ANDRACTIM 2.5% GEL TUBE(80G) BESINS", dci: "ANDROSTANOLONE (DIHYDROTESTOSTERONE)", presentation: "gel pour application cutanée androgénothérapie locale, tube de 80g", fabriquant: "LABORATOIRES BESINS INTERNATIONAL", laboratoire: "BESINS" },
  { codeProduit: "46740", nomCommercial: "SERENOX (OXAZEPAM) 10MG CP SEC BTE(30) SALAMA", dci: "OXAZEPAM", presentation: "comprimé sécable anxiolytique sous contrôle stupéfiants/assimilés, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46741", nomCommercial: "LORAZEPAM (TEMESTA) 1MG CP SEC BTE(30) PFIZER", dci: "LORAZEPAM", presentation: "comprimé sécable anxiolytique 1mg, boîte de 30", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46742", nomCommercial: "ALPRAZOLAM (XANAX) 0.25MG CP SEC BTE(30) PFIZER", dci: "ALPRAZOLAM", presentation: "comprimé sécable anxiolytique 0.25mg, boîte de 30", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46743", nomCommercial: "ALPRAZOLAM 0.50MG CP SEC BTE(30) PFIZER", dci: "ALPRAZOLAM", presentation: "comprimé sécable 0.50mg, boîte de 30", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46744", nomCommercial: "BROMAZEPAM (LEXOMIL) 6MG CP QUADRISEC BTE(30) ROCHE", dci: "BROMAZEPAM", presentation: "comprimé quadrisécable en baguette 6mg, boîte de 30", fabriquant: "CHEPLAPHARM / ROCHE", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46745", nomCommercial: "CLOBAZAM (URBANYL) 10MG CP SEC BTE(30) SANOFI", dci: "CLOBAZAM", presentation: "comprimé sécable anxiolytique / anti-épileptique 10mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46746", nomCommercial: "PRAZEPAM (LYSANXIA) 10MG CP SEC BTE(40) VIATRIS", dci: "PRAZEPAM", presentation: "comprimé sécable 10mg, boîte de 40", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46747", nomCommercial: "HYDROXYZINE (ATARAX) 100MG/2ML SOL INJ AMP BTE(6) UCB", dci: "HYDROXYZINE DICHLORHYDRATE", presentation: "solution injectable IM prémédication anesthésique / crise d'angoisse, ampoules de 6", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "46748", nomCommercial: "ZOLPIDEM (STILNOX) 10MG CP PELL SEC BTE(14) SANOFI", dci: "ZOLPIDEM TARTRATE", presentation: "comprimé sécable hypnotique apparenté benzodiazépine insomnie sévère, boîte de 14", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46749", nomCommercial: "ZOPICLONE (IMOVANE) 7.5MG CP PELL SEC BTE(14) SANOFI", dci: "ZOPICLONE", presentation: "comprimé sécable hypnotique 7.5mg, boîte de 14", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46750", nomCommercial: "MEPROBAMATE 400MG CP SEC BTE(30) SALAMA / CHEPLAPHARM", dci: "MEPROBAMATE", presentation: "comprimé sécable anxiolytique sédatif de deuxième intention, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46751", nomCommercial: "AMITRIPTYLINE (LAROXYL) 25MG CP PELL BTE(60) TEOFARMA", dci: "AMITRIPTYLINE CHLORHYDRATE", presentation: "comprimé pelliculé d'antidépresseur tricyclique / douleurs neuropathiques, boîte de 60", fabriquant: "TEOFARMA", laboratoire: "TEOFARMA" },
  { codeProduit: "46752", nomCommercial: "LAROXYL 40MG/ML (4%) SOL BUV GTTES FL(20ML) TEOFARMA", dci: "AMITRIPTYLINE CHLORHYDRATE", presentation: "solution buvable en gouttes 1 goutte = 1mg, flacon de 20ml", fabriquant: "TEOFARMA", laboratoire: "TEOFARMA" },
  { codeProduit: "46753", nomCommercial: "CLOMIPRAMINE (ANAFRANIL) 25MG CP ENROBE BTE(50) CHEPLAPHARM", dci: "CLOMIPRAMINE CHLORHYDRATE", presentation: "comprimé enrobé antidépresseur TOC / états dépressifs 25mg, boîte de 50", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46754", nomCommercial: "ANAFRANIL 75MG CP PELL SEC LP BTE(20) CHEPLAPHARM", dci: "CLOMIPRAMINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable à libération prolongée 75mg, boîte de 20", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46755", nomCommercial: "DOSULEPINE (PROTHIADEN) 75MG CP PELL BTE(30) CHEPLAPHARM", dci: "DOSULEPINE CHLORHYDRATE", presentation: "comprimé pelliculé 75mg, boîte de 30", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46756", nomCommercial: "FLUOXETINE (PROZAC) 20MG GELULE BTE(14) LILLY", dci: "FLUOXETINE CHLORHYDRATE", presentation: "gélule antidépresseur ISRS 20mg, boîte de 14", fabriquant: "ELI LILLY AND COMPANY", laboratoire: "LILLY" },
  { codeProduit: "46757", nomCommercial: "FLUOXETINE SALAMA 20MG GELULE BTE(30)", dci: "FLUOXETINE", presentation: "gélule 20mg, sous blister de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46758", nomCommercial: "PAROXETINE (DEROXAT) 20MG CP PELL SEC BTE(14) GSK", dci: "PAROXETINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable antidépresseur / anxiété sociale 20mg, boîte de 14", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46759", nomCommercial: "SERTRALINE (ZOLOFT) 50MG GELULE BTE(14) PFIZER", dci: "SERTRALINE CHLORHYDRATE", presentation: "gélule antidépresseur ISRS 50mg, boîte de 14", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46760", nomCommercial: "CITALOPRAM (SEROPRAM) 20MG CP PELL SEC BTE(28) LUNDBECK", dci: "CITALOPRAM HYDROBROMIDE", presentation: "comprimé pelliculé sécable 20mg, boîte de 28", fabriquant: "H. LUNDBECK A/S", laboratoire: "LUNDBECK" },
  { codeProduit: "46761", nomCommercial: "ESCITALOPRAM (SEROPLEX) 10MG CP PELL SEC BTE(28) LUNDBECK", dci: "ESCITALOPRAM OXALATE", presentation: "comprimé pelliculé sécable 10mg, boîte de 28", fabriquant: "H. LUNDBECK A/S", laboratoire: "LUNDBECK" },
  { codeProduit: "46762", nomCommercial: "ESCITALOPRAM 20MG CP PELL SEC BTE(28) LUNDBECK", dci: "ESCITALOPRAM OXALATE", presentation: "comprimé pelliculé sécable 20mg, boîte de 28", fabriquant: "H. LUNDBECK A/S", laboratoire: "LUNDBECK" },
  { codeProduit: "46763", nomCommercial: "VENLAFAXINE (EFFEXOR LP) 75MG GELULE LP BTE(30) VIATRIS", dci: "VENLAFAXINE CHLORHYDRATE", presentation: "gélule à libération prolongée IRSN 75mg, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46764", nomCommercial: "DULOXETINE (CYMBALTA) 60MG GELULE GASTRORESISTANTE BTE(28) LILLY", dci: "DULOXETINE CHLORHYDRATE", presentation: "gélule gastro-résistante dépression / neuropathie diabétique 60mg, boîte de 28", fabriquant: "ELI LILLY AND COMPANY", laboratoire: "LILLY" },
  { codeProduit: "46765", nomCommercial: "MIRTAZAPINE (NORSET) 15MG CP PELL SEC BTE(30) ORGANON", dci: "MIRTAZAPINE", presentation: "comprimé pelliculé sécable antidépresseur tétracyclique 15mg, boîte de 30", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46766", nomCommercial: "MIANSERINE (ATHYMIL) 30MG CP PELL SEC BTE(30) ORGANON", dci: "MIANSERINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable 30mg, boîte de 30", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46767", nomCommercial: "SULPIRIDE (DOGMATIL) 50MG GELULE BTE(30) SANOFI", dci: "SULPIRIDE", presentation: "gélule neuroleptique / anxiolytique 50mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46768", nomCommercial: "DOGMATIL 200MG CP SEC BTE(12) SANOFI", dci: "SULPIRIDE", presentation: "comprimé sécable antipsychotique 200mg, boîte de 12", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46769", nomCommercial: "TIAPRIDE (TIAPRIDAL) 100MG CP SEC BTE(20) SANOFI", dci: "TIAPRIDE CHLORHYDRATE", presentation: "comprimé sécable troubles du comportement / agitation / sevrage, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46770", nomCommercial: "TIAPRIDAL 100MG/2ML SOL INJ AMP BTE(12) SANOFI", dci: "TIAPRIDE CHLORHYDRATE", presentation: "solution injectable IM/IV urgence psychiatrique, ampoules de 12", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46771", nomCommercial: "RISPERIDONE (RISPERDAL) 1MG CP PELL SEC BTE(60) JANSSEN", dci: "RISPERIDONE", presentation: "comprimé pelliculé sécable antipsychotique atypique 1mg, boîte de 60", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN MADAGASCAR" },
  { codeProduit: "46772", nomCommercial: "RISPERIDONE 2MG CP PELL SEC BTE(60) JANSSEN", dci: "RISPERIDONE", presentation: "comprimé pelliculé sécable 2mg, boîte de 60", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN MADAGASCAR" },
  { codeProduit: "46773", nomCommercial: "RISPERDAL 1MG/ML SOL BUV FL(100ML) JANSSEN", dci: "RISPERIDONE", presentation: "solution buvable avec pipette doseuse graduée en mg, flacon de 100ml", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN MADAGASCAR" },
  { codeProduit: "46774", nomCommercial: "OLANZAPINE (ZYPREXA) 5MG CP PELL BTE(28) LILLY", dci: "OLANZAPINE", presentation: "comprimé pelliculé antipsychotique seconde génération 5mg, boîte de 28", fabriquant: "ELI LILLY AND COMPANY", laboratoire: "LILLY" },
  { codeProduit: "46775", nomCommercial: "OLANZAPINE 10MG CP PELL BTE(28) LILLY", dci: "OLANZAPINE", presentation: "comprimé pelliculé 10mg, boîte de 28", fabriquant: "ELI LILLY AND COMPANY", laboratoire: "LILLY" },
  { codeProduit: "46776", nomCommercial: "QUETIAPINE (SEROQUEL) 100MG CP PELL BTE(60) ASTRAZENECA", dci: "QUETIAPINE FUMARATE", presentation: "comprimé pelliculé régulateur de l'humeur / schizophrénie, boîte de 60", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "46777", nomCommercial: "QUETIAPINE LP 200MG CP LP BTE(60) ASTRAZENECA", dci: "QUETIAPINE FUMARATE", presentation: "comprimé à libération prolongée 200mg, boîte de 60", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "46778", nomCommercial: "ARIPIPRAZOLE (ABILIFY) 10MG CP BTE(28) OTSUKA / BRISTOL", dci: "ARIPIPRAZOLE", presentation: "comprimé agoniste partiel dopaminergique 10mg, boîte de 28", fabriquant: "OTSUKA PHARMACEUTICAL", laboratoire: "OTSUKA" },
  { codeProduit: "46779", nomCommercial: "ARIPIPRAZOLE 15MG CP BTE(28) OTSUKA", dci: "ARIPIPRAZOLE", presentation: "comprimé 15mg, boîte de 28", fabriquant: "OTSUKA PHARMACEUTICAL", laboratoire: "OTSUKA" },
  { codeProduit: "46780", nomCommercial: "LITHIUM CARBONATE (TERALITHE LP) 400MG CP SEC LP BTE(60)", dci: "LITHIUM CARBONATE", presentation: "comprimé sécable à libération prolongée normothymique (troubles bipolaires), boîte de 60", fabriquant: "LABORATOIRES TEOFARMA", laboratoire: "TEOFARMA" },
  { codeProduit: "46781", nomCommercial: "MEMANTINE (EBIXA) 10MG CP PELL SEC BTE(56) LUNDBECK", dci: "MEMANTINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable antiglutamatergique Maladie d'Alzheimer, boîte de 56", fabriquant: "H. LUNDBECK A/S", laboratoire: "LUNDBECK" },
  { codeProduit: "46782", nomCommercial: "DONEPEZIL (ARICEPT) 5MG CP PELL BTE(28) EISAI / PFIZER", dci: "DONEPEZIL CHLORHYDRATE", presentation: "comprimé pelliculé anticholinestérasique Alzheimer 5mg, boîte de 28", fabriquant: "EISAI CO LTD / PFIZER", laboratoire: "PFIZER" },
  { codeProduit: "46783", nomCommercial: "DONEPEZIL 10MG CP PELL BTE(28) EISAI / PFIZER", dci: "DONEPEZIL CHLORHYDRATE", presentation: "comprimé pelliculé 10mg, boîte de 28", fabriquant: "EISAI CO LTD / PFIZER", laboratoire: "PFIZER" },
  { codeProduit: "46784", nomCommercial: "RIVASTIGMINE (EXELON) 4.6MG/24H DISPOSITIF TRANSDERMIQUE BTE(30) NOVARTIS", dci: "RIVASTIGMINE", presentation: "patch transdermique timbre 4.6mg/24h, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46785", nomCommercial: "LEVODOPA + BENSERAZIDE (MODOPAR) 125MG GELULE BTE(60) ROCHE", dci: "LEVODOPA 100MG + BENSERAZIDE 25MG", presentation: "gélule dopathérapie Maladie de Parkinson, flacon de 60", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "46786", nomCommercial: "MODOPAR 250MG CP QUADRISEC BTE(60) ROCHE", dci: "LEVODOPA 200MG + BENSERAZIDE 50MG", presentation: "comprimé quadrisécable, flacon de 60", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "46787", nomCommercial: "LEVODOPA + CARBIDOPA (SINEMET) 250MG/25MG CP SEC BTE(60) ORGANON", dci: "LEVODOPA 250MG + CARBIDOPA 25MG", presentation: "comprimé sécable antiparkinsonien, flacon de 60", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46788", nomCommercial: "PRAMIPEXOLE (SIROLIN) 0.18MG CP SEC BTE(30) BOEHRINGER", dci: "PRAMIPEXOLE DIHYDROCHLORIDE", presentation: "comprimé sécable agoniste dopaminergique, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46789", nomCommercial: "ROPINIROLE (REQUIP) 1MG CP PELL BTE(21) GSK", dci: "ROPINIROLE CHLORHYDRATE", presentation: "comprimé pelliculé 1mg, boîte de 21", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46790", nomCommercial: "PIRACETAM (NOOTROPYL) 800MG CP PELL BTE(45) UCB", dci: "PIRACETAM", presentation: "comprimé pelliculé nootropique / psychostimulant 800mg, boîte de 45", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "46791", nomCommercial: "NOOTROPYL 20% SOL BUV FL(125ML) UCB", dci: "PIRACETAM", presentation: "solution buvable 200mg/ml avec seringue pour administration orale 125ml", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "46792", nomCommercial: "TANAKAN (GINKGO BILOBA EXTRACT EGb 761) 40MG CP PELL BTE(90) IPSEN", dci: "EXTRAIT DE GINKGO BILOBA EGb 761 PURIFIE", presentation: "comprimé pelliculé déficit cognitif sénile, boîte de 90", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "46793", nomCommercial: "TANAKAN 4% SOL BUV FL(90ML) IPSEN", dci: "EXTRAIT DE GINKGO BILOBA EGb 761", presentation: "solution buvable avec pipette doseuse graduée, flacon de 90ml", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "46794", nomCommercial: "MAGNE B6 CP PELL BTE(60) SANOFI", dci: "MAGNESIUM ELEMENT 48MG + PYRIDOXINE CHLORHYDRATE (VIT B6) 5MG", presentation: "comprimé pelliculé traitement des carences en magnésium et nervosité, boîte de 60", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46795", nomCommercial: "MAGNE B6 SOL BUV AMP BUV(10ML) BTE(10) SANOFI", dci: "MAGNESIUM + PYRIDOXINE", presentation: "solution buvable en ampoules autocassables 10ml x 10", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46796", nomCommercial: "BETASERC (BETAHISTINE) 16MG CP SEC BTE(30) ABBOTT", dci: "BETAHISTINE DICHLORHYDRATE", presentation: "comprimé sécable antivertigineux (Maladie de Menière) 16mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "46797", nomCommercial: "BETAHISTINE 24MG CP SEC BTE(60) DENK PHARMA", dci: "BETAHISTINE DICHLORHYDRATE", presentation: "comprimé sécable 24mg, boîte de 60", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46798", nomCommercial: "TANGANIL 500MG CP BTE(30) PIERRE FABRE", dci: "ACETYLLEUCINE", presentation: "comprimé antivertigineux symptomatique 500mg, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46799", nomCommercial: "TANGANIL 500MG/5ML SOL INJ IV AMP BTE(5) PIERRE FABRE", dci: "ACETYLLEUCINE", presentation: "solution injectable IV directe crises de vertige aiguës, ampoules de 5", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46800", nomCommercial: "EUPHYTOSE CP ENROBE BTE(120) BAYER", dci: "EXTRAITS SECS DE VALERIANE + PASSIFLORE + AUBEPINE + BOHAMIA", presentation: "comprimé enrobé phytothérapie sédatif léger troubles du sommeil et nervosité, boîte de 120", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 1 (46801 - 46900) : DERMATOLOGIE, OPHTALMOLOGIE & O.R.L.
  // -------------------------------------------------------------
  { codeProduit: "46801", nomCommercial: "BIAFINE EMULSION P/APPLICATION CUTANEE TUBE(186G) JOHNSON & JOHNSON", dci: "TROLAMINE", presentation: "émulsion pour application cutanée brûlures du 1er et 2e degré, tube de 186g", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "46802", nomCommercial: "BIAFINEFRIT EMULSION TUBE(93G) JOHNSON & JOHNSON", dci: "TROLAMINE", presentation: "émulsion apaisante et cicatrisante tube de 93g", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "46803", nomCommercial: "DIPROSONE 0.05% CREME TUBE(30G) ORGANON", dci: "BETAMETHASONE DIPROPIONATE", presentation: "crème dermo-corticoïde fort 0.05%, tube de 30g", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46804", nomCommercial: "DIPROSONE 0.05% POMMADE TUBE(30G) ORGANON", dci: "BETAMETHASONE DIPROPIONATE", presentation: "pommade pour lésions sèches ou squameuses, tube de 30g", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46805", nomCommercial: "DIPROSONE 0.05% LOTION FL(30ML) ORGANON", dci: "BETAMETHASONE DIPROPIONATE", presentation: "lotion pour cuir chevelu et zones pilouses, flacon de 30ml", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46806", nomCommercial: "LOCOID 0.1% CREME TUBE(30G) CHEPLAPHARM", dci: "HYDROCORTISONE BUTYRATE", presentation: "crème dermo-corticoïde d'activité modérée, tube de 30g", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46807", nomCommercial: "LOCOID 0.1% EMULSION FL(30G) CHEPLAPHARM", dci: "HYDROCORTISONE BUTYRATE", presentation: "émulsion fluidifiée pour application cutanée, flacon de 30g", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46808", nomCommercial: "CLARELUX 500MCG/G MOUSSE P/APPLICATION CUTANEE FL(100G) PIERRE FABRE", dci: "CLOBETASOL PROPIONATE", presentation: "mousse pour application cutanée dermo-corticoïde très puissant, flacon de 100g", fabriquant: "PIERRE FABRE DERMO-COSMETIQUE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46809", nomCommercial: "DERMOVAL 0.05% CREME TUBE(30G) GSK", dci: "CLOBETASOL PROPIONATE", presentation: "crème dermo-corticoïde très puissant, tube de 30g", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46810", nomCommercial: "DAKTARIN 2% CREME TUBE(30G) JANSSEN", dci: "MICONAZOLE NITRATE", presentation: "crème antifongique dermatologique 2%, tube de 30g", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "46811", nomCommercial: "DAKTARIN 2% POUDRE P/APPLICATION CUTANEE FL(30G) JANSSEN", dci: "MICONAZOLE NITRATE", presentation: "poudre pour mycoses des plis et intertrigo des pieds, flacon de 30g", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "46812", nomCommercial: "MYCOSTER 1% CREME TUBE(30G) PIERRE FABRE", dci: "CICLOPIROX OLAMINE", presentation: "crème antifongique à large spectre, tube de 30g", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46813", nomCommercial: "MYCOSTER 1% SOL P/APPLICATION CUTANEE FL(30ML) PIERRE FABRE", dci: "CICLOPIROX OLAMINE", presentation: "solution pour mycoses des ongles et cuir chevelu, flacon de 30ml", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46814", nomCommercial: "MYCOSTER 8% VERNIS A ONGLES THÉRAPEUTIQUE FL(3ML) PIERRE FABRE", dci: "CICLOPIROX", presentation: "vernis à ongles médicamenteux pour onychomycoses, flacon de 3ml", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46815", nomCommercial: "KETODERM 2% CREME TUBE(30G) JANSSEN", dci: "KETOCONAZOLE", presentation: "crème antifongique et anti-séborrhéique, tube de 30g", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "46816", nomCommercial: "KETODERM 2% GEL EN SACHET-DOSE BTE(8) JANSSEN", dci: "KETOCONAZOLE", presentation: "gel pour douches dermatologiques pityriasis versicolor, 8 sachets de 6g", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "46817", nomCommercial: "ERYFLUID 4% LOTION FL(100ML) PIERRE FABRE", dci: "ERYTHROMYCINE", presentation: "lotion antibiotique traitement de l'acné, flacon de 100ml", fabriquant: "PIERRE FABRE DERMO-COSMETIQUE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46818", nomCommercial: "CURASPOT 5% GEL TUBE(50G) GALDERMA", dci: "BENZOYLE PEROXYDE", presentation: "gel rincé pour le traitement de l'acné modérée, tube de 50g", fabriquant: "GALDERMA INTERNATIONAL", laboratoire: "GALDERMA" },
  { codeProduit: "46819", nomCommercial: "DIACNEAL / TRIACNEAL CREME TUBE(30ML) AVENE", dci: "RETINALDEHYDE + ACIDE GLYCOLIQUE", presentation: "soin dermo-cosmétique peaux à tendance acnéique, tube de 30ml", fabriquant: "LABORATOIRES DERMATOLOGIQUES AVENE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46820", nomCommercial: "DEXERYL CREME TUBE(250G) PIERRE FABRE", dci: "GLYCEROL + VASELINE + PARAFFINE LIQUIDE", presentation: "crème émolliente et hydratante états de sécheresse cutanée et eczéma, tube de 250g", fabriquant: "PIERRE FABRE DERMO-COSMETIQUE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46821", nomCommercial: "CICALFATE+ CREME REPARATRICE TUBE(40ML) AVENE", dci: "EAU THERMALE AVENE + SUCRALFATE + CUIVRE-ZINC", presentation: "crème réparatrice assainissante peaux irritées, tube de 40ml", fabriquant: "LABORATOIRES DERMATOLOGIQUES AVENE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46822", nomCommercial: "CICATRYL POMMADE SACHET BTE(14) PIERRE FABRE", dci: "ALLANTOINE + GUaIAZULENE + VITAMINE E", presentation: "pommade cicatrisante pour brûlures superficielles et plaies, 14 sachets", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46823", nomCommercial: "FLAMMAZINE 1% CREME TUBE(50G) INNOTECH / CHEPLAPHARM", dci: "SULFADIAZINE ARGENTIQUE", presentation: "crème antibactérienne pour brûlures étendues, tube de 50g", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46824", nomCommercial: "MADECASSOL 1% CREME TUBE(10G) CHEPLAPHARM / IMRA", dci: "EXTRAIT TITRE DE CENTELLA ASIATICA (MADAGASCAR)", presentation: "crème cicatrisante protectrice dermatologique, tube de 10g", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM / IMRA" },
  { codeProduit: "46825", nomCommercial: "MADECASSOL 10MG CP BTE(25) CHEPLAPHARM", dci: "EXTRAIT TITRE DE CENTELLA ASIATICA", presentation: "comprimé cicatrisant et protecteur veineux, boîte de 25", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46826", nomCommercial: "TOBREX 0.3% COLLYRE FL(5ML) NOVARTIS / ALCON", dci: "TOBRAMYCINE", presentation: "collyre antibiotique 3mg/ml, flacon compte-gouttes de 5ml", fabriquant: "NOVARTIS PHARMA", laboratoire: "ALCON" },
  { codeProduit: "46827", nomCommercial: "TOBREX 0.3% POMMADE OPHTALMIQUE TUBE(3.5G) NOVARTIS", dci: "TOBRAMYCINE", presentation: "pommade ophtalmique antibiotique, tube de 3.5g", fabriquant: "NOVARTIS PHARMA", laboratoire: "ALCON" },
  { codeProduit: "46828", nomCommercial: "CILOXAN 0.3% COLLYRE FL(5ML) NOVARTIS / ALCON", dci: "CIPROFLOXACINE", presentation: "collyre antibiotique fluoroquinolone, flacon de 5ml", fabriquant: "NOVARTIS PHARMA", laboratoire: "ALCON" },
  { codeProduit: "46829", nomCommercial: "RIFAMYCINE CHAUVIN 1% COLLYRE FL(10ML) BAUSCH & LOMB", dci: "RIFAMYCINE SODIQUE", presentation: "collyre antibiotique (solution rouge), flacon de 10ml", fabriquant: "LABORATOIRES CHAUVIN", laboratoire: "BAUSCH & LOMB" },
  { codeProduit: "46830", nomCommercial: "INDOCOLLYRE 0.1% COLLYRE FL(5ML) BAUSCH & LOMB", dci: "INDOMETACINE", presentation: "collyre anti-inflammatoire non stéroïdien, flacon de 5ml", fabriquant: "LABORATOIRES CHAUVIN", laboratoire: "BAUSCH & LOMB" },
  { codeProduit: "46831", nomCommercial: "NAABAK 4.9% COLLYRE FL(10ML) THEA", dci: "ACIDE N-ACETYL ASPARTYL GLUTAMIQUE (NAAGA)", presentation: "collyre anti-allergique sans conservateur, flacon ABAK de 10ml", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA" },
  { codeProduit: "46832", nomCommercial: "CROMABAK 2% COLLYRE FL(10ML) THEA", dci: "CROMOGLICATE DE SODIUM", presentation: "collyre anti-allergique conjonctivite allergique, flacon de 10ml", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA" },
  { codeProduit: "46833", nomCommercial: "XALATAN 50MCG/ML COLLYRE FL(2.5ML) PFIZER", dci: "LATANOPROST", presentation: "collyre anti-glaucomateux analogue des prostaglandines, flacon de 2.5ml", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46834", nomCommercial: "COSOPT COLLYRE FL(5ML) SANTEN / MSD", dci: "DORZOLAMIDE 20MG + TIMOLOL 5MG", presentation: "collyre anti-glaucomateux association fixe, flacon de 5ml", fabriquant: "SANTEN PHARMA", laboratoire: "SANTEN" },
  { codeProduit: "46835", nomCommercial: "TIMOPTOL 0.5% COLLYRE FL(5ML) SANTEN / MSD", dci: "TIMOLOL MALEATE", presentation: "collyre bêta-bloquant anti-glaucome 0.5%, flacon de 5ml", fabriquant: "SANTEN PHARMA", laboratoire: "SANTEN" },
  { codeProduit: "46836", nomCommercial: "ALPHAGAN 0.2% (2MG/ML) COLLYRE FL(5ML) ALLERGAN", dci: "BRIMONIDINE TARTRATE", presentation: "collyre agoniste alpha-2 adrénergique glaucome, flacon de 5ml", fabriquant: "ALLERGAN PHARMACEUTICALS", laboratoire: "ABBVIE / ALLERGAN" },
  { codeProduit: "46837", nomCommercial: "LUMIGAN 0.1MG/ML COLLYRE FL(3ML) ALLERGAN", dci: "BIMATOPROST", presentation: "collyre pour hypertension intraoculaire / glaucome, flacon de 3ml", fabriquant: "ALLERGAN PHARMACEUTICALS", laboratoire: "ABBVIE / ALLERGAN" },
  { codeProduit: "46838", nomCommercial: "TEARS NATURALE COLLYRE FL(15ML) NOVARTIS / ALCON", dci: "DEXTRAN 70 + HYPROMELLOSE", presentation: "collyre larmes artificielles sécheresse oculaire, flacon de 15ml", fabriquant: "NOVARTIS PHARMA", laboratoire: "ALCON" },
  { codeProduit: "46839", nomCommercial: "REFRESH COLLYRE UNIDOSE BTE(30) ALLERGAN", dci: "POLYVINYL ALCOHOL + POVIDONE", presentation: "solution ophtalmique lubrifiante en doses uniques 0.4ml x 30", fabriquant: "ALLERGAN PHARMACEUTICALS", laboratoire: "ALLERGAN" },
  { codeProduit: "46840", nomCommercial: "VITABACT 0.05% COLLYRE FL(10ML) BAUSCH & LOMB", dci: "PICLOXYDINE DICHLORHYDRATE", presentation: "collyre antiseptique pour conjonctivites, flacon de 10ml", fabriquant: "LABORATOIRES CHAUVIN", laboratoire: "BAUSCH & LOMB" },
  { codeProduit: "46841", nomCommercial: "DACUDOSES SOL P/LAVAGE OPHTALMIQUE UNIDOSE BTE(24) BAUSCH & LOMB", dci: "ACIDE BORIQUE + SODIUM BORATE", presentation: "solution pour lavage oculaire en récipients unidoses de 10ml x 24", fabriquant: "LABORATOIRES CHAUVIN", laboratoire: "BAUSCH & LOMB" },
  { codeProduit: "46842", nomCommercial: "PYRALVEX SOL P/APPLICATION BUCCALE FL(10ML) Mylan / VIATRIS", dci: "EXTRAIT DE RHUBARBE + ACIDE SALICYLIQUE", presentation: "solution buccale avec pinceau applicateur aphtes et gingivites, flacon de 10ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46843", nomCommercial: "ELUDRILPRO SOL P/BAIN DE BOUCHE FL(200ML) PIERRE FABRE", dci: "CHLORHEXIDINE DIGLUCONATE 0.10% + CHLOROBUTANOL 0.50%", presentation: "solution pour bain de bouche antiseptique, flacon de 200ml avec gobelet doseur", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46844", nomCommercial: "HEXTRIL 0.1% SOL P/BAIN DE BOUCHE FL(200ML) JOHNSON & JOHNSON", dci: "HEXETIDINE", presentation: "solution bain de bouche antiseptique affections de la cavité buccale, flacon 200ml", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "46845", nomCommercial: "ALODONT SOL P/BAIN DE BOUCHE FL(500ML) LABO RECORDATI", dci: "CETYLPRIDINIUM CHLORURE + CHLOROBUTANOL + EUGENOL", presentation: "solution pour bain de bouche quotidien anti-plaque, flacon de 500ml", fabriquant: "LABORATOIRES BOUCHARA-RECORDATI", laboratoire: "RECORDATI" },
  { codeProduit: "46846", nomCommercial: "STREPSILS MIEL CITRON CP A SUCER BTE(24) RECKITT BENCKISER", dci: "AMYLMETACRESOL + DICHLOROBENZYL ALCOOL", presentation: "comprimé à sucer mal de gorge peu intense sans fièvre, boîte de 24", fabriquant: "RECKITT BENCKISER HEALTHCARE", laboratoire: "RECKITT BENCKISER" },
  { codeProduit: "46847", nomCommercial: "STREPSILS LIDOCAINE CP A SUCER BTE(24) RECKITT BENCKISER", dci: "AMYLMETACRESOL + DICHLOROBENZYL ALCOOL + LIDOCAINE", presentation: "comprimé à sucer avec anesthésique maux de gorge aigus, boîte de 24", fabriquant: "RECKITT BENCKISER HEALTHCARE", laboratoire: "RECKITT BENCKISER" },
  { codeProduit: "46848", nomCommercial: "LYSOPAINE CITRON CP A SUCER BTE(36) SANOFI", dci: "CETYLPYRIDINIUM CHLORURE + LYSOZYME CHLORHYDRATE", presentation: "comprimé à sucer maux de gorge et aphtes, boîte de 36", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46849", nomCommercial: "DRILL MIEL ROSIER CP A SUCER BTE(24) PIERRE FABRE", dci: "CHLORHEXIDINE DICHLORHYDRATE + TETRACAINE CHLORHYDRATE", presentation: "comprimé à sucer antiseptique et antalgique, boîte de 24", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "46850", nomCommercial: "RHINOFLUIMUCIL SOL P/PULVERISATION NASALE FL(10ML) ZAMBON", dci: "TUAMINOHEPTANE SULFATE + ACETYLCISTEINE", presentation: "solution pour pulvérisation nasale décongestionnante et mucolytique, flacon 10ml", fabriquant: "ZAMBON FRANCE", laboratoire: "ZAMBON" },
  { codeProduit: "46851", nomCommercial: "NASACORT 55MCG/DOSE SPRAY NASAL FL(120 DOSES) SANOFI", dci: "TRIAMCINOLONE ACETONIDE", presentation: "suspension pour pulvérisation nasale rhinite allergique saisonnière 120 doses", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46852", nomCommercial: "NASONEX 50MCG/DOSE SPRAY NASAL FL(140 DOSES) ORGANON", dci: "MOMETASONE FUROATE", presentation: "suspension pour pulvérisation nasale corticoïde local 140 doses", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46853", nomCommercial: "AVAMYS 27.5MCG/DOSE SPRAY NASAL FL(120 DOSES) GSK", dci: "FLUTICASONE FUROATE", presentation: "suspension pour pulvérisation nasale rhinite allergique, flacon de 120 doses", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46854", nomCommercial: "DYMISTA 137MCG/50MCG SPRAY NASAL FL(120 DOSES) VIATRIS", dci: "AZELASTINE CHLORHYDRATE + FLUTICASONE PROPIONATE", presentation: "spray nasal association antihistaminique + corticoïde rhinite sévère", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46855", nomCommercial: "ATROVENT 0.25MG/2ML SOL P/INHALATION PAR NEBULISEUR BTE(20) BOEHRINGER", dci: "IPRATROPIUM BROMIDE", presentation: "solution pour inhalation par nébuliseur asthme aigu / BPCO, 20 doses de 2ml", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46856", nomCommercial: "ATROVENT 0.50MG/2ML ADULTE SOL P/NEBULISATION BTE(20) BOEHRINGER", dci: "IPRATROPIUM BROMIDE", presentation: "solution pour nébulisation dosage fort, 20 doses de 2ml", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46857", nomCommercial: "COMBIVENT 0.5MG/2.5MG SOL P/NEBULISATION BTE(20) BOEHRINGER", dci: "IPRATROPIUM BROMIDE 0.5MG + SALBUTAMOL SULFATE 2.5MG", presentation: "solution pour nébulisation en monodoses bronchospasme sévère, 20 doses", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46858", nomCommercial: "SERETIDE DISKUS 50MCG/250MCG PDR P/INHALATION BTE(60 DOSES) GSK", dci: "SALMETEROL 50MCG + FLUTICASONE PROPIONATE 250MCG", presentation: "poudre pour inhalation buccale dispositif Diskus 60 doses", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46859", nomCommercial: "SERETIDE DISKUS 50MCG/500MCG PDR P/INHALATION BTE(60 DOSES) GSK", dci: "SALMETEROL 50MCG + FLUTICASONE PROPIONATE 500MCG", presentation: "poudre pour inhalation buccale dosage fort 60 doses", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46860", nomCommercial: "SYMBICORT TURBUHALER 160MCG/4.5MCG PDR INHALATION BTE(120 DOSES) ASTRAZENECA", dci: "BUDESONIDE 160MCG + FORMOTEROL FUMARATE 4.5MCG", presentation: "poudre pour inhalation buccale inhalateur Turbuhaler 120 doses", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "46861", nomCommercial: "SPIRIVA RESPIMAT 2.5MCG/ACTUATION SOL INHALATION BOEHRINGER", dci: "TIOTROPIUM BROMIDE", presentation: "cartouche pour inhalateur Respimat 60 bouffées (30 jours de traitement BPCO)", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46862", nomCommercial: "SINGULAIR 10MG CP PELL BTE(28) ORGANON / MSD", dci: "MONTELUKAST SODIQUE", presentation: "comprimé pelliculé antileucotriène traitement de fond de l'asthme 10mg, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46863", nomCommercial: "SINGULAIR ENFANT 5MG CP A CROQUER BTE(28) ORGANON", dci: "MONTELUKAST SODIQUE", presentation: "comprimé à croquer pédiatrique (6 à 14 ans) 5mg, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46864", nomCommercial: "SINGULAIR NOURRISSON 4MG GRANULES EN SACHET BTE(28) ORGANON", dci: "MONTELUKAST SODIQUE", presentation: "granulés en sachet pédiatrique (6 mois à 5 ans) 4mg, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "46865", nomCommercial: "MONTELUKAST DENK 10MG CP PELL BTE(28)", dci: "MONTELUKAST SODIQUE", presentation: "comprimé pelliculé 10mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46866", nomCommercial: "CO-ARTEMIS PEDIATRIQUE 20MG/120MG CP BTE(6) SALAMA", dci: "ARTEMETHER 20MG + LUMEFANTRINE 120MG", presentation: "comprimé dispersible traitement accès palustre simple enfant, boîte de 6", fabriquant: "NOVARTIS / SALAMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46867", nomCommercial: "CO-ARTEM 20MG/120MG CP BTE(24) NOVARTIS", dci: "ARTEMETHER 20MG + LUMEFANTRINE 120MG", presentation: "comprimés antipaludique de première intention (CTA), boîte de 24", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46868", nomCommercial: "ARTESUNATE 60MG PDR P/SOL INJ IV/IM FL(1) SALAMA / OMS", dci: "ARTESUNATE SODIQUE", presentation: "poudre et solvant pour solution injectable traitement du paludisme grave, flacon de 1", fabriquant: "GUILIN PHARMA / SALAMA", laboratoire: "PROGRAMME PALUDISME MADAGASCAR" },
  { codeProduit: "46869", nomCommercial: "ARTEMETHER 80MG/1ML SOL INJ AMP BTE(6) SALAMA", dci: "ARTEMETHER", presentation: "solution injectable IM huileuse paludisme grave, ampoules de 6", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46870", nomCommercial: "QUININE FORMATE / SULFATE 300MG CP BTE(100) SALAMA", dci: "QUININE SULFATE", presentation: "comprimé enrobé 300mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46871", nomCommercial: "QUININE CHLORHYDRATE 600MG/2ML SOL INJ AMP BTE(100) SALAMA", dci: "QUININE CHLORHYDRATE", presentation: "solution à diluer pour perfusion IV paludisme grave, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46872", nomCommercial: "MALARONE 250MG/100MG CP PELL BTE(12) GSK", dci: "ATOVAQUONE 250MG + PROGUANIL CHLORHYDRATE 100MG", presentation: "comprimé pelliculé prophylaxie et traitement du paludisme, boîte de 12", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46873", nomCommercial: "MALARONE ENFANT 62.5MG/25MG CP PELL BTE(12) GSK", dci: "ATOVAQUONE 62.5MG + PROGUANIL CHLORHYDRATE 25MG", presentation: "comprimé pédiatrique, boîte de 12", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46874", nomCommercial: "SUL FADOXINE + PYRIMETHAMINE (FANSIDAR) 500MG/25MG CP BTE(3) ROCHE / SALAMA", dci: "SULFADOXINE 500MG + PYRIMETHAMINE 25MG", presentation: "comprimé traitement préventif intermittent (TPI) de la femme enceinte, boîte de 3", fabriquant: "SWIPHA / SALAMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46875", nomCommercial: "PLAQUENIL (HYDROXYCHLOROQUINE) 200MG CP PELL BTE(30) SANOFI", dci: "HYDROXYCHLOROQUINE SULFATE", presentation: "comprimé pelliculé lupus érythémateux / polyarthrite rhumatoïde 200mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46876", nomCommercial: "SRO (SELS DE REHYDRATATION ORALE) SACHET UNITE SALAMA / UNICEF", dci: "SODIUM CHLORURE + GLUCOSE + POTASSIUM CHLORURE + TRISODIUM CITRATE", presentation: "sachet de poudre pour préparation de 1 litre de solution de réhydratation", fabriquant: "SALAMA / UNICEF", laboratoire: "PROGRAMME SANTE NUTRITION MADAGASCAR" },
  { codeProduit: "46877", nomCommercial: "ZINC SULFATE 20MG CP DISPERSIBLE BTE(100) SALAMA / UNICEF", dci: "ZINC SULFATE MONOHYDRATE (20MG ZINC ELEMENT)", presentation: "comprimé dispersible pédiatrique traitement des diarrhées aiguës, boîte de 100", fabriquant: "SALAMA / UNICEF", laboratoire: "PROGRAMME SANTE NUTRITION MADAGASCAR" },
  { codeProduit: "46878", nomCommercial: "ADIARIL SACHET PDR P/SOL BUV BTE(20) SANOFI", dci: "GLUCOSE + ELECTROLYTES PEDIATRIQUES", presentation: "sachet de soluté de réhydratation orale pédiatrique pour 200ml d'eau, boîte de 20", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46879", nomCommercial: "ZYMAD 10 000UI/ML SOL BUV GTTES FL(10ML) MEDA / VIATRIS", dci: "CHOLECALCIFEROL (VITAMINE D3)", presentation: "solution buvable en gouttes flacon compte-gouttes de 10ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46880", nomCommercial: "ZYMADUO 300UI SOL BUV FL(12ML) VIATRIS", dci: "CHOLECALCIFEROL + SODIUM FLUORURE", presentation: "solution buvable prévention rachitisme et carie dentaire nourrisson 12ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46881", nomCommercial: "UVESTEROL D 1500UI/ML SOL BUV FL(20ML) LABORATOIRE DEBAENE", dci: "CHOLECALCIFEROL", presentation: "solution buvable avec pipette graduée 20ml", fabriquant: "LABORATOIRE DEBAENE", laboratoire: "DEBAENE" },
  { codeProduit: "46882", nomCommercial: "CALMOSINE BOISSON AUX EXTRAITS DE PLANTES FL(100ML) LOMBERT", dci: "EXTRAITS D'ANETH + FENOUIL + FLEUR D'ORANGER", presentation: "boisson apaisante digestive nourrisson et enfant, flacon de 100ml", fabriquant: "LABORATOIRE LAUDAVIE", laboratoire: "LAUDAVIE" },
  { codeProduit: "46883", nomCommercial: "PRIMALAN 0.98MG/ML SIROP FL(150ML) TEVA", dci: "MEQUITAZINE", presentation: "sirop antihistaminique anti-H1 pédiatrique allergie, flacon de 150ml avec cuillère", fabriquant: "TEVA SANTE", laboratoire: "TEVA" },
  { codeProduit: "46884", nomCommercial: "COVERSYL 5MG CP PELL SEC BTE(30) SERVIER", dci: "PERINDOPRIL ARGININE", presentation: "comprimé pelliculé sécable antihypertenseur IEC 5mg, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "46885", nomCommercial: "COVERSYL 10MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL ARGININE", presentation: "comprimé pelliculé 10mg, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "46886", nomCommercial: "BIPRETERAX 5MG/1.25MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL ARGININE 5MG + INDAPAMIDE 1.25MG", presentation: "comprimé pelliculé association antihypertensive fixe, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "46887", nomCommercial: "TRIPLIXAM 5MG/1.25MG/5MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL 5MG + INDAPAMIDE 1.25MG + AMLODIPINE 5MG", presentation: "comprimé trithérapie antihypertensive fixe, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "46888", nomCommercial: "EXFORGE 5MG/160MG CP PELL BTE(28) NOVARTIS", dci: "AMLODIPINE 5MG + VALSARTAN 160MG", presentation: "comprimé pelliculé bithérapie ARA2 + inhibiteur calcique, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46889", nomCommercial: "EXFORGE 10MG/160MG CP PELL BTE(28) NOVARTIS", dci: "AMLODIPINE 10MG + VALSARTAN 160MG", presentation: "comprimé pelliculé, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46890", nomCommercial: "TWYNSTA 80MG/5MG CP BTE(28) BOEHRINGER", dci: "TELMISARTAN 80MG + AMLODIPINE 5MG", presentation: "comprimé bithérapie antihypertensive, boîte de 28", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46891", nomCommercial: "KARDEGIC 75MG SACHET PDR SOL BUV BTE(30) SANOFI", dci: "ACETYLSALICYLATE DE DL-LYSINE (75MG ACIDE ACETYLSALICYLIQUE)", presentation: "poudre pour solution buvable sachet antiagrégant plaquettaire prévention cardiovasculaire", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46892", nomCommercial: "KARDEGIC 160MG SACHET PDR SOL BUV BTE(30) SANOFI", dci: "ACETYLSALICYLATE DE DL-LYSINE", presentation: "poudre pour solution buvable sachet 160mg, boîte de 30", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46893", nomCommercial: "KARDEGIC 300MG SACHET PDR SOL BUV BTE(30) SANOFI", dci: "ACETYLSALICYLATE DE DL-LYSINE", presentation: "poudre pour solution buvable sachet 300mg, boîte de 30", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46894", nomCommercial: "PLAVIX (CLOPIDOGREL) 75MG CP PELL BTE(28) SANOFI", dci: "CLOPIDOGREL HYDROGENOSULFATE", presentation: "comprimé pelliculé antiagrégant plaquettaire 75mg, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46895", nomCommercial: "CLOPIDOGREL DENK 75MG CP PELL BTE(28)", dci: "CLOPIDOGREL BESILATE", presentation: "comprimé pelliculé 75mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "46896", nomCommercial: "BRILIQUE 90MG CP PELL BTE(56) ASTRAZENECA", dci: "TICAGRELOR", presentation: "comprimé pelliculé antiagrégant plaquettaire puissant syndrome coronarien aigu", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "46897", nomCommercial: "ELIQUIS 2.5MG CP PELL BTE(60) BRISTOL-MYERS SQUIBB / PFIZER", dci: "APIXABAN", presentation: "comprimé pelliculé anticoagulant oral direct (AOD) inhibiteur du facteur Xa 2.5mg", fabriquant: "BMS / PFIZER EEIG", laboratoire: "BMS / PFIZER" },
  { codeProduit: "46898", nomCommercial: "ELIQUIS 5MG CP PELL BTE(60) BMS / PFIZER", dci: "APIXABAN", presentation: "comprimé pelliculé AOD 5mg, boîte de 60", fabriquant: "BMS / PFIZER EEIG", laboratoire: "BMS / PFIZER" },
  { codeProduit: "46899", nomCommercial: "XARELTO 15MG CP PELL BTE(28) BAYER", dci: "RIVAROXABAN", presentation: "comprimé pelliculé anticoagulant oral direct 15mg, boîte de 28", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "46900", nomCommercial: "XARELTO 20MG CP PELL BTE(28) BAYER", dci: "RIVAROXABAN", presentation: "comprimé pelliculé 20mg, boîte de 28", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 2 (46901 - 47000) : HÉMATOLOGIE, ANESTHÉSIE, URGENCE & CANCÉROLOGIE
  // -------------------------------------------------------------
  { codeProduit: "46901", nomCommercial: "PRADAXA 110MG GELULE BTE(60) BOEHRINGER", dci: "DABIGATRAN ETEXILATE", presentation: "gélule anticoagulant oral direct inhibiteur direct de la throbine 110mg", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46902", nomCommercial: "PRADAXA 150MG GELULE BTE(60) BOEHRINGER", dci: "DABIGATRAN ETEXILATE", presentation: "gélule 150mg, boîte de 60", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "46903", nomCommercial: "SINTROM 4MG CP QUADRISEC BTE(30) NOVARTIS / CHEPLAPHARM", dci: "ACENOCOUMAROL", presentation: "comprimé quadrisécable anticoagulant AVK (anti-vitamine K) 4mg, boîte de 30", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46904", nomCommercial: "PREVISCAN 20MG CP QUADRISEC BTE(30) SANTE", dci: "FLUINDIONE", presentation: "comprimé quadrisécable AVK indanedione 20mg, boîte de 30", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46905", nomCommercial: "LOVENOX 2000UI (20MG)/0.2ML SERINGUE PREREMPLIE BTE(6) SANOFI", dci: "ENOXAPARINE SODIQUE", presentation: "solution injectable SC / IV héparine de bas poids moléculaire (HBPM), 6 seringues", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46906", nomCommercial: "LOVENOX 4000UI (40MG)/0.4ML SERINGUE PREREMPLIE BTE(6) SANOFI", dci: "ENOXAPARINE SODIQUE", presentation: "solution injectable SC HBPM 4000 UI anti-Xa, 6 seringues préremplies", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46907", nomCommercial: "LOVENOX 6000UI (60MG)/0.6ML SERINGUE PREREMPLIE BTE(2) SANOFI", dci: "ENOXAPARINE SODIQUE", presentation: "solution injectable SC HBPM 6000 UI, 2 seringues", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46908", nomCommercial: "LOVENOX 8000UI (80MG)/0.8ML SERINGUE PREREMPLIE BTE(2) SANOFI", dci: "ENOXAPARINE SODIQUE", presentation: "solution injectable SC HBPM 8000 UI, 2 seringues", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46909", nomCommercial: "INNOHEP 10 000UI/0.5ML SERINGUE PREREMPLIE BTE(2) LEO PHARMA", dci: "TINZAPARINE SODIQUE", presentation: "solution injectable SC HBPM haute dose, 2 seringues préremplies", fabriquant: "LABORATOIRES LEO", laboratoire: "LEO PHARMA" },
  { codeProduit: "46910", nomCommercial: "HEPARINE SODIQUE 25 000UI/5ML SOL INJ FL BTE(1) SALAMA / PANPHARMA", dci: "HEPARINE SODIQUE NON FRACTIONNEE", presentation: "solution injectable IV / perfusion 5000 UI/ml, flacon de 5ml", fabriquant: "PANPHARMA / SALAMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46911", nomCommercial: "HEPARINE CALCIQUE (CALCIPARINE) 12 500UI/0.5ML SOL INJ AMP BTE(2) SANOFI", dci: "HEPARINE CALCIQUE", presentation: "solution injectable SC 12 500 UI, ampoules de 0.5ml x 2", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46912", nomCommercial: "PROTAMINE SULFATE 1000UAH/ML SOL INJ AMP(5ML) BTE(5)", dci: "PROTAMINE SULFATE", presentation: "solution injectable IV antidote de l'héparine non fractionnée, ampoules de 5ml x 5", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "46913", nomCommercial: "EXACYL 500MG CP PELL BTE(20) CHEPLAPHARM", dci: "ACIDE TRANEXAMIQUE", presentation: "comprimé pelliculé antifibrinolytique hémostatique 500mg, boîte de 20", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46914", nomCommercial: "EXACYL 0.5G/5ML SOL INJ IV AMP BTE(5) CHEPLAPHARM", dci: "ACIDE TRANEXAMIQUE", presentation: "solution injectable IV hémostatique d'urgence 500mg/5ml, ampoules de 5", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46915", nomCommercial: "DICYNONE 250MG CP BTE(20) DELPHARM", dci: "ETAMSULATE", presentation: "comprimé hémostatique vasculoprotecteur 250mg, boîte de 20", fabriquant: "DELPHARM REIMS", laboratoire: "DELPHARM" },
  { codeProduit: "46916", nomCommercial: "DICYNONE 250MG/2ML SOL INJ AMP BTE(6) DELPHARM", dci: "ETAMSULATE", presentation: "solution injectable IV/IM 250mg/2ml, ampoules de 6", fabriquant: "DELPHARM REIMS", laboratoire: "DELPHARM" },
  { codeProduit: "46917", nomCommercial: "LOXEN (NICARDIPINE) 10MG CP SEC BTE(30) CHEPLAPHARM", dci: "NICARDIPINE CHLORHYDRATE", presentation: "comprimé sécable inhibiteur calcique poussières d'HTA 10mg, boîte de 30", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46918", nomCommercial: "LOXEN 10MG/10ML SOL INJ AMP BTE(5) CHEPLAPHARM", dci: "NICARDIPINE CHLORHYDRATE", presentation: "solution injectable IV urgences hypertensives, ampoules de 10ml x 5", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46919", nomCommercial: "TRANDATE 200MG CP PELL BTE(30) CHEPLAPHARM", dci: "LABETALOL CHLORHYDRATE", presentation: "comprimé pelliculé alpha et bêta-bloquant HTA de la grossesse 200mg, boîte de 30", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46920", nomCommercial: "TRANDATE 100MG/20ML SOL INJ AMP BTE(5) CHEPLAPHARM", dci: "LABETALOL CHLORHYDRATE", presentation: "solution injectable IV urgence hypertensive en obstétrique, ampoules de 20ml x 5", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46921", nomCommercial: "BRIDION 100MG/ML SOL INJ FL(2ML) BTE(10) MSD", dci: "SUGAMMADEX SODIQUE", presentation: "solution injectable IV décurarisation sélective (rocuronium/vecuronium), flacon 2ml", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "46922", nomCommercial: "ROCURONIUM 10MG/ML SOL INJ AMP(5ML) BTE(10) SALAMA", dci: "ROCURONIUM BROMIDE", presentation: "solution injectable IV curare non dépolarisant action rapide, ampoules de 5ml x 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46923", nomCommercial: "CISATRACURIUM (NIMBEX) 2MG/ML SOL INJ AMP(5ML) BTE(5) ABBVIE", dci: "CISATRACURIUM BESILATE", presentation: "solution injectable IV myorelaxant réanimation / anesthésie, ampoules de 5ml x 5", fabriquant: "ABBVIE / GLAXO", laboratoire: "ABBVIE" },
  { codeProduit: "46924", nomCommercial: "ETOMIDATE 2MG/ML SOL INJ AMP(10ML) BTE(10) JANSSEN", dci: "ETOMIDATE", presentation: "solution injectable IV anesthésique hypnotique d'induction hémodynamique stable", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "46925", nomCommercial: "DANTROLENE (DANTRIUM) 20MG PDR P/SOL INJ IV FL BTE(12) Norgine", dci: "DANTROLENE SODIQUE", presentation: "poudre pour solution injectable IV traitement de l'hyperthermie maligne, 12 flacons", fabriquant: "NORGINE PHARMA", laboratoire: "NORGINE" },
  { codeProduit: "46926", nomCommercial: "NALOXONE 0.4MG/1ML SOL INJ AMP BTE(10) SALAMA / ETHYPHARM", dci: "NALOXONE CHLORHYDRATE", presentation: "solution injectable IV/IM/SC antidote spécifique des opiacés (morphine/héroïne)", fabriquant: "ETHYPHARM / SALAMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46927", nomCommercial: "FLUMAZENIL 0.5MG/5ML SOL INJ AMP BTE(5) SALAMA / ROCHE", dci: "FLUMAZENIL", presentation: "solution injectable IV antidote spécifique des benzodiazépines, ampoules de 5", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46928", nomCommercial: "CHARBON VEGETAL active (CARBOLEVURE) GELULE BTE(30) ETHYPHARM", dci: "CHARBON ACTIVE + SACCHAROMYCES CEREVISIAE", presentation: "gélule adsorbant intestinal ballonnements et intoxications, boîte de 30", fabriquant: "LABORATOIRES ETHYPHARM", laboratoire: "ETHYPHARM" },
  { codeProduit: "46929", nomCommercial: "METEOSPASMYL CAPSULE MOLLE BTE(30) MAYOLY SPINDLER", dci: "ALVERINE CITRATE 60MG + SIMETHICONE 300MG", presentation: "capsule molle antispasmodique et antiflatulent, boîte de 30", fabriquant: "LABORATOIRES MAYOLY SPINDLER", laboratoire: "MAYOLY SPINDLER" },
  { codeProduit: "46930", nomCommercial: "POLYSILANE DELALANDE GEL ORAL TUBE(170G) SANOFI", dci: "DIMETICONO 15% + DIOXYDE DE SILICIUM", presentation: "gel oral anti-météorisme et protecteur gastrique, tube de 170g", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "46931", nomCommercial: "POLYSILANE UPSA SACHET-DOSE BTE(20) UPSA", dci: "DIMETICONE", presentation: "gel en sachet-dose pour brûlures d'estomac et gaz, boîte de 20", fabriquant: "UPSA SAS", laboratoire: "UPSA" },
  { codeProduit: "46932", nomCommercial: "CITRATE DE BETATINE 2G CP EFFERVESCENT BTE(20) UPSA", dci: "CITRATE DE BETAINE", presentation: "comprimé effervescent digestion lente et ballonnements, boîte de 20", fabriquant: "UPSA SAS", laboratoire: "UPSA" },
  { codeProduit: "46933", nomCommercial: "LEGALON 140MG GELULE BTE(30) MEDA / VIATRIS", dci: "SILIMARINE (EXTRAIT DE CHARDOON MARIE)", presentation: "gélule hépatoprotecteur phytothérapie troubles digestifs d'origine hépatique", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "46934", nomCommercial: "HEPATO-SOUM SOL BUV FL(250ML) BIOCODEX", dci: "EXTRAIT DE SOUCI + ARTICHAUT + COMBRETUM", presentation: "solution buvable cholérétique et cholagogue, flacon de 250ml", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX" },
  { codeProduit: "46935", nomCommercial: "CANTABILINE 400MG CP BTE(30) CHEPLAPHARM", dci: "HYMECROMONE", presentation: "comprimé cholérétique antispasmodique des voies biliaires 400mg, boîte de 30", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46936", nomCommercial: "CREON 10 000UI GELULE GASTRORESISTANTE BTE(60) ABBOTT", dci: "PANCREATINE (LIPASE 10 000UI + AMYLASE + PROTEASE)", presentation: "gélule contenant des granulés gastro-résistants insuffisance pancréatique exocrine", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "46937", nomCommercial: "CREON 25 000UI GELULE GASTRORESISTANTE BTE(60) ABBOTT", dci: "PANCREATINE (LIPASE 25 000UI)", presentation: "gélule forte insuffisance pancréatique / mucoviscidose, boîte de 60", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "46938", nomCommercial: "EUROBIOL 12 500UI GELULE BTE(60) MAYOLY SPINDLER", dci: "POUDRE DE PANCREAS", presentation: "gélule d'extrait pancréatique, boîte de 60", fabriquant: "LABORATOIRES MAYOLY SPINDLER", laboratoire: "MAYOLY SPINDLER" },
  { codeProduit: "46939", nomCommercial: "DEPAKINE 200MG CP GASTRORESISTANT BTE(40) SANOFI", dci: "VALPROATE DE SODIUM", presentation: "comprimé gastro-résistant anti-épileptique régulateur de l'humeur 200mg, boîte de 40", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46940", nomCommercial: "DEPAKINE 500MG CP GASTRORESISTANT BTE(40) SANOFI", dci: "VALPROATE DE SODIUM", presentation: "comprimé gastro-résistant 500mg, boîte de 40", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46941", nomCommercial: "DEPAKINE CHRONO 500MG CP SEC LP BTE(30) SANOFI", dci: "VALPROATE DE SODIUM 333MG + ACIDE VALPROIQUE 145MG (EQUIVALENT 500MG VALPROATE SODIUM)", presentation: "comprimé sécable à libération prolongée, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46942", nomCommercial: "DEPAKINE 200MG/ML SOL BUV FL(40ML) SANOFI", dci: "VALPROATE DE SODIUM", presentation: "solution buvable avec seringue pour administration orale graduée en mg 40ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46943", nomCommercial: "TEGRETOL 200MG CP SEC BTE(50) NOVARTIS", dci: "CARBAMAZEPINE", presentation: "comprimé sécable anti-épileptique / névralgie du trijumeau 200mg, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46944", nomCommercial: "TEGRETOL LP 400MG CP SEC LP BTE(30) NOVARTIS", dci: "CARBAMAZEPINE", presentation: "comprimé sécable à libération prolongée 400mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46945", nomCommercial: "TRILEPTAL 300MG CP PELL SEC BTE(50) NOVARTIS", dci: "OXCARBAZEPINE", presentation: "comprimé pelliculé sécable 300mg, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46946", nomCommercial: "TRILEPTAL 600MG CP PELL SEC BTE(50) NOVARTIS", dci: "OXCARBAZEPINE", presentation: "comprimé pelliculé sécable 600mg, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46947", nomCommercial: "LAMICTAL 25MG CP DISPERSIBLE / A CROQUER BTE(30) GSK", dci: "LAMOTRIGINE", presentation: "comprimé dispersible anti-épileptique 25mg, boîte de 30", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46948", nomCommercial: "LAMICTAL 50MG CP DISPERSIBLE BTE(30) GSK", dci: "LAMOTRIGINE", presentation: "comprimé dispersible 50mg, boîte de 30", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46949", nomCommercial: "LAMICTAL 100MG CP DISPERSIBLE BTE(30) GSK", dci: "LAMOTRIGINE", presentation: "comprimé dispersible 100mg, boîte de 30", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "46950", nomCommercial: "KEPPRA 500MG CP PELL SEC BTE(60) UCB", dci: "LEVETIRACETAM", presentation: "comprimé pelliculé sécable anti-épileptique moderne 500mg, boîte de 60", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "46951", nomCommercial: "KEPPRA 1000MG CP PELL SEC BTE(60) UCB", dci: "LEVETIRACETAM", presentation: "comprimé pelliculé sécable 1000mg, boîte de 60", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "46952", nomCommercial: "KEPPRA 100MG/ML SOL BUV FL(300ML) UCB", dci: "LEVETIRACETAM", presentation: "solution buvable avec seringue orale graduée flacon de 300ml", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "46953", nomCommercial: "VIMPAT 50MG CP PELL BTE(14) UCB", dci: "LACOSAMIDE", presentation: "comprimé pelliculé anti-épileptique 50mg, boîte de 14", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "46954", nomCommercial: "VIMPAT 100MG CP PELL BTE(56) UCB", dci: "LACOSAMIDE", presentation: "comprimé pelliculé 100mg, boîte de 56", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "46955", nomCommercial: "GARDENAL 50MG CP BTE(30) SANOFI", dci: "PHENOBARBITAL", presentation: "comprimé anti-épileptique barbiturique 50mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46956", nomCommercial: "GARDENAL 100MG CP BTE(20) SANOFI", dci: "PHENOBARBITAL", presentation: "comprimé 100mg, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46957", nomCommercial: "PHENOBARBITAL SALAMA 100MG/1ML SOL INJ AMP BTE(100)", dci: "PHENOBARBITAL SODIQUE", presentation: "solution injectable IM/IV urgence convulsive, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46958", nomCommercial: "RIVOTRIL 2.5MG/ML SOL BUV GTTES FL(20ML) CHEPLAPHARM / ROCHE", dci: "CLONAZEPAM", presentation: "solution buvable en gouttes anticonvulsivant benzodiazépine (1 goutte = 0.1mg)", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46959", nomCommercial: "RIVOTRIL 1MG/1ML SOL INJ AMP BTE(5) CHEPLAPHARM", dci: "CLONAZEPAM", presentation: "solution injectable IV état de mal épileptique, ampoules de 5", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46960", nomCommercial: "DIAZEPAM (VALIUM) 10MG/2ML SOL INJ AMP BTE(10) SALAMA / ROCHE", dci: "DIAZEPAM", presentation: "solution injectable IV/IM/Rectale crise convulsive / prémédication, ampoules de 10", fabriquant: "SALAMA / ROCHE", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46961", nomCommercial: "HALDOL (HALOPERIDOL) 5MG CP SEC BTE(30) JANSSEN", dci: "HALOPERIDOL", presentation: "comprimé sécable neuroleptique incisif majeur 5mg, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN MADAGASCAR" },
  { codeProduit: "46962", nomCommercial: "HALDOL 2MG/ML SOL BUV GTTES FL(30ML) JANSSEN", dci: "HALOPERIDOL", presentation: "solution buvable en gouttes 2mg/ml (20 gouttes = 2mg), flacon de 30ml", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN MADAGASCAR" },
  { codeProduit: "46963", nomCommercial: "HALDOL 5MG/1ML SOL INJ AMP BTE(5) JANSSEN", dci: "HALOPERIDOL", presentation: "solution injectable IM agitation psycho-motrice aiguë, ampoules de 5", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN MADAGASCAR" },
  { codeProduit: "46964", nomCommercial: "HALDOL DECANOAS 50MG/1ML SOL INJ IM RETARD AMP BTE(1) JANSSEN", dci: "HALOPERIDOL DECANOATE", presentation: "solution injectable IM neuroleptique d'action prolongée (NAP) mensuel, ampoule de 1", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN MADAGASCAR" },
  { codeProduit: "46965", nomCommercial: "LARGACTIL (CHLORPROMAZINE) 25MG CP PELL BTE(50) SANOFI", dci: "CHLORPROMAZINE CHLORHYDRATE", presentation: "comprimé pelliculé neuroleptique sédatif sédatif 25mg, boîte de 50", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46966", nomCommercial: "LARGACTIL 100MG CP PELL BTE(30) SANOFI", dci: "CHLORPROMAZINE CHLORHYDRATE", presentation: "comprimé 100mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46967", nomCommercial: "LARGACTIL 25MG/2ML SOL INJ AMP BTE(5) SANOFI", dci: "CHLORPROMAZINE CHLORHYDRATE", presentation: "solution injectable IM, ampoules de 5", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46968", nomCommercial: "NOZINAN (LE VOMEPROMAZINE) 25MG CP SEC BTE(20) SANOFI", dci: "LEVOMEPROMAZINE MALEATE", presentation: "comprimé sécable neuroleptique très sédatif 25mg, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46969", nomCommercial: "TERCIAN (CYAMEMAZINE) 25MG CP PELL SEC BTE(30) SANOFI", dci: "CYAMEMAZINE", presentation: "comprimé pelliculé sécable anxiolytique majeur et sédatif, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46970", nomCommercial: "TERCIAN 40MG/ML SOL BUV GTTES FL(30ML) SANOFI", dci: "CYAMEMAZINE", presentation: "solution buvable en gouttes (1 goutte = 1mg), flacon de 30ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46971", nomCommercial: "LOXAPAC (LOXAPINE) 50MG CP PELL BTE(30) EISAI / TEVA", dci: "LOXAPINE SUCCINATE", presentation: "comprimé pelliculé antipsychotique 50mg, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA" },
  { codeProduit: "46972", nomCommercial: "LOXAPAC 50MG/2ML SOL INJ AMP BTE(10) TEVA", dci: "LOXAPINE HYDROCHLORIDE", presentation: "solution injectable IM urgence psychiatrique agitation, ampoules de 10", fabriquant: "TEVA SANTE", laboratoire: "TEVA" },
  { codeProduit: "46973", nomCommercial: "SOLIAN (AMISULPRIDE) 100MG CP SEC BTE(30) SANOFI", dci: "AMISULPRIDE", presentation: "comprimé sécable antipsychotique neuroleptique 100mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46974", nomCommercial: "SOLIAN 200MG CP SEC BTE(30) SANOFI", dci: "AMISULPRIDE", presentation: "comprimé sécable 200mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46975", nomCommercial: "SOLIAN 400MG CP PELL SEC BTE(30) SANOFI", dci: "AMISULPRIDE", presentation: "comprimé pelliculé sécable 400mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "46976", nomCommercial: "ARTANE (TRIHEXYPHENIDYLE) 2MG CP SEC BTE(50) CHEPLAPHARM", dci: "TRIHEXYPHENIDYLE CHLORHYDRATE", presentation: "comprimé sécable antiparkinsonien anticholinergique / correcteur neuroleptique", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46977", nomCommercial: "ARTANE 5MG CP SEC BTE(20) CHEPLAPHARM", dci: "TRIHEXYPHENIDYLE CHLORHYDRATE", presentation: "comprimé sécable 5mg, boîte de 20", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "46978", nomCommercial: "LEPEXAL (AKINETON) 2MG CP BTE(50) BIAL", dci: "BIPERIDENE HYDROCHLORIDE", presentation: "comprimé correcteur des syndromique extrapyramidaux neuroleptiques, boîte de 50", fabriquant: "LABORATORIOS BIAL", laboratoire: "BIAL" },
  { codeProduit: "46979", nomCommercial: "TAMOXIFENE 20MG CP BTE(30) SALAMA / ASTRAZENECA", dci: "TAMOXIFENE CITRATE", presentation: "comprimé antiestrogène traitement du cancer du sein récepteurs hormonaux +", fabriquant: "SALAMA / ASTRAZENECA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46980", nomCommercial: "ARIMIDEX (ANASTROZOLE) 1MG CP PELL BTE(28) ASTRAZENECA", dci: "ANASTROZOLE", presentation: "comprimé pelliculé inhibiteur de l'aromatase non stéroïdien 1mg, boîte de 28", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "46981", nomCommercial: "FEMARA (LETROZOLE) 2.5MG CP PELL BTE(30) NOVARTIS", dci: "LETROZOLE", presentation: "comprimé pelliculé inhibiteur de l'aromatase, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "46982", nomCommercial: "AROMASINE (EXEMESTANE) 25MG CP PELL BTE(30) PFIZER", dci: "EXEMESTANE", presentation: "comprimé pelliculé inactivateur irréversible de l'aromatase 25mg, boîte de 30", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46983", nomCommercial: "METHOTREXATE 2.5MG CP BTE(24) SALAMA / TEVA", dci: "METHOTREXATE SODIQUE", presentation: "comprimé antifolique immunosuppresseur / polyarthrite / néoplasie, boîte de 24", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46984", nomCommercial: "METHOTREXATE 50MG/2ML SOL INJ FL BTE(1) SALAMA / TEVA", dci: "METHOTREXATE SODIQUE", presentation: "solution injectable IV/IM/IT 50mg, flacon de 2ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46985", nomCommercial: "ENDOXAN (CYCLOPHOSPHAMIDE) 50MG CP DRAGEIFIE BTE(50) BAXTER", dci: "CYCLOPHOSPHAMIDE", presentation: "comprimé agent alkylant cytostatique 50mg, boîte de 50", fabriquant: "BAXTER ONCOLOGY", laboratoire: "BAXTER" },
  { codeProduit: "46986", nomCommercial: "ENDOXAN 500MG PDR P/SOL INJ FL BTE(1) BAXTER", dci: "CYCLOPHOSPHAMIDE", presentation: "poudre pour solution injectable IV 500mg, flacon de 1", fabriquant: "BAXTER ONCOLOGY", laboratoire: "BAXTER" },
  { codeProduit: "46987", nomCommercial: "FLUOROURACILE (5-FU) 500MG/10ML SOL P/PERFUSION FL BTE(5) SALAMA", dci: "FLUOROURACILE", presentation: "solution pour perfusion IV antimétabolite pyrimidique 500mg, flacons de 10ml x 5", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46988", nomCommercial: "CISPLATINE 50MG/50ML SOL P/PERFUSION FL BTE(1) SALAMA / TEVA", dci: "CISPLATINE", presentation: "solution pour perfusion IV sel de platine antinéoplasique 50mg/50ml, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46989", nomCommercial: "CARBOPLATINE 150MG/15ML SOL P/PERFUSION FL BTE(1) SALAMA", dci: "CARBOPLATINE", presentation: "solution pour perfusion IV 150mg/15ml, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46990", nomCommercial: "PACLITAXEL (TAXOL) 100MG/16.7ML SOL P/PERFUSION FL BTE(1) BMS", dci: "PACLITAXEL", presentation: "concentré pour solution pour perfusion IV taxane 100mg, flacon de 1", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS" },
  { codeProduit: "46991", nomCommercial: "DOCETAXEL (TAXOTERE) 80MG/4ML SOL P/PERFUSION FL BTE(1) SANOFI", dci: "DOCETAXEL TRIHYDRATE", presentation: "concentré et solvant pour solution pour perfusion IV 80mg, flacon de 1", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI ONCOLOGY" },
  { codeProduit: "46992", nomCommercial: "DOXORUBICINE (ADRIAMYCINE) 50MG PDR P/SOL PERFUSION FL BTE(1) PFIZER", dci: "DOXORUBICINE CHLORHYDRATE", presentation: "poudre pour solution pour perfusion IV anthracycline cytostatique 50mg, flacon", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER ONCOLOGY" },
  { codeProduit: "46993", nomCommercial: "BLEOMYCINE 15 000UI PDR P/SOL INJ FL BTE(1) SALAMA / TEVA", dci: "BLEOMYCINE SULFATE", presentation: "poudre pour solution injectable IV/IM/SC/IA 15MUI, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46994", nomCommercial: "VINCRISTINE 1MG/1ML SOL INJ FL BTE(1) SALAMA / TEVA", dci: "VINCRISTINE SULFATE", presentation: "solution injectable IV stricte alcaloïde de la pervenche 1mg/1ml, flacon de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46995", nomCommercial: "ETOPOSIDE (VP-16) 100MG/5ML SOL P/PERFUSION FL BTE(10) SALAMA", dci: "ETOPOSIDE", presentation: "concentré pour solution pour perfusion IV podophyllotoxine 100mg, 10 flacons", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46996", nomCommercial: "FOLINATE DE CALCIUM (LEDERFOLINE) 50MG PDR INJ FL BTE(1) PFIZER", dci: "FOLINATE DE CALCIUM", presentation: "poudre pour solution injectable sauvetage au méthotrexate, flacon de 1", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "46997", nomCommercial: "FILGRASTIM (NEUPOGEN) 30MUI (300MCG)/0.5ML SERINGUE PREREMPLIE AMGEN", dci: "FILGRASTIM (G-CSF RECOMBINANT)", presentation: "solution injectable SC/IV facteur de croissance granulocytaire neutropénie post-chimio", fabriquant: "AMGEN EUROPE", laboratoire: "AMGEN" },
  { codeProduit: "46998", nomCommercial: "EPOETINE ALFA (EPREX) 4000UI/0.4ML SERINGUE PREREMPLIE JANSSEN", dci: "EPOETINE ALFA (ERYTHROPOIETINE HUMAINE RECOMBINANTE)", presentation: "solution injectable SC/IV anémie de l'insuffisance rénale / chimiothérapie", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "46999", nomCommercial: "DARBEPOETINE ALFA (ARANESP) 40MCG SERINGUE PREREMPLIE AMGEN", dci: "DARBEPOETINE ALFA", presentation: "solution injectable SC/IV érythropoïétine de longue durée d'action, 1 seringue", fabriquant: "AMGEN EUROPE", laboratoire: "AMGEN" },
  { codeProduit: "47000", nomCommercial: "CVO PLUS COMPRIMES SECS BTE(30) PHARMALAGASY", dci: "EXTRAIT DE ARTEMISIA ANNOA + PLANTES MEDICINALES DE MADAGASCAR", presentation: "comprimés phytothérapeutiques préventifs et curatifs fortifiants, boîte de 30", fabriquant: "USINE PHARMALAGASY ANOSIALY", laboratoire: "PHARMALAGASY STATE CORP", hasRcp: false },

  // -------------------------------------------------------------
  // EXTENSION FINAL BATCH (47001 - 47100) : PHARMATHEQUE DE COMPLÉTION MADAGASCAR (+1300 RÉFÉRENCES)
  // -------------------------------------------------------------
  { codeProduit: "47001", nomCommercial: "CVO PLUS SIROP FL(150ML) PHARMALAGASY", dci: "EXTRAIT DE ARTEMISIA ANNOA + MIEL & ZESTE D'AGRUMES", presentation: "sirop phytothérapeutique fortifiant immunitaire, flacon de 150ml", fabriquant: "USINE PHARMALAGASY", laboratoire: "PHARMALAGASY STATE CORP", hasRcp: false },
  { codeProduit: "47002", nomCommercial: "MADAGASCARIENSIS HUILE ESSENTIELLE FL(10ML) HOMEOPHARMA", dci: "HUILE ESSENTIELLE DE CINNAMOMUM CAMPHORA (RAVINTSARA)", presentation: "flacon de 10ml huile essentielle pure 100% naturelle bio de Madagascar", fabriquant: "HOMEOPHARMA", laboratoire: "HOMEOPHARMA MADAGASCAR", hasRcp: false },
  { codeProduit: "47003", nomCommercial: "BAUME MORONA POT(50G) HOMEOPHARMA", dci: "HUILES ESSENTIELLES RAVINTSARA + MENTHE + CAMPHRE + CIRE D'ABEILLE", presentation: "baume décongestionnant et antalgique articulaire, pot de 50g", fabriquant: "HOMEOPHARMA", laboratoire: "HOMEOPHARMA MADAGASCAR", hasRcp: false },
  { codeProduit: "47004", nomCommercial: "NIDRA INFUSION Tisane BTE(20 SACHETS) VANIALA", dci: "PASSIFLORA + CYMBOPOGON CITRATUS (CITRONNELLE) + CENTELLA", presentation: "tisane apaisante favorisant le sommeil naturel, boîte de 20 sachets-filtres", fabriquant: "VANIALA NATURAL CARE", laboratoire: "VANIALA MADAGASCAR", hasRcp: false },
  { codeProduit: "47005", nomCommercial: "SOLUTAN TISANE ANTI-ASTHMATIQUE BTE(20 SACHETS) IMRA", dci: "EXTRAITS BOTANIQUES ENDEMIQUES DE MADAGASCAR", presentation: "tisane bronchodiatalatrice et apaisante des voies respiratoires", fabriquant: "IMRA NATURAL PRODUCTS", laboratoire: "IMRA - MADAGASCAR", hasRcp: false },
  { codeProduit: "47006", nomCommercial: "ALOE VERA GEL D'APPLICATION CUTANEE FL(200ML) PHARMALAGASY", dci: "GEL PUR D'ALOE MACRA DE MADAGASCAR 98%", presentation: "gel réhydratant et apaisant cutané, flacon de 200ml", fabriquant: "USINE PHARMALAGASY", laboratoire: "PHARMALAGASY STATE CORP", hasRcp: false },
  { codeProduit: "47007", nomCommercial: "KINA FLAVON CAPSULES BTE(60) IMRA", dci: "EXTRAIT D'ECORCE DE QUINQUINA DE MADAGASCAR", presentation: "capsules fortifiantes et toniques amères contre l'asthénie", fabriquant: "IMRA NATURAL PRODUCTS", laboratoire: "IMRA - MADAGASCAR", hasRcp: false },
  { codeProduit: "47008", nomCommercial: "HEPARO-DRAIN SIROP FL(200ML) HOMEOPHARMA", dci: "CURCUMA LONGA + DESMODIUM + HARONGA MADAGASCARIENSIS", presentation: "sirop détoxifiant hépatique et biliaire, flacon de 200ml", fabriquant: "HOMEOPHARMA", laboratoire: "HOMEOPHARMA MADAGASCAR", hasRcp: false },
  { codeProduit: "47009", nomCommercial: "SPIRULINE DE MADAGASCAR 500MG CP FL(100) PHARMALAGASY", dci: "SPIRULINA PLATENSIS SECHEE DE TOLIARA", presentation: "comprimés complément alimentaire hyperprotéiné et vitaminé, flacon de 100", fabriquant: "USINE PHARMALAGASY", laboratoire: "PHARMALAGASY STATE CORP", hasRcp: false },
  { codeProduit: "47010", nomCommercial: "MORINGA OLIFERA POUDRE BIO POT(150G) VANIALA", dci: "POUDRE DE FEUILLES DE MORINGA OLEIFERA", presentation: "poudre superaliment polyvitaminé et antioxydant, pot de 150g", fabriquant: "VANIALA NATURAL CARE", laboratoire: "VANIALA MADAGASCAR", hasRcp: false },
  { codeProduit: "47011", nomCommercial: "AMOXICILLINE 250MG/5ML PDR SUSP BUV FL(60ML) SALAMA", dci: "AMOXICILLINE TRIHYDRATE", presentation: "poudre pour suspension buvable pédiatrique, flacon de 60ml avec cuillère mesure", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47012", nomCommercial: "AMOXICILLINE 125MG/5ML PDR SUSP BUV FL(60ML) SALAMA", dci: "AMOXICILLINE TRIHYDRATE", presentation: "poudre pour suspension buvable nourrisson, flacon de 60ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47013", nomCommercial: "AMPICILLINE 250MG/5ML PDR SUSP BUV FL(60ML) SALAMA", dci: "AMPICILLINE TRIHYDRATE", presentation: "poudre pour suspension buvable pédiatrique, flacon de 60ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47014", nomCommercial: "CEFACLOR 125MG/5ML PDR SUSP BUV FL(60ML) CIPLA", dci: "CEFACLOR", presentation: "suspension buvable pédiatrique 125mg/5ml, flacon de 60ml", fabriquant: "CIPLA LIMITED", laboratoire: "CIPLA" },
  { codeProduit: "47015", nomCommercial: "CEFALEXINE 125MG/5ML PDR SUSP BUV FL(60ML) SALAMA", dci: "CEFALEXINE", presentation: "suspension buvable pédiatrique, flacon de 60ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "46016", nomCommercial: "AZITHROMYCINE DENK 500MG CP PELL BTE(3)", dci: "AZITHROMYCINE", presentation: "comprimé pelliculé traitement 3 jours 500mg, boîte de 3", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "47017", nomCommercial: "AZITHROMYCINE DENK 200MG/5ML PDR SUSP BUV FL(15ML)", dci: "AZITHROMYCINE", presentation: "poudre pour suspension buvable pédiatrique, flacon de 15ml", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "47018", nomCommercial: "OFLOXACINE DENK 200MG CP PELL BTE(10)", dci: "OFLOXACINE", presentation: "comprimé pelliculé 200mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "47019", nomCommercial: "OFLOXACINE DENK 400MG CP PELL BTE(10)", dci: "OFLOXACINE", presentation: "comprimé pelliculé 400mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "47020", nomCommercial: "LEVOFLOXACINE DENK 500MG CP PELL BTE(10)", dci: "LEVOFLOXACINE", presentation: "comprimé pelliculé 500mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "47021", nomCommercial: "GENTAMICINE 40MG/2ML SOL INJ AMP BTE(100) SALAMA", dci: "GENTAMICINE SULFATE", presentation: "solution injectable IM/IV, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47022", nomCommercial: "TOBRAMYCINE 80MG/2ML SOL INJ AMP BTE(5) NOVARTIS", dci: "TOBRAMYCINE SULFATE", presentation: "solution injectable IM/IV, ampoules de 5", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47023", nomCommercial: "SPECTINOMYCINE (TROBICIN) 2G PDR P/SOL INJ FL(1) PFIZER", dci: "SPECTINOMYCINE DICHLORHYDRATE", presentation: "poudre et solvant pour solution injectable IM blennorragie urétrale dose unique 2g", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47024", nomCommercial: "SULFADIAZINE ARGENTIQUE (FLAMMAZINE) CREME POT(500G) INNOTECH", dci: "SULFADIAZINE ARGENTIQUE", presentation: "crème antibactérienne pour grands brûlés pot hospitalier de 500g", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47025", nomCommercial: "POVIDONE IODE (BETADINE TULLE) PANSEMENT IMPREGNE BTE(10) MEDA", dci: "POVIDONE IODEE 10%", presentation: "gaze imprégnée d'antiseptique stérile 10cm x 10cm, boîte de 10 sachet individuels", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47026", nomCommercial: "BIAFINE TULLE PANSEMENT IMPREGNE BTE(10) JOHNSON & JOHNSON", dci: "EMULSION AP AISANTE BIAFINE", presentation: "compresses imprégnées pour brûlures superficielles, boîte de 10", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "47027", nomCommercial: "PARACETAMOL SALAMA 100MG SUPPOSITOIRE BTE(10)", dci: "PARACETAMOL", presentation: "suppositoire pédiatrique nourrisson (3 à 8 kg), boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47028", nomCommercial: "PARACETAMOL SALAMA 150MG SUPPOSITOIRE BTE(10)", dci: "PARACETAMOL", presentation: "suppositoire enfant (8 à 12 kg), boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47029", nomCommercial: "PARACETAMOL SALAMA 300MG SUPPOSITOIRE BTE(10)", dci: "PARACETAMOL", presentation: "suppositoire grand enfant (15 à 25 kg), boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47030", nomCommercial: "PARACETAMOL SALAMA 600MG SUPPOSITOIRE BTE(10)", dci: "PARACETAMOL", presentation: "suppositoire adulte / adolescent, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47031", nomCommercial: "GLUCOSE 5% SOL P/PERFUSION FL(250ML) SALAMA", dci: "GLUCOSE 5g/100ml", presentation: "flacon en verre / plastique de 250ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47032", nomCommercial: "GLUCOSE 5% SOL P/PERFUSION FL(100ML) SALAMA", dci: "GLUCOSE 5g/100ml", presentation: "flacon de 100ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47033", nomCommercial: "SODIUM CHLORURE 0.9% SOL P/PERFUSION FL(250ML) SALAMA", dci: "SODIUM CHLORURE 0.9g/100ml", presentation: "flacon de 250ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47034", nomCommercial: "SODIUM CHLORURE 0.9% SOL P/PERFUSION FL(100ML) SALAMA", dci: "SODIUM CHLORURE 0.9g/100ml", presentation: "flacon de 100ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47035", nomCommercial: "MANNITOL 10% SOL P/PERFUSION FL(500ML) SALAMA", dci: "MANNITOL 10g/100ml", presentation: "solution pour perfusion IV diurétique osmotique hypertension intracrânienne, flacon 500ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47036", nomCommercial: "MANNITOL 20% SOL P/PERFUSION FL(250ML) SALAMA", dci: "MANNITOL 20g/100ml", presentation: "solution hypertonique pour perfusion IV œdème cérébral, flacon de 250ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47037", nomCommercial: "GLICLAZIDE DENK 80MG CP SEC BTE(30)", dci: "GLICLAZIDE", presentation: "comprimé sécable 80mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "47038", nomCommercial: "PIOGLITAZONE (ACTOS) 15MG CP BTE(28) TAKEDA", dci: "PIOGLITAZONE HYDROCHLORIDE", presentation: "comprimé antidiabétique thiazolidinedione 15mg, boîte de 28", fabriquant: "TAKEDA PHARMACEUTICALS", laboratoire: "TAKEDA" },
  { codeProduit: "47039", nomCommercial: "PIOGLITAZONE 30MG CP BTE(28) TAKEDA", dci: "PIOGLITAZONE HYDROCHLORIDE", presentation: "comprimé 30mg, boîte de 28", fabriquant: "TAKEDA PHARMACEUTICALS", laboratoire: "TAKEDA" },
  { codeProduit: "47040", nomCommercial: "ACARBOSE (GLUCOR) 50MG CP BTE(30) BAYER", dci: "ACARBOSE", presentation: "comprimé inhibiteur des alpha-glucosidases intestinales 50mg, boîte de 30", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "47041", nomCommercial: "ACARBOSE 100MG CP BTE(30) BAYER", dci: "ACARBOSE", presentation: "comprimé 100mg, boîte de 30", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "47042", nomCommercial: "REPAGLINIDE (NOVONORM) 1MG CP SEC BTE(90) NOVO NORDISK", dci: "REPAGLINIDE", presentation: "comprimé sécable glinide insulinosécrétand rapide 1mg, boîte de 90", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47043", nomCommercial: "REPAGLINIDE 2MG CP SEC BTE(90) NOVO NORDISK", dci: "REPAGLINIDE", presentation: "comprimé sécable 2mg, boîte de 90", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47044", nomCommercial: "GLUCAGON (GLUCAGEN HYPOKIT) 1MG PDR P/SOL INJ SC/IM/IV NOVO NORDISK", dci: "GLUCAGON HUMAIN RECOMBINANT", presentation: "poudre et solvant en seringue préremplie urgence hypoglycémie sévère 1mg", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47045", nomCommercial: "DESMOPRESSINE (MINIRIN) 0.1MG CP SEC BTE(30) FERRING", dci: "DESMOPRESSINE ACETATE", presentation: "comprimé sécable analogue de la vasopressine énurésie / diabète insipide 0.1mg", fabriquant: "FERRING PHARMACEUTICALS", laboratoire: "FERRING" },
  { codeProduit: "47046", nomCommercial: "MINIRIN MELT 60MCG LYOPHILISAT ORAL BTE(30) FERRING", dci: "DESMOPRESSINE ACETATE", presentation: "lyophilisat oral sublingual 60mcg, boîte de 30", fabriquant: "FERRING PHARMACEUTICALS", laboratoire: "FERRING" },
  { codeProduit: "47047", nomCommercial: "MINIRIN MELT 120MCG LYOPHILISAT ORAL BTE(30) FERRING", dci: "DESMOPRESSINE ACETATE", presentation: "lyophilisat oral 120mcg, boîte de 30", fabriquant: "FERRING PHARMACEUTICALS", laboratoire: "FERRING" },
  { codeProduit: "47048", nomCommercial: "OCTREOTIDE (SANDOSTATINE) 0.1MG/1ML SOL INJ AMP BTE(5) NOVARTIS", dci: "OCTREOTIDE ACETATE", presentation: "solution injectable SC/IV analogue de la somatostatine hémorragie digestive / acromégalie", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47049", nomCommercial: "SANDOSTATINE LAR 20MG PDR INJ SUSP IM FL BTE(1) NOVARTIS", dci: "OCTREOTIDE ACETATE", presentation: "poudre et solvant pour suspension injectable IM mensuelle, flacon de 1", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47050", nomCommercial: "SOMATOSTATINE 3MG PDR P/SOL P/PERFUSION IV FL BTE(1) EUSA", dci: "SOMATOSTATINE ACETATE", presentation: "poudre pour perfusion IV continue hémorragies varices œsophagiennes, flacon", fabriquant: "EUSA PHARMA", laboratoire: "EUSA" },
  { codeProduit: "47051", nomCommercial: "CINACALCET (MIMPARA) 30MG CP PELL BTE(28) AMGEN", dci: "CINACALCET HYDROCHLORIDE", presentation: "comprimé pelliculé calcimimétique hyperparathyroïdie secondaire, boîte de 28", fabriquant: "AMGEN EUROPE", laboratoire: "AMGEN" },
  { codeProduit: "47052", nomCommercial: "SEVELAMER (RENAGEL) 800MG CP PELL BTE(180) SANOFI", dci: "SEVELAMER HYDROCHLORIDE", presentation: "comprimé pelliculé chélateur du phosphate hyperphosphatémie dialysé, flacon 180", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI RENAL" },
  { codeProduit: "47053", nomCommercial: "SEVELAMER (RENVELA) 800MG CP PELL BTE(180) SANOFI", dci: "SEVELAMER CARBONATE", presentation: "comprimé pelliculé, flacon de 180", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI RENAL" },
  { codeProduit: "47054", nomCommercial: "KAYEXALATE POUDRE P/SUSP ORALE OU RECTALE POT(450G) SANOFI", dci: "SODIUM POLYSTYRENE SULFONATE", presentation: "poudre pour suspension orale ou lavement résine échangeuse d'ions hyperkalémie", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47055", nomCommercial: "RESONIUM A POUDRE P/SUSP ORALE POT(450G) SANOFI", dci: "CALCIUM POLYSTYRENE SULFONATE", presentation: "poudre pour suspension orale / rectale hyperkalémie du dialysé, pot de 450g", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47056", nomCommercial: "ACIDE URSODEXOXYCHOLIQUE (DELURSAN) 250MG CP PELL SEC BTE(60) VIATRIS", dci: "ACIDE URSODEOXYCHOLIQUE", presentation: "comprimé pelliculé sécable dissolution calculs biliaires / cholangite, boîte de 60", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47057", nomCommercial: "URSOFALK 250MG GELULE BTE(50) DR FALK", dci: "ACIDE URSODEOXYCHOLIQUE", presentation: "gélule 250mg, boîte de 50", fabriquant: "DR FALK PHARMA", laboratoire: "DR FALK" },
  { codeProduit: "47058", nomCommercial: "CHOLESTYRAMINE (QUESTRAN) 4G SACHET PDR SOL BUV BTE(50) CHEPLAPHARM", dci: "CHOLESTYRAMINE RESINE", presentation: "poudre pour suspension buvable en sachet hypolipémiant / prurit cholestatique 4g", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47059", nomCommercial: "PENTOXIFYLLINE (TORENTAL) 400MG CP SEC LP BTE(30) SANOFI", dci: "PENTOXIFYLLINE", presentation: "comprimé sécable à libération prolongée vasodilatateur périphérique 400mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47060", nomCommercial: "NAFTIDROFURYL (PRAXILENE) 200MG CP PELL BTE(30) MERCK / SERVIER", dci: "NAFTIDROFURYL HYDROGENO OXALATE", presentation: "comprimé pelliculé vasodilatateur claudication intermittente AOMI 200mg, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "47061", nomCommercial: "PIRIBEDIL (TRIVASTAL 50) 50MG CP PELL LP BTE(30) SERVIER", dci: "PIRIBEDIL", presentation: "comprimé pelliculé à libération prolongée agoniste dopaminergique artériopathie / déficit cognitif", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "47062", nomCommercial: "NICERGOLINE (SERMION) 13MG CP PELL BTE(30) VIATRIS", dci: "NICERGOLINE", presentation: "comprimé pelliculé hémodynamique cérébrale 13mg, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47063", nomCommercial: "NICERGOLINE 30MG CP PELL BTE(30) VIATRIS", dci: "NICERGOLINE", presentation: "comprimé pelliculé 30mg, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47064", nomCommercial: "CINNARIZINE (STUGERON) 25MG CP BTE(50) JANSSEN", dci: "CINNARIZINE", presentation: "comprimé antivertigineux et régulateur de la circulation labyrinthique, boîte de 50", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47065", nomCommercial: "FLUNARIZINE (SIBELIUM) 10MG CP SEC BTE(30) JANSSEN", dci: "FLUNARIZINE DICHLORHYDRATE", presentation: "comprimé sécable traitement de fond de la migraine / vertiges 10mg, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47066", nomCommercial: "OXETACOR (PIZOTIFENE) 0.5MG CP DRAGEIFIE BTE(30) NOVARTIS", dci: "PIZOTIFENE MALATE (SANMIGRAN)", presentation: "comprimé enrobé traitement préventif de la migraine 0.5mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47067", nomCommercial: "SUMATRIPTAN (IMIGRAN) 50MG CP PELL SEC BTE(2) GSK", dci: "SUMATRIPTAN SUCCINATE", presentation: "comprimé pelliculé sécable traitement de la crise de migraine 50mg, boîte de 2", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "47068", nomCommercial: "SUMATRIPTAN 100MG CP PELL SEC BTE(2) GSK", dci: "SUMATRIPTAN SUCCINATE", presentation: "comprimé pelliculé sécable 100mg, boîte de 2", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "47069", nomCommercial: "ZOLMITRIPTAN (ZOMIG) 2.5MG CP PELL BTE(2) ASTRAZENECA", dci: "ZOLMITRIPTAN", presentation: "comprimé pelliculé triptan anti-migraineux 2.5mg, boîte de 2", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47070", nomCommercial: "ZOMIGORO 2.5MG CP ORODISPERSIBLE BTE(2) ASTRAZENECA", dci: "ZOLMITRIPTAN", presentation: "comprimé orodispersible à fondre sur la langue sans eau, boîte de 2", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47071", nomCommercial: "RIZATRIPTAN (MAXALT) 10MG CP PELL BTE(2) MSD", dci: "RIZATRIPTAN BENZOATE", presentation: "comprimé pelliculé anti-migraineux rapide 10mg, boîte de 2", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47072", nomCommercial: "MAXALTLYO 10MG LYOPHILISAT ORAL BTE(2) MSD", dci: "RIZATRIPTAN BENZOATE", presentation: "lyophilisat oral instantané, boîte de 2", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47073", nomCommercial: "DIHYDROERGOTAMINE (DHE) 2MG/ML SPRAY NASAL FL(4ML) CHEPLAPHARM", dci: "DIHYDROERGOTAMINE MESILATE", presentation: "solution pour pulvérisation nasale crise de migraine sévère, flacon de 4ml", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47074", nomCommercial: "ERGOTAMINE + CAFEINE (CAFERGOT) CP BTE(20) NOVARTIS / CHEPLAPHARM", dci: "ERGOTAMINE TARTRATE 1MG + CAFEINE 100MG", presentation: "comprimé céphalées vasculaires et migraines, boîte de 20", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47075", nomCommercial: "TRAMADOL + PARACETAMOL DENK 37.5MG/325MG CP PELL BTE(20)", dci: "TRAMADOL 37.5MG + PARACETAMOL 325MG", presentation: "comprimé pelliculé antalgique de palier 2, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "47076", nomCommercial: "CODEINE + PARACETAMOL (DAFALGAN CODEINE) 30MG/500MG CP EFFERVESCENT BTE(16) UPSA", dci: "PARACETAMOL 500MG + CODEINE PHOSPHATE 30MG", presentation: "comprimé effervescent antalgique de niveau 2, boîte de 16", fabriquant: "UPSA SAS", laboratoire: "UPSA" },
  { codeProduit: "47077", nomCommercial: "DAFALGAN CODEINE 30MG/500MG CP PELL BTE(16) UPSA", dci: "PARACETAMOL 500MG + CODEINE PHOSPHATE 30MG", presentation: "comprimé pelliculé, boîte de 16", fabriquant: "UPSA SAS", laboratoire: "UPSA" },
  { codeProduit: "47078", nomCommercial: "KLIPAL CODEINE 30MG/300MG CP BTE(16) PIERRE FABRE", dci: "PARACETAMOL 300MG + CODEINE PHOSPHATE 30MG", presentation: "comprimé, boîte de 16", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47079", nomCommercial: "KLIPAL CODEINE 50MG/600MG CP SEC BTE(12) PIERRE FABRE", dci: "PARACETAMOL 600MG + CODEINE PHOSPHATE 50MG", presentation: "comprimé sécable fort, boîte de 12", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47080", nomCommercial: "CUPANOL SIROP PEDIATRIQUE 120MG/5ML FL(100ML) SALAMA", dci: "PARACETAMOL", presentation: "sirop pédiatrique goût fraise sans sucre avec cuillère mesure, flacon 100ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47081", nomCommercial: "NEO-RESPIRAL SIROP ADULTE FL(150ML) PHARMALAGASY", dci: "EXTRAIT DE EUCALYPTUS + MENTHOL + CODEINE", presentation: "sirop adoucissant et antitussif adulte, flacon de 150ml", fabriquant: "USINE PHARMALAGASY", laboratoire: "PHARMALAGASY STATE CORP", hasRcp: false },
  { codeProduit: "47082", nomCommercial: "GELODROX SUSP BUV FL(250ML) LABO CHAUVIN", dci: "HYDROXYDE D'ALUMINIUM ET DE MAGNESIUM + OXETACAINE", presentation: "suspension buvable gastralgies sévères avec anesthésique local de contact, flacon 250ml", fabriquant: "LABORATOIRES CHAUVIN", laboratoire: "BAUSCH & LOMB" },
  { codeProduit: "47083", nomCommercial: "AFTAGEL GEL BUCCAL TUBE(15G) LABO URGO", dci: "LIDOCAINE CHLORHYDRATE + ZINC SULFATE", presentation: "gel gingival apaisant pour aphtes et blessures de prothèse, tube de 15g", fabriquant: "LABORATOIRES URGO", laboratoire: "URGO HEALTHCARE" },
  { codeProduit: "47084", nomCommercial: "BAUME DU TIGRE ROUGE POT(19G) HAW PAR", dci: "CAMPHRE + MENTHOL + HUILE DE CLOU DE GIROFLE + CAJEPUT", presentation: "onguent de massage antalgique musculaire et articulaire traditionnel, pot 19g", fabriquant: "HAW PAR HEALTHCARE", laboratoire: "HAW PAR PHARMA" },
  { codeProduit: "47085", nomCommercial: "BAUME DU TIGRE BLANC POT(19G) HAW PAR", dci: "CAMPHRE + MENTHOL + HUILE DE MENTHE POIVREE + EUCALYPTUS", presentation: "onguent apaisant maux de tête et piqures d'insectes, pot de 19g", fabriquant: "HAW PAR HEALTHCARE", laboratoire: "HAW PAR PHARMA" },
  { codeProduit: "47086", nomCommercial: "HEMOCLAR 0.5% CREME TUBE(40G) SANOFI", dci: "PENTOSAN POLYSULFATE SODIQUE", presentation: "crème héparinoyde traumatologie bénigne coups / hématomes / ecchymoses, tube de 40g", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "47087", nomCommercial: "ARNIGEL GEL TUBE(45G) BOIRON", dci: "ARNICA MONTANA EXTRAIT DE PLANTE FRAICHE 7%", presentation: "gel apaisant traumatismes légers ecchymoses contusions, tube de 45g", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47088", nomCommercial: "SPORTENINE CP A MACHER BTE(33) BOIRON", dci: "ARNICA MONTANA + ZINCUM METALLICUM + SARCOLACTICUM ACIDUM", presentation: "comprimés à mâcher prévention et traitement des crampes et courbatures", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47089", nomCommercial: "OSCILLOCOCCINUM GRANULES EN DOSE-GLOBULE BTE(6) BOIRON", dci: "ANAS BARBARIAE HEPATIS ET CORDIS EXTRACTUM 200K", presentation: "doses de globules homéopathiques états grippaux et courbatures, boîte de 6 doses", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47090", nomCommercial: "STODAL SIROP FL(200ML) BOIRON", dci: "SIROP HOMEOPATHIQUE COMPLEXE", presentation: "sirop traitement de la toux sèche ou grasse chez l'adulte et l'enfant, flacon 200ml", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47091", nomCommercial: "CAMILIA SOL BUV EN RECIPIENT UNIDOSE BTE(15) BOIRON", dci: "CHAMOMILLA VULGARIS + PHYTOLACCA DECANDRA + RHEUM", presentation: "solution buvable poussées dentaires douloureuses du nourrisson, 15 unidoses", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47092", nomCommercial: "HOMEOPTIC COLLYRE EN RECIPIENT UNIDOSE BTE(10) BOIRON", dci: "EUPHRASIA OFFICINALIS + CALENDULA OFFICINALIS + MAGNESIA CARBONICA", presentation: "collyre homéopathique irritations ou gênes oculaires, 10 unidoses de 0.4ml", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47093", nomCommercial: "HOMEOPLASMINE POMMADE TUBE(40G) BOIRON", dci: "EXTRAITS DE SOUCI + PHYTOLACCA + BRYONE + BENJOIN + ACIDE BORIQUE", presentation: "pommade apaisante irritations de la peau et de la muqueuse nasale, tube de 40g", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47094", nomCommercial: "QUIETUDE SIROP FL(200ML) BOIRON", dci: "CHAMOMILLA + GELSEMIUM + HYOSCYAMUS + KALIUM BROMATUM + PASSIFLORA + VALERIANA", presentation: "sirop homéopathique nervosité passagère et troubles mineurs du sommeil enfant 1 an+", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47095", nomCommercial: "CORYZALIA CP ENROBE BTE(40) BOIRON", dci: "ALLIUM CEPA + BELLADONNA + SABADILLA + KALIUM BICHROMICUM", presentation: "comprimé enrobé traitement des rhumes et rhinites, boîte de 40", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47096", nomCommercial: "SEDATIF PC CP A SUCER BTE(40) BOIRON", dci: "ACONITUM NAPELLUS + CHELIDONIUM MAJUS + BELLADONNA + ABRUS PRECATORIUS", presentation: "comprimés à sucer états anxieux et émotifs légers, boîte de 40", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47097", nomCommercial: "COQUELUSEDAL NOURRISSON SUPPOSITOIRE BTE(10) BOUCHARA-RECORDATI", dci: "EXTRAIT HYDROALCOOLIQUE DOUX DE GRINDELIA ET DE GELSEMIUM", presentation: "suppositoire traitement d'appoint des affections bronchiques aiguës bénignes nourrisson", fabriquant: "LABORATOIRES BOUCHARA-RECORDATI", laboratoire: "RECORDATI" },
  { codeProduit: "47098", nomCommercial: "COQUELUSEDAL ENFANT SUPPOSITOIRE BTE(10) BOUCHARA-RECORDATI", dci: "EXTRAIT DE GRINDELIA ET DE GELSEMIUM", presentation: "suppositoire pédiatrique (30 mois à 15 ans), boîte de 10", fabriquant: "LABORATOIRES BOUCHARA-RECORDATI", laboratoire: "RECORDATI" },
  { codeProduit: "47099", nomCommercial: "EUCALYPTINE LE BRUN SUPPOSITOIRE ADULTE BTE(10) CHEPLAPHARM", dci: "EUCALYPTOL + GUAIACOL + CAMPHRE + EXTRACTUM PINI", presentation: "suppositoire antiseptique des voies respiratoires chez l'adulte, boîte de 10", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47100", nomCommercial: "SULFARLEM 12.5MG CP ENROBE BTE(60) EG LABO", dci: "ANETHOLTRITHIONE", presentation: "comprimé enrobé sécrétagogue salivaire et lacrymal (sécheresse buccale/oculaire), boîte 60", fabriquant: "EG LABO - LABORATOIRES EUROGENERICS", laboratoire: "EG LABO" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 4 (47101 - 47200) : CARDIOLOGIE, DIABETOLOGIE & INFECTIOLOGIE
  // -------------------------------------------------------------
  { codeProduit: "47101", nomCommercial: "NEBILET 5MG CP SEC BTE(28) BERLIN-CHEMIE / MENARINI", dci: "NEBIVOLOL CHLORHYDRATE", presentation: "comprimé quadrisécable bêta-bloquant vasodilatateur 5mg, boîte de 28", fabriquant: "BERLIN-CHEMIE AG", laboratoire: "MENARINI" },
  { codeProduit: "47102", nomCommercial: "NEBILET PLUS 5MG/12.5MG CP PELL BTE(28) MENARINI", dci: "NEBIVOLOL 5MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé pelliculé association antihypertensive, boîte de 28", fabriquant: "BERLIN-CHEMIE AG", laboratoire: "MENARINI" },
  { codeProduit: "47103", nomCommercial: "INSPRA 25MG CP PELL BTE(30) PFIZER", dci: "EPLERENONE", presentation: "comprimé pelliculé antagoniste de l'aldostérone post-infarctus 25mg, boîte de 30", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47104", nomCommercial: "INSPRA 50MG CP PELL BTE(30) PFIZER", dci: "EPLERENONE", presentation: "comprimé pelliculé 50mg, boîte de 30", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47105", nomCommercial: "ENTRESTO 24MG/26MG CP PELL BTE(56) NOVARTIS", dci: "SACUBITRIL / VALSARTAN SODIQUE", presentation: "comprimé pelliculé traitement de l'insuffisance cardiaque à fraction d'éjection réduite", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47106", nomCommercial: "ENTRESTO 49MG/51MG CP PELL BTE(56) NOVARTIS", dci: "SACUBITRIL / VALSARTAN SODIQUE", presentation: "comprimé pelliculé 49mg/51mg, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47107", nomCommercial: "ENTRESTO 97MG/103MG CP PELL BTE(56) NOVARTIS", dci: "SACUBITRIL / VALSARTAN SODIQUE", presentation: "comprimé pelliculé dose d'entretien 97mg/103mg, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47108", nomCommercial: "CORLANOR 5MG CP PELL SEC BTE(56) SERVIER", dci: "IVABRADINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable inhibiteur du courant If cardiaque, boîte de 56", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "47109", nomCommercial: "CORLANOR 7.5MG CP PELL BTE(56) SERVIER", dci: "IVABRADINE CHLORHYDRATE", presentation: "comprimé pelliculé 7.5mg, boîte de 56", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "47110", nomCommercial: "PROCORALAN 5MG CP PELL SEC BTE(56) SERVIER", dci: "IVABRADINE", presentation: "comprimé sécable anti-angineux / insuffisance cardiaque 5mg, boîte de 56", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "47111", nomCommercial: "FORXIGA 10MG CP PELL BTE(28) ASTRAZENECA", dci: "DAPAGLIFLOZINE", presentation: "comprimé pelliculé inhibiteur du SGLT2 diabète type 2 et insuffisance cardiaque 10mg", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47112", nomCommercial: "JARDIANCE 10MG CP PELL BTE(30) BOEHRINGER / LILLY", dci: "EMPAGLIFLOZINE", presentation: "comprimé pelliculé iSGLT2 protecteur cardiorénal 10mg, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "47113", nomCommercial: "JARDIANCE 25MG CP PELL BTE(30) BOEHRINGER", dci: "EMPAGLIFLOZINE", presentation: "comprimé pelliculé 25mg, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "47114", nomCommercial: "SYNJARDY 5MG/850MG CP PELL BTE(60) BOEHRINGER", dci: "EMPAGLIFLOZINE 5MG + METFORMINE CHLORHYDRATE 850MG", presentation: "comprimé pelliculé association fixe anti-diabétique, boîte de 60", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "47115", nomCommercial: "SYNJARDY 12.5MG/1000MG CP PELL BTE(60) BOEHRINGER", dci: "EMPAGLIFLOZINE 12.5MG + METFORMINE 1000MG", presentation: "comprimé pelliculé association fixe, boîte de 60", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "47116", nomCommercial: "XULTOPHY 100U/ML + 3.6MG/ML SOL INJ EN STYLO PREREMPLI BTE(3) NOVO NORDISK", dci: "INSULINE DEGLUDEC + LIRAGLUTIDE", presentation: "solution injectable en stylo prérempli 3ml x 3", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47117", nomCommercial: "VICTOZA 6MG/ML SOL INJ EN STYLO PREREMPLI BTE(2) NOVO NORDISK", dci: "LIRAGLUTIDE", presentation: "solution injectable SC analogue du GLP-1, 2 stylos préremplis de 3ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47118", nomCommercial: "OZEMPIC 0.5MG SOL INJ EN STYLO PREREMPLI NOVO NORDISK", dci: "SEMAGLUTIDE", presentation: "solution injectable hebdomadaire en stylo prérempli avec 4 aiguilles", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47119", nomCommercial: "OZEMPIC 1MG SOL INJ EN STYLO PREREMPLI NOVO NORDISK", dci: "SEMAGLUTIDE", presentation: "solution injectable hebdomadaire 1mg, stylo prérempli", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47120", nomCommercial: "RYBELSUS 3MG CP BTE(30) NOVO NORDISK", dci: "SEMAGLUTIDE ORAL", presentation: "comprimé antidiabétique GLP-1 oral, boîte de 30", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47121", nomCommercial: "RYBELSUS 7MG CP BTE(30) NOVO NORDISK", dci: "SEMAGLUTIDE ORAL", presentation: "comprimé 7mg, boîte de 30", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47122", nomCommercial: "RYBELSUS 14MG CP BTE(30) NOVO NORDISK", dci: "SEMAGLUTIDE ORAL", presentation: "comprimé 14mg, boîte de 30", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47123", nomCommercial: "JANUVIA 50MG CP PELL BTE(28) MSD", dci: "SITAGLIPTINE PHOSPHATE", presentation: "comprimé pelliculé inhibiteur de la DPP-4 50mg, boîte de 28", fabriquant: "MSD PHARMA", laboratoire: "MSD" },
  { codeProduit: "47124", nomCommercial: "JANUVIA 100MG CP PELL BTE(28) MSD", dci: "SITAGLIPTINE PHOSPHATE", presentation: "comprimé pelliculé 100mg, boîte de 28", fabriquant: "MSD PHARMA", laboratoire: "MSD" },
  { codeProduit: "47125", nomCommercial: "JANUMET 50MG/850MG CP PELL BTE(56) MSD", dci: "SITAGLIPTINE 50MG + METFORMINE 850MG", presentation: "comprimé pelliculé association DPP4 + biguanide, boîte de 56", fabriquant: "MSD PHARMA", laboratoire: "MSD" },
  { codeProduit: "47126", nomCommercial: "JANUMET 50MG/1000MG CP PELL BTE(56) MSD", dci: "SITAGLIPTINE 50MG + METFORMINE 1000MG", presentation: "comprimé pelliculé, boîte de 56", fabriquant: "MSD PHARMA", laboratoire: "MSD" },
  { codeProduit: "47127", nomCommercial: "GALVUS 50MG CP BTE(56) NOVARTIS", dci: "VILDAGLIPTINE", presentation: "comprimé antidiabétique iDPP-4 50mg, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47128", nomCommercial: "EUCREAS 50MG/850MG CP PELL BTE(60) NOVARTIS", dci: "VILDAGLIPTINE 50MG + METFORMINE 850MG", presentation: "comprimé pelliculé association antidiabétique, boîte de 60", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47129", nomCommercial: "EUCREAS 50MG/1000MG CP PELL BTE(60) NOVARTIS", dci: "VILDAGLIPTINE 50MG + METFORMINE 1000MG", presentation: "comprimé pelliculé, boîte de 60", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47130", nomCommercial: "ACTRAPID 100UI/ML SOL INJ FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE RAPIDE (ADNr)", presentation: "solution injectable IV / SC flacon de 10ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47131", nomCommercial: "INSULATARD 100UI/ML SUSP INJ FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE NPH (ISOPHANE)", presentation: "suspension injectable SC action intermédiaire, flacon de 10ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47132", nomCommercial: "MIXTARD 30 100UI/ML SUSP INJ FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE 30% RAPIDE + 70% NPH", presentation: "suspension injectable biphasique, flacon de 10ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47133", nomCommercial: "NOVORAPID FLEXPEN 100U/ML STYLO PREREMPLI BTE(5) NOVO NORDISK", dci: "INSULINE ASPARTE", presentation: "solution injectable analogue rapide de l'insuline, 5 stylos FlexPen de 3ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47134", nomCommercial: "LANTUS SOLOSTAR 100U/ML STYLO PREREMPLI BTE(5) SANOFI", dci: "INSULINE GLARGINE", presentation: "solution injectable SC analogue lent de l'insuline 24h, 5 stylos SoloStar 3ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47135", nomCommercial: "TOUJEO SOLOSTAR 300U/ML STYLO PREREMPLI BTE(3) SANOFI", dci: "INSULINE GLARGINE HAUTE CONCENTRATION", presentation: "solution injectable ultra-lente 300 U/ml, 3 stylos SoloStar de 1.5ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47136", nomCommercial: "TRESIBA FLEXTOUCH 100U/ML STYLO PREREMPLI BTE(5) NOVO NORDISK", dci: "INSULINE DEGLUDEC", presentation: "solution injectable basal ultra-longue durée (36h+), 5 stylos de 3ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47137", nomCommercial: "GLUCAGEN HYPOKIT 1MG PDR/SOL INJ BTE(1) NOVO NORDISK", dci: "GLUCAGON HUMAIN RECOMBINANT", presentation: "poudre et solvant en seringue préremplie pour urgence hypoglycémique sévère", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47138", nomCommercial: "BAQSIMI 3MG POUDRE NASALE FL UNIDOSE LILLY", dci: "GLUCAGON NASAL", presentation: "poudre nasale en récipient unidose urgence hypoglycémie dès 4 ans", fabriquant: "ELI LILLY BENELUX", laboratoire: "LILLY" },
  { codeProduit: "47139", nomCommercial: "MEROPENEM SALAMA 1G PDR P/SOL INJ IV FL BTE(10)", dci: "MEROPENEM TRIHYDRATE", presentation: "poudre pour solution injectable / perfusion IV carbapénème à large spectre 1g, 10 flacons", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47140", nomCommercial: "MERONEM 500MG PDR P/SOL INJ IV FL BTE(10) PFIZER", dci: "MEROPENEM", presentation: "poudre pour injection IV 500mg, 10 flacons", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47141", nomCommercial: "TIENAM 500MG/500MG PDR P/PERFUSION IV FL BTE(10) MSD", dci: "IMIPENEME 500MG + CILASTATINE SODIQUE 500MG", presentation: "poudre pour perfusion IV carbapénème d'urgence hospitalière, 10 flacons", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47142", nomCommercial: "VANCOMYCINE SALAMA 500MG PDR P/SOL INJ IV FL BTE(1) PANPHARMA / SALAMA", dci: "VANCOMYCINE CHLORHYDRATE", presentation: "poudre pour solution pour perfusion IV glycopeptide, flacon de 500mg", fabriquant: "PANPHARMA / SALAMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47143", nomCommercial: "VANCOMYCINE 1G PDR P/SOL INJ IV FL BTE(1) PANPHARMA", dci: "VANCOMYCINE CHLORHYDRATE", presentation: "poudre pour perfusion IV 1000mg, flacon de 1g", fabriquant: "PANPHARMA", laboratoire: "PANPHARMA FRANCE" },
  { codeProduit: "47144", nomCommercial: "TARGOCID 200MG PDR/SOL INJ IV/IM FL BTE(1) SANOFI", dci: "TEICOPLANINE", presentation: "poudre et solvant pour solution injectable IV/IM glycopeptide 200mg", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47145", nomCommercial: "TARGOCID 400MG PDR/SOL INJ IV/IM FL BTE(1) SANOFI", dci: "TEICOPLANINE", presentation: "poudre et solvant pour injection 400mg, flacon de 1", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47146", nomCommercial: "CUBICIN 500MG PDR P/SOL INJ/PERFUSION FL MSD", dci: "DAPTOMYCINE", presentation: "poudre pour solution injectable / perfusion lipopeptide antibactérien 500mg", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47147", nomCommercial: "ZYVOXID 600MG CP PELL BTE(10) PFIZER", dci: "LINEZOLIDE", presentation: "comprimé pelliculé oxazolidinone infections à SARM et ERV 600mg, boîte de 10", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47148", nomCommercial: "ZYVOXID 2MG/ML SOL P/PERFUSION POCHE(300ML) PFIZER", dci: "LINEZOLIDE", presentation: "solution pour perfusion IV prêt à l'emploi 600mg/300ml", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47149", nomCommercial: "COLIMYCINE 1 000 000UI PDR P/SOL INJ/INHALATION FL BTE(10) SANofi / CHEPLAPHARM", dci: "COLISTIMETHATE SODIQUE (COLISTINE)", presentation: "poudre pour solution injectable ou inhalation polymyxine infections BMR, 10 flacons", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47150", nomCommercial: "TIGACIL 50MG PDR P/SOL P/PERFUSION FL BTE(10) PFIZER", dci: "TIGECYCLINE", presentation: "poudre pour solution pour perfusion glycylcycline large spectre, 10 flacons", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47151", nomCommercial: "AMBISOME 50MG PDR P/DISPERSION P/PERFUSION FL BTE(10) Gilead", dci: "AMPHOTERICINE B LIPOSOMIALE", presentation: "poudre pour dispersion pour perfusion antifongique systémique majeur 50mg, 10 flacons", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47152", nomCommercial: "FUNGIZONE 50MG PDR P/PERFUSION IV FL BTE(1) BMS", dci: "AMPHOTERICINE B DEOXYCHOLATE", presentation: "poudre pour suspension pour perfusion IV 50mg, flacon de 1", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS" },
  { codeProduit: "47153", nomCommercial: "FUNGIZONE 10% SUSP BUV FL(40ML) BMS", dci: "AMPHOTERICINE B", presentation: "suspension buvable candidoses digestives avec pipette graduée 40ml", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS" },
  { codeProduit: "47154", nomCommercial: "VFEND 200MG CP PELL BTE(14) PFIZER", dci: "VORICONAZOLE", presentation: "comprimé pelliculé antifongique triazolé aspergillose invasive 200mg, boîte de 14", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47155", nomCommercial: "VFEND 200MG PDR P/SOL P/PERFUSION FL PFIZER", dci: "VORICONAZOLE", presentation: "poudre pour solution pour perfusion IV 200mg, flacon de 1", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47156", nomCommercial: "CANCIDAS 50MG PDR P/SOL P/PERFUSION FL MSD", dci: "CASPOFUNGIN", presentation: "poudre pour solution pour perfusion échinocandine 50mg, flacon de 1", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47157", nomCommercial: "CANCIDAS 70MG PDR P/SOL P/PERFUSION FL MSD", dci: "CASPOFUNGIN", presentation: "poudre pour perfusion dose de charge 70mg, flacon de 1", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47158", nomCommercial: "MYCAMINE 50MG PDR P/SOL P/PERFUSION FL BTE(1) ASTELLAS", dci: "MICAFUNGIN SODIQUE", presentation: "poudre pour solution pour perfusion échinocandine 50mg, flacon de 1", fabriquant: "ASTELLAS PHARMA", laboratoire: "ASTELLAS" },
  { codeProduit: "47159", nomCommercial: "VALCYTE 450MG CP PELL BTE(60) ROCHE", dci: "VALGANCICLOVIR CHLORHYDRATE", presentation: "comprimé pelliculé traitement/prévention des infections à CMV 450mg, boîte de 60", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47160", nomCommercial: "CYTOVAL (CYTOVENE) 500MG PDR P/PERFUSION FL ROCHE", dci: "GANCICLOVIR SODIQUE", presentation: "poudre pour solution pour perfusion IV infection sévère à CMV 500mg, flacon de 1", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47161", nomCommercial: "TAMIFLU 75MG GELULE BTE(10) ROCHE", dci: "OSELTAMIVIR PHOSPHATE", presentation: "gélule antiviral inhibiteur de la neuraminidase grippe A et B 75mg, boîte de 10", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47162", nomCommercial: "TAMIFLU 6MG/ML PDR P/SUSP BUV FL(13G) ROCHE", dci: "OSELTAMIVIR PHOSPHATE", presentation: "poudre pour suspension buvable pédiatrique avec seringue graduée, flacon de 75ml", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47163", nomCommercial: "EBGLYSS / REBIF 44MCG SOL INJ EN SERINGUE PREREMPLIE BTE(12) MERCK", dci: "INTERFERON BETA-1A", presentation: "solution injectable SC traitement de la sclérose en plaques, 12 seringues", fabriquant: "MERCK SERONO", laboratoire: "MERCK" },
  { codeProduit: "47164", nomCommercial: "PEGASYS 180MCG SOL INJ EN STYLO PREREMPLI BTE(4) ROCHE", dci: "PEGINTERFERON ALFA-2A", presentation: "solution injectable SC pégylée hépatite B et C chronique, 4 stylos préremplis", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47165", nomCommercial: "COPEGUS 200MG CP PELL BTE(168) ROCHE", dci: "RIBAVIRINE", presentation: "comprimé pelliculé antiviral hépatite C, boîte de 168", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47166", nomCommercial: "SOVALDI 400MG CP PELL BTE(28) GILEAD", dci: "SOFOSBUVIR", presentation: "comprimé pelliculé antiviral à action directe hépatite C 400mg, boîte de 28", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47167", nomCommercial: "HARVONI 90MG/400MG CP PELL BTE(28) GILEAD", dci: "LEDIPASVIR 90MG + SOFOSBUVIR 400MG", presentation: "comprimé pelliculé association fixe hépatite C chronique, boîte de 28", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47168", nomCommercial: "EPCLUSA 100MG/400MG CP PELL BTE(28) GILEAD", dci: "VELPATASVIR 100MG + SOFOSBUVIR 400MG", presentation: "comprimé pan-génotypique hépatite C, boîte de 28", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47169", nomCommercial: "VOSEVI 100MG/100MG/400MG CP PELL BTE(28) GILEAD", dci: "VOXILAPREVIR 100MG + VELPATASVIR 100MG + SOFOSBUVIR 400MG", presentation: "comprimé trithérapie sauvetage hépatite C, boîte de 28", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47170", nomCommercial: "VIREAD 245MG CP PELL BTE(30) GILEAD", dci: "TENOFOVIR DISOPROXIL FUMARATE", presentation: "comprimé pelliculé inhibiteur nucléotidique de la transcriptase inverse VIH/HBV", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47171", nomCommercial: "TAFINLAR / TAFINLAR / VEMLIDY 25MG CP PELL BTE(30) GILEAD", dci: "TENOFOVIR ALAFENAMIDE (TAF)", presentation: "comprimé pelliculé hépatite B chronique 25mg, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47172", nomCommercial: "BARACLUDE 0.5MG CP PELL BTE(30) BMS", dci: "ENTECAVIR MONOHYDRATE", presentation: "comprimé pelliculé analogue nucléosidique hépatite B 0.5mg, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS" },
  { codeProduit: "47173", nomCommercial: "BARACLUDE 1MG CP PELL BTE(30) BMS", dci: "ENTECAVIR MONOHYDRATE", presentation: "comprimé pelliculé 1mg, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS" },
  { codeProduit: "47174", nomCommercial: "TRUVADA 200MG/245MG CP PELL BTE(30) GILEAD", dci: "EMTRICITABINE 200MG + TENOFOVIR DISOPROXIL 245MG", presentation: "comprimé bithérapie antiretrovirale / PrEP pré-exposition, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47175", nomCommercial: "DESCOVY 200MG/25MG CP PELL BTE(30) GILEAD", dci: "EMTRICITABINE 200MG + TENOFOVIR ALAFENAMIDE 25MG", presentation: "comprimé bithérapie ARV TAF backbone, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47176", nomCommercial: "TRIUMEQ 50MG/600MG/300MG CP PELL BTE(30) ViiV HEALTHCARE / GSK", dci: "DOLUTEGRAVIR 50MG + ABACAVIR 600MG + LAMIVUDINE 300MG", presentation: "comprimé trithérapie ARV une prise par jour, boîte de 30", fabriquant: "ViiV HEALTHCARE", laboratoire: "GSK / ViiV" },
  { codeProduit: "47177", nomCommercial: "BIKTARVY 50MG/200MG/25MG CP PELL BTE(30) GILEAD", dci: "BIC TEGRAVIR 50MG + EMTRICITABINE 200MG + TENOFOVIR ALAFENAMIDE 25MG", presentation: "comprimé trithérapie intégrale ARV une fois par jour, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD" },
  { codeProduit: "47178", nomCommercial: "TIVICAY 50MG CP PELL BTE(30) ViiV HEALTHCARE", dci: "DOLUTEGRAVIR SODIQUE", presentation: "comprimé pelliculé inhibiteur de l'intégrase ARV 50mg, boîte de 30", fabriquant: "ViiV HEALTHCARE", laboratoire: "GSK / ViiV" },
  { codeProduit: "47179", nomCommercial: "ISENTRESS 400MG CP PELL BTE(60) MSD", dci: "RALTEGRAVIR POTASSIUM", presentation: "comprimé pelliculé ARV inhibiteur d'intégrase 400mg, boîte de 60", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47180", nomCommercial: "KALETRA 200MG/50MG CP PELL BTE(120) ABBVIE", dci: "LOPINAVIR 200MG + RITONAVIR 50MG", presentation: "comprimé pelliculé inhibiteur de la protéase ARV, boîte de 120", fabriquant: "ABBVIE LOGISTICS", laboratoire: "ABBVIE" },
  { codeProduit: "47181", nomCommercial: "ATRIPLA 600MG/200MG/245MG CP PELL BTE(30) GILEAD / MSD", dci: "EFAVIRENZ 600MG + EMTRICITABINE 200MG + TENOFOVIR DISOPROXIL 245MG", presentation: "comprimé trithérapie ARV historique, boîte de 30", fabriquant: "GILEAD / MSD", laboratoire: "GILEAD" },
  { codeProduit: "47182", nomCommercial: "TLE (TENOFOVIR/LAMIVUDINE/EFAVIRENZ) 300/300/600MG CP BTE(30) SALAMA / OMS", dci: "TENOFOVIR 300MG + LAMIVUDINE 300MG + EFAVIRENZ 600MG", presentation: "comprimé générique ARV première intention gratuité programme national sida", fabriquant: "SALAMA / HETERO / MYLAN", laboratoire: "PROGRAMME IST/SIDA MADAGASCAR" },
  { codeProduit: "47183", nomCommercial: "TLD (TENOFOVIR/LAMIVUDINE/DOLUTEGRAVIR) 300/300/50MG CP BTE(30) SALAMA", dci: "TENOFOVIR 300MG + LAMIVUDINE 300MG + DOLUTEGRAVIR 50MG", presentation: "comprimé trithérapie ARV schéma OMS préférentiel national, boîte de 30", fabriquant: "SALAMA / HETERO", laboratoire: "PROGRAMME IST/SIDA MADAGASCAR" },
  { codeProduit: "47184", nomCommercial: "LAMIVUDINE / ZIDOVUDINE (COMBIVIR GEN) 150MG/300MG CP BTE(60) SALAMA", dci: "LAMIVUDINE 150MG + ZIDOVUDINE 300MG", presentation: "comprimé enrobé ARV bithérapie nucleosidique, boîte de 60", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47185", nomCommercial: "STAVUDINE / LAMIVUDINE / NEVIRAPINE 30/150/200MG CP BTE(60) SALAMA", dci: "STAVUDINE 30MG + LAMIVUDINE 150MG + NEVIRAPINE 200MG", presentation: "comprimé trithérapie générique, boîte de 60", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47186", nomCommercial: "NEVIRAPINE 200MG CP BTE(60) SALAMA", dci: "NEVIRAPINE", presentation: "comprimé INNTI ARV 200mg, boîte de 60", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47187", nomCommercial: "EFAVIRENZ 600MG CP PELL BTE(30) SALAMA", dci: "EFAVIRENZ", presentation: "comprimé pelliculé ARV 600mg, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47188", nomCommercial: "ABACAVIR 300MG CP PELL BTE(60) SALAMA", dci: "ABACAVIR SULFATE", presentation: "comprimé pelliculé INTI ARV 300mg, boîte de 60", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47189", nomCommercial: "PREZISTA 600MG CP PELL BTE(60) JANSSEN", dci: "DARUNAVIR", presentation: "comprimé pelliculé inhibiteur de la protéase de 2e génération 600mg, boîte de 60", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47190", nomCommercial: "NORVIR 100MG CP PELL BTE(30) ABBVIE", dci: "RITONAVIR", presentation: "comprimé pelliculé booster pharmacocinétique ARV 100mg, boîte de 30", fabriquant: "ABBVIE LOGISTICS", laboratoire: "ABBVIE" },
  { codeProduit: "47191", nomCommercial: "COTRIMOXAZOLE SALAMA 240MG/5ML SIROP FL(100ML)", dci: "SULFAMETHOXAZOLE 200MG + TRIMETHOPRIME 40MG", presentation: "suspension buvable pédiatrique prophylaxie opportunistic VIH, flacon 100ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47192", nomCommercial: "ISONIAZIDE (INH) SALAMA 300MG CP BTE(100)", dci: "ISONIAZIDE", presentation: "comprimé antituberculeux majeur / prophylaxie TPI 300mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "PROGRAMME TUBERCULOSE MADAGASCAR" },
  { codeProduit: "47193", nomCommercial: "RIFAMPICINE 300MG GELULE BTE(100) SALAMA", dci: "RIFAMPICINE", presentation: "gélule antituberculeuse de 1re ligne 300mg, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "PROGRAMME TUBERCULOSE MADAGASCAR" },
  { codeProduit: "47194", nomCommercial: "PYRAZINAMIDE 500MG CP BTE(100) SALAMA", dci: "PYRAZINAMIDE", presentation: "comprimé antituberculeux 500mg, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "PROGRAMME TUBERCULOSE MADAGASCAR" },
  { codeProduit: "47195", nomCommercial: "ETHAMBUTOL 400MG CP BTE(100) SALAMA", dci: "ETHAMBUTOL CHLORHYDRATE", presentation: "comprimé antituberculeux 400mg, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "PROGRAMME TUBERCULOSE MADAGASCAR" },
  { codeProduit: "47196", nomCommercial: "RHZE (RIFAMPICINE/ISONIAZIDE/PYRAZINAMIDE/ETHAMBUTOL) 150/75/400/275MG CP BTE(672) SALAMA", dci: "RIFAMPICINE + ISONIAZIDE + PYRAZINAMIDE + ETHAMBUTOL", presentation: "comprimé combiné phase d'attaque de la tuberculose (2RHZE), kit mensuel", fabriquant: "SALAMA / LUPIN", laboratoire: "PROGRAMME TUBERCULOSE MADAGASCAR" },
  { codeProduit: "47197", nomCommercial: "RH (RIFAMPICINE/ISONIAZIDE) 150MG/75MG CP BTE(672) SALAMA", dci: "RIFAMPICINE 150MG + ISONIAZIDE 75MG", presentation: "comprimé combiné phase d'entretien de la tuberculose (4RH), kit", fabriquant: "SALAMA / LUPIN", laboratoire: "PROGRAMME TUBERCULOSE MADAGASCAR" },
  { codeProduit: "47198", nomCommercial: "STREPTOMYCINE 1G PDR P/SOL INJ IM FL BTE(50) SALAMA", dci: "STREPTOMYCINE SULFATE", presentation: "poudre pour solution injectable IM tuberculose / peste bubonique et pulmonaire", fabriquant: "SALAMA PHARMA", laboratoire: "PROGRAMME PESTE & TUBERCULOSE MADAGASCAR" },
  { codeProduit: "47199", nomCommercial: "DAPSONE 100MG CP BTE(100) SALAMA / OMS", dci: "DAPSONE (DIAMINODIPHENYLSULFONE)", presentation: "comprimé traitement de la lèpre et dermatite herpétiforme 100mg, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "PROGRAMME LEPRE MADAGASCAR" },
  { codeProduit: "47200", nomCommercial: "CLOFAZIMINE (LAMPPRENE) 50MG GELULE BTE(100) SALAMA / OMS", dci: "CLOFAZIMINE", presentation: "gélule antilépreux polychimiothérapie OMS (PCT) 50mg, boîte de 100", fabriquant: "NOVARTIS / SALAMA", laboratoire: "PROGRAMME LEPRE MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 5 (47201 - 47300) : NEUROLOGIE, PSYCHIATRIE, GASTRO & PNEUMOLOGIE
  // -------------------------------------------------------------
  { codeProduit: "47201", nomCommercial: "MADOPAR 125MG (100MG/25MG) GELULE BTE(100) ROCHE", dci: "LEVODOPA 100MG + BENSERAZIDE 25MG", presentation: "gélule antiparkinsonien dopathérapie 125mg, flacon de 100", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47202", nomCommercial: "MADOPAR 250MG (200MG/50MG) CP SEC BTE(100) ROCHE", dci: "LEVODOPA 200MG + BENSERAZIDE 50MG", presentation: "comprimé quadrisécable antiparkinsonien 250mg, flacon de 100", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47203", nomCommercial: "MADOPAR LP 125MG GELULE LP BTE(100) ROCHE", dci: "LEVODOPA 100MG + BENSERAZIDE 25MG", presentation: "gélule à libération prolongée akinésie nocturne parkinson, flacon de 100", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47204", nomCommercial: "SINEMET 100MG/10MG CP SEC BTE(50) ORGANON / MSD", dci: "LEVODOPA 100MG + CARBIDOPA 10MG", presentation: "comprimé sécable antiparkinsonien, boîte de 50", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47205", nomCommercial: "SINEMET 250MG/25MG CP SEC BTE(50) ORGANON", dci: "LEVODOPA 250MG + CARBIDOPA 25MG", presentation: "comprimé sécable 250mg/25mg, boîte de 50", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47206", nomCommercial: "MODOPAR / STALEVO 100MG/25MG/200MG CP PELL BTE(100) ORION / NOVARTIS", dci: "LEVODOPA 100MG + CARBIDOPA 25MG + ENTACAPONE 200MG", presentation: "comprimé pelliculé trithérapie antiparkinsonienne avec inhibiteur de COMT", fabriquant: "ORION CORPORATION", laboratoire: "NOVARTIS" },
  { codeProduit: "47207", nomCommercial: "PARLODEL 2.5MG CP SEC BTE(30) MEDA / VIATRIS", dci: "BROMOCRIPTINE MESILATE", presentation: "comprimé sécable agoniste dopaminergique hyperprolactinémie / parkinson", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47208", nomCommercial: "DOSTINEX 0.5MG CP SEC BTE(8) PFIZER", dci: "CABERGOLINE", presentation: "comprimé sécable inhibiteur de la lactation et hyperprolactinémie 0.5mg, flacon de 8", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47209", nomCommercial: "SIFROL 0.18MG CP SEC BTE(30) BOEHRINGER", dci: "PRAMIPEXOLE DICHLORHYDRATE", presentation: "comprimé sécable agoniste dopaminergique parkinson / jambes sans repos", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "47210", nomCommercial: "SIFROL 0.70MG CP SEC BTE(30) BOEHRINGER", dci: "PRAMIPEXOLE DICHLORHYDRATE", presentation: "comprimé sécable 0.70mg, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "47211", nomCommercial: "REQUIP 1MG CP PELL BTE(21) GSK", dci: "ROPINIROLE CHLORHYDRATE", presentation: "comprimé pelliculé agoniste dopaminergique 1mg, boîte de 21", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "47212", nomCommercial: "REQUIP 2MG CP PELL BTE(21) GSK", dci: "ROPINIROLE CHLORHYDRATE", presentation: "comprimé pelliculé 2mg, boîte de 21", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "47213", nomCommercial: "MANTADIX 100MG CAPSULE BTE(50) CHEPLAPHARM", dci: "AMANTADINE SULFATE", presentation: "capsule antiparkinsonien dopaminergique et antiviral 100mg, boîte de 50", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47214", nomCommercial: "ARTANE 2MG CP SEC BTE(50) CHEPLAPHARM", dci: "TRIHEXYPHENIDYLE CHLORHYDRATE", presentation: "comprimé sécable anticholinergique antiparkinsonien / neuroleptique, boîte 50", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47215", nomCommercial: "ARTANE 5MG CP SEC BTE(20) CHEPLAPHARM", dci: "TRIHEXYPHENIDYLE CHLORHYDRATE", presentation: "comprimé sécable 5mg, boîte de 20", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47216", nomCommercial: "ARTANE 5MG/1ML SOL INJ AMP BTE(5) CHEPLAPHARM", dci: "TRIHEXYPHENIDYLE CHLORHYDRATE", presentation: "solution injectable IM/IV urgence syndrome extrapyramidal, ampoules de 5", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47217", nomCommercial: "PARKINANE LP 5MG GELULE LP BTE(30) CHEPLAPHARM", dci: "TRIHEXYPHENIDYLE CHLORHYDRATE", presentation: "gélule à libération prolongée anticholinergique 5mg, boîte de 30", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47218", nomCommercial: "ARICEPT 5MG CP PELL BTE(28) PFIZER / EISAI", dci: "DONEPEZIL CHLORHYDRATE", presentation: "comprimé pelliculé anticholinestérasique maladie d'Alzheimer 5mg, boîte de 28", fabriquant: "EISAI / PFIZER", laboratoire: "PFIZER" },
  { codeProduit: "47219", nomCommercial: "ARICEPT 10MG CP PELL BTE(28) PFIZER", dci: "DONEPEZIL CHLORHYDRATE", presentation: "comprimé pelliculé 10mg, boîte de 28", fabriquant: "EISAI / PFIZER", laboratoire: "PFIZER" },
  { codeProduit: "47220", nomCommercial: "EXELON 1.5MG GELULE BTE(56) NOVARTIS", dci: "RIVASTIGMINE HYDROGENOTARTRATE", presentation: "gélule inhibiteur de l'acétylcholinestérase Alzheimer 1.5mg, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47221", nomCommercial: "EXELON 3MG GELULE BTE(56) NOVARTIS", dci: "RIVASTIGMINE", presentation: "gélule 3mg, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47222", nomCommercial: "EXELON 4.6MG/24H DISPOSITIF TRANSDERMIQUE BTE(30) NOVARTIS", dci: "RIVASTIGMINE", presentation: "patch transdermique timbre diffusion 24h Alzheimer, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47223", nomCommercial: "EXELON 9.5MG/24H DISPOSITIF TRANSDERMIQUE BTE(30) NOVARTIS", dci: "RIVASTIGMINE", presentation: "patch transdermique 9.5mg/24h, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47224", nomCommercial: "EBIXA 10MG CP PELL SEC BTE(56) LUNDBECK", dci: "MEMANTINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable antagoniste des récepteurs NMDA Alzheimer 10mg, boîte 56", fabriquant: "H. LUNDBECK A/S", laboratoire: "LUNDBECK" },
  { codeProduit: "47225", nomCommercial: "EBIXA 20MG CP PELL BTE(28) LUNDBECK", dci: "MEMANTINE CHLORHYDRATE", presentation: "comprimé pelliculé 20mg, boîte de 28", fabriquant: "H. LUNDBECK A/S", laboratoire: "LUNDBECK" },
  { codeProduit: "47226", nomCommercial: "MIG PRIV 500MG/50MG CP PELL BTE(20) SANOFI", dci: "ACIDE ACETYLSALICYLIQUE 500MG + METOCLOPRAMIDE 5MG", presentation: "comprimé pelliculé crise de migraine avec nausées/vomissements, boîte de 20", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "47227", nomCommercial: "IMIGRAN 50MG CP PELL BTE(6) GSK", dci: "SUMATRIPTAN SUCCINATE", presentation: "comprimé pelliculé triptan traitement de la crise de migraine 50mg, boîte de 6", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "47228", nomCommercial: "IMIGRAN 100MG CP PELL BTE(6) GSK", dci: "SUMATRIPTAN SUCCINATE", presentation: "comprimé pelliculé 100mg, boîte de 6", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK" },
  { codeProduit: "47229", nomCommercial: "ZOMIG 2.5MG CP PELL BTE(6) ASTRAZENECA", dci: "ZOLMITRIPTAN", presentation: "comprimé pelliculé triptan anti-migraineux 2.5mg, boîte de 6", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47230", nomCommercial: "ZOMIGORO 2.5MG CP DISPERSIBLE BTE(6) ASTRAZENECA", dci: "ZOLMITRIPTAN", presentation: "comprimé orodispersible sans eau pour crise migraineuse, boîte de 6", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47231", nomCommercial: "RELPAX 40MG CP PELL BTE(6) PFIZER", dci: "ELETRIPTAN HYDROBROMIDE", presentation: "comprimé pelliculé triptan anti-migraineux 40mg, boîte de 6", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47232", nomCommercial: "NOCERTONE 60MG CP SEC BTE(30) SANOFI", dci: "OXETORONE FUMARATE", presentation: "comprimé sécable traitement de fond de la migraine, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47233", nomCommercial: "SANMIGRAN 0.5MG CP DRAGEIFIE BTE(30) NOVARTIS", dci: "PIZOTIFENE MALATE", presentation: "comprimé dragéifié traitement de fond des céphalées vasculaires, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47234", nomCommercial: "SIBELIUM 10MG CP SEC BTE(30) JANSSEN", dci: "FLUNARIZINE DICHLORHYDRATE", presentation: "comprimé sécable inhibiteur calcique traitement de fond de la migraine 10mg", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47235", nomCommercial: "SEROQUEL / XEROQUEL 50MG CP LP BTE(30) ASTRAZENECA", dci: "QUETIAPINE FUMARATE", presentation: "comprimé à libération prolongée antipsychotique atypique 50mg, boîte de 30", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47236", nomCommercial: "XEROQUEL 300MG CP LP BTE(30) ASTRAZENECA", dci: "QUETIAPINE FUMARATE", presentation: "comprimé à libération prolongée 300mg, boîte de 30", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47237", nomCommercial: "XEROQUEL 400MG CP LP BTE(30) ASTRAZENECA", dci: "QUETIAPINE FUMARATE", presentation: "comprimé LP 400mg, boîte de 30", fabriquant: "ASTRAZENECA", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47238", nomCommercial: "ABILIFY 10MG CP BTE(28) OTSUKA / BMS", dci: "ARIPIPRAZOLE", presentation: "comprimé antipsychotique de 3e génération agoniste partiel D2 10mg, boîte de 28", fabriquant: "OTSUKA PHARMACEUTICAL", laboratoire: "OTSUKA" },
  { codeProduit: "47239", nomCommercial: "ABILIFY 15MG CP BTE(28) OTSUKA", dci: "ARIPIPRAZOLE", presentation: "comprimé 15mg, boîte de 28", fabriquant: "OTSUKA PHARMACEUTICAL", laboratoire: "OTSUKA" },
  { codeProduit: "47240", nomCommercial: "ABILIFY MAINTENA 400MG PDR/SOL INJ IM PROLONGEE OTSUKA", dci: "ARIPIPRAZOLE", presentation: "poudre et solvant pour suspension injectable IM à libération prolongée mensuelle", fabriquant: "OTSUKA PHARMACEUTICAL", laboratoire: "OTSUKA" },
  { codeProduit: "47241", nomCommercial: "INVEGA SUSTENNA 100MG SUSP INJ IM RETARD JANSSEN", dci: "PALIPERIDONE PALMITATE", presentation: "suspension injectable IM retard mensuelle en seringue préremplie", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47242", nomCommercial: "RISPERDAL CONSTA 37.5MG PDR/SOL INJ IM RETARD JANSSEN", dci: "RISPERIDONE MICROSPHERES", presentation: "poudre et solvant pour suspension injectable IM action prolongée 15 jours", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47243", nomCommercial: "RISPERDAL CONSTA 50MG PDR/SOL INJ IM RETARD JANSSEN", dci: "RISPERIDONE MICROSPHERES", presentation: "poudre et solvant 50mg, coffret injectable", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47244", nomCommercial: "LEPONEX (CLOZAPINE) 25MG CP SEC BTE(30) MYLAN / VIATRIS", dci: "CLOZAPINE", presentation: "comprimé sécable antipsychotique psychoses résistantes 25mg, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47245", nomCommercial: "LEPONEX 100MG CP SEC BTE(30) VIATRIS", dci: "CLOZAPINE", presentation: "comprimé sécable 100mg (surveillance hématologique stricte), boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47246", nomCommercial: "ANAFRANIL 25MG CP PELL BTE(60) CHEPLAPHARM", dci: "CLOMIPRAMINE CHLORHYDRATE", presentation: "comprimé pelliculé tricyclique TOC et dépression sévère 25mg, boîte de 60", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47247", nomCommercial: "ANAFRANIL 75MG CP SEC LP BTE(20) CHEPLAPHARM", dci: "CLOMIPRAMINE CHLORHYDRATE", presentation: "comprimé sécable à libération prolongée 75mg, boîte de 20", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47248", nomCommercial: "ANAFRANIL 25MG/2ML SOL INJ IV/IM AMP BTE(5) CHEPLAPHARM", dci: "CLOMIPRAMINE CHLORHYDRATE", presentation: "solution injectable perfusion IV dépression résistante, ampoules de 5", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47249", nomCommercial: "TOFRANIL 25MG CP ENROBE BTE(60) CHEPLAPHARM", dci: "IMIPRAMINE CHLORHYDRATE", presentation: "comprimé enrobé tricyclique historique / énurésie de l'enfant 25mg, boîte de 60", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47250", nomCommercial: "SURMONTIL 25MG CP SEC BTE(50) SANOFI", dci: "TRIMIPRAMINE MALEATE", presentation: "comprimé sécable tricyclique sédatif 25mg, boîte de 50", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47251", nomCommercial: "SURMONTIL 4% SOL BUV GTTES FL(30ML) SANOFI", dci: "TRIMIPRAMINE", presentation: "solution buvable en gouttes (1 goutte = 1mg), flacon de 30ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47252", nomCommercial: "LUDIOMIL 25MG CP PELL BTE(50) CHEPLAPHARM", dci: "MAPROTILINE CHLORHYDRATE", presentation: "comprimé pelliculé tétracyclique 25mg, boîte de 50", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47253", nomCommercial: "ATHYMYL 30MG CP PELL SEC BTE(30) ORGANON", dci: "MIANSERINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable antidépresseur sédatif anxiolytique 30mg, boîte de 30", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47254", nomCommercial: "NORSET 15MG CP PELL SEC BTE(30) ORGANON", dci: "MIRTAZAPINE", presentation: "comprimé pelliculé sécable NaSSA antidépresseur 15mg, boîte de 30", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47255", nomCommercial: "NORSET 30MG CP PELL SEC BTE(30) ORGANON", dci: "MIRTAZAPINE", presentation: "comprimé pelliculé sécable 30mg, boîte de 30", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47256", nomCommercial: "BRINTELLIX 5MG CP PELL BTE(28) LUNDBECK", dci: "VORTIOXETINE", presentation: "comprimé pelliculé antidépresseur modulateur sérotoninergique 5mg, boîte de 28", fabriquant: "H. LUNDBECK A/S", laboratoire: "LUNDBECK" },
  { codeProduit: "47257", nomCommercial: "BRINTELLIX 10MG CP PELL BTE(28) LUNDBECK", dci: "VORTIOXETINE", presentation: "comprimé pelliculé 10mg, boîte de 28", fabriquant: "H. LUNDBECK A/S", laboratoire: "LUNDBECK" },
  { codeProduit: "47258", nomCommercial: "BRINTELLIX 20MG CP PELL BTE(28) LUNDBECK", dci: "VORTIOXETINE", presentation: "comprimé pelliculé 20mg, boîte de 28", fabriquant: "H. LUNDBECK A/S", laboratoire: "LUNDBECK" },
  { codeProduit: "47259", nomCommercial: "VALDOXAN 25MG CP PELL BTE(28) SERVIER", dci: "AGOMELATINE", presentation: "comprimé pelliculé mélatoninergique antidépresseur 25mg, boîte de 28", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "47260", nomCommercial: "STALAVO / STABLON 12.5MG CP PELL BTE(60) SERVIER", dci: "TIANEPTINE SODIQUE", presentation: "comprimé pelliculé tianeptine dépressions légères à modérées, boîte de 60", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "47261", nomCommercial: "ROHYPNOL 1MG CP PELL SEC BTE(7) CHEPLAPHARM / ROCHE", dci: "FLUNITRAZEPAM", presentation: "comprimé sécable hypnotique assimilé stupéfiant prescription restreinte 1mg", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47262", nomCommercial: "MOGADON 5MG CP SEC BTE(20) MEDA / VIATRIS", dci: "NITRAZEPAM", presentation: "comprimé sécable insomnie sévère benzodiazépine, boîte de 20", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47263", nomCommercial: "HALCION 0.125MG CP BTE(16) PFIZER", dci: "TRIAZOLAM", presentation: "comprimé hypnotique action ultra-courte 0.125mg, boîte de 16", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47264", nomCommercial: "NOCTAMIDE 1MG CP SEC BTE(14) BAYER", dci: "LORMETAZEPAM", presentation: "comprimé sécable hypnotique 1mg, boîte de 14", fabriquant: "BAYER HEALTHCARE", laboratoire: "BAYER" },
  { codeProduit: "47265", nomCommercial: "NOCTAMIDE 2MG CP SEC BTE(14) BAYER", dci: "LORMETAZEPAM", presentation: "comprimé sécable 2mg, boîte de 14", fabriquant: "BAYER HEALTHCARE", laboratoire: "BAYER" },
  { codeProduit: "47266", nomCommercial: "CIRCADIN 2MG CP LP BTE(30) BIOCODEX", dci: "MELATONINE", presentation: "comprimé à libération prolongée traitement de l'insomnie chez les 55 ans et plus", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX" },
  { codeProduit: "47267", nomCommercial: "ATARAX 25MG CP PELL SEC BTE(30) UCB", dci: "HYDROXYZINE DICHLORHYDRATE", presentation: "comprimé pelliculé sécable anxiolytique antihistaminique non-benzodiazépinique 25mg", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "47268", nomCommercial: "ATARAX 10MG/5ML SIROP FL(200ML) UCB", dci: "HYDROXYZINE DICHLORHYDRATE", presentation: "sirop anxiolytique et sédatif pédiatrique avec cuillère-mesure 200ml", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "47269", nomCommercial: "ATARAX 100MG/2ML SOL INJ IM AMP BTE(6) UCB", dci: "HYDROXYZINE DICHLORHYDRATE", presentation: "solution injectable IM stricte prémédication anesthésique / agitation, ampoules de 6", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "47270", nomCommercial: "EQUANIL 400MG CP SEC BTE(30) CHEPLAPHARM", dci: "MEPROBAMATE", presentation: "comprimé sécable anxiolytique carbamate historique, boîte de 30", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47271", nomCommercial: "GAVISCONELL MENTHE CP A MACHER BTE(24) RECKITT BENCKISER", dci: "ALGINATE DE SODIUM + BICARBONATE DE SODIUM", presentation: "comprimé à mâcher goût menthe reflux gastro-œsophagien, boîte de 24", fabriquant: "RECKITT BENCKISER HEALTHCARE", laboratoire: "RECKITT BENCKISER" },
  { codeProduit: "47272", nomCommercial: "GAVISCONELL SACHET SUSP ORALE BTE(24) RECKITT BENCKISER", dci: "ALGINATE DE SODIUM 500MG + BICARBONATE SODIUM 267MG", presentation: "suspension orale en sachets-doses de 10ml x 24", fabriquant: "RECKITT BENCKISER HEALTHCARE", laboratoire: "RECKITT BENCKISER" },
  { codeProduit: "47273", nomCommercial: "RENNIE LIQUID SACHET SUSP BUV BTE(20) BAYER", dci: "CARBONATE DE CALCIUM + CARBONATE DE MAGNESIUM", presentation: "suspension buvable en sachets soulagement rapide des brûlures d'estomac", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47274", nomCommercial: "NEO-BIANACID CP A SUCER BTE(45) ABOCA", dci: "COMPLEXE MACROMOLECULAIRE VEGETAL ET MINERAL", presentation: "comprimés à sucer 100% naturel reflux et hyperacidité gastrique, flacon de 45", fabriquant: "ABOCA S.P.A.", laboratoire: "ABOCA ITALY" },
  { codeProduit: "47275", nomCommercial: "BEDELIX PDR P/SUSP BUV SACHET BTE(30) IPSEN", dci: "MONTMORILLONITE BEIDELLITIQUE", presentation: "poudre pour suspension buvable pansement digestif argileux, 30 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "47276", nomCommercial: "ACTAPULGITE 3G PDR P/SUSP BUV SACHET BTE(30) IPSEN", dci: "ATTAPULGITE DE MORMOIRON ACTIVEE", presentation: "poudre pour suspension buvable colopathies et diarrhées, 30 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "47277", nomCommercial: "ACTAPULGITE ENFANT 1.5G PDR SACHET BTE(30) IPSEN", dci: "ATTAPULGITE ACTIVEE", presentation: "poudre pour suspension buvable pédiatrique, 30 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "47278", nomCommercial: "TIORFAN NOURRISSON 10MG SACHET BTE(16) BIOCODEX", dci: "RACECADOTRIL", presentation: "poudre pour suspension buvable antisécrétoire intestinal diarrhée aiguë nourrisson", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX" },
  { codeProduit: "47279", nomCommercial: "TIORFAN ENFANT 30MG SACHET BTE(30) BIOCODEX", dci: "RACECADOTRIL", presentation: "poudre pour suspension buvable pédiatrique, 30 sachets", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX" },
  { codeProduit: "47280", nomCommercial: "TIORFAN 100MG GELULE BTE(20) BIOCODEX", dci: "RACECADOTRIL", presentation: "gélule antidiarrhéique antisécrétoire adulte 100mg, boîte de 20", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX" },
  { codeProduit: "47281", nomCommercial: "ERCEFURYL 200MG GELULE BTE(28) SANOFI", dci: "NIFUROXAZIDE", presentation: "gélule antiseptique intestinal diarrhée aiguë bactérienne 200mg, boîte de 28", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "47282", nomCommercial: "NIFUROXAZIDE DENK 200MG GELULE BTE(20)", dci: "NIFUROXAZIDE", presentation: "gélule antiseptique intestinal, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "47283", nomCommercial: "ENTERO-SILICONE SUSP BUV FL(250ML) Viatris", dci: "POLYDINETHYLSILOXANE", presentation: "suspension buvable antiflatulent et pansement gastrique, flacon de 250ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47284", nomCommercial: "PANCRELIPASE / PANCREATINE DENK CAPSULE BTE(50)", dci: "PANCREATINE CONCENTREE", presentation: "gélule d'enzymes digestives, boîte de 50", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA" },
  { codeProduit: "47285", nomCommercial: "MACROGOL 4000 SALAMA 10G SACHET BTE(20)", dci: "MACROGOL 4000 (POLYETHYLENE GLYCOL)", presentation: "poudre pour solution buvable laxatif osmotique constipation, 20 sachets", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47286", nomCommercial: "MOVICOL SACHET PDR SOL BUV BTE(20) NORGINE", dci: "MACROGOL 3350 + ELECTROLYTES", presentation: "poudre pour solution buvable constipation opiniâtre et impaction fécale, 20 sachets", fabriquant: "NORGINE PHARMA", laboratoire: "NORGINE" },
  { codeProduit: "47287", nomCommercial: "MOVICOL ENFANT SANS ARÔME SACHET BTE(30) NORGINE", dci: "MACROGOL 3350 + ELECTROLYTES PEDIATRIQUES", presentation: "poudre buvable pédiatrique constipation dès 1 an, 30 sachets", fabriquant: "NORGINE PHARMA", laboratoire: "NORGINE" },
  { codeProduit: "47288", nomCommercial: "FORLAX 10G SACHET PDR SOL BUV BTE(20) IPSEN", dci: "MACROGOL 4000", presentation: "poudre pour solution buvable laxatif osmotique adulte, 20 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "47289", nomCommercial: "FORLAX 4G SACHET PDR SOL BUV BTE(20) IPSEN", dci: "MACROGOL 4000 PEDIATRIQUE", presentation: "poudre buvable enfant de 6 mois à 8 ans, 20 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "47290", nomCommercial: "DUPHALAC 66.7% SIROP FL(200ML) ABBOTT", dci: "LACTULOSE", presentation: "sirop laxatif osmotique et encéphalopathie hépatique, flacon de 200ml", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "47291", nomCommercial: "DUPHALAC SACHET 15ML BTE(20) ABBOTT", dci: "LACTULOSE", presentation: "solution buvable en sachets-doses de 15ml x 20", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "47292", nomCommercial: "IMPORTAL 10G SACHET PDR SOL BUV BTE(20) CHIESI", dci: "LACTITOL MONOHYDRATE", presentation: "poudre pour solution buvable laxatif osmotique, 20 sachets", fabriquant: "CHIESI SA", laboratoire: "CHIESI" },
  { codeProduit: "47293", nomCommercial: "LANSOYL GEL ORAL POT(225G) JOHNSON & JOHNSON", dci: "HUILE DE PARAFFINE 78%", presentation: "gel oral laxatif lubrifiant émollient goût framboise, pot de 225g", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "47294", nomCommercial: "MICROLAX CANULE RECTALE BTE(4) JOHNSON & JOHNSON", dci: "SORBITOL + CITRATE DE SODIUM + LAURILSULFOACETATE", presentation: "solution rectale lavement micro-lavement action rapide 5 à 20 min, 4 canules", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "47295", nomCommercial: "MICROLAX BEBE CANULE RECTALE BTE(4) JOHNSON & JOHNSON", dci: "SORBITOL + SODIUM CITRATE PEDIATRIQUE", presentation: "solution rectale pour nourrissons et enfants, 4 canules", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "47296", nomCommercial: "NORMACOL LAVEMENT ADULTE FL(130ML) Norgine", dci: "DIHYDROGENOPHOSPHATE DE SODIUM + PHOSPHATE DISODIQUE", presentation: "solution rectale pour préparation aux examens radiologiques et endoscopiques", fabriquant: "NORGINE PHARMA", laboratoire: "NORGINE" },
  { codeProduit: "47297", nomCommercial: "NORMACOL LAVEMENT ENFANT FL(60ML) NORGINE", dci: "PHOSPHATE DE SODIUM PEDIATRIQUE", presentation: "solution rectale enfant de 3 à 15 ans, flacon de 60ml", fabriquant: "NORGINE PHARMA", laboratoire: "NORGINE" },
  { codeProduit: "47298", nomCommercial: "CITRAFLEET PDR P/SOL BUV SACHET BTE(2) RECORDATI", dci: "PICOSULFATE DE SODIUM + CITRATE DE MAGNESIUM", presentation: "poudre buvable préparation colique purgatif avant coloscopie, 2 sachets", fabriquant: "LABORATOIRES BOUCHARA-RECORDATI", laboratoire: "RECORDATI" },
  { codeProduit: "47299", nomCommercial: "IZINOVA SOL BUV FL(177ML) BTE(2) IPSEN", dci: "SULFATE DE SODIUM + SULFATE DE MAGNESIUM + SULFATE DE POTASSIUM", presentation: "solution buvable concentrée nettoyage colique avant examens, coffret de 2 flacons", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN" },
  { codeProduit: "47300", nomCommercial: "KLEAN-PREP PDR P/SOL BUV SACHET BTE(4) Norgine", dci: "MACROGOL 3350 + ELECTROLYTES P/LAVAGE COLIQUE", presentation: "poudre pour reconstitution de 4 litres de solution de lavage colique", fabriquant: "NORGINE PHARMA", laboratoire: "NORGINE" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 6 (47301 - 47400) : PEDIATRIE, DERMATOLOGIE, REANIMATION & ESSENTIELS SALAMA/IMRA
  // -------------------------------------------------------------
  { codeProduit: "47301", nomCommercial: "MADACAN / MADACASP (IMRA) EXTRACT FL(100ML) IMRA MADAGASCAR", dci: "EXTRAIT DE CENTELLA ASIATICA ET PLANTES AROMATIQUES DE MADAGASCAR", presentation: "solution buvable tonique et cicatrisante gastrique traditionnelle homologuée", fabriquant: "INSTITUT DE RECHERCHE APPLIQUEE IMRA", laboratoire: "IMRA MADAGASCAR" },
  { codeProduit: "47302", nomCommercial: "CVO + (COVID-ORGANICS) GELULE BTE(30) IMRA PHARMA", dci: "EXTRAIT TITRE D'ARTEMISIA AN NUA ET PLANTES MEDICINALES MALAGASY", presentation: "gélule phytothérapie préventive et curative immunostimulante, boîte de 30", fabriquant: "PHARMALAGASY / IMRA", laboratoire: "IMRA MADAGASCAR / PHARMALAGASY" },
  { codeProduit: "47303", nomCommercial: "CVO + SIROP FL(150ML) PHARMALAGASY", dci: "ARTEMISIA AN NUA + PLANTES ENDEMIQUES DE MADAGASCAR", presentation: "sirop renforcement des défenses immunitaires, flacon de 150ml", fabriquant: "USINE PHARMALAGASY", laboratoire: "PHARMALAGASY STATE CORP" },
  { codeProduit: "47304", nomCommercial: "HEPATOCYL (IMRA) SOL BUV FL(125ML) IMRA", dci: "EXTRAIT DE COMBRETUM MICRANTHUM ET HERBES DE MADAGASCAR", presentation: "solution buvable draineur hépato-biliaire traditionnel, flacon de 125ml", fabriquant: "INSTITUT IMRA MADAGASCAR", laboratoire: "IMRA MADAGASCAR" },
  { codeProduit: "47305", nomCommercial: "SANTALOL TUBE(20G) IMRA MADAGASCAR", dci: "HUILE ESSENTIELLE DE SANTAL DE MADAGASCAR ET CENTELLA", presentation: "pommade dermatologique apaisante et antiseptique cutanée, tube de 20g", fabriquant: "INSTITUT IMRA MADAGASCAR", laboratoire: "IMRA MADAGASCAR" },
  { codeProduit: "47306", nomCommercial: "RAMY BALM OINTMENT POT(30G) IMRA MADAGASCAR", dci: "RESINE DE CANARIUM MADAGASCARIENSE (RAMY)", presentation: "baume résineux antalgique articulaire et cicatrisant traditionnel", fabriquant: "INSTITUT IMRA MADAGASCAR", laboratoire: "IMRA MADAGASCAR" },
  { codeProduit: "47307", nomCommercial: "KATRAFAY OIL FL(10ML) HOMEOPHARMA MADAGASCAR", dci: "HUILE ESSENTIELLE DE CEDRELopsis GREVEI (KATRAFAY)", presentation: "flacon d'huile essentielle 100% pure et naturelle anti-inflammatoire et tonique", fabriquant: "HOMEOPHARMA MADAGASCAR", laboratoire: "HOMEOPHARMA" },
  { codeProduit: "47308", nomCommercial: "RAVINTSARA OIL FL(10ML) HOMEOPHARMA MADAGASCAR", dci: "HUILE ESSENTIELLE DE CINNAMOMUM CAMPHORA (RAVINTSARA)", presentation: "flacon d'huile essentielle pure antiviral puissant et immunostimulant 10ml", fabriquant: "HOMEOPHARMA MADAGASCAR", laboratoire: "HOMEOPHARMA" },
  { codeProduit: "47309", nomCommercial: "NIAOULI OIL FL(10ML) HOMEOPHARMA MADAGASCAR", dci: "HUILE ESSENTIELLE DE MELALEUCA QUINQUENERVIA", presentation: "flacon d'huile essentielle antiseptique respiratoire, flacon de 10ml", fabriquant: "HOMEOPHARMA MADAGASCAR", laboratoire: "HOMEOPHARMA" },
  { codeProduit: "47310", nomCommercial: "HELICHRYSE DE MADAGASCAR OIL FL(5ML) HOMEOPHARMA", dci: "HUILE ESSENTIELLE DE HELICHRYSUM GYMNOCEPHALUM (RAMBIAZINA)", presentation: "flacon d'huile essentielle expectorante et anti-hématome 5ml", fabriquant: "HOMEOPHARMA MADAGASCAR", laboratoire: "HOMEOPHARMA" },
  { codeProduit: "47311", nomCommercial: "DINGADINGANA SPRAY NASAL FL(20ML) HOMEOPHARMA", dci: "EXTRAIT DE PSIADIA ALTISSIMA (DINGADINGANA)", presentation: "spray nasal décongestionnant naturel sinusite et rhinite allergique 20ml", fabriquant: "HOMEOPHARMA MADAGASCAR", laboratoire: "HOMEOPHARMA" },
  { codeProduit: "47312", nomCommercial: "BAUME MAFAFA POT(50G) HOMEOPHARMA", dci: "EXTRAITS VEGETAUX DE MADAGASCAR ET MENTHOL", presentation: "baume de massage décontractant musculaire et relaxant, pot de 50g", fabriquant: "HOMEOPHARMA MADAGASCAR", laboratoire: "HOMEOPHARMA" },
  { codeProduit: "47313", nomCommercial: "SIROP BIANO FL(150ML) HOMEOPHARMA", dci: "MIEL PUR DE MADAGASCAR ET HUILES ESSENTIELLES RESPIRATOIRES", presentation: "sirop adoucissant de la gorge et antitussif naturel, flacon de 150ml", fabriquant: "HOMEOPHARMA MADAGASCAR", laboratoire: "HOMEOPHARMA" },
  { codeProduit: "47314", nomCommercial: "EUCALYPTUS RADIATA HUIL ESSENTIELLE FL(10ML) PHARMALAGASY", dci: "HUILE ESSENTIELLE D'EUCALYPTUS RADIATA", presentation: "huile essentielle officinale antiseptique respiratoire, flacon de 10ml", fabriquant: "USINE PHARMALAGASY", laboratoire: "PHARMALAGASY STATE CORP" },
  { codeProduit: "47315", nomCommercial: "GEL HYDROALCOOLIQUE PHARMALAGASY FL(500ML)", dci: "ETHANOL 70% + GLYCERINE", presentation: "solution hydroalcoolique pour la désinfection des mains, flacon pompe 500ml", fabriquant: "USINE PHARMALAGASY", laboratoire: "PHARMALAGASY STATE CORP" },
  { codeProduit: "47316", nomCommercial: "EAU OXYGENEE 10 VOLUMES SALAMA FL(250ML)", dci: "PEROXYDE D'HYDROGENE 3%", presentation: "solution antiseptique hémostatique locale, flacon de 250ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47317", nomCommercial: "ALCOOL ETHYLIQUE MODIFIE 70% SALAMA FL(500ML)", dci: "ETHANOL 70 VOL", presentation: "solution pour antisepsie de la peau saine, flacon de 500ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47318", nomCommercial: "DAKIN STABILISE SOL P/APPLICATION CUTANEE FL(500ML) COOPER", dci: "HYPOCHLORITE DE SODIUM (0.5% CHLORE ACTIF)", presentation: "solution antiseptique cutanée et des plaies, flacon opaque de 500ml", fabriquant: "COOPER / SALAMA", laboratoire: "COOPER FRANCE" },
  { codeProduit: "47319", nomCommercial: "BETADINE VERTE 1% SOL BUCCALE FL(125ML) MEDA / VIATRIS", dci: "POVIDONE IODE 1%", presentation: "solution pour bain de bouche antiseptique, flacon de 125ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47320", nomCommercial: "BETADINE BLEUE 10% SOL VAGINALE FL(125ML) VIATRIS", dci: "POVIDONE IODE 10%", presentation: "solution antiseptique pour injections et lavages vaginaux avec flacon gradué", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47321", nomCommercial: "BETADINE ROUGE 4% SOL MOUSSANTE FL(125ML) VIATRIS", dci: "POVIDONE IODE MOUSSANTE 4%", presentation: "solution pour lavage antiseptique des mains et du champ opératoire 125ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47322", nomCommercial: "BETADINE ROUGE 4% SOL MOUSSANTE FL(500ML) VIATRIS", dci: "POVIDONE IODE MOUSSANTE 4%", presentation: "solution moussante flacon milieu hospitalier 500ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47323", nomCommercial: "BETADINE JAUNE 10% SOL CUTANEE FL(500ML) VIATRIS", dci: "POVIDONE IODE 10%", presentation: "solution antiseptique dermique flacon hospitalier 500ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47324", nomCommercial: "HIBITANE 0.5% SOL CUTANEE FL(500ML) ASTRAZENECA / COOPER", dci: "CHLORHEXIDINE DIGLUCONATE 0.5% EN SOLUTION ALCOOLIQUE", presentation: "solution antiseptique colorée pour champ opératoire, flacon de 500ml", fabriquant: "COOPER FRANCE", laboratoire: "COOPER" },
  { codeProduit: "47325", nomCommercial: "SEPTIVON 1.5% SOL P/APPLICATION CUTANEE FL(250ML) OMEGA PHARMA", dci: "TRICLOCARBAN 1.5%", presentation: "solution moussante antiseptique pour la toilette des peaux irritées 250ml", fabriquant: "OMEGA PHARMA FRANCE", laboratoire: "PERRIGO" },
  { codeProduit: "47326", nomCommercial: "CYTEAL SOL P/APPLICATION CUTANEE FL(250ML) PIERRE FABRE", dci: "CHLORHEXIDINE 0.1% + HEXAMIDINE 0.1% + CHLORESCRESOL 0.1%", presentation: "solution moussante nettoyante et antiseptique dermatologique et gynécologique", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47327", nomCommercial: "CYTEAL SOL P/APPLICATION CUTANEE FL(500ML) PIERRE FABRE", dci: "CHLORHEXIDINE + HEXAMIDINE + CHLORESCRESOL", presentation: "solution moussante antiseptique flacon de 500ml", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47328", nomCommercial: "SAUGELLA EXPERT DERMOLIQUIDE FL(250ML) MYLAN / VIATRIS", dci: "EXTRAIT DE SAUGE ET ACIDE LACTIQUE", presentation: "soin lavant doux intime quotidien hygiène féminine pH physiologique 250ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47329", nomCommercial: "SAUGELLA POLIjin FL(250ML) VIATRIS", dci: "EXTRAIT DE THYM ET CAMOMILLE", presentation: "soin lavant intime période de ménopause ou sécheresse, flacon 250ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47330", nomCommercial: "HYDRALIN GYN SOL LAVANTE FL(200ML) BAYER", dci: "GLYCOCOLLE 1.15%", presentation: "solution lavante intime apaisante irritations et démangeaisons pH alcalin 200ml", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47331", nomCommercial: "HYDRALIN QUOTIDIEN GEL LAVANT FL(200ML) BAYER", dci: "EXTRAIT DE LOTUS ET ACIDE LACTIQUE", presentation: "gel lavant intime protection quotidienne, flacon de 200ml", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47332", nomCommercial: "PHYSIOGEL IA CREME APPAISANTE TUBE(50ML) STIEFEL / GSK", dci: "PALMITAMIDE MEA (PEA) + LIPIDES PHYSIOLOGIQUES", presentation: "crème dermo-apaisante peaux réactives sujet aux rougeurs et démangeaisons", fabriquant: "STIEFEL / GSK", laboratoire: "GSK DERMATOLOGY" },
  { codeProduit: "47333", nomCommercial: "CERAVE BAUME HYDRATANT POT(454G) L'OREAL / CERAVE", dci: "3 CERAMIDES ESSENTIELS + ACIDE HYALURONIQUE", presentation: "baume hydratant peaux sèches à très sèches nourrisson/enfant/adulte, pot 454g", fabriquant: "CERAVE / L'OREAL", laboratoire: "CERAVE DERMATOLOGY" },
  { codeProduit: "47334", nomCommercial: "CERAVE CRÈME LAVANTE HYDRATANTE FL(473ML) CERAVE", dci: "CERAMIDES + ACIDE HYALURONIQUE", presentation: "crème nettoyante hydratante visage et corps sans mousse, flacon pompe 473ml", fabriquant: "CERAVE / L'OREAL", laboratoire: "CERAVE DERMATOLOGY" },
  { codeProduit: "47335", nomCommercial: "LA ROCHE-POSAY LIPIKAR BAUME AP+M POT(400ML)", dci: "AQUA POSAE FILIFORMIS + BEURRE DE KARITE + NIACINAMIDE 4%", presentation: "baume relipidant anti-grattage anti-récidive eczéma atopique, flacon 400ml", fabriquant: "LA ROCHE-POSAY", laboratoire: "L'OREAL DERMATOLOGIE" },
  { codeProduit: "47336", nomCommercial: "LA ROCHE-POSAY CICAPLAST BAUME B5+ TUBE(100ML)", dci: "MADECASSOSIDE (CENTELLA) + PANTHENOL 5% + ZINC-MANGANESE", presentation: "baume réparateur apaisant accélérateur de cicatrisation, tube de 100ml", fabriquant: "LA ROCHE-POSAY", laboratoire: "L'OREAL DERMATOLOGIE" },
  { codeProduit: "47337", nomCommercial: "BIODERMA ATODERM INTENSIVE BAUME FL(500ML)", dci: "BREVET SKIN BARRIER THERAPY + LIPIGENIUM", presentation: "soin apaisant ultra-nutritif peaux atopiques, flacon pompe de 500ml", fabriquant: "LABORATOIRE BIODERMA", laboratoire: "NAOS BIODERMA" },
  { codeProduit: "47338", nomCommercial: "BIODERMA SENSIBIO H2O EAU MICELLAIRE FL(500ML)", dci: "EAU MICELLAIRE DERMATOLOGIQUE NEUTRE", presentation: "solution micellaire démaquillante peaux sensibles, flacon de 500ml", fabriquant: "LABORATOIRE BIODERMA", laboratoire: "NAOS BIODERMA" },
  { codeProduit: "47339", nomCommercial: "BIODERMA SEBIUM GEL MOUSSANT FL(200ML)", dci: "COMPLEXE FLUIDACTIV + ZINC + CUIVRE", presentation: "gel nettoyant purifiant peaux mixtes à grasses à tendance acnéique 200ml", fabriquant: "LABORATOIRE BIODERMA", laboratoire: "NAOS BIODERMA" },
  { codeProduit: "47340", nomCommercial: "MUSTELA GEL LAVANT DOUX AU AVOCAT BIO FL(500ML)", dci: "PERSEOSE D'AVOCAT BIO + VITAMINE B5", presentation: "gel nettoyant corps et cheveux nourrisson dès la naissance, flacon pompe 500ml", fabriquant: "LABORATOIRES EXPANSCIENCE", laboratoire: "MUSTELA" },
  { codeProduit: "47341", nomCommercial: "MUSTELA LAIT DE TOILETTE FL(500ML)", dci: "PERSEOSE D'AVOCAT + HUILE DE TOURNESOL BIO", presentation: "lait nettoyant visage et siège nourrisson, flacon pompe 500ml", fabriquant: "LABORATOIRES EXPANSCIENCE", laboratoire: "MUSTELA" },
  { codeProduit: "47342", nomCommercial: "MUSTELA CREME CHANGE 1 2 3 TUBE(100ML)", dci: "OXYDE DE ZINC 10% + PERSEOSE D'AVOCAT + OXEOLINE", presentation: "crème de prévention et soin de l'érythème fessier du nourrisson 100ml", fabriquant: "LABORATOIRES EXPANSCIENCE", laboratoire: "MUSTELA" },
  { codeProduit: "47343", nomCommercial: "BEPANTHEN CRÈME 5% TUBE(100G) BAYER", dci: "DEXPANTHENOL (PROVITAMINE B5) 5%", presentation: "crème cicatrisante et apaisante irritations cutanées de l'adulte et l'enfant 100g", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47344", nomCommercial: "BEPANTHENONGUENT 5% TUBE(100G) BAYER", dci: "DEXPANTHENOL 5%", presentation: "onguent protecteur érythème fessier du nourrisson et crevasses des seins 100g", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47345", nomCommercial: "MITOSYL POMMADE TUBE(150G) SANOFI", dci: "OXYDE DE ZINC 27% + HUILE DE FOIE DE MORUE 20%", presentation: "pommade protectrice pour irritations de la peau et érythème fessier 150g", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "47346", nomCommercial: "SERUM PHYSIOLOGIQUE SALAMA 0.9% AMP INCASSABLE(5ML) BTE(50)", dci: "SODIUM CHLORURE 0.9%", presentation: "solution stérile pour lavage nasal et oculaire nourrisson/adulte, 50 unidoses", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47347", nomCommercial: "PHYSIODOSE SERUM PHYSIOLOGIQUE UNIDOSE BTE(40) GILBERT", dci: "SODIUM CHLORURE 0.9% STERILE", presentation: "solution physiologique en récipients unidoses de 5ml x 40", fabriquant: "LABORATOIRES GILBERT", laboratoire: "GILBERT" },
  { codeProduit: "47348", nomCommercial: "MARIMER HYPERTONIQUE SPRAY NASAL FL(100ML) GILBERT", dci: "EAU DE MER 100% NATURELLE HYPERTONIQUE (2.2% NACL)", presentation: "spray nasal décongestionnant nez bouché rhume et sinusite, flacon de 100ml", fabriquant: "LABORATOIRES GILBERT", laboratoire: "GILBERT" },
  { codeProduit: "47349", nomCommercial: "STERIMAR HYGIENE DU NEZ SPRAY NASAL FL(100ML) CHURCH & DWIGHT", dci: "EAU DE MER PHYSIOLOGIQUE FILTREE ET 100% NATURELLE", presentation: "spray d'hygiène nasale quotidienne microdiffusion, flacon de 100ml", fabriquant: "CHURCH & DWIGHT", laboratoire: "STERIMAR" },
  { codeProduit: "47350", nomCommercial: "STERIMAR STOP & PROTECT NEZ BLESSE / BOUGIE SPRAY(20ML)", dci: "EAU DE MER HYPERTONIQUE + ACIDE HYALURONIQUE + HUILE EUCALYPTUS", presentation: "spray nasal action barrière décongestionnante et réparatrice 20ml", fabriquant: "CHURCH & DWIGHT", laboratoire: "STERIMAR" },
  { codeProduit: "47351", nomCommercial: "INHALEX / VICKS INHALEUR STICK BTE(1) P&G", dci: "MENTHOL + CAMPHRE + HUILE ESSENTIELLE DE SIBERIAN FIR", presentation: "batonniet pour inhalation par fumigation nasale décongestionnant rapide", fabriquant: "PROCTER & GAMBLE", laboratoire: "VICKS" },
  { codeProduit: "47352", nomCommercial: "VICKS VAPORUB POMMADE POT(50G) P&G", dci: "CAMPHRE 5% + HUILE D'EUCALYPTUS 1.5% + MENTHOL 2.75% + LEVOMENTHOL", presentation: "pommade décongestionnante en application cutanée ou inhalation, pot 50g", fabriquant: "PROCTER & GAMBLE", laboratoire: "VICKS" },
  { codeProduit: "47353", nomCommercial: "EUCALYPTOL COOPER SOLUTION P/INHALATION FL(45ML)", dci: "EUCALYPTOL PUR 100%", presentation: "solution pour inhalation par fumigation vapeur d'eau chaude, flacon de 45ml", fabriquant: "COOPER FRANCE", laboratoire: "COOPER" },
  { codeProduit: "47354", nomCommercial: "CALYPTOL INHALANT EMULSION P/INHALATION FL(100ML) RECORDATI", dci: "EUCALYPTOL + TERPINEOL + HUILE ESSENTIELLE DE THYM ET DU PIN", presentation: "émulsion pour inhalation par vapeur d'eau chaudeaffections ORL, flacon 100ml", fabriquant: "LABORATOIRES BOUCHARA-RECORDATI", laboratoire: "RECORDATI" },
  { codeProduit: "47355", nomCommercial: "PERUBORE CAPSULE P/INHALATION PAR VAPEUR BTE(15) MAYOLY SPINDLER", dci: "BAUME DU PEROU + THYMOL + LEVOMENTHOL + HUILE ESSENTIELLE DE ROMARIN", presentation: "capsules à dissoudre dans l'eau chaude pour inhalation, boîte de 15", fabriquant: "LABORATOIRES MAYOLY SPINDLER", laboratoire: "MAYOLY SPINDLER" },
  { codeProduit: "47356", nomCommercial: "SOLUDACTYL / ACTIFED RHUME CP BTE(15) JOHNSON & JOHNSON", dci: "PARACETAMOL 500MG + PSEUDOEPHEDRINE 60MG + TRIPROLIDINE 2.5MG", presentation: "comprimés jour et nuit traitement symptomatique du rhume, boîte de 15", fabriquant: "JOHNSON & JOHNSON SANTE BEAUTE", laboratoire: "J&J SANTE" },
  { codeProduit: "47357", nomCommercial: "HUMEX RHUME CP ET GELULE BTE(16) URGO", dci: "PARACETAMOL + PSEUDOEPHEDRINE (JOUR) / PARACETAMOL + CHLORPHENAMINE (NUIT)", presentation: "traitement jour et nuit des états grippaux et rhinites, boîte de 16", fabriquant: "LABORATOIRES URGO", laboratoire: "URGO HEALTHCARE" },
  { codeProduit: "47358", nomCommercial: "DOLIRHUME PARACETAMOL ET PSEUDOEPHEDRINE CP BTE(16) SANOFI", dci: "PARACETAMOL 500MG + PSEUDOEPHEDRINE CHLORHYDRATE 30MG", presentation: "comprimé décongestionnant nasal et antalgique, boîte de 16", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "47359", nomCommercial: "RHINOFEBRYL GELULE BTE(24) BOUCHARA-RECORDATI", dci: "PARACETAMOL 240MG + CHLORPHENAMINE MALEATE 3.2MG + ASCORBIQUE ACIDE 100MG", presentation: "gélule rhumes et rhinopharyngites aiguës, boîte de 24", fabriquant: "LABORATOIRES BOUCHARA-RECORDATI", laboratoire: "RECORDATI" },
  { codeProduit: "47360", nomCommercial: "FERO-GRADUM 105MG CP SEC LP BTE(30) TEOFARMA", dci: "SULFATE FERREUX DESSICHE (EQUIVALENT 105MG FER ELEMENT)", presentation: "comprimé sécable à libération prolongée anémie ferriprive, boîte de 30", fabriquant: "TEOFARMA S.R.L.", laboratoire: "TEOFARMA" },
  { codeProduit: "47361", nomCommercial: "FERO-GRAD VITAMINE C CP LP BTE(30) TEOFARMA", dci: "FER ELEMENT 105MG + ACIDE ASCORBIQUE (VITAMINE C) 500MG", presentation: "comprimé LP association fer + vitamine C meilleure absorption, boîte de 30", fabriquant: "TEOFARMA S.R.L.", laboratoire: "TEOFARMA" },
  { codeProduit: "47362", nomCommercial: "TIMOFEROL GELULE BTE(30) ELFIA / PIERRE FABRE", dci: "FER ELEMENT 50MG + ACIDE ASCORBIQUE 30MG", presentation: "gélule anémie ferriprive de la femme enceinte et de l'adulte, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47363", nomCommercial: "TARDYFERON B9 CP PELL BTE(30) PIERRE FABRE", dci: "FER ELEMENT 50MG + ACIDE FOLIQUE (VITAMINE B9) 0.35MG", presentation: "comprimé pelliculé prévention des carences en fer et acide folique pendant la grossesse", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47364", nomCommercial: "TOT'HEMA SOL BUV EN AMPOULE BTE(20) INNOTECH", dci: "GLUCONATE DE FER (50MG FER) + MANGANESE + CUIVRE", presentation: "solution buvable en ampoules autocassables de 10ml, boîte de 20", fabriquant: "LABORATOIRES INNOTECH INTERNATIONAL", laboratoire: "INNOTECH" },
  { codeProduit: "47365", nomCommercial: "FERINJECT 50MG FER/ML SOL INJ/PERFUSION FL(10ML) VIFOR PHARMA", dci: "CARBOXYMALTOSE FERRIQUE", presentation: "solution injectable IV / perfusion anémie ferriprive sévère hospitalière, 500mg fer/10ml", fabriquant: "VIFOR PHARMA", laboratoire: "VIFOR INT." },
  { codeProduit: "47366", nomCommercial: "VENOFER 20MG FER/ML SOL INJ IV AMP(5ML) BTE(5) VIFOR PHARMA", dci: "COMPLEXE DE HYDROXYDE FERRIQUE-SACCHAROSE", presentation: "solution injectable IV lente / perfusion 100mg fer element/5ml, 5 ampoules", fabriquant: "VIFOR PHARMA", laboratoire: "VIFOR INT." },
  { codeProduit: "47367", nomCommercial: "SPECIAFOLDINE 5MG CP BTE(20) CHEPLAPHARM", dci: "ACIDE FOLIQUE (VITAMINE B9)", presentation: "comprimé prévention des anomalies de fermeture du tube neural foetal, boîte 20", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47368", nomCommercial: "FOLINATE DE CALCIUM (LEDERFOLINE) 15MG CP BTE(10) PFIZER", dci: "FOLINATE DE CALCIUM (ACIDE FOLINIQUE)", presentation: "comprimé prévention des toxicités du méthotrexate, boîte de 10", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47369", nomCommercial: "LEDERFOLINE 50MG PDR P/SOL INJ IV FL BTE(1) PFIZER", dci: "FOLINATE DE CALCIUM", presentation: "poudre pour solution injectable IV chimio-protection, flacon de 50mg", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47370", nomCommercial: "VITAMINE B12 SALAMA 1000MCG/1ML SOL INJ AMP BTE(100)", dci: "CYANOCOBALAMINE", presentation: "solution injectable IM anémie de Biermer et carences sévères, ampoules de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47371", nomCommercial: "VITAMINE B1-B6-B12 (NEUROBION) CP BTE(30) P&G HEALTH / MERCK", dci: "THIAMINE (B1) 100MG + PYRIDOXINE (B6) 200MG + CYANOCOBALAMINE (B12) 200MCG", presentation: "comprimé enrobé névralgies et neuropathies périphériques, boîte de 30", fabriquant: "P&G HEALTH", laboratoire: "PROCTER & GAMBLE HEALTH" },
  { codeProduit: "47372", nomCommercial: "NEUROBION SOL INJ AMP(3ML) BTE(5) P&G HEALTH", dci: "VITAMINES B1 100MG + B6 100MG + B12 1000MCG", presentation: "solution injectable IM profonde neuropathies aiguës, 5 ampoules de 3ml", fabriquant: "P&G HEALTH", laboratoire: "PROCTER & GAMBLE HEALTH" },
  { codeProduit: "47373", nomCommercial: "BECOZYME CP ENROBE BTE(30) BAYER", dci: "COMPLEXE VITAMINES B (B1 + B2 + B3 + B5 + B6 + B8)", presentation: "comprimé enrobé carences complexes en vitamines B, boîte de 30", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47374", nomCommercial: "BECOZYME SOL INJ IM/IV AMP(2ML) BTE(12) BAYER", dci: "COMPLEXE VITAMINIEN B INJECTABLE", presentation: "solution injectable IM/IV réanimation et dénutrition, 12 ampoules", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47375", nomCommercial: "BENERVA 250MG CP PELL BTE(20) BAYER", dci: "THIAMINE CHLORHYDRATE (VITAMINE B1)", presentation: "comprimé pelliculé encéphalopathie de Gayet-Wernicke et polynévrite éthylique", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47376", nomCommercial: "BENERVA 100MG/2ML SOL INJ IM AMP BTE(6) BAYER", dci: "THIAMINE CHLORHYDRATE", presentation: "solution injectable IM 100mg/2ml, ampoules de 6", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47377", nomCommercial: "VITAMINE C SALAMA 500MG CP A CROQUER BTE(100)", dci: "ACIDE ASCORBIQUE", presentation: "comprimé à croquer scorbut et asthénie passagère 500mg, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47378", nomCommercial: "VITAMINE C SALAMA 500MG/5ML SOL INJ IV/IM AMP BTE(100)", dci: "ASCORBATE DE SODIUM", presentation: "solution injectable IV / IM ampoules de 5ml x 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47379", nomCommercial: "UPSA VITAMINE C 1000MG CP EFFERVESCENT BTE(20) UPSA", dci: "ACIDE ASCORBIQUE", presentation: "comprimé effervescent tonique goût orange 1000mg, tube de 20", fabriquant: "UPSA SAS", laboratoire: "UPSA" },
  { codeProduit: "47380", nomCommercial: "LAROSCORBINE 1G CP EFFERVESCENT BTE(30) BAYER", dci: "ACIDE ASCORBIQUE 1000MG", presentation: "comprimés effervescents sans sucre 1g, 3 tubes de 10", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47381", nomCommercial: "LAROSCORBINE SANS SUCRE 1G/5ML SOL INJ IV AMP BTE(6) BAYER", dci: "ASCORBATE DE SODIUM", presentation: "solution injectable IV 1g/5ml, ampoules de 6", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47382", nomCommercial: "VITAMINE K1 ROCHE 10MG/1ML SOL INJ IV/ORALE AMP BTE(5) CHEPLAPHARM", dci: "PHYTOMENADIONE (VITAMINE K1)", presentation: "solution buvable et injectable IV antidote des AVK et maladie hémorragique du nouveau-né", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47383", nomCommercial: "VITAMINE K1 PEDIATRIQUE 2MG/0.2ML SOL BUV/INJ BTE(6) CHEPLAPHARM", dci: "PHYTOMENADIONE PEDIATRIQUE", presentation: "solution buvable et injectable pédiatrique avec pipette orodispersible 2mg/0.2ml", fabriquant: "CHEPLAPHARM ARZNEIMITTEL", laboratoire: "CHEPLAPHARM" },
  { codeProduit: "47384", nomCommercial: "VITAMINE A SALAMA 200 000UI CAPSULE MOLLE BTE(100) SALAMA / UNICEF", dci: "RETINOL PALMITATE", presentation: "capsule molle de forte dose supplémentation nationale carence en vitamine A", fabriquant: "SALAMA / UNICEF", laboratoire: "PROGRAMME SANTE NUTRITION MADAGASCAR" },
  { codeProduit: "47385", nomCommercial: "VITAMINE A SALAMA 100 000UI CAPSULE MOLLE BTE(100) SALAMA", dci: "RETINOL PALMITATE PEDIATRIQUE", presentation: "capsule molle pédiatrique (6 à 11 mois), boîte de 100", fabriquant: "SALAMA / UNICEF", laboratoire: "PROGRAMME SANTE NUTRITION MADAGASCAR" },
  { codeProduit: "47386", nomCommercial: "UVESTEROL VITAMINE A-D-E-C SOL BUV FL(30ML) DEBAENE", dci: "RETINOL + CHOLECALCIFEROL + ALPHA-TOCOPHEROL + ACIDE ASCORBIQUE", presentation: "solution buvable multivitaminée du prématuré et du nouveau-né de petit poids", fabriquant: "LABORATOIRE DEBAENE", laboratoire: "DEBAENE" },
  { codeProduit: "47387", nomCommercial: "CALCIUM D3 SANDOZ 500MG/400UI CP A MÂCHER BTE(60) SANDOZ", dci: "CARBONATE DE CALCIUM (500MG CALCIUM) + CHOLECALCIFEROL 400UI", presentation: "comprimé à mâcher supplémentation phosphocalcique et ostéoporose, boîte de 60", fabriquant: "SANDOZ / NOVARTIS", laboratoire: "SANDOZ" },
  { codeProduit: "47388", nomCommercial: "CALPEROS D3 500MG/400UI CP A SUCER BTE(60) INNOTECH", dci: "CARBONATE DE CALCIUM 1250MG + CHOLECALCIFEROL 400UI", presentation: "comprimé à sucer goût citron, boîte de 60", fabriquant: "LABORATOIRES INNOTECH INTERNATIONAL", laboratoire: "INNOTECH" },
  { codeProduit: "47389", nomCommercial: "CALCIBRONAT 2G CP EFFERVESCENT BTE(20) BAGO / SERVIER", dci: "BROMOGALACTOGLUCONATE DE CALCIUM", presentation: "comprimé effervescent sédatif léger et apport calcique, boîte de 20", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER" },
  { codeProduit: "47390", nomCommercial: "MAGNE B6 CP PELL BTE(60) SANOFI", dci: "LACTATE DE MAGNESIUM DIHYDRATE 470MG + PYRIDOXINE (B6) 5MG", presentation: "comprimé pelliculé traitement des carences en magnésium et nervosité, boîte de 60", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "47391", nomCommercial: "MAGNE B6 SOL BUV AMPOULE(10ML) BTE(10) SANOFI", dci: "PIDOLATE DE MAGNESIUM 936MG + PYRIDOXINE 10MG", presentation: "solution buvable en ampoules autocassables de 10ml, boîte de 10", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "47392", nomCommercial: "MAGNE B6 INTENSE CP PELL BTE(30) SANOFI", dci: "CITRATE DE MAGNESIUM 300MG + PYRIDOXINE (B6) 2.5MG", presentation: "comprimé formule renforcée fatigue musculaire et nerveuse, boîte de 30", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI" },
  { codeProduit: "47393", nomCommercial: "SUVRADYN INTENSIA CP EFFERVESCENT BTE(30) BAYER", dci: "MULTIVITAMINES (13 VITAMINES) + MINERAUX (9 OLIGO-ELEMENTS) + COENZYME Q10", presentation: "comprimés effervescents recharge d'énergie et vitalité quotidienne, boîte de 30", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47394", nomCommercial: "ALVITYL COMPRIMES ENROBES BTE(40) URGO", dci: "12 VITAMINES + 8 MINERAUX ET OLIGO-ELEMENTS", presentation: "comprimés enrobés petite taille faciles à avaler dès 6 ans, boîte de 40", fabriquant: "LABORATOIRES URGO", laboratoire: "URGO HEALTHCARE" },
  { codeProduit: "47395", nomCommercial: "ALVITYL SIROP MULTIVITAMINE FL(150ML) URGO", dci: "COMPLEXE DE 11 VITAMINES PEDIATRIQUES", presentation: "sirop goût chocolat-orange sous flacon pressurisé anti-oxydation 150ml", fabriquant: "LABORATOIRES URGO", laboratoire: "URGO HEALTHCARE" },
  { codeProduit: "47396", nomCommercial: "AZINC OPTIMAL GELULE BTE(60) ARKOPHARMA", dci: "12 VITAMINES + 8 MINERAUX ET OLIGO-ELEMENTS", presentation: "gélules fortifiantes contre la fatigue et surmenage, boîte de 60", fabriquant: "LABORATOIRES ARKOPHARMA", laboratoire: "ARKOPHARMA" },
  { codeProduit: "47397", nomCommercial: "ARKOCOER / ARKOGELULES CHARBON VEGETAL CAPSULE BTE(45) ARKOPHARMA", dci: "POUDRE DE CHARBON ACTIF VEGETAL 225MG", presentation: "gélules phytothérapie confort digestif et ballonnements, boîte de 45", fabriquant: "LABORATOIRES ARKOPHARMA", laboratoire: "ARKOPHARMA" },
  { codeProduit: "47398", nomCommercial: "ARKOGELULES HARPAGOPHYTUM GELULE BTE(45) ARKOPHARMA", dci: "POUDRE DE RACINE D'HARPAGOPHYTUM 330MG", presentation: "gélules phytothérapie souplesse articulaire et douleurs articulaires minoritaires", fabriquant: "LABORATOIRES ARKOPHARMA", laboratoire: "ARKOPHARMA" },
  { codeProduit: "47399", nomCommercial: "ARKOGELULES GINKGO BILOBA GELULE BTE(45) ARKOPHARMA", dci: "POUDRE DE FEUILLE DE GINKGO BILOBA 190MG", presentation: "gélules phytothérapie circulation cérébrale et mémoire, boîte de 45", fabriquant: "LABORATOIRES ARKOPHARMA", laboratoire: "ARKOPHARMA" },
  { codeProduit: "47400", nomCommercial: "ARKOGELULES GINSENG GELULE BTE(45) ARKOPHARMA", dci: "POUDRE DE RACINE DE GINSENG 390MG", presentation: "gélules phytothérapie tonique physique et intellectuel, boîte de 45", fabriquant: "LABORATOIRES ARKOPHARMA", laboratoire: "ARKOPHARMA" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 7 (47401 - 47530) : PRODUITS DE PHARMACIE OFFICINE, ANTHEL, FORACORT, METEOSPASMYL, PHLOROGLUCINOL & OTC EN VENTE LIBRE
  // -------------------------------------------------------------
  // --- ANTHELMINTIQUES & VERMIFUGES OFFICINAUX (ANTHEL, ALBENDAZOLE, ETC.) ---
  { codeProduit: "47401", nomCommercial: "ANTHEL 400MG CP A CROQUER BTE(1) CIPLA", dci: "ALBENDAZOLE", presentation: "comprimé à croquer vermifuge dose unique oxyurose ascaridiose ankylostomiose 400mg", fabriquant: "CIPLA LTD", laboratoire: "CIPLA / PHARMACIE OFFICINE MADAGASCAR" },
  { codeProduit: "47402", nomCommercial: "ANTHEL 400MG/10ML SUSP BUV FL(10ML) CIPLA", dci: "ALBENDAZOLE", presentation: "suspension buvable pédiatrique goût fruité dose unique, flacon de 10ml", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },
  { codeProduit: "47403", nomCommercial: "ANTHEL 200MG CP A CROQUER BTE(2) CIPLA", dci: "ALBENDAZOLE", presentation: "comprimé à croquer pédiatrique 200mg, boîte de 2", fabriquant: "CIPLA LTD", laboratoire: "CIPLA" },
  { codeProduit: "47404", nomCommercial: "ALBEN 400MG CP A CROQUER BTE(1) SALAMA", dci: "ALBENDAZOLE", presentation: "comprimé à croquer antiparasitaire vermifuge national 400mg, sous blister de 1", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47405", nomCommercial: "ZENTEL 400MG CP A CROQUER BTE(1) GSK", dci: "ALBENDAZOLE", presentation: "comprimé à croquer anthelminthique polyvalent 400mg, boîte de 1", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47406", nomCommercial: "ZENTEL 400MG/10ML SUSP BUV FL(10ML) GSK", dci: "ALBENDAZOLE", presentation: "suspension buvable 400mg/10ml, flacon unitaire de 10ml", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47407", nomCommercial: "FLUVERMAL 100MG CP BTE(6) JANSSEN", dci: "FLUBENDAZOLE", presentation: "comprimé anthelminthique oxyures et ascaris, boîte de 6", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47408", nomCommercial: "FLUVERMAL 2% SUSP BUV FL(30ML) JANSSEN", dci: "FLUBENDAZOLE", presentation: "suspension buvable pédiatrique avec cuillère-mesure, flacon de 30ml", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47409", nomCommercial: "VERMOX 100MG CP BTE(6) JANSSEN", dci: "MEBENDAZOLE", presentation: "comprimé vermifuge polyvalent 100mg, boîte de 6", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47410", nomCommercial: "COMBANTRIN 125MG CP BTE(6) PFIZER", dci: "PYRANTEL PAMOATE", presentation: "comprimé vermifuge traitement des oxyures et ascaris, boîte de 6", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47411", nomCommercial: "COMBANTRIN 2.5% SUSP BUV FL(15ML) PFIZER", dci: "PYRANTEL PAMOATE", presentation: "suspension buvable pédiatrique goût caramel 15ml", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },

  // --- ANTI-ASTHMATIQUES INHALES & PNEUMOLOGIE OFFICINE (FORACORT, BUDESONIDE, SERETIDE, VENTOLINE, ETC.) ---
  { codeProduit: "47412", nomCommercial: "FORACORT 100 INHALER 200 DOSES CIPLA", dci: "FORMOTEROL FUMARATE 6MCG + BUDESONIDE 100MCG", presentation: "aérosol inhalateur doseur fixe traitement continu de l'asthme, 200 doses", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },
  { codeProduit: "47413", nomCommercial: "FORACORT 200 INHALER 200 DOSES CIPLA", dci: "FORMOTEROL FUMARATE 6MCG + BUDESONIDE 200MCG", presentation: "aérosol inhalateur doseur asthme et BPCO, 200 doses", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },
  { codeProduit: "47414", nomCommercial: "FORACORT 400 INHALER 200 DOSES CIPLA", dci: "FORMOTEROL FUMARATE 12MCG + BUDESONIDE 400MCG", presentation: "aérosol inhalateur forte dose asthme sévère / BPCO, 200 doses", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },
  { codeProduit: "47415", nomCommercial: "FORACORT 200 FORCAPS / INHALAPS BTE(30) CIPLA", dci: "FORMOTEROL 6MCG + BUDESONIDE 200MCG", presentation: "gélules de poudre pour inhalation avec dispositif Transhaler, boîte de 30", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },
  { codeProduit: "47416", nomCommercial: "FORACORT 400 FORCAPS / INHALAPS BTE(30) CIPLA", dci: "FORMOTEROL 12MCG + BUDESONIDE 400MCG", presentation: "gélules de poudre pour inhalation forte dose avec inhalateur, boîte de 30", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },
  { codeProduit: "47417", nomCommercial: "BUDECORT 100MCG INHALER 200 DOSES CIPLA", dci: "BUDESONIDE", presentation: "aérosol inhalateur corticoïde inhalé de fond asthme, 200 doses", fabriquant: "CIPLA LTD", laboratoire: "CIPLA" },
  { codeProduit: "47418", nomCommercial: "BUDECORT 200MCG INHALER 200 DOSES CIPLA", dci: "BUDESONIDE", presentation: "aérosol inhalateur 200mcg/dose, 200 doses", fabriquant: "CIPLA LTD", laboratoire: "CIPLA" },
  { codeProduit: "47419", nomCommercial: "BUDECORT RESPULES 0.5MG/2ML SOL P/NEBULISATION BTE(5) CIPLA", dci: "BUDESONIDE", presentation: "suspension pour nébulisation par nébuliseur pneumatique, 5 respules de 2ml", fabriquant: "CIPLA LTD", laboratoire: "CIPLA" },
  { codeProduit: "47420", nomCommercial: "DUOLIN RESPULES SOL P/NEBULISATION BTE(5) CIPLA", dci: "IPRATROPIUM BROMURE 500MCG + SALBUTAMOL SULFATE 2.5MG", presentation: "solution pour nébulisation crise d'asthme grave / exacerbation BPCO, 5 doses de 2.5ml", fabriquant: "CIPLA LTD", laboratoire: "CIPLA" },
  { codeProduit: "47421", nomCommercial: "DUOLIN INHALER 200 DOSES CIPLA", dci: "IPRATROPIUM BROMURE 20MCG + SALBUTAMOL 100MCG", presentation: "aérosol inhalateur bronchodilatateur associé, 200 doses", fabriquant: "CIPLA LTD", laboratoire: "CIPLA" },
  { codeProduit: "47422", nomCommercial: "ASTHALIN 100MCG INHALER 200 DOSES CIPLA", dci: "SALBUTAMOL SULFATE", presentation: "aérosol inhalateur bronchodilatateur d'action rapide secours asthme, 200 doses", fabriquant: "CIPLA LTD", laboratoire: "CIPLA" },
  { codeProduit: "47423", nomCommercial: "SERETIDE DISKUS 100MCG/50MCG PDR INHALATION BTE(60 DOSES) GSK", dci: "FLUTICASONE PROPIONATE 100MCG + SALMETEROL 50MCG", presentation: "inhalateur de poudre sèche pour inhalation, 60 doses", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47424", nomCommercial: "SERETIDE DISKUS 250MCG/50MCG PDR INHALATION BTE(60 DOSES) GSK", dci: "FLUTICASONE PROPIONATE 250MCG + SALMETEROL 50MCG", presentation: "inhalateur de poudre sèche dose moyenne, 60 doses", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47425", nomCommercial: "SERETIDE DISKUS 500MCG/50MCG PDR INHALATION BTE(60 DOSES) GSK", dci: "FLUTICASONE PROPIONATE 500MCG + SALMETEROL 50MCG", presentation: "inhalateur de poudre sèche forte dose, 60 doses", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47426", nomCommercial: "SERETIDE SPRAY 125MCG/25MCG SUSP INHALATION 120 DOSES GSK", dci: "FLUTICASONE PROPIONATE 125MCG + SALMETEROL 25MCG", presentation: "aérosol doseur avec compteur de doses, 120 doses", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47427", nomCommercial: "SYMBICORT TURBUHALER 100MCG/6MCG PDR INHALATION (120 DOSES) ASTRAZENECA", dci: "BUDESONIDE 100MCG + FORMOTEROL FUMARATE 6MCG", presentation: "inhalateur de poudre traitement de fond et de secours asthme, 120 doses", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47428", nomCommercial: "SYMBICORT TURBUHALER 200MCG/6MCG PDR INHALATION (120 DOSES) ASTRAZENECA", dci: "BUDESONIDE 200MCG + FORMOTEROL FUMARATE 6MCG", presentation: "inhalateur de poudre dose standard asthme/BPCO, 120 doses", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47429", nomCommercial: "SYMBICORT TURBUHALER 400MCG/12MCG PDR INHALATION (60 DOSES) ASTRAZENECA", dci: "BUDESONIDE 400MCG + FORMOTEROL FUMARATE 12MCG", presentation: "inhalateur de poudre forte dose, 60 doses", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47430", nomCommercial: "VENTOLINE 100MCG/DOSE SUSP INHALATION AEROSOL 200 DOSES GSK", dci: "SALBUTAMOL SULFATE", presentation: "aérosol doseur bronchodilatateur de secours crise d'asthme, 200 doses", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47431", nomCommercial: "VENTOLINE 2MG/5ML SIROP FL(150ML) GSK", dci: "SALBUTAMOL", presentation: "sirop bronchodilatateur pédiatrique avec cuillère-mesure, flacon de 150ml", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47432", nomCommercial: "BRICANYL 0.5MG/ML SOL INJ SC/IV AMP BTE(5) ASTRAZENECA", dci: "TERBUTALINE SULFATE", presentation: "solution injectable crise d'asthme aiguë grave et tocolyse, 5 ampoules de 1ml", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47433", nomCommercial: "BRICANYL TURBUHALER 0.5MG/DOSE PDR INHALATION (100 DOSES) ASTRAZENECA", dci: "TERBUTALINE SULFATE", presentation: "poudre pour inhalation à déclenchement inspiratoire, 100 doses", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },

  // --- METEOSPASMYL, PHLOROGLUCINOL & ANTISPASMODIQUES DIGESTIFS ---
  { codeProduit: "47434", nomCommercial: "METEOSPASMYL CAPSULE MOLLE BTE(20) MAYOLY SPINDLER", dci: "ALVERINE CITRATE 60MG + SIMETHICONE 300MG", presentation: "capsule molle antispasmodique et antiflatulent ballonnement abdominal, boîte de 20", fabriquant: "LABORATOIRES MAYOLY SPINDLER", laboratoire: "MAYOLY SPINDLER FRANCE" },
  { codeProduit: "47435", nomCommercial: "METEOSPASMYL CAPSULE MOLLE BTE(40) MAYOLY SPINDLER", dci: "ALVERINE CITRATE 60MG + SIMETHICONE 300MG", presentation: "capsule molle grand format spasmes digestifs et météorisme, boîte de 40", fabriquant: "LABORATOIRES MAYOLY SPINDLER", laboratoire: "MAYOLY SPINDLER FRANCE" },
  { codeProduit: "47436", nomCommercial: "SPASFON 80MG CP PELL BTE(30) TEVA", dci: "PHLOROGLUCINOL 80MG + TRIMETHYLPHLOROGLUCINOL 80MG", presentation: "comprimé pelliculé antispasmodique musculotrope, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47437", nomCommercial: "SPASFON 40MG/4ML SOL INJ AMP BTE(6) TEVA", dci: "PHLOROGLUCINOL", presentation: "solution injectable IV/IM coliques néphrétiques et hépatiques, 6 ampoules", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47438", nomCommercial: "SPASFON-LYOC 80MG CP LYOPHILISAT BTE(10) TEVA", dci: "PHLOROGLUCINOL HYDRATE", presentation: "lyophilisat oral à fondre sous la langue sans eau, boîte de 10", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47439", nomCommercial: "SPASFON-LYOC 160MG CP LYOPHILISAT BTE(5) TEVA", dci: "PHLOROGLUCINOL HYDRATE", presentation: "lyophilisat oral double dose 160mg, boîte de 5", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47440", nomCommercial: "PHLOROGLUCINOL BIOGARAN 80MG CP DISPERSIBLE BTE(30)", dci: "PHLOROGLUCINOL HYDRATE", presentation: "comprimé orodispersible à dissoudre dans l'eau ou sous la langue, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47441", nomCommercial: "PHLOROGLUCINOL EG 80MG CP DISPERSIBLE BTE(30)", dci: "PHLOROGLUCINOL", presentation: "comprimé orodispersible antispasmodique générique, boîte de 30", fabriquant: "EG LABO", laboratoire: "EG LABO EUROGENERICS" },
  { codeProduit: "47442", nomCommercial: "PHLOROGLUCINOL SANDOZ 80MG CP DISPERSIBLE BTE(30)", dci: "PHLOROGLUCINOL", presentation: "comprimé orodispersible 80mg, boîte de 30", fabriquant: "SANDOZ SAS", laboratoire: "SANDOZ" },
  { codeProduit: "47443", nomCommercial: "PHLOROGLUCINOL MYLAN / VIATRIS 80MG CP DISPERSIBLE BTE(30)", dci: "PHLOROGLUCINOL", presentation: "comprimé orodispersible, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS" },
  { codeProduit: "47444", nomCommercial: "PHLOROGLUCINOL ARROW 80MG CP DISPERSIBLE BTE(30)", dci: "PHLOROGLUCINOL", presentation: "comprimé orodispersible, boîte de 30", fabriquant: "LABORATOIRES ARROW", laboratoire: "ARROW GENERIQUES" },
  { codeProduit: "47445", nomCommercial: "PHLOROGLUCINOL SALAMA 80MG CP SEC BTE(30)", dci: "PHLOROGLUCINOL", presentation: "comprimé sécable antispasmodique essentiel national, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47446", nomCommercial: "DEBRIDAT 100MG CP PELL BTE(30) VIATRIS", dci: "TRIMEBUTINE MALEATE", presentation: "comprimé pelliculé régulateur de la motricité intestinale, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47447", nomCommercial: "DEBRIDAT 200MG CP PELL BTE(30) VIATRIS", dci: "TRIMEBUTINE MALEATE", presentation: "comprimé pelliculé fort 200mg colopathie fonctionnelle, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47448", nomCommercial: "DEBRIDAT 4.8MG/ML GRANULES P/SUSP BUV FL(250ML) VIATRIS", dci: "TRIMEBUTINE", presentation: "granulés pour suspension buvable pédiatrique avec mesurette, flacon 250ml", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47449", nomCommercial: "TRIMEBUTINE BIOGARAN 100MG CP BTE(30)", dci: "TRIMEBUTINE MALEATE", presentation: "comprimé générique régulateur du transit, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47450", nomCommercial: "DUSPATALIN 135MG CP PELL BTE(30) ABBOTT", dci: "MEBEVERINE CHLORHYDRATE", presentation: "comprimé pelliculé antispasmodique colique 135mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "47451", nomCommercial: "DUSPATALIN 200MG GELULE LP BTE(30) ABBOTT", dci: "MEBEVERINE CHLORHYDRATE", presentation: "gélule à libération prolongée 200mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "47452", nomCommercial: "DICETEL 50MG CP PELL BTE(40) ABBOTT", dci: "PINAVERIUM BROMURE", presentation: "comprimé pelliculé antispasmodique sélectif du tractus gastro-intestinal, boîte 40", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },
  { codeProduit: "47453", nomCommercial: "DICETEL 100MG CP PELL BTE(20) ABBOTT", dci: "PINAVERIUM BROMURE", presentation: "comprimé pelliculé 100mg, boîte de 20", fabriquant: "ABBOTT PRODUCTS", laboratoire: "ABBOTT" },

  // --- GASTRO-ENTEROLOGIE, ANTI-DIARRHEIQUES & FLORE OFFICINE (SMECTA, ULTRA-LEVURE, IMODIUM, ERCEFURYL, ETC.) ---
  { codeProduit: "47454", nomCommercial: "SMECTA 3G PDR P/SUSP BUV SACHET BTE(30) IPSEN", dci: "DIOSMECTITE 3G", presentation: "poudre pour suspension buvable pansement intestinal antidiarrhéique, 30 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN FRANCE" },
  { codeProduit: "47455", nomCommercial: "SMECTA FRAISE / BANANE PDR P/SUSP BUV SACHET BTE(30) IPSEN", dci: "DIOSMECTITE 3G", presentation: "poudre pour suspension buvable pédiatrique arômatisée, 30 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN FRANCE" },
  { codeProduit: "47456", nomCommercial: "SMECTAGO 3G SUSP BUV SACHET PRÊT A L'EMPLOI BTE(12) IPSEN", dci: "DIOSMECTITE 3G", presentation: "suspension buvable prête à boire en sachet-dose pour adultes et enfants dès 15 ans, boîte de 12", fabriquant: "IPSEN PHARMA", laboratoire: "IPSEN FRANCE" },
  { codeProduit: "47457", nomCommercial: "ULTRA-LEVURE 50MG GELULE BTE(50) BIOCODEX", dci: "SACCHAROMYCES BOULARDII CNCM I-745", presentation: "gélule antidiarrhéique d'origine fongique et protecteur de la flore intestinale, boîte 50", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "47458", nomCommercial: "ULTRA-LEVURE 200MG GELULE BTE(30) BIOCODEX", dci: "SACCHAROMYCES BOULARDII CNCM I-745", presentation: "gélule forte dose 200mg préventions diarrhées sous antibiotiques, boîte de 30", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "47459", nomCommercial: "ULTRA-LEVURE 200MG SACHET PDR P/SUSP BUV BTE(14) BIOCODEX", dci: "SACCHAROMYCES BOULARDII", presentation: "poudre pour suspension buvable en sachets pour enfants, boîte de 14", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "47460", nomCommercial: "IMODIUM 2MG GELULE BTE(12) JANSSEN", dci: "LOPERAMIDE CHLORHYDRATE", presentation: "gélule ralentisseur du transit intestinal antidiarrhéique aigu, boîte de 12", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47461", nomCommercial: "IMODIUMCAP 2MG GELULE BTE(12) JANSSEN", dci: "LOPERAMIDE CHLORHYDRATE", presentation: "gélule sous format de poche, boîte de 12", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47462", nomCommercial: "IMODIUM LINGUAL 2MG CP LYOPHILISAT BTE(12) JANSSEN", dci: "LOPERAMIDE", presentation: "lyophilisat oral orodispersible se dissolvant instantanément sur la langue, boîte de 12", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47463", nomCommercial: "ERCEFURYL 200MG GELULE BTE(28) SANOFI", dci: "NIFUROXAZIDE", presentation: "gélule antiseptique intestinal diarrhées aiguës présumées bactériennes, boîte de 28", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47464", nomCommercial: "ERCEFURYL 4% SUSP BUV FL(90ML) SANOFI", dci: "NIFUROXAZIDE", presentation: "suspension buvable pédiatrique avec cuillère-mesure 90ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47465", nomCommercial: "NIFUROXAZIDE BIOGARAN 200MG GELULE BTE(28)", dci: "NIFUROXAZIDE", presentation: "gélule générique antiseptique intestinal, boîte de 28", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47466", nomCommercial: "MOTILIUM 10MG CP PELL BTE(30) JANSSEN", dci: "DOMPERIDONE", presentation: "comprimé pelliculé antiémétique et procinétique soulagement nausées et vomissements", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47467", nomCommercial: "PRIMPERAN 10MG CP SEC BTE(40) SANOFI", dci: "METOCLOPRAMIDE CHLORHYDRATE", presentation: "comprimé sécable modifier motricité œso-gastrique et antiémétique 10mg, boîte de 40", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47468", nomCommercial: "VOGALENE 15MG GELULE BTE(20) EUROAPI / SANOFI", dci: "METOPIMAZINE", presentation: "gélule antiémétique traitement des nausées et vomissements, boîte de 20", fabriquant: "EUROAPI FRANCE", laboratoire: "EUROAPI / SANOFI" },
  { codeProduit: "47469", nomCommercial: "VOGALIB 7.5MG CP LYOPHILISAT SANS SUCRE BTE(8) EUROAPI", dci: "METOPIMAZINE", presentation: "lyophilisat oral mal des transports et nausées passagères sans eau, boîte de 8", fabriquant: "EUROAPI FRANCE", laboratoire: "EUROAPI" },

  // --- DERMATOLOGIE & ANTIFONGIQUES OFFICINE (DACTARIN, PEVARYL, MYCOSTER, LAMISIL, ETC.) ---
  { codeProduit: "47470", nomCommercial: "DACTARIN 2% GEL BUCCAL TUBE(40G) JANSSEN", dci: "MICONAZOLE", presentation: "gel buccal traitement des candidoses oropharyngées (muguet buccal), tube de 40g avec cuillère", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47471", nomCommercial: "DACTARIN 2% POUDRE P/APPLICATION CUTANEE FL(20G) JANSSEN", dci: "MICONAZOLE NITRATE", presentation: "poudre dermique intertrigo des plis et pieds d'athlète, flacon saupoudreur 20g", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47472", nomCommercial: "PEVARYL 1% CREME TUBE(30G) JANSSEN", dci: "ECONAZOLE NITRATE", presentation: "crème antifongique dermatomycoses et intertrigo, tube de 30g", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47473", nomCommercial: "PEVARYL 150MG SUPPOSITOIRE VAGINAL BTE(3) JANSSEN", dci: "ECONAZOLE NITRATE", presentation: "ovule gynécologique traitement mycoses vulvo-vaginales, boîte de 3", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47474", nomCommercial: "PEVARYL LAIT FL(150ML) JANSSEN", dci: "ECONAZOLE NITRATE", presentation: "émulsion fluide cutanée pityriasis versicolor et grandes surfaces, flacon 150ml", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "47475", nomCommercial: "MYCOSTER 1% CREME TUBE(30G) PIERRE FABRE", dci: "CICLOPIROX OLAMINE", presentation: "crème antifongique dermatologique mycoses cutanées, tube de 30g", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47476", nomCommercial: "MYCOSTER 1% SOLUTION P/APPLICATION CUTANEE FL(30ML) PIERRE FABRE", dci: "CICLOPIROX OLAMINE", presentation: "solution fluide pour zones velues et cuir chevelu, flacon de 30ml", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47477", nomCommercial: "MYCOSTER 8% VERNIS A ONGLES FL(3ML) PIERRE FABRE", dci: "CICLOPIROX", presentation: "vernis à ongles médicamenteux mycoses des ongles (onychomycoses), flacon 3ml", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47478", nomCommercial: "LAMISIL 1% CREME TUBE(15G) HALEON / NOVARTIS", dci: "TERBINAFINE CHLORHYDRATE", presentation: "crème antifongique fongicide dermatophyties et pied d'athlète, tube de 15g", fabriquant: "HALEON / NOVARTIS", laboratoire: "HALEON FRANCE" },
  { codeProduit: "47479", nomCommercial: "LAMISIL 250MG CP SEC BTE(14) NOVARTIS / HALEON", dci: "TERBINAFINE", presentation: "comprimé sécable antifongique systémique onychomycoses et mycoses sévères, boîte 14", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },

  // --- CIRCULATION, VEINOTONIQUES & ANTI-INFLAMMATOIRES OFFICINE (DAFLON, CYCLO 3, MAXILASE, ANTI-HISTAMINIK) ---
  { codeProduit: "47480", nomCommercial: "DAFLON 500MG CP PELL BTE(60) SERVIER", dci: "FRACTION FLAVONOIQUE PURIFIEE MICRONISEE (450MG DIOSMINE + 50MG HESPERIDINE)", presentation: "comprimé pelliculé veinotonique et vasculoprotecteur insuffisance veineuse / hémorroïdes", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47481", nomCommercial: "DAFLON 1000MG CP PELL BTE(30) SERVIER", dci: "FRACTION FLAVONOIQUE PURIFIEE MICRONISEE 1000MG", presentation: "comprimé haute dose crise hémorroïdaire aiguë, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47482", nomCommercial: "CYCLO 3 FORT GELULE BTE(30) PIERRE FABRE", dci: "EXTRAIT DE RUSCUS (FRAGON) + HESPERIDINE METHYLCHALCONE + ACIDE ASCORBIQUE", presentation: "gélule veinotonique et protecteur vasculaire jambe lourde et crise hémorroïdaire", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47483", nomCommercial: "GINKOR FORT GELULE BTE(30) TONIPHARM", dci: "EXTRAIT DE GINKGO BILOBA + TROXERUTINE + HEPTAMINOL CHLORHYDRATE", presentation: "gélule troubles de la circulation veineuse et lymphatique, boîte de 30", fabriquant: "LABORATOIRES TONIPHARM", laboratoire: "TONIPHARM" },
  { codeProduit: "47484", nomCommercial: "MAXILASE 3000U CEIP/ML SIROP FL(200ML) SANOFI", dci: "ALPHA-AMYLASE", presentation: "sirop enzyme à visée anti-inflammatoire maux de gorge peu intenses sans fièvre, flacon 200ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47485", nomCommercial: "MAXILASE 2000U CEIP CP PELL BTE(15) SANOFI", dci: "ALPHA-AMYLASE", presentation: "comprimé pelliculé anti-inflammatoire ORL adulte, boîte de 15", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47486", nomCommercial: "STREPSILS MIEL CITRON CP A SUCER BTE(24) RECKITT BENCKISER", dci: "AMYLMETACRESOL + ALCOOL DICHLOROBENZYLIQUE", presentation: "pastilles antiseptiques maux de gorge peu intenses, boîte de 24", fabriquant: "RECKITT BENCKISER HEALTHCARE", laboratoire: "RECKITT BENCKISER" },
  { codeProduit: "47487", nomCommercial: "STREPSILS INTENSE CP A SUCER BTE(16) RECKITT BENCKISER", dci: "FLURBIPROFENE 8.75MG", presentation: "pastilles anti-inflammatoire antalgique maux de gorge aigus, boîte de 16", fabriquant: "RECKITT BENCKISER HEALTHCARE", laboratoire: "RECKITT BENCKISER" },
  { codeProduit: "47488", nomCommercial: "DRILL CP A SUCER SANS SUCRE BTE(24) PIERRE FABRE", dci: "CHLORHEXIDINE DIGLUCONATE 3MG + TETRACAINE CHLORHYDRATE 0.2MG", presentation: "pastilles à sucer antiseptique et anesthésique local maux de gorge intenses", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47489", nomCommercial: "HUMEX RHUME CP & GELULE BTE(16) URGO", dci: "PARACETAMOL + PSEUDOEPHEDRINE + CHLORPHENAMINE", presentation: "traitement jour et nuit des symptômes du rhume (écoulement nasal, bouché, maux de tête)", fabriquant: "LABORATOIRES URGO", laboratoire: "URGO HEALTHCARE" },
  { codeProduit: "47490", nomCommercial: "RHINADVIL CP PELL BTE(20) HALEON / PFIZER", dci: "IBUPROFENE 200MG + PSEUDOEPHEDRINE CHLORHYDRATE 30MG", presentation: "comprimé pelliculé décongestionnant nasal et anti-inflammatoire rhume, boîte de 20", fabriquant: "HALEON / PFIZER", laboratoire: "HALEON" },
  { codeProduit: "47491", nomCommercial: "FERVEX ADULTE SANS SUCRE PDR P/SOL BUV SACHET BTE(8) UPSA", dci: "PARACETAMOL 500MG + PHENIRAMINE MALEATE 25MG + VITAMINE C 200MG", presentation: "sachets pour solution buvable état grippal et rhinite, boîte de 8", fabriquant: "UPSA SAS", laboratoire: "UPSA FRANCE" },
  { codeProduit: "47492", nomCommercial: "FERVEX ENFANT PDR P/SOL BUV SACHET BTE(8) UPSA", dci: "PARACETAMOL 280MG + PHENIRAMINE MALEATE 10MG + VITAMINE C 100MG", presentation: "sachets pédiatriques goût banano-fraise (6 à 15 ans), boîte de 8", fabriquant: "UPSA SAS", laboratoire: "UPSA FRANCE" },
  { codeProduit: "47493", nomCommercial: "AERIUS 5MG CP PELL BTE(30) ORGANON", dci: "DESLORATADINE", presentation: "comprimé pelliculé antihistaminique anti-H1 non sédatif rhinite allergique & urticaire 5mg", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47494", nomCommercial: "AERIUS 0.5MG/ML SOL BUV FL(150ML) ORGANON", dci: "DESLORATADINE", presentation: "solution buvable pédiatrique avec seringue pour administration orale, flacon 150ml", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47495", nomCommercial: "CLARITYNE 10MG CP SEC BTE(15) BAYER", dci: "LORATADINE", presentation: "comprimé sécable antihistaminique anti-H1, boîte de 15", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47496", nomCommercial: "ZYRTEC 10MG CP PELL SEC BTE(15) UCB", dci: "CETIRIZINE DICHLORHYDRATE", presentation: "comprimé pelliculé sécable anti-H1 allergie saisonnière, boîte de 15", fabriquant: "UCB PHARMA", laboratoire: "UCB" },
  { codeProduit: "47497", nomCommercial: "ZYRTECSET 10MG CP PELL SEC BTE(7) UCB", dci: "CETIRIZINE DICHLORHYDRATE", presentation: "comprimé pelliculé conseil d'officine court terme, boîte de 7", fabriquant: "UCB PHARMA", laboratoire: "UCB" },

  // --- CORTICOIDES GENERAL & INJECTABLES OFFICINAUX ---
  { codeProduit: "47498", nomCommercial: "BIPROSPAN SUSP INJ AMP BTE(1) ORGANON", dci: "BETAMETHASONE DIPROPIONATE 5MG + BETAMETHASONE PHOSPHATE DISODIQUE 2MG", presentation: "suspension injectable IM/intra-articulaire corticoïde retard d'action rapide et prolongée", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47499", nomCommercial: "KENACORT RETARD 40MG/1ML SUSP INJ AMP BTE(1) BMS", dci: "TRIAMCINOLONE ACETONIDE", presentation: "suspension injectable retard IM/intra-articulaire affections rhumatismales", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS" },
  { codeProduit: "47500", nomCommercial: "CELESTENE 2MG CP DISPERSIBLE BTE(30) ORGANON", dci: "BETAMETHASONE", presentation: "comprimé sécable dispersible corticoïde synthèse anti-inflammatoire 2mg, boîte de 30", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47501", nomCommercial: "CELESTENE 0.05% SOL BUV GTTES FL(30ML) ORGANON", dci: "BETAMETHASONE", presentation: "solution buvable en gouttes (1ml = 40 gouttes = 0.5mg), flacon compte-gouttes 30ml", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON" },
  { codeProduit: "47502", nomCommercial: "SOLUPRED 20MG CP EFFERVESCENT BTE(20) SANOFI", dci: "PREDNISOLONE METASULFOBENZOATE SODIQUE", presentation: "comprimé effervescent corticoïde de référence 20mg, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47503", nomCommercial: "SOLUPRED 5MG CP ORODISPERSIBLE BTE(30) SANOFI", dci: "PREDNISOLONE", presentation: "comprimé orodispersible pédiatrique se fondant dans la bouche, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47504", nomCommercial: "PREDNISOLONE SALAMA 5MG CP BTE(100)", dci: "PREDNISOLONE", presentation: "comprimé anti-inflammatoire stéroïdien essentiel national, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47505", nomCommercial: "CORTANCYL 5MG CP SEC BTE(30) SANOFI", dci: "PREDNISONE", presentation: "comprimé sécable corticoïde 5mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47506", nomCommercial: "CORTANCYL 20MG CP SEC BTE(20) SANOFI", dci: "PREDNISONE", presentation: "comprimé sécable corticoïde 20mg, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // --- ANTIBIOTIQUES OFFICINAUX FREQUENTEMENT PRESCRITS & DISPENSES ---
  { codeProduit: "47507", nomCommercial: "AUGMENTIN 1G/125MG ADULTE PDR P/SUSP BUV SACHET BTE(12) GSK", dci: "AMOXICILLINE 1000MG + ACIDE CLAVULANIQUE 125MG", presentation: "poudre pour suspension buvable en sachets-dose, boîte de 12", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47508", nomCommercial: "AUGMENTIN 500MG/62.5MG ADULTE CP PELL BTE(16) GSK", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 62.5MG", presentation: "comprimé pelliculé, boîte de 16", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47509", nomCommercial: "AUGMENTIN ENFANT 100MG/12.5MG/ML PDR P/SUSP BUV FL(60ML) GSK", dci: "AMOXICILLINE + ACIDE CLAVULANIQUE", presentation: "poudre pour suspension buvable pédiatrique avec seringue graduée en kg", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47510", nomCommercial: "AUGMENTIN NOURRISSON 80MG/10MG/ML PDR P/SUSP BUV FL(60ML) GSK", dci: "AMOXICILLINE + ACIDE CLAVULANIQUE", presentation: "poudre pour suspension buvable nourrisson avec pipette graduée, flacon 60ml", fabriquant: "GLAXOSMITHKLINE", laboratoire: "GSK FRANCE" },
  { codeProduit: "47511", nomCommercial: "OAMOX 500MG GELULE BTE(20) MEDICO LABS / PHARMALAGASY", dci: "AMOXICILLINE TRIHYDRATE", presentation: "gélule aminopénicilline de première intention 500mg, boîte de 20", fabriquant: "MEDICO LABS / PHARMALAGASY", laboratoire: "PHARMALAGASY MADAGASCAR" },
  { codeProduit: "47512", nomCommercial: "OAMOX 250MG/5ML PDR P/SUSP BUV FL(60ML) MEDICO LABS", dci: "AMOXICILLINE TRIHYDRATE", presentation: "poudre pour suspension buvable pédiatrique goût banane 60ml", fabriquant: "MEDICO LABS", laboratoire: "MEDICO LABS MADAGASCAR" },
  { codeProduit: "47513", nomCommercial: "BACTRIM FORTE 800MG/160MG CP SEC BTE(10) ROCHE", dci: "SULFAMETHOXAZOLE 800MG + TRIMETHOPRIME 160MG", presentation: "comprimé sécable cotrimoxazole forte dose, boîte de 10", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47514", nomCommercial: "BACTRIM 200MG/40MG/5ML SUSP BUV FL(100ML) ROCHE", dci: "SULFAMETHOXAZOLE + TRIMETHOPRIME", presentation: "suspension buvable pédiatrique avec cuillère-mesure 100ml", fabriquant: "F. HOFFMANN-LA ROCHE", laboratoire: "ROCHE" },
  { codeProduit: "47515", nomCommercial: "CIFLOX 500MG CP PELL SEC BTE(10) BAYER", dci: "CIPROFLOXACINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable fluoroquinolone 500mg, boîte de 10", fabriquant: "BAYER HEALTHCARE", laboratoire: "BAYER" },
  { codeProduit: "47516", nomCommercial: "OFLOCET 200MG CP PELL SEC BTE(10) SANOFI", dci: "OFLOXACINE", presentation: "comprimé pelliculé sécable fluoroquinolone 200mg, boîte de 10", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47517", nomCommercial: "ZITHROMAX 250MG CP PELL BTE(6) PFIZER", dci: "AZITHROMYCINE DIHYDRATE", presentation: "comprimé pelliculé macrolide traitement court 3 jours 250mg, boîte de 6", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47518", nomCommercial: "ZITHROMAX MONODOSE 2G PDR P/SUSP BUV SACHET PFIZER", dci: "AZITHROMYCINE", presentation: "poudre pour suspension buvable sachet unitaire traitement minute des chlamydioses", fabriquant: "PFIZER MANUFACTURING", laboratoire: "PFIZER" },
  { codeProduit: "47519", nomCommercial: "FLAGYL 500MG CP PELL BTE(14) SANOFI", dci: "METRONIDAZOLE", presentation: "comprimé pelliculé nitro-imidazolé amibiase trichomonase giardiase 500mg, boîte de 14", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47520", nomCommercial: "BI-RODOGYL CP PELL BTE(10) SANOFI", dci: "SPIRAMYCINE 1.5MUI + METRONIDAZOLE 250MG", presentation: "comprimé pelliculé association dermo-dentaire staphylocoque et anaérobie, boîte de 10", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 8 (47521 - 47585) : OPHTALMO, ORL, CARDIOLOGIE, DIABETE, GYNECOLOGIE & OTC
  // -------------------------------------------------------------
  // --- OPHTALMOLOGIE & ORL OFFICINAUX ---
  { codeProduit: "47521", nomCommercial: "TOBRADEX COLLYRE FL(5ML) NOVARTIS / ALCON", dci: "TOBRAMYCINE 3MG/ML + DEXAMETHASONE 1MG/ML", presentation: "collyre en suspension anti-infectieux et anti-inflammatoire oculaire, flacon de 5ml", fabriquant: "ALCON / NOVARTIS", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "47522", nomCommercial: "DEXAFREE 1MG/ML COLLYRE EN UNIDOSES BTE(30) THEA", dci: "DEXAMETHASONE PHOSPHATE SODIQUE", presentation: "collyre en solution sans conservateur en récipient unidose, boîte de 30", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA FRANCE" },
  { codeProduit: "47523", nomCommercial: "NAABAK 4.9% COLLYRE FL(10ML) THEA", dci: "SPAGLUMATE SODIQUE (ACIDE N-ACETYL ASPARTYL GLUTAMIQUE)", presentation: "collyre anti-allergique conjonctivites allergiques sans conservateur, flacon 10ml", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA FRANCE" },
  { codeProduit: "47524", nomCommercial: "RHINOCORT 64MCG/DOSE SPRAY NASAL FL(120 DOSES) ASTRAZENECA", dci: "BUDESONIDE", presentation: "suspension pour pulvérisation nasale rhinite allergique saisonnière, 120 doses", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47525", nomCommercial: "POLYDEXA GTTES AURICULAIRES FL(10.5ML) BOUCHARA", dci: "NEOMYCINE + POLYMYXINE B + DEXAMETHASONE", presentation: "solution pour instillation auriculaire otites externes à tympan fermé, flacon 10.5ml", fabriquant: "LABORATOIRES BOUCHARA-RECORDATI", laboratoire: "BOUCHARA-RECORDATI" },
  { codeProduit: "47526", nomCommercial: "OTIPAX GTTES AURICULAIRES FL(15ML) BIOCODEX", dci: "PHENAZONE 4G + TETRACAINE CHLORHYDRATE 1G / 100G", presentation: "solution auriculaire antalgique et anesthésique local otalgies à tympan intact, flacon 15ml", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "47527", nomCommercial: "STERIMAR HYPERTONIQUE SPRAY NASAL FL(100ML) CHURCH & DWIGHT", dci: "EAU DE MER MICRODIFFUSEE ENRICHIE EN CUIVRE ET MANGANESE", presentation: "spray nasal décongestionnant nez bouché rhume rhinitES, flacon de 100ml", fabriquant: "CHURCH & DWIGHT", laboratoire: "STERIMAR FRANCE" },
  { codeProduit: "47528", nomCommercial: "PHYSIOMER JET NORMAL SPRAY NASAL FL(135ML) GILBERT", dci: "EAU DE MER NATURELLE 100% NON DILUEE", presentation: "solution de lavage nasal quotidien adulte et enfant dès 2 ans, flacon de 135ml", fabriquant: "LABORATOIRES GILBERT", laboratoire: "GILBERT FRANCE" },
  { codeProduit: "47529", nomCommercial: "ACTIFED RHUME CP BTE(15) KENVUE / J&J", dci: "PARACETAMOL 500MG + PSEUDOEPHEDRINE 60MG + TRIPROLIDINE 2.5MG", presentation: "comprimé traitement décongestionnant et antihistaminique du rhume, boîte de 15", fabriquant: "KENVUE / JOHNSON & JOHNSON", laboratoire: "KENVUE FRANCE" },
  { codeProduit: "47530", nomCommercial: "ATURGYL 0.05% SPRAY NASAL FL(10ML) SANOFI", dci: "OXYMETAZOLINE CHLORHYDRATE", presentation: "solution pour pulvérisation nasale sympathomimétique décongestionnant, flacon 10ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // --- CARDIOLOGIE, HYPERTENSION ARTERIELLE & DIABETE METABOLIQUE ---
  { codeProduit: "47531", nomCommercial: "AMLOR 5MG GELULE BTE(30) VIATRIS / PFIZER", dci: "AMLODIPINE BESILATE", presentation: "gélule inhibiteur calcique traitement HTA et angor, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS / PFIZER" },
  { codeProduit: "47532", nomCommercial: "AMLOR 10MG GELULE BTE(30) VIATRIS / PFIZER", dci: "AMLODIPINE BESILATE", presentation: "gélule fort 10mg HTA essentielle, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS / PFIZER" },
  { codeProduit: "47533", nomCommercial: "COVERSYL 5MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL ARGININE", presentation: "comprimé pelliculé inhibiteur de l'ECA HTA et insuffisance cardiaque, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47534", nomCommercial: "COVERSYL 10MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL ARGININE", presentation: "comprimé pelliculé 10mg, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47535", nomCommercial: "COVERAM 5MG/5MG CP BTE(30) SERVIER", dci: "PERINDOPRIL 5MG + AMLODIPINE 5MG", presentation: "comprimé association fixe antihypertensive IEC + inhibiteur calcique, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47536", nomCommercial: "COVERAM 10MG/5MG CP BTE(30) SERVIER", dci: "PERINDOPRIL 10MG + AMLODIPINE 5MG", presentation: "comprimé bi-thérapie HTA, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47537", nomCommercial: "TAREG 80MG CP PELL BTE(28) NOVARTIS", dci: "VALSARTAN", presentation: "comprimé pelliculé antagoniste des récepteurs de l'angiotensine II (ARA II), boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47538", nomCommercial: "TAREG 160MG CP PELL BTE(28) NOVARTIS", dci: "VALSARTAN", presentation: "comprimé pelliculé 160mg ARA II, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47539", nomCommercial: "CO-TAREG 160MG/12.5MG CP PELL BTE(28) NOVARTIS", dci: "VALSARTAN 160MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé association ARA II + diurétique thiazidique, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47540", nomCommercial: "LASILIX 40MG CP SEC BTE(30) SANOFI", dci: "FUROSEMIDE", presentation: "comprimé sécable diurétique de l'anse œdèmes et HTA, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47541", nomCommercial: "FUROSEMIDE SALAMA 40MG CP SEC BTE(100)", dci: "FUROSEMIDE", presentation: "comprimé sécable diurétique essentiel national, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47542", nomCommercial: "GLUCOPHAGE 500MG CP PELL BTE(30) MERCK", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé antidiabétique oral biguanide diabète type 2, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK" },
  { codeProduit: "47543", nomCommercial: "GLUCOPHAGE 850MG CP PELL BTE(30) MERCK", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé 850mg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK" },
  { codeProduit: "47544", nomCommercial: "GLUCOPHAGE 1000MG CP SEC BTE(30) MERCK", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé sécable 1000mg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK" },
  { codeProduit: "47545", nomCommercial: "DIAMICRON 60MG CP SEC A LIBERATION MODIFIEE BTE(30) SERVIER", dci: "GLICLAZIDE", presentation: "comprimé sécable à libération modifiée sulfamide hypoglycémiant, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47546", nomCommercial: "JANUVIA 100MG CP PELL BTE(28) MSD", dci: "SITAGLIPTINE", presentation: "comprimé pelliculé inhibiteur de la DPP-4 (gliptine), boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },

  // --- GYNECOLOGIE, CONTRACEPTION & SANTE DE LA FEMME EN OFFICINE ---
  { codeProduit: "47547", nomCommercial: "MICROVAL 0.03MG CP PELL BTE(28) BAYER / PFIZER", dci: "LEVONORGESTREL", presentation: "comprimé pelliculé contraceptif progestatif microdosé, plaquette de 28", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47548", nomCommercial: "ADEPAL CP PELL BTE(3 X 21) BAYER", dci: "ETHINYLESTRADIOL + LEVONORGESTREL", presentation: "comprimé pelliculé contraceptif oral oestroprogestatif biphasique, 3 plaquettes de 21", fabriquant: "BAYER HEALTHCARE", laboratoire: "BAYER" },
  { codeProduit: "47549", nomCommercial: "DIANE 35 CP PELL BTE(21) BAYER", dci: "CYPROTERONE ACETATE 2MG + ETHINYLESTRADIOL 0.035MG", presentation: "comprimé pelliculé traitement de l'acné modérée à sévère et contraception, plaquette 21", fabriquant: "BAYER HEALTHCARE", laboratoire: "BAYER" },
  { codeProduit: "47550", nomCommercial: "MONURIL 3G PDR P/SOL BUV SACHET BTE(1) ZAMBON", dci: "FOSFOMYCINE TROMETAMOL", presentation: "poudre pour solution buvable en sachet unitaire minute cystite aiguë non compliquée", fabriquant: "ZAMBON FRANCE", laboratoire: "ZAMBON" },
  { codeProduit: "47551", nomCommercial: "FOSFOMYCINE BIOGARAN 3G SACHET MONODOSE BTE(1)", dci: "FOSFOMYCINE TROMETAMOL", presentation: "sachet monodosé traitement minute de l'infection urinaire basse", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47552", nomCommercial: "POLYGYNAX CAPSULE VAGINALE BTE(6) INNOTECH", dci: "NEOMYCINE + POLYMYXINE B + NYSTATINE", presentation: "capsule vaginale traitement local des vaginites à germes sensibles et candidoses, boîte de 6", fabriquant: "LABORATOIRES INNOTECH INTERNATIONAL", laboratoire: "INNOTECH" },
  { codeProduit: "47553", nomCommercial: "PHYTOGYN GEL HYGIENE INTIME FL(200ML) PHARMALAGASY", dci: "EXTRAIT NATUREL DE SAUGE ET CALENDULA", presentation: "gel nettoyant doux toilette intime quotidienne pH physiologique, flacon 200ml", fabriquant: "PHARMALAGASY", laboratoire: "PHARMALAGASY MADAGASCAR" },
  { codeProduit: "47554", nomCommercial: "SAUFORELLE SOIN LAVANT DOUX INTIME FL(250ML) IPRAD", dci: "EXTRAIT DE BARDANE", presentation: "soin lavant intime et corporel apaisant peaux sensibles, flacon 250ml", fabriquant: "LABORATOIRES IPRAD", laboratoire: "IPRAD SANTE" },

  // --- VITAMINES, MINERAUX & TONIQUES OFFICINAUX ---
  { codeProduit: "47555", nomCommercial: "STIMOL 1G/10ML SOL BUV SACHET BTE(18) BIOCODEX", dci: "CITRULLINE MALATE", presentation: "solution buvable en sachets-dose anti-asthénique fatigue physique, boîte de 18", fabriquant: "BIOCODEX SA", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "47556", nomCommercial: "MAGNE B6 CP PELL BTE(60) SANOFI", dci: "MAGNESIUM LACTATE DIHYDRATE 470MG + PYRIDOXINE CHLORHYDRATE (VIT B6) 5MG", presentation: "comprimé pelliculé carence magnésique nervosité fatigue crampes, boîte de 60", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47557", nomCommercial: "MAGNE B6 INTENSE CP PELL BTE(30) SANOFI", dci: "MAGNESIUM CITRATE 100MG + VITAMINE B6", presentation: "comprimé haute absorption magnésium & vitamine B6, boîte de 30", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47558", nomCommercial: "ALVYTIL SIROP MULTIVITAMINE FL(150ML) URGO", dci: "COMPLEXE 12 VITAMINES (A, B1, B2, B3, B5, B6, B8, B9, B12, C, D3, E)", presentation: "sirop multivitamines goût chocolat-orange pour enfants dès 3 ans, flacon pressurisé 150ml", fabriquant: "LABORATOIRES URGO", laboratoire: "URGO HEALTHCARE" },
  { codeProduit: "47559", nomCommercial: "ALVYTIL VITALITE CP A CROQUER BTE(30) URGO", dci: "12 VITAMINES ET 8 MINERAUX", presentation: "comprimés à croquer goût fraise-chocolat enfants & adultes, boîte de 30", fabriquant: "LABORATOIRES URGO", laboratoire: "URGO HEALTHCARE" },
  { codeProduit: "47560", nomCommercial: "OSTEOCARE CP PELL BTE(30) VITABIOTICS", dci: "CALCIUM 800MG + MAGNESIUM 300MG + ZINC 10MG + VITAMINE D3 10MCG", presentation: "comprimé pelliculé maintien du capital osseux et prévention ostéoporose, boîte de 30", fabriquant: "VITABIOTICS LTD", laboratoire: "VITABIOTICS UK / PHARMACIE" },
  { codeProduit: "47561", nomCommercial: "FERROSTRANE 0.68% SIROP FL(125ML) SANOFI", dci: "FEREDETATE DE SODIUM", presentation: "sirop antianémique ferrique pédiatrique et adulte avec cuillère-mesure, flacon 125ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47562", nomCommercial: "TARDYFERON 80MG CP PELL BTE(30) PIERRE FABRE", dci: "SULFATE FERREUX DESSICHE (80MG FER ELEMENT)", presentation: "comprimé pelliculé antianémique martial, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47563", nomCommercial: "TARDYFERON B9 CP PELL BTE(30) PIERRE FABRE", dci: "SULFATE FERREUX 50MG + ACIDE FOLIQUE (VIT B9) 0.35MG", presentation: "comprimé pelliculé prévention des carences en fer et acide folique pendant la grossesse", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47564", nomCommercial: "AZINC VITALITE CAPSULE BTE(60) ARKOPHARMA", dci: "12 VITAMINES + 8 MINERAUX & OLIGO-ELEMENTS", presentation: "gélules fortifiantes contre la fatigue passagère et surmenage, boîte de 60", fabriquant: "LABORATOIRES ARKOPHARMA", laboratoire: "ARKOPHARMA" },
  { codeProduit: "47565", nomCommercial: "ZINC SALAMA 20MG CP SEC BTE(100)", dci: "SULFATE DE ZINC", presentation: "comprimé sécable pédiatrique supplémentation diarrhées aiguës de l'enfant, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // --- SOINS CUTANES, TOPIQUES ET PROTECTEURS DE PHARMACIE ---
  { codeProduit: "47566", nomCommercial: "BIAFINE EMULSION CUTANEE TUBE(186G) KENVUE / J&J", dci: "TROLAMINE 0.67G / 100G", presentation: "émulsion pour application cutanée brûlures du 1er et 2ème degré et coups de soleil, tube 186g", fabriquant: "KENVUE / JOHNSON & JOHNSON", laboratoire: "KENVUE FRANCE" },
  { codeProduit: "47567", nomCommercial: "DEXERYL CREME TUBE(250G) PIERRE FABRE DERMO-COSMETIQUE", dci: "GLYCEROL 15% + VASELINE 8% + PARAFFINE LIQUIDE 2%", presentation: "crème émolliente hydratante sécheresse cutanée états d'ichtyose et dermatite atopique, tube 250g", fabriquant: "PIERRE FABRE DERMO-COSMETIQUE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47568", nomCommercial: "HOMEOPLASMINE POMMADE TUBE(40G) BOIRON", dci: "EXTRAIT DE SOUCI + EXTRAIT DE PHYTOLACCA + ACIDE BORIQUE", presentation: "pommade apaisante irritations de la peau et de la muqueuse nasale, tube de 40g", fabriquant: "LABORATOIRES BOIRON", laboratoire: "BOIRON FRANCE" },
  { codeProduit: "47569", nomCommercial: "HEMOCLAR 0.5% CREME TUBE(30G) SANOFI", dci: "PENTOSANE POLYSULFATE SODIQUE", presentation: "crème traitement local d'appoint des ecchymoses et contusions (bleus, coups), tube 30g", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47570", nomCommercial: "BEPANTHEN 5% POMMADE TUBE(100G) BAYER", dci: "DEXPANTHENOL (PROVITAMINE B5)", presentation: "pommade protectrice eriteme fessier du nourrisson et irritations cutanées, tube 100g", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47571", nomCommercial: "CICATRYL POMMADE SACHETS BTE(14) PIERRE FABRE", dci: "ALLANTOINE + GUAI AZULENE + CHLORACRESOL", presentation: "pommade cicatrisante plaies et brûlures superficielles, boîte de 14 sachets de 2g", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47572", nomCommercial: "INIPOMP 20MG CP GASTRO-RESISTANT BTE(28) TAKEDA", dci: "PANTOPRAZOLE SODIQUE SESQUIHYDRATE", presentation: "comprimé gastro-résistant antiulcéreux IPP, boîte de 28", fabriquant: "TAKEDA PHARMACEUTICALS", laboratoire: "TAKEDA" },
  { codeProduit: "47573", nomCommercial: "INIPOMP 40MG CP GASTRO-RESISTANT BTE(28) TAKEDA", dci: "PANTOPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant IPP forte dose reflux œsophagien sévère, boîte de 28", fabriquant: "TAKEDA PHARMACEUTICALS", laboratoire: "TAKEDA" },
  { codeProduit: "47574", nomCommercial: "TECTA 40MG CP GASTRO-RESISTANT BTE(28) TAKEDA", dci: "PANTOPRAZOLE MAGNESIUM", presentation: "comprimé gastro-résistant IPP de nouvelle génération, boîte de 28", fabriquant: "TAKEDA PHARMACEUTICALS", laboratoire: "TAKEDA" },
  { codeProduit: "47575", nomCommercial: "MOPRAL 20MG GELULE GASTRO-RESISTANT BTE(14) ASTRAZENECA", dci: "OMEPRAZOLE", presentation: "gélules gastro-résistantes IPP ulcéres gastroduodénaux & RGO, boîte de 14", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47576", nomCommercial: "OMEPRAZOLE SALAMA 20MG GELULE BTE(30)", dci: "OMEPRAZOLE", presentation: "gélule gastro-résistante antiulcéreux essentiel national, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 9 (47577 - 47630) : ANTISEPTIQUES, PALUDISME, PEDIATRIE & ANTALGIQUES USUELS D'OFFICINE
  // -------------------------------------------------------------
  // --- ANTISEPTIQUES CUTANES & SOINS DES PLAIES ---
  { codeProduit: "47577", nomCommercial: "BETADINE VERTE 10% SOL P/APPLICATION CUTANEE FL(125ML) MEDA / VIATRIS", dci: "POVIDONE IODE 10G / 100ML", presentation: "solution antiseptique majeure dermique et chirurgicale, flacon 125ml", fabriquant: "MEDA PHARMA / VIATRIS", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47578", nomCommercial: "BETADINE ROUGE 4% SOL P/LAVAGE CUTANEE FL(125ML) MEDA / VIATRIS", dci: "POVIDONE IODE 4G / 100ML", presentation: "solution moussante lavage antiseptique des mains et des plaies, flacon 125ml", fabriquant: "MEDA PHARMA / VIATRIS", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47579", nomCommercial: "BETADINE JAUNE 10% GEL CUTANE TUBE(30G) MEDA / VIATRIS", dci: "POVIDONE IODE", presentation: "gel antiseptique plaies superficielles et brûlures, tube de 30g", fabriquant: "MEDA PHARMA / VIATRIS", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47580", nomCommercial: "BISEPTINE SOLUTION SPRAY FL(100ML) BAYER", dci: "CHLORHEXIDINE GLUCONATE + BENZALKONIUM CHLORURE + BENZYLACETATE", presentation: "solution antiseptique incolore ne piquante pas spray 100ml", fabriquant: "BAYER CONSUMER CARE", laboratoire: "BAYER" },
  { codeProduit: "47581", nomCommercial: "HEXOMEDINE 0.1% SOLUTION CUTANEE FL(45ML) SANOFI", dci: "HEXAMIDINE DI-ISETIONATE", presentation: "solution antiseptique pour affections dermatologiques superficielles, flacon 45ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47582", nomCommercial: "HEXOMEDINE TRANSCUTANEE 0.15% FL(45ML) SANOFI", dci: "HEXAMIDINE DI-ISETIONATE", presentation: "solution pour bains de doigts et pansements humides (panaris, furoncles), flacon 45ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },

  // --- ANTIPALUDEENS ESSENTIELS DE MADAGASCAR ---
  { codeProduit: "47583", nomCommercial: "ACTIPAL CP (ARTEMETHER 20MG + LUMEFANTRINE 120MG) BTE(24) PHARMALAGASY", dci: "ARTEMETHER + LUMEFANTRINE", presentation: "comprimé CTA antipaludique de première intention national, boîte de 24", fabriquant: "PHARMALAGASY", laboratoire: "PHARMALAGASY MADAGASCAR" },
  { codeProduit: "47584", nomCommercial: "COARTEM 20MG/120MG CP BTE(24) NOVARTIS", dci: "ARTEMETHER 20MG + LUMEFANTRINE 120MG", presentation: "comprimé traitement du paludisme non compliqué à Plasmodium falciparum, boîte de 24", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47585", nomCommercial: "COARTEM DISPERSIBLE 20MG/120MG CP BTE(18) NOVARTIS", dci: "ARTEMETHER + LUMEFANTRINE", presentation: "comprimé dispersible pédiatrique goût sucré orange, boîte de 18", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47586", nomCommercial: "ARTESUNATE SALAMA 60MG SOL INJ IV/IM FLACON", dci: "ARTESUNATE SODIQUE", presentation: "poudre et solvant pour solution injectable traitement du paludisme grave de l'adulte et l'enfant", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47587", nomCommercial: "QUININE SALAMA 300MG CP SEC BTE(100)", dci: "QUININE SULFATE", presentation: "comprimé sécable antipaludique essentiel national, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47588", nomCommercial: "QUINIMAX 125MG CP SEC BTE(20) SANOFI", dci: "ALCALOIDES DU QUINQUINA (QUININE, QUINIDINE, CINCHONINE, CINCHONIDINE)", presentation: "comprimé sécable traitement d'accès palustre, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47589", nomCommercial: "QUINIMAX 500MG/2ML SOL INJ AMP BTE(5) SANOFI", dci: "ALCALOIDES DU QUINQUINA", presentation: "solution injectable IV perfusion paludisme grave, 5 ampoules de 2ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // --- ANTALGIQUES, PARACETAMOL ET ANALGESIQUES D'OFFICINE ---
  { codeProduit: "47590", nomCommercial: "DOLIPRANE 500MG CP BTE(16) SANOFI", dci: "PARACETAMOL", presentation: "comprimé antalgique et antipyrétique, boîte de 16", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47591", nomCommercial: "DOLIPRANE 1000MG CP SEC BTE(8) SANOFI", dci: "PARACETAMOL 1G", presentation: "comprimé sécable antalgique fort adulte, boîte de 8", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47592", nomCommercial: "DOLIPRANE 1000MG GELULE BTE(8) SANOFI", dci: "PARACETAMOL 1G", presentation: "gélule antalgique 1000mg, boîte de 8", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47593", nomCommercial: "DOLIPRANE 2.4% SUSP BUV SANS SUCRE FL(150ML) SANOFI", dci: "PARACETAMOL", presentation: "suspension buvable pédiatrique goût fraise avec seringue graduée en kg, flacon 150ml", fabriquant: "OPELLA HEALTHCARE", laboratoire: "SANOFI FRANCE" },
  { codeProduit: "47594", nomCommercial: "EFFERALGAN 500MG CP EFFERVESCENT BTE(16) UPSA", dci: "PARACETAMOL", presentation: "comprimé effervescent dissolution rapide, boîte de 16", fabriquant: "UPSA SAS", laboratoire: "UPSA FRANCE" },
  { codeProduit: "47595", nomCommercial: "EFFERALGAN 1000MG CP EFFERVESCENT BTE(8) UPSA", dci: "PARACETAMOL 1G", presentation: "comprimé effervescent 1g, boîte de 8", fabriquant: "UPSA SAS", laboratoire: "UPSA FRANCE" },
  { codeProduit: "47596", nomCommercial: "EFFERALGAN CODEINE 500MG/30MG CP EFFERVESCENT BTE(16) UPSA", dci: "PARACETAMOL 500MG + CODEINE PHOSPHATE 30MG", presentation: "comprimé effervescent antalgique de niveau 2 douleurs modérées à intenses, boîte de 16", fabriquant: "UPSA SAS", laboratoire: "UPSA FRANCE" },
  { codeProduit: "47597", nomCommercial: "DAFALGAN CODEINE 500MG/30MG CP PELL BTE(16) UPSA", dci: "PARACETAMOL + CODEINE", presentation: "comprimé pelliculé antalgique de palier II, boîte de 16", fabriquant: "UPSA SAS", laboratoire: "UPSA FRANCE" },
  { codeProduit: "47598", nomCommercial: "PARACETAMOL SALAMA 500MG CP BTE(100)", dci: "PARACETAMOL", presentation: "comprimé antalgique antipyrétique essentiel national, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47599", nomCommercial: "PARACETAMOL SALAMA 100MG/5ML SIROP FL(100ML)", dci: "PARACETAMOL", presentation: "sirop pédiatrique antalgique antipyrétique 100ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47600", nomCommercial: "ADVIL 200MG CP PELL BTE(20) HALEON / PFIZER", dci: "IBUPROFENE", presentation: "comprimé pelliculé AINS antalgique et anti-inflammatoire 200mg, boîte de 20", fabriquant: "HALEON / PFIZER", laboratoire: "HALEON FRANCE" },
  { codeProduit: "47601", nomCommercial: "ADVIL 400MG CP PELL BTE(14) HALEON / PFIZER", dci: "IBUPROFENE 400MG", presentation: "comprimé pelliculé AINS antalgique fort douleurs aiguës, boîte de 14", fabriquant: "HALEON / PFIZER", laboratoire: "HALEON FRANCE" },
  { codeProduit: "47602", nomCommercial: "ADVILMED 20MG/ML SUSP BUV SANS SUCRE FL(200ML) HALEON", dci: "IBUPROFENE", presentation: "suspension buvable pédiatrique avec seringue graduée en kg, flacon 200ml", fabriquant: "HALEON / PFIZER", laboratoire: "HALEON FRANCE" },
  { codeProduit: "47603", nomCommercial: "NUROFEN 200MG CP PELL BTE(20) RECKITT BENCKISER", dci: "IBUPROFENE", presentation: "comprimé pelliculé antalgique céphalées et règles douloureuses, boîte de 20", fabriquant: "RECKITT BENCKISER HEALTHCARE", laboratoire: "RECKITT BENCKISER" },
  { codeProduit: "47604", nomCommercial: "ANTAGAN 500MG CP BTE(20) PHARMALAGASY", dci: "METAMIZOLE SODIQUE (NORAMIDOPYRINE)", presentation: "comprimé antalgique et antispasmodique puissant, boîte de 20", fabriquant: "PHARMALAGASY", laboratoire: "PHARMALAGASY MADAGASCAR" },
  { codeProduit: "47605", nomCommercial: "BARALGIN M 500MG CP BTE(20) SANOFI", dci: "METAMIZOLE SODIQUE", presentation: "comprimé antalgique antispasmodique douleurs viscérales aiguës, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 10 (47606 - 47625) : GAMME COMPLETE DCI LOSARTAN & ASSOCIATIONS (ANGIZAAR, HYZAAR, COZAAR, ETC.)
  // -------------------------------------------------------------
  { codeProduit: "47606", nomCommercial: "ANGIZAAR 25MG CP PELL BTE(30) MICRO LABS", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé antihypertenseur ARA II faible dose, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47607", nomCommercial: "ANGIZAAR 50MG CP PELL SEC BTE(30) MICRO LABS", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé sécable antihypertenseur ARA II 50mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47608", nomCommercial: "ANGIZAAR 100MG CP PELL BTE(30) MICRO LABS", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé forte dose hypertension artérielle et protection rénale, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47609", nomCommercial: "ANGIZAAR H 50MG/12.5MG CP PELL BTE(30) MICRO LABS", dci: "LOSARTAN POTASSIUM 50MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé pelliculé association fixe antihypertensive ARA II + diurétique, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47610", nomCommercial: "ANGIZAAR H 100MG/25MG CP PELL BTE(30) MICRO LABS", dci: "LOSARTAN POTASSIUM 100MG + HYDROCHLOROTHIAZIDE 25MG", presentation: "comprimé pelliculé forte dose association ARA II + diurétique, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47611", nomCommercial: "COZAAR 50MG CP PELL SEC BTE(28) ORGANON / MSD", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé sécable princeps ARA II 50mg, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON / MSD" },
  { codeProduit: "47612", nomCommercial: "COZAAR 100MG CP PELL BTE(28) ORGANON / MSD", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé princeps 100mg, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON / MSD" },
  { codeProduit: "47613", nomCommercial: "HYZAAR 50MG/12.5MG CP PELL BTE(28) ORGANON / MSD", dci: "LOSARTAN POTASSIUM 50MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé pelliculé association princeps ARA II et diurétique, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON / MSD" },
  { codeProduit: "47614", nomCommercial: "HYZAAR FORTE 100MG/25MG CP PELL BTE(28) ORGANON / MSD", dci: "LOSARTAN POTASSIUM 100MG + HYDROCHLOROTHIAZIDE 25MG", presentation: "comprimé pelliculé forte dose association princeps, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON / MSD" },
  { codeProduit: "47615", nomCommercial: "LOSAR 50MG CP PELL BTE(30) UNICHEM", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé antihypertenseur ARA II 50mg, boîte de 30", fabriquant: "UNICHEM LABORATORIES", laboratoire: "UNICHEM" },
  { codeProduit: "47616", nomCommercial: "LOSAR-H 50MG/12.5MG CP PELL BTE(30) UNICHEM", dci: "LOSARTAN POTASSIUM + HYDROCHLOROTHIAZIDE", presentation: "comprimé pelliculé association antihypertensive, boîte de 30", fabriquant: "UNICHEM LABORATORIES", laboratoire: "UNICHEM" },
  { codeProduit: "47617", nomCommercial: "LOSARTAN BIOGARAN 50MG CP PELL SEC BTE(30)", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé sécable générique 50mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47618", nomCommercial: "LOSARTAN BIOGARAN 100MG CP PELL BTE(30)", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé générique 100mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47619", nomCommercial: "LOSARTAN / HYDROCHLOROTHIAZIDE BIOGARAN 50MG/12.5MG CP BTE(30)", dci: "LOSARTAN POTASSIUM + HYDROCHLOROTHIAZIDE", presentation: "comprimé pelliculé association générique, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47620", nomCommercial: "LOSARTAN TEVA 50MG CP PELL SEC BTE(30)", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé sécable générique 50mg, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47621", nomCommercial: "LOSARTAN SALAMA 50MG CP PELL SEC BTE(30)", dci: "LOSARTAN POTASSIUM", presentation: "comprimé pelliculé sécable essentiel national, sous blister de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 11 (47622 - 47650) : GAMME COMPLETE DCI AMLODIPINE & MARQUES ASSOCIEES (AMLONG, AMLOR, AMLO-DENK, ETC.)
  // -------------------------------------------------------------
  { codeProduit: "47622", nomCommercial: "AMLONG 2.5MG CP BTE(3 X 10) MICRO LABS", dci: "AMLODIPINE BESILATE", presentation: "comprimé inhibiteur calcique faible dose HTA & angor, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47623", nomCommercial: "AMLONG 5MG CP BTE(3 X 10) MICRO LABS", dci: "AMLODIPINE BESILATE", presentation: "comprimé inhibiteur calcique 5mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47624", nomCommercial: "AMLONG 10MG CP BTE(3 X 10) MICRO LABS", dci: "AMLODIPINE BESILATE", presentation: "comprimé inhibiteur calcique 10mg forte dose, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47625", nomCommercial: "AMLONG-A 5MG/50MG CP BTE(30) MICRO LABS", dci: "AMLODIPINE 5MG + ATENOLOL 50MG", presentation: "comprimé association fixe inhibiteur calcique + bêta-bloquant, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47626", nomCommercial: "AMLONG-H 5MG/12.5MG CP BTE(30) MICRO LABS", dci: "AMLODIPINE 5MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé association fixe inhibiteur calcique + diurétique, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47627", nomCommercial: "AMLO-DENK 5MG CP BTE(30) DENK PHARMA", dci: "AMLODIPINE BESILATE", presentation: "comprimé inhibiteur calcique 5mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47628", nomCommercial: "AMLO-DENK 10MG CP BTE(30) DENK PHARMA", dci: "AMLODIPINE BESILATE", presentation: "comprimé inhibiteur calcique 10mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47629", nomCommercial: "AMLODIPINE BIOGARAN 5MG GELULE BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "gélule générique inhibiteur calcique, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47630", nomCommercial: "AMLODIPINE BIOGARAN 10MG GELULE BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "gélule générique 10mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47631", nomCommercial: "AMLODIPINE TEVA 5MG GELULE BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "gélule générique 5mg, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47632", nomCommercial: "AMLODIPINE TEVA 10MG GELULE BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "gélule générique 10mg, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47633", nomCommercial: "AMLODIPINE SANDOZ 5MG GELULE BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "gélule générique 5mg, boîte de 30", fabriquant: "SANDOZ SAS", laboratoire: "SANDOZ" },
  { codeProduit: "47634", nomCommercial: "AMLODIPINE SANDOZ 10MG GELULE BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "gélule générique 10mg, boîte de 30", fabriquant: "SANDOZ SAS", laboratoire: "SANDOZ" },
  { codeProduit: "47635", nomCommercial: "AMLODIPINE EG 5MG GELULE BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "gélule générique 5mg, boîte de 30", fabriquant: "EG LABO", laboratoire: "EG LABO EUROGENERICS" },
  { codeProduit: "47636", nomCommercial: "AMLODIPINE EG 10MG GELULE BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "gélule générique 10mg, boîte de 30", fabriquant: "EG LABO", laboratoire: "EG LABO EUROGENERICS" },
  { codeProduit: "47637", nomCommercial: "AMLODIPINE SALAMA 5MG CP BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "comprimé essentiel national 5mg, sous blister de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47638", nomCommercial: "AMLODIPINE SALAMA 10MG CP BTE(30)", dci: "AMLODIPINE BESILATE", presentation: "comprimé essentiel national 10mg, sous blister de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47639", nomCommercial: "AMLOVAS 5MG CP BTE(30) CIPLA", dci: "AMLODIPINE BESILATE", presentation: "comprimé 5mg, boîte de 30", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },
  { codeProduit: "47640", nomCommercial: "AMLOVAS 10MG CP BTE(30) CIPLA", dci: "AMLODIPINE BESILATE", presentation: "comprimé 10mg, boîte de 30", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },
  { codeProduit: "47641", nomCommercial: "AMLOVAS-AT 5MG/50MG CP BTE(30) CIPLA", dci: "AMLODIPINE 5MG + ATENOLOL 50MG", presentation: "comprimé association antihypertensive, boîte de 30", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 12 (47642 - 47710) : COMPLEMENT COMPLET DES GENERIQUES DCI D'OFFICINE & MARQUES HOMOLOGUEES (DENK, CIPLA, BIOGARAN, TEVA, SANDOZ, SALAMA, ZYDUS)
  // -------------------------------------------------------------
  // --- CARDIOLOGIE & HYPOLIPEMIANTS (ATORVASTATINE, BISOPROLOL, RAMIPRIL, DICLOFENAC) ---
  { codeProduit: "47642", nomCommercial: "ATORVASTATINE BIOGARAN 10MG CP PELL BTE(30)", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé statine hypolipémiant, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47643", nomCommercial: "ATORVASTATINE BIOGARAN 20MG CP PELL BTE(30)", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé statine hypolipémiant, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47644", nomCommercial: "ATORVASTATINE BIOGARAN 40MG CP PELL BTE(30)", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé forte dose statine, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47645", nomCommercial: "ATOR-DENK 10MG CP PELL BTE(30) DENK PHARMA", dci: "ATORVASTATINE", presentation: "comprimé pelliculé hypolipémiant 10mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47646", nomCommercial: "ATOR-DENK 20MG CP PELL BTE(30) DENK PHARMA", dci: "ATORVASTATINE", presentation: "comprimé pelliculé hypolipémiant 20mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47647", nomCommercial: "BISOPROLOL BIOGARAN 2.5MG CP SEC BTE(30)", dci: "BISOPROLOL FUMARATE", presentation: "comprimé pelliculé sécable bêta-bloquant hémodynamique, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47648", nomCommercial: "BISOPROLOL BIOGARAN 5MG CP SEC BTE(30)", dci: "BISOPROLOL FUMARATE", presentation: "comprimé pelliculé sécable 5mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47649", nomCommercial: "BISOPROLOL BIOGARAN 10MG CP SEC BTE(30)", dci: "BISOPROLOL FUMARATE", presentation: "comprimé pelliculé sécable 10mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47650", nomCommercial: "BISO-DENK 5MG CP SEC BTE(30) DENK PHARMA", dci: "BISOPROLOL FUMARATE", presentation: "comprimé sécable bêta-bloquant, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47651", nomCommercial: "BISO-DENK 10MG CP SEC BTE(30) DENK PHARMA", dci: "BISOPROLOL FUMARATE", presentation: "comprimé sécable 10mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47652", nomCommercial: "RAMIPRIL BIOGARAN 2.5MG CP SEC BTE(30)", dci: "RAMIPRIL", presentation: "comprimé sécable inhibiteur de l'ECA HTA & post-infarctus, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47653", nomCommercial: "RAMIPRIL BIOGARAN 5MG CP SEC BTE(30)", dci: "RAMIPRIL", presentation: "comprimé sécable 5mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47654", nomCommercial: "RAMIPRIL BIOGARAN 10MG CP SEC BTE(30)", dci: "RAMIPRIL", presentation: "comprimé sécable 10mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },

  // --- ANTI-INFLAMMATOIRES & ANTALGIQUES GENERIQUES (DICLOFENAC, IBUPROFEN, PARACETAMOL, METAMIZOLE) ---
  { codeProduit: "47655", nomCommercial: "DICLOFENAC SALAMA 50MG CP BTE(100)", dci: "DICLOFENAC SODIQUE", presentation: "comprimé gastro-résistant AINS antalgique essential national, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47656", nomCommercial: "DICLO-DENK 50MG CP GASTRO-RESISTANT BTE(30) DENK PHARMA", dci: "DICLOFENAC SODIQUE", presentation: "comprimé gastro-résistant 50mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47657", nomCommercial: "DICLO-DENK 100MG RETARD GELULE BTE(20) DENK PHARMA", dci: "DICLOFENAC SODIQUE", presentation: "gélule à libération prolongée 100mg, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47658", nomCommercial: "DICLO-DENK 75MG/3ML SOL INJ AMP BTE(5) DENK PHARMA", dci: "DICLOFENAC SODIQUE", presentation: "solution injectable IM profonde crise de goutte et colique néphrétique, 5 ampoules de 3ml", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47659", nomCommercial: "IBUPROFENE SALAMA 400MG CP PELL BTE(100)", dci: "IBUPROFENE", presentation: "comprimé pelliculé AINS antalgique essential national, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47660", nomCommercial: "IBU-DENK 400MG CP PELL BTE(30) DENK PHARMA", dci: "IBUPROFENE", presentation: "comprimé pelliculé 400mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47661", nomCommercial: "IBU-DENK 600MG CP PELL BTE(30) DENK PHARMA", dci: "IBUPROFENE", presentation: "comprimé pelliculé forte dose 600mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },

  // --- ANTIBIOTIQUES & ANTI-INFECTIEUX GENERIQUES (CIPROFLOXACINE, AZITHROMYCINE, CEFIXIME, METRONIDAZOLE) ---
  { codeProduit: "47662", nomCommercial: "CIPRO-DENK 500MG CP PELL BTE(10) DENK PHARMA", dci: "CIPROFLOXACINE CHLORHYDRATE", presentation: "comprimé pelliculé fluoroquinolone 500mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47663", nomCommercial: "CIPROFLOXACINE BIOGARAN 500MG CP PELL BTE(10)", dci: "CIPROFLOXACINE", presentation: "comprimé pelliculé générique 500mg, boîte de 10", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47664", nomCommercial: "CIPROFLOXACINE SALAMA 500MG CP PELL BTE(100)", dci: "CIPROFLOXACINE", presentation: "comprimé pelliculé essential national, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47665", nomCommercial: "AZITHROMYCINE BIOGARAN 250MG CP PELL BTE(6)", dci: "AZITHROMYCINE", presentation: "comprimé pelliculé macrolide générique 250mg, boîte de 6", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47666", nomCommercial: "AZITHROMYCINE BIOGARAN 500MG CP PELL BTE(3)", dci: "AZITHROMYCINE", presentation: "comprimé pelliculé mono-dose journalière 500mg, boîte de 3", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47667", nomCommercial: "AZI-DENK 500MG CP PELL BTE(3) DENK PHARMA", dci: "AZITHROMYCINE DIHYDRATE", presentation: "comprimé pelliculé 500mg traitement 3 jours, boîte de 3", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47668", nomCommercial: "CEFIXIME BIOGARAN 200MG CP PELL BTE(80)", dci: "CEFIXIME", presentation: "comprimé pelliculé céphalosporine de 3ème génération orale, boîte de 8", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47669", nomCommercial: "CEFI-DENK 200MG CP PELL BTE(10) DENK PHARMA", dci: "CEFIXIME", presentation: "comprimé pelliculé 200mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47670", nomCommercial: "METRONIDAZOLE SALAMA 250MG CP BTE(100)", dci: "METRONIDAZOLE", presentation: "comprimé antiparasitaire et antibactérien anaérobie, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47671", nomCommercial: "METRONIDAZOLE SALAMA 500MG CP PELL BTE(100)", dci: "METRONIDAZOLE", presentation: "comprimé pelliculé 500mg essential national, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // --- GASTRO-ENTEROLOGIE & INHIBITEURS DE LA POMPE A PROTONS (OMEPRAZOLE, PANTOPRAZOLE, ESOMEPRAZOLE) ---
  { codeProduit: "47672", nomCommercial: "OMEP-DENK 20MG GELULE GASTRO-RESISTANT BTE(14) DENK PHARMA", dci: "OMEPRAZOLE", presentation: "gélule gastro-résistante antiulcéreux IPP, boîte de 14", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47673", nomCommercial: "OMEP-DENK 40MG GELULE GASTRO-RESISTANT BTE(14) DENK PHARMA", dci: "OMEPRAZOLE", presentation: "gélule gastro-résistante 40mg forte dose, boîte de 14", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47674", nomCommercial: "OMEPRAZOLE BIOGARAN 20MG GELULE BTE(30)", dci: "OMEPRAZOLE", presentation: "gélule gastro-résistante, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47675", nomCommercial: "PANTO-DENK 20MG CP GASTRO-RESISTANT BTE(28) DENK PHARMA", dci: "PANTOPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant 20mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47676", nomCommercial: "PANTO-DENK 40MG CP GASTRO-RESISTANT BTE(28) DENK PHARMA", dci: "PANTOPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant 40mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47677", nomCommercial: "PANTOPRAZOLE BIOGARAN 20MG CP GASTRO-RESISTANT BTE(28)", dci: "PANTOPRAZOLE", presentation: "comprimé gastro-résistant, boîte de 28", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47678", nomCommercial: "PANTOPRAZOLE BIOGARAN 40MG CP GASTRO-RESISTANT BTE(28)", dci: "PANTOPRAZOLE", presentation: "comprimé gastro-résistant, boîte de 28", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },

  // --- METFORMINE, DIABETE & ANTIDIABETIQUES GENERIQUES ---
  { codeProduit: "47679", nomCommercial: "METFORMIN-DENK 500MG CP PELL BTE(30) DENK PHARMA", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé biguanide antidiabétique oral, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47680", nomCommercial: "METFORMIN-DENK 850MG CP PELL BTE(30) DENK PHARMA", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé 850mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47681", nomCommercial: "METFORMIN-DENK 1000MG CP PELL BTE(30) DENK PHARMA", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé 1000mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47682", nomCommercial: "METFORMINE SALAMA 500MG CP BTE(100)", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé antidiabétique essential national, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47683", nomCommercial: "METFORMINE BIOGARAN 850MG CP PELL BTE(30)", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé générique, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47684", nomCommercial: "METFORMINE BIOGARAN 1000MG CP PELL BTE(30)", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé générique 1g, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },

  // --- ANTIHISTAMINIQUES & RESPIRATOIRE GENERIQUES (CETIRIZINE, LORATADINE, DESLORATADINE) ---
  { codeProduit: "47685", nomCommercial: "CETIRIZINE BIOGARAN 10MG CP PELL SEC BTE(15)", dci: "CETIRIZINE DICHLORHYDRATE", presentation: "comprimé pelliculé sécable anti-H1, boîte de 15", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47686", nomCommercial: "CETI-DENK 10MG CP PELL BTE(20) DENK PHARMA", dci: "CETIRIZINE DICHLORHYDRATE", presentation: "comprimé pelliculé anti-allergique, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47687", nomCommercial: "DESLORATADINE BIOGARAN 5MG CP PELL BTE(30)", dci: "DESLORATADINE", presentation: "comprimé pelliculé anti-H1 non sédatif, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47688", nomCommercial: "LORATADINE SALAMA 10MG CP SEC BTE(30)", dci: "LORATADINE", presentation: "comprimé sécable antihistaminique essential national, boîte de 30", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 13 (47689 - 47735) : GAMMES MARQUES COMMERCIALES POPULAIRES EN AMM (AVAS, TAHOR, STORVAS, CRESTOR, ROSUVAS, DIOVAN, APROVEL, COVERSYL, MICARDIS, NEBILET, ETC.)
  // -------------------------------------------------------------
  // --- STATINES & HYPOLIPEMIANTS (AVAS, TAHOR, STORVAS, CRESTOR, ROSUVAS) ---
  { codeProduit: "47689", nomCommercial: "AVAS 10MG CP PELL BTE(30) MICRO LABS", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé hypolipémiant statine 10mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47690", nomCommercial: "AVAS 20MG CP PELL BTE(30) MICRO LABS", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé hypolipémiant statine 20mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47691", nomCommercial: "AVAS 40MG CP PELL BTE(30) MICRO LABS", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé forte dose statine 40mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47692", nomCommercial: "AVAS-F 10MG/160MG CP BTE(30) MICRO LABS", dci: "ATORVASTATINE 10MG + FENOFIBRATE 160MG", presentation: "comprimé association hypolipémiante mixte, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47693", nomCommercial: "TAHOR 10MG CP PELL BTE(28) VIATRIS / PFIZER", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé princeps statine 10mg, boîte de 28", fabriquant: "PFIZER / VIATRIS", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47694", nomCommercial: "TAHOR 20MG CP PELL BTE(28) VIATRIS / PFIZER", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé princeps 20mg, boîte de 28", fabriquant: "PFIZER / VIATRIS", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47695", nomCommercial: "TAHOR 40MG CP PELL BTE(28) VIATRIS / PFIZER", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé princeps 40mg, boîte de 28", fabriquant: "PFIZER / VIATRIS", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47696", nomCommercial: "STORVAS 10MG CP PELL BTE(30) RANBAXY / SUN PHARMA", dci: "ATORVASTATINE", presentation: "comprimé pelliculé statine 10mg, boîte de 30", fabriquant: "RANBAXY LABORATORIES", laboratoire: "SUN PHARMA" },
  { codeProduit: "47697", nomCommercial: "STORVAS 20MG CP PELL BTE(30) RANBAXY / SUN PHARMA", dci: "ATORVASTATINE", presentation: "comprimé pelliculé statine 20mg, boîte de 30", fabriquant: "RANBAXY LABORATORIES", laboratoire: "SUN PHARMA" },
  { codeProduit: "47698", nomCommercial: "CRESTOR 10MG CP PELL BTE(28) ASTRAZENECA", dci: "ROSUVASTATINE SODIQUE", presentation: "comprimé pelliculé statine nouvelle génération 10mg, boîte de 28", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47699", nomCommercial: "CRESTOR 20MG CP PELL BTE(28) ASTRAZENECA", dci: "ROSUVASTATINE SODIQUE", presentation: "comprimé pelliculé 20mg, boîte de 28", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47700", nomCommercial: "ROSUVAS 10MG CP PELL BTE(30) RANBAXY / SUN PHARMA", dci: "ROSUVASTATINE", presentation: "comprimé pelliculé statine 10mg, boîte de 30", fabriquant: "RANBAXY / SUN PHARMA", laboratoire: "SUN PHARMA" },

  // --- ANTIHYPERTENSEURS & CARDIOLOGIE (DIOVAN, APROVEL, COAPROVEL, MICARDIS, NEBILET, COVERSYL, RENITEC) ---
  { codeProduit: "47701", nomCommercial: "DIOVAN 80MG CP PELL BTE(28) NOVARTIS", dci: "VALSARTAN", presentation: "comprimé pelliculé ARA II princeps 80mg, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47702", nomCommercial: "DIOVAN 160MG CP PELL BTE(28) NOVARTIS", dci: "VALSARTAN", presentation: "comprimé pelliculé ARA II princeps 160mg, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47703", nomCommercial: "CO-DIOVAN 80MG/12.5MG CP PELL BTE(28) NOVARTIS", dci: "VALSARTAN 80MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé pelliculé association ARA II + diurétique, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47704", nomCommercial: "CO-DIOVAN 160MG/12.5MG CP PELL BTE(28) NOVARTIS", dci: "VALSARTAN 160MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé pelliculé, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47705", nomCommercial: "APROVEL 150MG CP BTE(28) SANOFI", dci: "IRBESARTAN", presentation: "comprimé ARA II princeps 150mg, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47706", nomCommercial: "APROVEL 300MG CP BTE(28) SANOFI", dci: "IRBESARTAN", presentation: "comprimé ARA II princeps 300mg, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47707", nomCommercial: "COAPROVEL 150MG/12.5MG CP BTE(28) SANOFI", dci: "IRBESARTAN 150MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé association ARA II + diurétique, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47708", nomCommercial: "COAPROVEL 300MG/12.5MG CP BTE(28) SANOFI", dci: "IRBESARTAN 300MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé association, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47709", nomCommercial: "MICARDIS 40MG CP BTE(28) BOEHRINGER INGELHEIM", dci: "TELMISARTAN", presentation: "comprimé ARA II longue durée d'action 40mg, boîte de 28", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "47710", nomCommercial: "MICARDIS 80MG CP BTE(28) BOEHRINGER INGELHEIM", dci: "TELMISARTAN", presentation: "comprimé ARA II 80mg, boîte de 28", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "47711", nomCommercial: "NEBILET 5MG CP SEC BTE(28) BERLIN-CHEMIE / MENARINI", dci: "NEBIVOLOL CHLORHYDRATE", presentation: "comprimé quadrisécable bêta-bloquant vasodilatateur, boîte de 28", fabriquant: "BERLIN-CHEMIE AG", laboratoire: "MENARINI" },
  { codeProduit: "47712", nomCommercial: "COVERSYL 5MG CP PELL SEC BTE(30) SERVIER", dci: "PERINDOPRIL ARGININE", presentation: "comprimé pelliculé sécable IEC princeps 5mg, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47713", nomCommercial: "COVERSYL 10MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL ARGININE", presentation: "comprimé pelliculé IEC 10mg, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47714", nomCommercial: "RENITEC 20MG CP SEC BTE(28) ORGANON / MSD", dci: "ENALAPRIL MALEATE", presentation: "comprimé sécable IEC princeps 20mg, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON / MSD" },
  { codeProduit: "47715", nomCommercial: "CORENITEC 20MG/12.5MG CP SEC BTE(28) ORGANON / MSD", dci: "ENALAPRIL MALEATE 20MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé sécable association IEC + diurétique, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON / MSD" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 14 (47716 - 47765) : GAMMES COMMERCIALES SPÉCIALISÉES (GLIPTINES, INSULINES, BRONCHODILATATEURS, ANTISPASMODIQUES & NEUROLOGIE)
  // -------------------------------------------------------------
  // --- ANTIDIABETIQUES ORAUX DE NOUVELLE GENERATION & INSULINES (JANUVIA, JANUMET, GALVUS, GALVUSMET, AMARYL, DIAMICRON, LANTUS) ---
  { codeProduit: "47716", nomCommercial: "JANUVIA 50MG CP PELL BTE(28) MSD", dci: "SITAGLIPTINE PHOSPHATE", presentation: "comprimé pelliculé inhibiteur de la DPP-4 antidiabétique oral, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47717", nomCommercial: "JANUVIA 100MG CP PELL BTE(28) MSD", dci: "SITAGLIPTINE PHOSPHATE", presentation: "comprimé pelliculé antidiabétique 100mg, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47718", nomCommercial: "JANUMET 50MG/850MG CP PELL BTE(56) MSD", dci: "SITAGLIPTINE 50MG + METFORMINE CHLORHYDRATE 850MG", presentation: "comprimé pelliculé association DPP-4 + biguanide, boîte de 56", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47719", nomCommercial: "JANUMET 50MG/1000MG CP PELL BTE(56) MSD", dci: "SITAGLIPTINE 50MG + METFORMINE CHLORHYDRATE 1000MG", presentation: "comprimé pelliculé association forte dose, boîte de 56", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47720", nomCommercial: "GALVUS 50MG CP BTE(28) NOVARTIS", dci: "VILDAGLIPTINE", presentation: "comprimé inhibiteur DPP-4 antidiabétique, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47721", nomCommercial: "GALVUS MET 50MG/850MG CP PELL BTE(60) NOVARTIS", dci: "VILDAGLIPTINE 50MG + METFORMINE 850MG", presentation: "comprimé pelliculé association vildagliptine + metformine, boîte de 60", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47722", nomCommercial: "GALVUS MET 50MG/1000MG CP PELL BTE(60) NOVARTIS", dci: "VILDAGLIPTINE 50MG + METFORMINE 1000MG", presentation: "comprimé pelliculé association, boîte de 60", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47723", nomCommercial: "AMARYL 1MG CP SEC BTE(30) SANOFI", dci: "GLIMEPIRIDE", presentation: "comprimé sécable sulfamide hypoglycémiant 1mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47724", nomCommercial: "AMARYL 2MG CP SEC BTE(30) SANOFI", dci: "GLIMEPIRIDE", presentation: "comprimé sécable sulfamide hypoglycémiant 2mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47725", nomCommercial: "AMARYL 3MG CP SEC BTE(30) SANOFI", dci: "GLIMEPIRIDE", presentation: "comprimé sécable sulfamide hypoglycémiant 3mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47726", nomCommercial: "AMARYL 4MG CP SEC BTE(30) SANOFI", dci: "GLIMEPIRIDE", presentation: "comprimé sécable 4mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47727", nomCommercial: "DIAMICRON 30MG CP A LIBERATION MODIFIEE BTE(60) SERVIER", dci: "GLICLAZIDE", presentation: "comprimé à libération modifiée sulfamide antidiabétique, boîte de 60", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47728", nomCommercial: "DIAMICRON 60MG CP A LIBERATION MODIFIEE BTE(30) SERVIER", dci: "GLICLAZIDE", presentation: "comprimé sécable à libération modifiée 60mg, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47729", nomCommercial: "LANTUS SOLOSTAR 100 U/ML SOL INJ STYLO JETABLE BTE(5) SANOFI", dci: "INSULINE GLARGINE", presentation: "solution injectable insuline analogue lente basale, 5 stylos préremplis de 3ml", fabriquant: "SANOFI-AVENTIS DEUTSCHLAND", laboratoire: "SANOFI" },
  { codeProduit: "47730", nomCommercial: "NOVORAPID FLEXPEN 100 U/ML SOL INJ STYLO JETABLE BTE(5) NOVO NORDISK", dci: "INSULINE ASPARTE", presentation: "solution injectable insuline rapide analogue, 5 stylos jetables de 3ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },

  // --- PNEUMOLOGIE, ASTHME & ANTI-ASTHMATIQUES (VENTOLINE, SYMBICORT, FORACORT, SERETIDE, SINGULAIR) ---
  { codeProduit: "47731", nomCommercial: "VENTOLINE 100MCG/DOSE SUSP P/INHALATION FL(200DOSES) GSK", dci: "SALBUTAMOL SULFATE", presentation: "suspension pour inhalation bronchodilatateur beta-2 mimétique d'action rapide, flacon de 200 doses", fabriquant: "GLAXOWELLCOME", laboratoire: "GSK FRANCE" },
  { codeProduit: "47732", nomCommercial: "SYMBICORT TURBUHALER 100MCG/6MCG PDR P/INHALATION (120DOSES) ASTRAZENECA", dci: "BUDESONIDE 100MCG + FORMOTEROL FUMARATE 6MCG", presentation: "poudre pour inhalation traitement continu de l'asthme et BPCO", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47733", nomCommercial: "SYMBICORT TURBUHALER 200MCG/6MCG PDR P/INHALATION (120DOSES) ASTRAZENECA", dci: "BUDESONIDE 200MCG + FORMOTEROL FUMARATE 6MCG", presentation: "poudre pour inhalation dose moyenne asthme, inhalateur 120 doses", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47734", nomCommercial: "SYMBICORT TURBUHALER 400MCG/12MCG PDR P/INHALATION (60DOSES) ASTRAZENECA", dci: "BUDESONIDE 400MCG + FORMOTEROL FUMARATE 12MCG", presentation: "poudre pour inhalation forte dose asthme et BPCO sévère", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47735", nomCommercial: "FORACORT 200 AUTOHALER / INHALER (120DOSES) CIPLA", dci: "BUDESONIDE 200MCG + FORMOTEROL 6MCG", presentation: "aérosol-doseur association corticoïde + béta-2 agoniste longue durée", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },
  { codeProduit: "47736", nomCommercial: "SERETIDE DISKUS 250MCG/50MCG PDR P/INHALATION (60DOSES) GSK", dci: "FLUTICASONE PROPIONATE 250MCG + SALMETEROL 50MCG", presentation: "poudre pour inhalation sous dispositif Diskus, 60 doses", fabriquant: "GLAXOWELLCOME", laboratoire: "GSK FRANCE" },
  { codeProduit: "47737", nomCommercial: "SINGULAIR 10MG CP PELL BTE(28) ORGANON / MSD", dci: "MONTELUKAST SODIQUE", presentation: "comprimé pelliculé antileucotriène traitement de fond de l'asthme, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON / MSD" },
  { codeProduit: "47738", nomCommercial: "SINGULAIR 4MG CP A CROQUER BTE(28) ORGANON / MSD", dci: "MONTELUKAST SODIQUE", presentation: "comprimé à croquer pédiatrique asthme de l'enfant 2 à 5 ans, boîte de 28", fabriquant: "ORGANON FRANCE", laboratoire: "ORGANON / MSD" },

  // --- GASTRO-ENTEROLOGIE, ANTIMETIQUES & ANTISPASMODIQUES (SPASFON, METEOSPASMYL, PRIMPERAN, MOTILIUM, VOGALENE, DEBRIDAT) ---
  { codeProduit: "47739", nomCommercial: "SPASFON CP PELL BTE(30) TEVA / ORGANON", dci: "PHLOROGLUCINOL + TRIMETHYLPHLOROGLUCINOL", presentation: "comprimé pelliculé antispasmodique musculotrope, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47740", nomCommercial: "SPASFON-LYOC 80MG LYOPHILISAT ORAL BTE(10) TEVA", dci: "PHLOROGLUCINOL PHOSPHATE", presentation: "lyophilisat oral à dissolution rapide sous la langue, boîte de 10", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47741", nomCommercial: "SPASFON SOL INJ AMP(4ML) BTE(6) TEVA", dci: "PHLOROGLUCINOL", presentation: "solution injectable IV/IM pour coliques néphrétiques et hépatiques, 6 ampoules de 4ml", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47742", nomCommercial: "METEOSPASMYL 60MG/300MG GELULE BTE(30) MAYOLY SPINDLER", dci: "ALVERINE CITRATE 60MG + SIMETHICONE 300MG", presentation: "gélule antispasmodique et antiflatulente pour douleurs intestinales avec météorisme", fabriquant: "MAYOLY SPINDLER", laboratoire: "MAYOLY SPINDLER FRANCE" },
  { codeProduit: "47743", nomCommercial: "PRIMPERAN 10MG CP SEC BTE(40) SANOFI", dci: "METOCLOPRAMIDE CHLORHYDRATE", presentation: "comprimé sécable antiémétique neuroleptique modificateur de la motricité digestive, boîte de 40", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47744", nomCommercial: "PRIMPERAN 10MG/2ML SOL INJ AMP BTE(12) SANOFI", dci: "METOCLOPRAMIDE CHLORHYDRATE", presentation: "solution injectable IM/IV nausées et vomissements, 12 ampoules de 2ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47745", nomCommercial: "MOTILIUM 10MG CP PELL BTE(30) JANSSEN / JOHNSON & JOHNSON", dci: "DOMPERIDONE", presentation: "comprimé pelliculé antiémétique antagoniste de la dopaminergique, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "47746", nomCommercial: "VOGALENE 15MG GELULE BTE(30) RECORDATI", dci: "METOPIROZINE (METOPIMAZINE)", presentation: "gélule antiémétique nausées et vomissements, boîte de 30", fabriquant: "RECORDATI FRANCE", laboratoire: "LABORATOIRES RECORDATI" },
  { codeProduit: "47747", nomCommercial: "DEBRIDAT 100MG CP PELL BTE(30) VIATRIS / PFIZER", dci: "TRIMEBUTINE MALEATE", presentation: "comprimé pelliculé régulateur de la motricité intestinale, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS FRANCE" },

  // --- NEURO-PSYCHIATRIE & ANTIEPILEPTIQUES (DEPAKINE CHRONO, TEGRETOL, LYSANXIA, XANAX, STILNOX) ---
  { codeProduit: "47748", nomCommercial: "DEPAKINE CHRONO 500MG CP PELL SEC BTE(30) SANOFI", dci: "VALPROATE DE SODIUM + ACIDE VALPROIQUE", presentation: "comprimé pelliculé sécable à libération prolongée anti-épileptique et régulateur de l'humeur", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47749", nomCommercial: "TEGRETOL CR 200MG CP SEC A LIBERATION PROLONGEE BTE(50) NOVARTIS", dci: "CARBAMAZEPINE", presentation: "comprimé sécable LP anti-épileptique et antalgique des névralgies du trijumeau", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47750", nomCommercial: "TEGRETOL CR 400MG CP SEC A LIBERATION PROLONGEE BTE(30) NOVARTIS", dci: "CARBAMAZEPINE", presentation: "comprimé sécable LP 400mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47751", nomCommercial: "LYSANXIA 10MG CP SEC BTE(40) VIATRIS / PFIZER", dci: "PRAZEPAM", presentation: "comprimé sécable anxiolytique benzodiazépine, boîte de 40", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47752", nomCommercial: "XANAX 0.25MG CP SEC BTE(30) VIATRIS / PFIZER", dci: "ALPRAZOLAM", presentation: "comprimé sécable anxiolytique action rapide, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47753", nomCommercial: "XANAX 0.50MG CP SEC BTE(30) VIATRIS / PFIZER", dci: "ALPRAZOLAM", presentation: "comprimé sécable anxiolytique 0.50mg, boîte de 30", fabriquant: "VIATRIS SANTE", laboratoire: "VIATRIS FRANCE" },
  { codeProduit: "47754", nomCommercial: "STILNOX 10MG CP PELL SEC BTE(14) SANOFI", dci: "ZOLPIDEM TARTRATE", presentation: "comprimé pelliculé sécable hypnotique apparenté benzodiazépine pour insomnies sévères", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 15 (47755 - 47820) : COMPLEMENT INTEGRAL DE LA GAMME MICRO LABS LTD (ANGIZAAR 3D, AMLONG-TL, M-CAM, MICRO-CEF, MICRO-FLOX, MICROPANT, GLYCIDE, TELMI-M, MONTEM-M, ETC.)
  // -------------------------------------------------------------
  // --- ANTIHYPERTENSEURS & CARDIOLOGIE COMBINES (ANGIZAAR 3D, AMLONG-TL, TELMI-M, OLME-M, NEBI-M, ROSIS-M) ---
  { codeProduit: "47755", nomCommercial: "ANGIZAAR 3D CP BTE(30) MICRO LABS", dci: "LOSARTAN 50MG + AMLODIPINE 5MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé trithérapie antihypertensive fixe ARA II + inhibiteur calcique + diurétique, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47756", nomCommercial: "AMLONG-TL 5MG/40MG CP BTE(30) MICRO LABS", dci: "AMLODIPINE 5MG + TELMISARTAN 40MG", presentation: "comprimé association fixe inhibiteur calcique + ARA II, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47757", nomCommercial: "AMLONG-TL 5MG/80MG CP BTE(30) MICRO LABS", dci: "AMLODIPINE 5MG + TELMISARTAN 80MG", presentation: "comprimé association fixe forte dose, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47758", nomCommercial: "TELMI-M 40MG CP BTE(30) MICRO LABS", dci: "TELMISARTAN", presentation: "comprimé antihypertenseur ARA II longue durée d'action 40mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47759", nomCommercial: "TELMI-M 80MG CP BTE(30) MICRO LABS", dci: "TELMISARTAN", presentation: "comprimé antihypertenseur 80mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47760", nomCommercial: "TELMI-H 40MG/12.5MG CP BTE(30) MICRO LABS", dci: "TELMISARTAN 40MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé association ARA II + diurétique, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47761", nomCommercial: "TELMI-H 80MG/12.5MG CP BTE(30) MICRO LABS", dci: "TELMISARTAN 80MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé association fixe 80/12.5mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47762", nomCommercial: "OLME-M 20MG CP PELL BTE(30) MICRO LABS", dci: "OLMESARTAN MEDOXOMIL", presentation: "comprimé pelliculé ARA II 20mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47763", nomCommercial: "OLME-M 40MG CP PELL BTE(30) MICRO LABS", dci: "OLMESARTAN MEDOXOMIL", presentation: "comprimé pelliculé 40mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47764", nomCommercial: "OLME-H 20MG/12.5MG CP PELL BTE(30) MICRO LABS", dci: "OLMESARTAN 20MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé pelliculé association ARA II + diurétique, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47765", nomCommercial: "NEBI-M 2.5MG CP SEC BTE(30) MICRO LABS", dci: "NEBIVOLOL", presentation: "comprimé sécable bêta-bloquant cardio-sélectif vasodilatateur, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47766", nomCommercial: "NEBI-M 5MG CP SEC BTE(30) MICRO LABS", dci: "NEBIVOLOL", presentation: "comprimé sécable 5mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47767", nomCommercial: "ROSIS-M 5MG CP PELL BTE(30) MICRO LABS", dci: "ROSUVASTATINE", presentation: "comprimé pelliculé statine hypolipémiante 5mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47768", nomCommercial: "ROSIS-M 10MG CP PELL BTE(30) MICRO LABS", dci: "ROSUVASTATINE", presentation: "comprimé pelliculé statine 10mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47769", nomCommercial: "ROSIS-M 20MG CP PELL BTE(30) MICRO LABS", dci: "ROSUVASTATINE", presentation: "comprimé pelliculé 20mg forte dose, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47770", nomCommercial: "CLOPI-M 75MG CP PELL BTE(30) MICRO LABS", dci: "CLOPIDOGREL", presentation: "comprimé pelliculé antiagrégant plaquettaire 75mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },

  // --- ANTIDIABETIQUES ORAUX (GLYCIDE, MICRO-MET, GLIME-M, VILDA-M, DAPA-M) ---
  { codeProduit: "47771", nomCommercial: "GLYCIDE 30MG CP A LIBERATION MODIFIEE BTE(60) MICRO LABS", dci: "GLICLAZIDE", presentation: "comprimé à libération modifiée antidiabétique oral, boîte de 60", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47772", nomCommercial: "GLYCIDE 60MG CP A LIBERATION MODIFIEE BTE(30) MICRO LABS", dci: "GLICLAZIDE", presentation: "comprimé sécable à libération modifiée 60mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47773", nomCommercial: "GLYCIDE-M 80MG/500MG CP BTE(60) MICRO LABS", dci: "GLICLAZIDE 80MG + METFORMINE 500MG", presentation: "comprimé association sulfamide + biguanide, boîte de 60", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47774", nomCommercial: "MICRO-MET 500MG CP PELL BTE(60) MICRO LABS", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé 500mg, boîte de 60", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47775", nomCommercial: "MICRO-MET 850MG CP PELL BTE(60) MICRO LABS", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé 850mg, boîte de 60", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47776", nomCommercial: "MICRO-MET 1000MG CP PELL BTE(60) MICRO LABS", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé 1000mg, boîte de 60", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47777", nomCommercial: "GLIME-M 1MG CP BTE(30) MICRO LABS", dci: "GLIMEPIRIDE", presentation: "comprimé sulfamide hypoglycémiant 1mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47778", nomCommercial: "GLIME-M 2MG CP BTE(30) MICRO LABS", dci: "GLIMEPIRIDE", presentation: "comprimé sulfamide hypoglycémiant 2mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47779", nomCommercial: "GLIME-M 3MG CP BTE(30) MICRO LABS", dci: "GLIMEPIRIDE", presentation: "comprimé 3mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47780", nomCommercial: "GLIME-M 4MG CP BTE(30) MICRO LABS", dci: "GLIMEPIRIDE", presentation: "comprimé 4mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47781", nomCommercial: "VILDA-M 50MG CP BTE(28) MICRO LABS", dci: "VILDAGLIPTINE", presentation: "comprimé antidiabétique DPP-4 50mg, boîte de 28", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47782", nomCommercial: "VILDAMET 50MG/850MG CP PELL BTE(60) MICRO LABS", dci: "VILDAGLIPTINE 50MG + METFORMINE 850MG", presentation: "comprimé pelliculé association vildagliptine + metformine, boîte de 60", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47783", nomCommercial: "VILDAMET 50MG/1000MG CP PELL BTE(60) MICRO LABS", dci: "VILDAGLIPTINE 50MG + METFORMINE 1000MG", presentation: "comprimé pelliculé association, boîte de 60", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47784", nomCommercial: "DAPA-M 5MG CP PELL BTE(30) MICRO LABS", dci: "DAPAGLIFLOZINE", presentation: "comprimé pelliculé iSGLT2 antidiabétique et protecteur rénal/cardiaque, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47785", nomCommercial: "DAPA-M 10MG CP PELL BTE(30) MICRO LABS", dci: "DAPAGLIFLOZINE", presentation: "comprimé pelliculé iSGLT2 10mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },

  // --- ANTI-INFECTIEUX & ANTIBIOTIQUES (MICRO-CEF, MICRO-FLOX, MICRO-POD, MICROPANT, MICRO-PURA, LEVO-M, AZITHRO-M) ---
  { codeProduit: "47786", nomCommercial: "MICRO-CEF 200MG CP PELL BTE(10) MICRO LABS", dci: "CEFIXIME", presentation: "comprimé pelliculé céphalosporine C3G orale, boîte de 10", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47787", nomCommercial: "MICRO-CEF 400MG CP PELL BTE(10) MICRO LABS", dci: "CEFIXIME", presentation: "comprimé pelliculé C3G 400mg, boîte de 10", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47788", nomCommercial: "MICRO-CEF 100MG/5ML PDR P/SUSP BUV FL(100ML) MICRO LABS", dci: "CEFIXIME", presentation: "poudre pour suspension buvable pédiatrique flacon 100ml", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47789", nomCommercial: "MICRO-FLOX 500MG CP PELL BTE(10) MICRO LABS", dci: "CIPROFLOXACINE", presentation: "comprimé pelliculé fluoroquinolone 500mg, boîte de 10", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47790", nomCommercial: "MICRO-FLOX 750MG CP PELL BTE(10) MICRO LABS", dci: "CIPROFLOXACINE", presentation: "comprimé pelliculé 750mg forte dose, boîte de 10", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47791", nomCommercial: "MICRO-POD 100MG CP PELL BTE(10) MICRO LABS", dci: "CEFPODOXIME PROXETIL", presentation: "comprimé pelliculé C3G orale 100mg, boîte de 10", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47792", nomCommercial: "MICRO-POD 200MG CP PELL BTE(10) MICRO LABS", dci: "CEFPODOXIME PROXETIL", presentation: "comprimé pelliculé 200mg, boîte de 10", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47793", nomCommercial: "LEVO-M 500MG CP PELL BTE(10) MICRO LABS", dci: "LEVOFLOXACINE", presentation: "comprimé pelliculé fluoroquinolone antipneumococcique 500mg, boîte de 10", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47794", nomCommercial: "LEVO-M 750MG CP PELL BTE(5) MICRO LABS", dci: "LEVOFLOXACINE", presentation: "comprimé pelliculé 750mg, boîte de 5", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47795", nomCommercial: "AZITHRO-M 500MG CP PELL BTE(3) MICRO LABS", dci: "AZITHROMYCINE", presentation: "comprimé pelliculé macrolide 500mg, boîte de 3", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47796", nomCommercial: "AZITHRO-M 200MG/5ML PDR P/SUSP BUV FL(15ML) MICRO LABS", dci: "AZITHROMYCINE", presentation: "poudre pour suspension buvable pédiatrique flacon 15ml", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },

  // --- GASTRO-ENTEROLOGIE, ANTIULCEREUX & GASTRITE (MICROPANT, MICRO-PURA, DOMP-M) ---
  { codeProduit: "47797", nomCommercial: "MICROPANT 20MG CP GASTRO-RESISTANT BTE(28) MICRO LABS", dci: "PANTOPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant IPP 20mg, boîte de 28", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47798", nomCommercial: "MICROPANT 40MG CP GASTRO-RESISTANT BTE(28) MICRO LABS", dci: "PANTOPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant IPP 40mg, boîte de 28", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47799", nomCommercial: "MICRO-PURA 20MG GELULE GASTRO-RESISTANT BTE(14) MICRO LABS", dci: "OMEPRAZOLE", presentation: "gélule gastro-résistante antiulcéreux IPP, boîte de 14", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47800", nomCommercial: "DOMP-M 10MG CP BTE(30) MICRO LABS", dci: "DOMPERIDONE", presentation: "comprimé antiémétique motilité digestive, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },

  // --- ANTI-INFLAMMATOIRES, ANALGESIQUES & NEUROLOGIE (M-CAM, M-PAR, MONTEM-M, PREGA-M, TRAMA-M) ---
  { codeProduit: "47801", nomCommercial: "M-CAM 7.5MG CP SEC BTE(20) MICRO LABS", dci: "MELOXICAM", presentation: "comprimé sécable AINS oxicam arthrose et rhumatismes, boîte de 20", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47802", nomCommercial: "M-CAM 15MG CP SEC BTE(20) MICRO LABS", dci: "MELOXICAM", presentation: "comprimé sécable AINS 15mg, boîte de 20", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47803", nomCommercial: "M-PAR 500MG CP BTE(100) MICRO LABS", dci: "PARACETAMOL", presentation: "comprimé antalgique antipyrétique, sous blister de 100", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47804", nomCommercial: "M-PAR 1000MG CP BTE(30) MICRO LABS", dci: "PARACETAMOL 1G", presentation: "comprimé 1g antalgique fort, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47805", nomCommercial: "MONTEM-M 10MG CP PELL BTE(28) MICRO LABS", dci: "MONTELUKAST SODIQUE", presentation: "comprimé pelliculé antileucotriène pour l'asthme, boîte de 28", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47806", nomCommercial: "MONTEM-L 10MG/5MG CP PELL BTE(30) MICRO LABS", dci: "MONTELUKAST 10MG + LEVOCETIRIZINE 5MG", presentation: "comprimé association antileucotriène + antihistaminique rhinite allergique et asthme, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47807", nomCommercial: "PREGA-M 75MG GELULE BTE(30) MICRO LABS", dci: "PREGABALINE", presentation: "gélule antiepileptique et douleurs neuropathiques 75mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47808", nomCommercial: "PREGA-M 150MG GELULE BTE(30) MICRO LABS", dci: "PREGABALINE", presentation: "gélule douleurs neuropathiques 150mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },
  { codeProduit: "47809", nomCommercial: "TRAMA-M 50MG GELULE BTE(30) MICRO LABS", dci: "TRAMADOL CHLORHYDRATE", presentation: "gélule antalgique de palier II 50mg, boîte de 30", fabriquant: "MICRO LABS LTD", laboratoire: "MICRO LABS MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 16 (47810 - 47860) : GAMME COMPLETE FLEMING (MEDREICH) & ASSOCIATIONS AMOXICILLINE + ACIDE CLAVULANIQUE / AUGMENTIN / CURAM
  // -------------------------------------------------------------
  // --- GAMME FLEMING (MEDREICH PLC) ---
  { codeProduit: "47810", nomCommercial: "FLEMING 1G/125MG CP PELL BTE(16) MEDREICH", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé adulte antibactérien pénicilline large spectre + inhibiteur de bêta-lactamase, boîte de 16", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47811", nomCommercial: "FLEMING 1G/125MG CP PELL BTE(12) MEDREICH", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé adulte, boîte de 12", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47812", nomCommercial: "FLEMING 625MG (500MG/125MG) CP PELL BTE(16) MEDREICH", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé antibactérien dose intermédiaire, boîte de 16", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47813", nomCommercial: "FLEMING 375MG (250MG/125MG) CP PELL BTE(16) MEDREICH", dci: "AMOXICILLINE 250MG + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé pour enfant et adolescent, boîte de 16", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47814", nomCommercial: "FLEMING 228.5MG/5ML PDR P/SUSP BUV FL(70ML) MEDREICH", dci: "AMOXICILLINE 200MG + ACIDE CLAVULANIQUE 28.5MG / 5ML", presentation: "poudre pour suspension buvable pédiatrique avec cuillère/seringue doseuse, flacon 70ml", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47815", nomCommercial: "FLEMING 457MG/5ML PDR P/SUSP BUV FL(70ML) MEDREICH", dci: "AMOXICILLINE 400MG + ACIDE CLAVULANIQUE 57MG / 5ML", presentation: "poudre pour suspension buvable pédiatrique double force, flacon 70ml", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47816", nomCommercial: "FLEMING 100MG/12.5MG/ML PDR P/SUSP BUV PEDIATRIQUE FL(60ML) MEDREICH", dci: "AMOXICILLINE 100MG + ACIDE CLAVULANIQUE 12.5MG / ML", presentation: "poudre pour suspension buvable nourrisson avec pipette graduée en kg, flacon 60ml", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47817", nomCommercial: "FLEMING 1000MG/200MG PDR P/SOL INJ IV FLACON BTE(1) MEDREICH", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 200MG", presentation: "poudre pour solution injectable IV adulte pour infections sévères, flacon de 1,2g", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47818", nomCommercial: "FLEMING 500MG/100MG PDR P/SOL INJ IV FLACON BTE(1) MEDREICH", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 100MG", presentation: "poudre pour solution injectable IV pédiatrique, flacon de 600mg", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },

  // --- GAMME AUGMENTIN (GSK) & AUTRES MARQUES AMOXICILLINE + ACIDE CLAVULANIQUE (CURAM, BACTOCLAV, CLAVOCID) ---
  { codeProduit: "47819", nomCommercial: "AUGMENTIN 1G/125MG CP PELL ADULTE BTE(16) GSK", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé sécable princeps antibactérien, boîte de 16", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47820", nomCommercial: "AUGMENTIN 500MG/62.5MG CP PELL ADULTE BTE(16) GSK", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 62.5MG", presentation: "comprimé pelliculé princeps, boîte de 16", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47821", nomCommercial: "AUGMENTIN 100MG/12.5MG/ML PDR P/SUSP BUV NOURRISSON FL(60ML) GSK", dci: "AMOXICILLINE + ACIDE CLAVULANIQUE", presentation: "poudre pour suspension buvable avec pipette graduée en kg, flacon 60ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47822", nomCommercial: "AUGMENTIN 500MG/50MG PDR P/SUSP BUV ENFANT FL(60ML) GSK", dci: "AMOXICILLINE + ACIDE CLAVULANIQUE", presentation: "poudre pour suspension buvable enfant avec cuillère-mesure, flacon 60ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47823", nomCommercial: "AUGMENTIN 1G/200MG PDR P/SOL INJ IV BTE(1) GSK", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 200MG", presentation: "poudre pour solution injectable IV en flacon", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47824", nomCommercial: "CURAM 1000MG/125MG CP PELL BTE(14) SANDOZ", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé amox/clav 1g, boîte de 14", fabriquant: "SANDOZ GmbH", laboratoire: "SANDOZ" },
  { codeProduit: "47825", nomCommercial: "CURAM 625MG CP PELL BTE(16) SANDOZ", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé amox/clav 625mg, boîte de 16", fabriquant: "SANDOZ GmbH", laboratoire: "SANDOZ" },
  { codeProduit: "47826", nomCommercial: "BACTOCLAV 1000MG CP PELL BTE(10) RANBAXY / SUN PHARMA", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé antibactérien, boîte de 10", fabriquant: "RANBAXY LABORATORIES", laboratoire: "SUN PHARMA" },
  { codeProduit: "47827", nomCommercial: "CLAVOCID 1000MG CP PELL BTE(12) CIPLA", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé, boîte de 12", fabriquant: "CIPLA LTD", laboratoire: "CIPLA MADAGASCAR" },

  // --- COMPLEMENTS MEDREICH & MARQUES POPULAIRES EN OFFICINE A MADAGASCAR ---
  { codeProduit: "47828", nomCommercial: "AMOXICILLINE MEDREICH 500MG GELULE BTE(100)", dci: "AMOXICILLINE TRIHYDRATE", presentation: "gélule antibactérien pénicilline A, boîte de 100", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47829", nomCommercial: "AMOXICILLINE MEDREICH 250MG/5ML PDR P/SUSP BUV FL(60ML)", dci: "AMOXICILLINE", presentation: "poudre pour suspension buvable pédiatrique, flacon 60ml", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47830", nomCommercial: "AMPOXIN (AMOXICILLINE + CLOXACILLINE) 500MG GELULE BTE(100) UNICHEM", dci: "AMOXICILLINE 250MG + CLOXACILLINE 250MG", presentation: "gélule association pénicilline large spectre + anti-staphylococcique, boîte de 100", fabriquant: "UNICHEM LABORATORIES", laboratoire: "UNICHEM" },
  { codeProduit: "47831", nomCommercial: "AMPICILLINE MEDREICH 500MG GELULE BTE(100)", dci: "AMPICILLINE", presentation: "gélule antibactérien aminopénicilline, sous blister de 100", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47832", nomCommercial: "CO-TRIMOXAZOLE MEDREICH 480MG CP BTE(100)", dci: "SULFAMETHOXAZOLE 400MG + TRIMETHOPRIME 80MG", presentation: "comprimé antibactérien sulfamide, boîte de 100", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },
  { codeProduit: "47833", nomCommercial: "CIPROFLOXACINE MEDREICH 500MG CP PELL BTE(10)", dci: "CIPROFLOXACINE", presentation: "comprimé pelliculé fluoroquinolone 500mg, boîte de 10", fabriquant: "MEDREICH PLC", laboratoire: "MEDREICH UK / MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 17 (47834 - 47885) : GAMME COMPLETE AMOXICLAV & GENERIQUES AMOXICILLINE + ACIDE CLAVULANIQUE
  // -------------------------------------------------------------
  // --- AMOXICLAV-DENK (DENK PHARMA GERMANY) ---
  { codeProduit: "47834", nomCommercial: "AMOXICLAV-DENK 1000/125 CP PELL BTE(14) DENK PHARMA", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé amoxicilline/acide clavulanique 1g, boîte de 14", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47835", nomCommercial: "AMOXICLAV-DENK 500/125 CP PELL BTE(16) DENK PHARMA", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé 500mg/125mg, boîte de 16", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47836", nomCommercial: "AMOXICLAV-DENK 312.5MG/5ML PDR P/SUSP BUV FL(100ML) DENK PHARMA", dci: "AMOXICILLINE 250MG + ACIDE CLAVULANIQUE 62.5MG / 5ML", presentation: "poudre pour suspension buvable pédiatrique, flacon 100ml", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47837", nomCommercial: "AMOXICLAV-DENK 156.25MG/5ML PDR P/SUSP BUV FL(100ML) DENK PHARMA", dci: "AMOXICILLINE 125MG + ACIDE CLAVULANIQUE 31.25MG / 5ML", presentation: "poudre pour suspension buvable pédiatrique, flacon 100ml", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },

  // --- AMOXICLAV SANDOZ (SANDOZ) ---
  { codeProduit: "47838", nomCommercial: "AMOXICLAV SANDOZ 1G/125MG CP PELL BTE(14)", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé générique amox/clav 1g, boîte de 14", fabriquant: "SANDOZ GmbH", laboratoire: "SANDOZ FRANCE" },
  { codeProduit: "47839", nomCommercial: "AMOXICLAV SANDOZ 500MG/125MG CP PELL BTE(16)", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé générique, boîte de 16", fabriquant: "SANDOZ GmbH", laboratoire: "SANDOZ FRANCE" },
  { codeProduit: "47840", nomCommercial: "AMOXICLAV SANDOZ 100MG/12.5MG/ML PDR P/SUSP BUV FL(60ML)", dci: "AMOXICILLINE 100MG + ACIDE CLAVULANIQUE 12.5MG / ML", presentation: "poudre pour suspension buvable nourrisson avec seringue doseuse, flacon 60ml", fabriquant: "SANDOZ GmbH", laboratoire: "SANDOZ FRANCE" },

  // --- AMOXICILLINE + ACIDE CLAVULANIQUE BIOGARAN & TEVA ---
  { codeProduit: "47841", nomCommercial: "AMOXICILLINE / ACIDE CLAVULANIQUE BIOGARAN 1G/125MG CP PELL BTE(14)", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé sécable générique, boîte de 14", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47842", nomCommercial: "AMOXICILLINE / ACIDE CLAVULANIQUE BIOGARAN 500MG/62.5MG CP PELL BTE(16)", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 62.5MG", presentation: "comprimé pelliculé, boîte de 16", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47843", nomCommercial: "AMOXICILLINE / ACIDE CLAVULANIQUE TEVA 1G/125MG CP PELL BTE(14)", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé sécable, boîte de 14", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },

  // --- AMOXICLAV SALAMA (CENTRALE SALAMA MADAGASCAR) ---
  { codeProduit: "47844", nomCommercial: "AMOXICILLINE + ACIDE CLAVULANIQUE SALAMA 1G/125MG CP PELL BTE(14)", dci: "AMOXICILLINE 1G + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé générique essentiel national, boîte de 14", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47845", nomCommercial: "AMOXICILLINE + ACIDE CLAVULANIQUE SALAMA 500MG/62.5MG CP BTE(16)", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 62.5MG", presentation: "comprimé pelliculé essentiel national, boîte de 16", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47846", nomCommercial: "AMOXICILLINE + ACIDE CLAVULANIQUE SALAMA 100MG/12.5MG/ML SUSP BUV FL(60ML)", dci: "AMOXICILLINE + ACIDE CLAVULANIQUE", presentation: "poudre pour suspension buvable nourrisson, flacon 60ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // --- GAMMES GENERIQUES COMPLEMENTAIRES AMOXICILLINE SEULE (BIOGARAN, TEVA, SANDOZ, DENK) ---
  { codeProduit: "47847", nomCommercial: "AMOXICILLINE BIOGARAN 500MG GELULE BTE(12)", dci: "AMOXICILLINE TRIHYDRATE", presentation: "gélule antibactérien pénicilline A, boîte de 12", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47848", nomCommercial: "AMOXICILLINE BIOGARAN 1G CP DISPERSIBLE BTE(14)", dci: "AMOXICILLINE TRIHYDRATE", presentation: "comprimé dispersible 1g, boîte de 14", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47849", nomCommercial: "AMOXICILLINE TEVA 500MG GELULE BTE(12)", dci: "AMOXICILLINE TRIHYDRATE", presentation: "gélule générique, boîte de 12", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47850", nomCommercial: "AMOXICILLINE TEVA 1G CP DISPERSIBLE BTE(14)", dci: "AMOXICILLINE TRIHYDRATE", presentation: "comprimé dispersible générique 1g, boîte de 14", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47851", nomCommercial: "AMOXI-DENK 500MG CP PELL BTE(20) DENK PHARMA", dci: "AMOXICILLINE TRIHYDRATE", presentation: "comprimé pelliculé 500mg, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47852", nomCommercial: "AMOXI-DENK 1000MG CP PELL BTE(20) DENK PHARMA", dci: "AMOXICILLINE TRIHYDRATE", presentation: "comprimé pelliculé 1g, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 18 (47853 - 47900) : GENERIQUES D'AUTRES MOLECULES MAJEURES EN OFFICINE (CEFTRIAXONE, CEFUROXIME, IBUPROFENE, PARACETAMOL, PHLOROGLUCINOL, METRONIDAZOLE, ESOMEPRAZOLE, SALBUTAMOL, VALSARTAN, CIPROFLOXACINE)
  // -------------------------------------------------------------
  // --- CEFTRIAXONE GENERIQUES (BIOGARAN, TEVA, DENK, SALAMA, SANDOZ) ---
  { codeProduit: "47853", nomCommercial: "CEFTRIAXONE BIOGARAN 1G PDR P/SOL INJ IV FL BTE(1)", dci: "CEFTRIAXONE SODIQUE", presentation: "poudre pour solution injectable IV 1g, flacon de 1", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47854", nomCommercial: "CEFTRIAXONE TEVA 1G/3.5ML PDR P/SOL INJ IM FL+SOLV BTE(1)", dci: "CEFTRIAXONE SODIQUE", presentation: "poudre et solvant avec lidocaïne pour injectable IM, flacon de 1", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47855", nomCommercial: "CEFTRIAX-DENK 1G PDR P/SOL INJ IM/IV FL BTE(1) DENK PHARMA", dci: "CEFTRIAXONE SODIQUE", presentation: "poudre pour solution injectable 1g, flacon de 1", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },

  // --- CEFUROXIME GENERIQUES (ZINNAT GENERIQUES / DENK / SANDOZ) ---
  { codeProduit: "47856", nomCommercial: "CEFUROXIME DENK 500MG CP PELL BTE(10) DENK PHARMA", dci: "CEFUROXIME AXETIL", presentation: "comprimé pelliculé céphalosporine C2G 500mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47857", nomCommercial: "CEFUROXIME SANDOZ 250MG CP PELL BTE(10)", dci: "CEFUROXIME AXETIL", presentation: "comprimé pelliculé C2G 250mg, boîte de 10", fabriquant: "SANDOZ GmbH", laboratoire: "SANDOZ FRANCE" },
  { codeProduit: "47858", nomCommercial: "CEFUROXIME SANDOZ 500MG CP PELL BTE(10)", dci: "CEFUROXIME AXETIL", presentation: "comprimé pelliculé 500mg, boîte de 10", fabriquant: "SANDOZ GmbH", laboratoire: "SANDOZ FRANCE" },

  // --- IBUPROFENE GENERIQUES (ADVIL / NUROFEN GENERIQUES - BIOGARAN, TEVA, DENK, SALAMA) ---
  { codeProduit: "47859", nomCommercial: "IBUPROFENE BIOGARAN 400MG CP PELL BTE(30)", dci: "IBUPROFENE", presentation: "comprimé pelliculé anti-inflammatoire antalgique 400mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47860", nomCommercial: "IBUPROFENE TEVA 200MG CP PELL BTE(30)", dci: "IBUPROFENE", presentation: "comprimé pelliculé 200mg, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47861", nomCommercial: "IBU-DENK 400MG CP PELL BTE(20) DENK PHARMA", dci: "IBUPROFENE", presentation: "comprimé pelliculé 400mg, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47862", nomCommercial: "IBU-DENK 600MG CP PELL BTE(20) DENK PHARMA", dci: "IBUPROFENE", presentation: "comprimé pelliculé forte dose 600mg, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47863", nomCommercial: "IBUPROFENE SALAMA 400MG CP PELL BTE(100)", dci: "IBUPROFENE", presentation: "comprimé pelliculé essentiel national, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // --- PARACETAMOL GENERIQUES (DOLIPRANE / EFFERALGAN GENERIQUES - BIOGARAN, TEVA, DENK, SALAMA) ---
  { codeProduit: "47864", nomCommercial: "PARACETAMOL BIOGARAN 1G CP SEC BTE(8)", dci: "PARACETAMOL 1G", presentation: "comprimé sécable antalgique antipyrétique 1g, boîte de 8", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47865", nomCommercial: "PARACETAMOL BIOGARAN 500MG CP BTE(16)", dci: "PARACETAMOL", presentation: "comprimé 500mg, boîte de 16", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47866", nomCommercial: "PARACETAMOL TEVA 1G CP SEC BTE(8)", dci: "PARACETAMOL 1G", presentation: "comprimé sécable 1g, boîte de 8", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47867", nomCommercial: "PARA-DENK 500MG CP BTE(20) DENK PHARMA", dci: "PARACETAMOL", presentation: "comprimé antalgique 500mg, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47868", nomCommercial: "PARACETAMOL SALAMA 500MG CP BTE(100)", dci: "PARACETAMOL", presentation: "comprimé antalgique essentiel national, sous blister de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // --- METRONIDAZOLE GENERIQUES (FLAGYL GENERIQUES - BIOGARAN, TEVA, DENK, SALAMA) ---
  { codeProduit: "47869", nomCommercial: "METRONIDAZOLE BIOGARAN 500MG CP PELL BTE(14)", dci: "METRONIDAZOLE", presentation: "comprimé pelliculé antiparasitaire et antibactérien anaérobie, boîte de 14", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47870", nomCommercial: "METRONIDAZOLE TEVA 250MG CP BTE(20)", dci: "METRONIDAZOLE", presentation: "comprimé 250mg, boîte de 20", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47871", nomCommercial: "METRO-DENK 500MG CP PELL BTE(20) DENK PHARMA", dci: "METRONIDAZOLE", presentation: "comprimé pelliculé 500mg, boîte de 20", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47872", nomCommercial: "METRONIDAZOLE SALAMA 250MG CP BTE(100)", dci: "METRONIDAZOLE", presentation: "comprimé essentiel national antiparasitaire, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // --- PHLOROGLUCINOL GENERIQUES (SPASFON GENERIQUES - BIOGARAN, TEVA, EG, SANDOZ) ---
  { codeProduit: "47873", nomCommercial: "PHLOROGLUCINOL BIOGARAN 80MG CP LYOC BTE(31)", dci: "PHLOROGLUCINOL", presentation: "comprimé lyophilisat oral antispasmodique à action rapide, boîte de 31", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47874", nomCommercial: "PHLOROGLUCINOL TEVA 80MG CP LYOC BTE(31)", dci: "PHLOROGLUCINOL", presentation: "comprimé lyophilisat oral antispasmodique, boîte de 31", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47875", nomCommercial: "PHLOROGLUCINOL SANDOZ 80MG CP PELL BTE(30)", dci: "PHLOROGLUCINOL", presentation: "comprimé pelliculé antispasmodique, boîte de 30", fabriquant: "SANDOZ GmbH", laboratoire: "SANDOZ FRANCE" },

  // --- ESOMEPRAZOLE GENERIQUES (INEXIUM GENERIQUES - BIOGARAN, TEVA, SANDOZ, DENK) ---
  { codeProduit: "47876", nomCommercial: "ESOMEPRAZOLE BIOGARAN 20MG GELULE GASTRO-RESISTANTE BTE(14)", dci: "ESOMEPRAZOLE MAGNESIUM", presentation: "gélule gastro-résistante antiulcéreux IPP 20mg, boîte de 14", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47877", nomCommercial: "ESOMEPRAZOLE BIOGARAN 40MG GELULE GASTRO-RESISTANTE BTE(14)", dci: "ESOMEPRAZOLE MAGNESIUM", presentation: "gélule gastro-résistante IPP 40mg, boîte de 14", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47878", nomCommercial: "ESOMEPRAZOLE TEVA 20MG GELULE GASTRO-RESISTANTE BTE(28)", dci: "ESOMEPRAZOLE MAGNESIUM", presentation: "gélule gastro-résistante, boîte de 28", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47879", nomCommercial: "ESO-DENK 20MG CP GASTRO-RESISTANT BTE(28) DENK PHARMA", dci: "ESOMEPRAZOLE", presentation: "comprimé gastro-résistant IPP 20mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47880", nomCommercial: "ESO-DENK 40MG CP GASTRO-RESISTANT BTE(28) DENK PHARMA", dci: "ESOMEPRAZOLE", presentation: "comprimé gastro-résistant IPP 40mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },

  // --- SALBUTAMOL GENERIQUES (VENTOLINE GENERIQUES - TEVA, BIOGARAN, DENK) ---
  { codeProduit: "47881", nomCommercial: "SALBUTAMOL BIOGARAN 100MCG/DOSE SOL P/INHAL FL(200 DOSES)", dci: "SALBUTAMOL SULFATE", presentation: "aérosol doseur bronchodilatateur bêta-2 mimétique d'action rapide, flacon de 200 doses", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47882", nomCommercial: "SALBUTAMOL TEVA 100MCG/DOSE SOL P/INHAL FL(200 DOSES)", dci: "SALBUTAMOL SULFATE", presentation: "aérosol doseur bronchodilatateur, flacon de 200 doses", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },

  // --- VALSARTAN GENERIQUES (DIOVAN GENERIQUES - BIOGARAN, TEVA, SANDOZ, DENK) ---
  { codeProduit: "47883", nomCommercial: "VALSARTAN BIOGARAN 80MG CP PELL BTE(30)", dci: "VALSARTAN", presentation: "comprimé pelliculé antihypertenseur ARA II 80mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47884", nomCommercial: "VALSARTAN BIOGARAN 160MG CP PELL BTE(30)", dci: "VALSARTAN", presentation: "comprimé pelliculé 160mg, boîte de 30", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47885", nomCommercial: "VALSAR-DENK 80MG CP PELL BTE(28) DENK PHARMA", dci: "VALSARTAN", presentation: "comprimé pelliculé ARA II 80mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "47886", nomCommercial: "VALSAR-DENK 160MG CP PELL BTE(28) DENK PHARMA", dci: "VALSARTAN", presentation: "comprimé pelliculé ARA II 160mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 19 (47887 - 47935) : ESSENTIELS SPECIALITES ENREGISTREES A MADAGASCAR (APROVASC, VASTAREL, APROVEL, COAPROVEL, TRIPLIXAM, CORDARONE, PLAVIX, LIPANTHYL, NEURONTIN, DEPAKINE, TEGRETOL)
  // -------------------------------------------------------------
  // --- APROVASC (IRBESARTAN + AMLODIPINE - SANOFI) ---
  { codeProduit: "47887", nomCommercial: "APROVASC 150MG/5MG CP PELL BTE(28) SANOFI", dci: "IRBESARTAN 150MG + AMLODIPINE 5MG", presentation: "comprimé pelliculé association fixe antihypertensive ARA II + inhibiteur calcique, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47888", nomCommercial: "APROVASC 300MG/5MG CP PELL BTE(28) SANOFI", dci: "IRBESARTAN 300MG + AMLODIPINE 5MG", presentation: "comprimé pelliculé dose élevée ARA II, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47889", nomCommercial: "APROVASC 300MG/10MG CP PELL BTE(28) SANOFI", dci: "IRBESARTAN 300MG + AMLODIPINE 10MG", presentation: "comprimé pelliculé forte dose association fixe, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // --- APROVEL & COAPROVEL (IRBESARTAN / IRBESARTAN + HYDROCHLOROTHIAZIDE - SANOFI) ---
  { codeProduit: "47890", nomCommercial: "APROVEL 150MG CP PELL BTE(28) SANOFI", dci: "IRBESARTAN", presentation: "comprimé pelliculé antihypertenseur ARA II 150mg, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47891", nomCommercial: "APROVEL 300MG CP PELL BTE(28) SANOFI", dci: "IRBESARTAN", presentation: "comprimé pelliculé ARA II 300mg, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47892", nomCommercial: "COAPROVEL 150MG/12.5MG CP PELL BTE(28) SANOFI", dci: "IRBESARTAN 150MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé pelliculé association ARA II + diurétique, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47893", nomCommercial: "COAPROVEL 300MG/12.5MG CP PELL BTE(28) SANOFI", dci: "IRBESARTAN 300MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé pelliculé association fixe, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47894", nomCommercial: "COAPROVEL 300MG/25MG CP PELL BTE(28) SANOFI", dci: "IRBESARTAN 300MG + HYDROCHLOROTHIAZIDE 25MG", presentation: "comprimé pelliculé forte dose diurétique, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // --- VASTAREL (TRIMETAZIDINE - SERVIER) ---
  { codeProduit: "47895", nomCommercial: "VASTAREL 20MG CP PELL BTE(60) SERVIER", dci: "TRIMETAZIDINE DICHLORHYDRATE", presentation: "comprimé pelliculé anti-angineux anti-ischémique métabolique, boîte de 60", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47896", nomCommercial: "VASTAREL MR 35MG CP PELL A LIBERATION MODIFIEE BTE(60) SERVIER", dci: "TRIMETAZIDINE DICHLORHYDRATE", presentation: "comprimé pelliculé à libération modifiée 35mg, boîte de 60", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47897", nomCommercial: "VASTAREL 80MG GELULE A LIBERATION PROLONGEE BTE(30) SERVIER", dci: "TRIMETAZIDINE DICHLORHYDRATE", presentation: "gélule à libération prolongée 80mg prise unique quotidienne, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },

  // --- TRIPLIXAM & PRETERAX (PERINDOPRIL + INDAPAMIDE + AMLODIPINE - SERVIER) ---
  { codeProduit: "47898", nomCommercial: "TRIPLIXAM 5MG/1.25MG/5MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL 5MG + INDAPAMIDE 1.25MG + AMLODIPINE 5MG", presentation: "comprimé pelliculé trithérapie fixe antihypertensive, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47899", nomCommercial: "TRIPLIXAM 10MG/2.5MG/5MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL 10MG + INDAPAMIDE 2.5MG + AMLODIPINE 5MG", presentation: "comprimé pelliculé trithérapie forte dose, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47900", nomCommercial: "TRIPLIXAM 10MG/2.5MG/10MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL 10MG + INDAPAMIDE 2.5MG + AMLODIPINE 10MG", presentation: "comprimé pelliculé trithérapie maximale, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },
  { codeProduit: "47901", nomCommercial: "PRETERAX 2.5MG/0.625MG CP PELL BTE(30) SERVIER", dci: "PERINDOPRIL 2.5MG + INDAPAMIDE 0.625MG", presentation: "comprimé pelliculé faible dose association IEC + diurétique, boîte de 30", fabriquant: "LES LABORATOIRES SERVIER", laboratoire: "SERVIER FRANCE" },

  // --- CORDARONE & PLAVIX & LIPANTHYL (SANOFI & ABBOTT) ---
  { codeProduit: "47902", nomCommercial: "CORDARONE 200MG CP SEC BTE(30) SANOFI", dci: "AMIODARONE CHLORHYDRATE", presentation: "comprimé sécable antiarythmique classe III, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47903", nomCommercial: "PLAVIX 75MG CP PELL BTE(28) SANOFI", dci: "CLOPIDOGREL", presentation: "comprimé pelliculé princeps antiagrégant plaquettaire, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47904", nomCommercial: "LIPANTHYL 140MG GELULE BTE(30) ABBOTT / MYLAN", dci: "FENOFIBRATE MICRONISE", presentation: "gélule hypolipémiant fibrate 140mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "47905", nomCommercial: "LIPANTHYL 160MG CP PELL BTE(30) ABBOTT / MYLAN", dci: "FENOFIBRATE", presentation: "comprimé pelliculé 160mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "47906", nomCommercial: "LIPANTHYL 200MG GELULE BTE(30) ABBOTT / MYLAN", dci: "FENOFIBRATE MICRONISE", presentation: "gélule 200mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },

  // --- NEUROLOGIE, EPILEPSIE & DOULEURS NEUROPATHIQUES (NEURONTIN, LYRICA, DEPAKINE, TEGRETOL) ---
  { codeProduit: "47907", nomCommercial: "NEURONTIN 100MG GELULE BTE(90) PFIZER", dci: "GABAPENTINE", presentation: "gélule antiépileptique et douleurs neuropathiques, boîte de 90", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47908", nomCommercial: "NEURONTIN 300MG GELULE BTE(90) PFIZER", dci: "GABAPENTINE", presentation: "gélule 300mg, boîte de 90", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47909", nomCommercial: "NEURONTIN 400MG GELULE BTE(90) PFIZER", dci: "GABAPENTINE", presentation: "gélule 400mg, boîte de 90", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47910", nomCommercial: "NEURONTIN 600MG CP PELL SEC BTE(90) PFIZER", dci: "GABAPENTINE", presentation: "comprimé pelliculé sécable 600mg, boîte de 90", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47911", nomCommercial: "LYRICA 75MG GELULE BTE(56) PFIZER", dci: "PREGABALINE", presentation: "gélule antiépileptique princeps et douleurs neuropathiques 75mg, boîte de 56", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47912", nomCommercial: "LYRICA 150MG GELULE BTE(56) PFIZER", dci: "PREGABALINE", presentation: "gélule 150mg, boîte de 56", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47913", nomCommercial: "DEPAKINE 200MG CP GASTRO-RESISTANT BTE(40) SANOFI", dci: "VALPROATE DE SODIUM", presentation: "comprimé gastro-résistant antiépileptique 200mg, boîte de 40", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47914", nomCommercial: "DEPAKINE CHRONO 500MG CP PELL SEC LP BTE(30) SANOFI", dci: "VALPROATE DE SODIUM + ACIDE VALPROIQUE", presentation: "comprimé pelliculé sécable à libération prolongée 500mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47915", nomCommercial: "DEPAKINE 57.08MG/ML SIROP FL(150ML) SANOFI", dci: "VALPROATE DE SODIUM", presentation: "sirop pédiatrique avec cuillère-mesure, flacon de 150ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47916", nomCommercial: "TEGRETOL 200MG CP SEC BTE(50) NOVARTIS", dci: "CARBAMAZEPINE", presentation: "comprimé sécable antiépileptique et névralgie du trijumeau, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47917", nomCommercial: "TEGRETOL LP 400MG CP PELL SEC LP BTE(30) NOVARTIS", dci: "CARBAMAZEPINE", presentation: "comprimé pelliculé sécable à libération prolongée 400mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 20 (47918 - 47970) : PNEUMOLOGIE, ENDOCRINOLOGIE (LEVOTHYROX, INSULINES), RUMATOLOGIE (PROFENID, VOLTARENE, ACUPAN) & CARDIOLOGIE (LASILIX, ALDACTONE)
  // -------------------------------------------------------------
  // --- PNEUMOLOGIE & ASTHME (SYMBICORT, SERETIDE, FORADIL, PNEUMOREL, CARBO-DENK) ---
  { codeProduit: "47918", nomCommercial: "SYMBICORT TURBUHALER 160MCG/4.5MCG PDR P/INHAL BTE(1) ASTRAZENECA", dci: "BUDESONIDE 160MCG + FORMOTEROL 4.5MCG", presentation: "poudre pour inhalation en inhalateur Turbuhaler 120 doses pour l'asthme et la BPCO", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47919", nomCommercial: "SYMBICORT TURBUHALER 320MCG/9MCG PDR P/INHAL BTE(1) ASTRAZENECA", dci: "BUDESONIDE 320MCG + FORMOTEROL 9MCG", presentation: "poudre pour inhalation forte dose 60 doses", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "47920", nomCommercial: "SERETIDE DISKUS 50MCG/250MCG PDR P/INHAL BTE(1) GSK", dci: "FLUTICASONE PROPIONATE 250MCG + SALMETEROL 50MCG", presentation: "poudre pour inhalation en inhalateur Diskus 60 doses", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47921", nomCommercial: "SERETIDE DISKUS 50MCG/500MCG PDR P/INHAL BTE(1) GSK", dci: "FLUTICASONE PROPIONATE 500MCG + SALMETEROL 50MCG", presentation: "poudre pour inhalation forte dose 60 doses", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47922", nomCommercial: "ATROVENT 20MCG/DOSE SOL P/INHAL FL(200 DOSES) BOEHRINGER", dci: "IPRATROPIUM BROMURE", presentation: "aérosol doseur bronchodilateur anticholinergique, flacon de 200 doses", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },

  // --- ENDOCRINOLOGIE, THYROIDE & INSULINES (LEVOTHYROX, THYROZOLE, INSULATARD, ACTRAPID, MIXTARD, LANTUS, NOVORAPID) ---
  { codeProduit: "47923", nomCommercial: "LEVOTHYROX 25MCG CP SEC BTE(100) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable hormone thyroïdienne 25mcg, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "47924", nomCommercial: "LEVOTHYROX 50MCG CP SEC BTE(100) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 50mcg, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "47925", nomCommercial: "LEVOTHYROX 75MCG CP SEC BTE(100) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 75mcg, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "47926", nomCommercial: "LEVOTHYROX 100MCG CP SEC BTE(100) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 100mcg, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "47927", nomCommercial: "LEVOTHYROX 150MCG CP SEC BTE(100) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 150mcg, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "47928", nomCommercial: "THYROZOLE 10MG CP PELL BTE(100) MERCK", dci: "THIAMAZOLE (METHIMAZOLE)", presentation: "comprimé pelliculé antithyroïdien de synthèse pour hyperthyroïdie, boîte de 100", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "47929", nomCommercial: "ACTRAPID HM 100UI/ML SOL INJ FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE RAPIDE", presentation: "solution injectable en flacon 10ml 100 UI/ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47930", nomCommercial: "INSULATARD HM 100UI/ML SUSP INJ FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE NPH (ACTION INTERMEDIAIRE)", presentation: "suspension injectable en flacon 10ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47931", nomCommercial: "MIXTARD 30 HM 100UI/ML SUSP INJ FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE BIPHASIQUE (30% RAPIDE / 70% NPH)", presentation: "suspension injectable en flacon 10ml", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },
  { codeProduit: "47932", nomCommercial: "LANTUS SOLOSTAR 100UI/ML SOL INJ STYLO PREREMPLI BTE(5) SANOFI", dci: "INSULINE GLARGINE", presentation: "analogue lent de l'insuline en stylo prérempli de 3ml, boîte de 5", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47933", nomCommercial: "NOVORAPID FLEXPEN 100UI/ML SOL INJ STYLO PREREMPLI BTE(5) NOVO NORDISK", dci: "INSULINE ASPARTE", presentation: "analogue rapide de l'insuline en stylo FlexPen 3ml, boîte de 5", fabriquant: "NOVO NORDISK A/S", laboratoire: "NOVO NORDISK" },

  // --- RUMATOLOGIE, ANALGESIQUES & INFLAMMATION (PROFENID, VOLTARENE, CELEBREX, ACUPAN, DAFALGAN CODEINE) ---
  { codeProduit: "47934", nomCommercial: "PROFENID 100MG CP PELL BTE(30) SANOFI", dci: "KETOPROFENE", presentation: "comprimé pelliculé AINS 100mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47935", nomCommercial: "PROFENID LP 200MG GELULE A LIBERATION PROLONGEE BTE(14) SANOFI", dci: "KETOPROFENE", presentation: "gélule à libération prolongée 200mg, boîte de 14", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47936", nomCommercial: "VOLTARENE 50MG CP ENTERIQUE BTE(30) NOVARTIS", dci: "DICLOFENAC SODIQUE", presentation: "comprimé entérique AINS 50mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47937", nomCommercial: "VOLTARENE LP 75MG CP PELL LP BTE(30) NOVARTIS", dci: "DICLOFENAC SODIQUE", presentation: "comprimé pelliculé à libération prolongée 75mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47938", nomCommercial: "VOLTARENE 75MG/3ML SOL INJ IM AMP BTE(5) NOVARTIS", dci: "DICLOFENAC SODIQUE", presentation: "solution injectable IM en ampoule 3ml, boîte de 5", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47939", nomCommercial: "CELEBREX 200MG GELULE BTE(30) PFIZER", dci: "CELECOXIB", presentation: "gélule AINS anti-COX2 sélectif 200mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47940", nomCommercial: "ACUPAN 20MG/2ML SOL INJ IM/IV AMP BTE(5) BIOCODEX", dci: "NEFOPAM CHLORHYDRATE", presentation: "solution injectable antalgique central non morphinique, boîte de 5 ampoules", fabriquant: "BIOCODEX", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "47941", nomCommercial: "DAFALGAN CODEINE 500MG/30MG CP EFFERVESCENT BTE(16) UPSA", dci: "PARACETAMOL 500MG + CODEINE PHOSPHATE 30MG", presentation: "comprimé effervescent antalgique palier II, boîte de 16", fabriquant: "UPSA", laboratoire: "UPSA FRANCE" },

  // --- CARDIOLOGIE, DIURETIQUES & HYPERTENSION (LASILIX, ALDACTONE, DILATREND) ---
  { codeProduit: "47942", nomCommercial: "LASILIX 40MG CP SEC BTE(30) SANOFI", dci: "FUROSEMIDE", presentation: "comprimé sécable diurétique de l'anse 40mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47943", nomCommercial: "LASILIX RETARD 60MG GELULE LP BTE(30) SANOFI", dci: "FUROSEMIDE", presentation: "gélule à libération prolongée 60mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47944", nomCommercial: "LASILIX 20MG/2ML SOL INJ IV/IM AMP BTE(5) SANOFI", dci: "FUROSEMIDE", presentation: "solution injectable en ampoule 2ml, boîte de 5", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47945", nomCommercial: "ALDACTONE 25MG CP PELL SEC BTE(30) PFIZER", dci: "SPIRONOLACTONE", presentation: "comprimé pelliculé sécable diurétique épargneur de potassium 25mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47946", nomCommercial: "ALDACTONE 75MG CP PELL SEC BTE(30) PFIZER", dci: "SPIRONOLACTONE", presentation: "comprimé pelliculé sécable 75mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47947", nomCommercial: "ALDACTAZINE 25MG/15MG CP PELL BTE(30) PFIZER", dci: "SPIRONOLACTONE 25MG + ALTIZIDE 15MG", presentation: "comprimé pelliculé association diurétique épargneur + thiazidique, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47948", nomCommercial: "DILATREND 6.25MG CP SEC BTE(30) ROCHE", dci: "CARVEDILOL", presentation: "comprimé sécable bêta-bloquant vasodilatateur pour insuffisance cardiaque et HTA, boîte de 30", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "47949", nomCommercial: "DILATREND 25MG CP SEC BTE(30) ROCHE", dci: "CARVEDILOL", presentation: "comprimé sécable 25mg, boîte de 30", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },

  // --- OPHTALMOLOGIE & DERMATOLOGIE (TOBRADEX, CILOXAN, XALATAN, LOCERYL, TERBINAFINE) ---
  { codeProduit: "47950", nomCommercial: "TOBRADEX COLLYRE FL(5ML) ALCON / NOVARTIS", dci: "TOBRAMYCINE 3MG + DEXAMETHASONE 1MG / ML", presentation: "suspension collyre anti-infectieux et anti-inflammatoire stéroïdien, flacon 5ml", fabriquant: "ALCON LABORATORIES", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "47951", nomCommercial: "CILOXAN 0.3% COLLYRE FL(5ML) ALCON / NOVARTIS", dci: "CIPROFLOXACINE", presentation: "collyre fluoroquinolone 0.3%, flacon 5ml", fabriquant: "ALCON LABORATORIES", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "47952", nomCommercial: "XALATAN 50MCG/ML COLLYRE FL(2.5ML) PFIZER", dci: "LATANOPROST", presentation: "collyre antiglaucomateux analogue de la prostaglandine, flacon 2.5ml", fabriquant: "PFIZER", laboratoire: "PFIZER OPHTHALMICS" },
  { codeProduit: "47953", nomCommercial: "LOCERYL 5% VERNIS A ONGLES THERAPEUTIQUE FL(2.5ML) GALDERMA", dci: "AMOROLFINE CHLORHYDRATE", presentation: "vernis à ongles médicamenteux antifongique pour onychomycoses, flacon 2.5ml avec spatules", fabriquant: "GALDERMA", laboratoire: "LABORATOIRES GALDERMA" },
  { codeProduit: "47954", nomCommercial: "LAMISIL 250MG CP SEC BTE(14) NOVARTIS / GALDERMA", dci: "TERBINAFINE CHLORHYDRATE", presentation: "comprimé sécable antifongique systémique, boîte de 14", fabriquant: "NOVARTIS PHARMA", laboratoire: "GALDERMA" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 21 (47955 - 48100) : ANTI-INFECTIEUX & ANTIBIOTIQUES ENREGISTRES A MADAGASCAR (CIPLA, SUN PHARMA, SANDOZ, SALAMA, DENK, UNICHEM, BEXIMCO)
  // -------------------------------------------------------------
  { codeProduit: "47955", nomCommercial: "CIPROBAY 500MG CP PELL BTE(10) BAYER", dci: "CIPROFLOXACINE", presentation: "comprimé pelliculé fluoroquinolone princeps, boîte de 10", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "47956", nomCommercial: "CIPROBAY 750MG CP PELL BTE(10) BAYER", dci: "CIPROFLOXACINE", presentation: "comprimé pelliculé 750mg, boîte de 10", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "47957", nomCommercial: "TAVANIC 500MG CP PELL SEC BTE(10) SANOFI", dci: "LEVOFLOXACINE", presentation: "comprimé pelliculé sécable fluoroquinolone antipneumococcique 500mg, boîte de 10", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47958", nomCommercial: "TAVANIC 500MG/100ML SOL P/PERF FL(100ML) SANOFI", dci: "LEVOFLOXACINE", presentation: "solution pour perfusion IV flacon 100ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47959", nomCommercial: "IZILOX 400MG CP PELL BTE(5) BAYER", dci: "MOXIFLOXACINE", presentation: "comprimé pelliculé fluoroquinolone de 4ème génération, boîte de 5", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "47960", nomCommercial: "ZITHROMAX 500MG CP PELL BTE(3) PFIZER", dci: "AZITHROMYCINE", presentation: "comprimé pelliculé macrolide 500mg, boîte de 3", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47961", nomCommercial: "ZITHROMAX 40MG/ML PDR P/SUSP BUV FL(15ML) PFIZER", dci: "AZITHROMYCINE", presentation: "poudre pour suspension buvable pédiatrique, flacon 15ml", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47962", nomCommercial: "ROVAMYCINE 3MUI CP PELL BTE(10) SANOFI", dci: "SPIRAMYCINE", presentation: "comprimé pelliculé macrolide 3 millions UI, boîte de 10", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47963", nomCommercial: "ROVAMYCINE 1.5MUI CP PELL BTE(16) SANOFI", dci: "SPIRAMYCINE", presentation: "comprimé pelliculé 1.5MUI, boîte de 16", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47964", nomCommercial: "BI-RODOGYL 1.5MUI/250MG CP PELL BTE(20) SANOFI", dci: "SPIRAMYCINE 1.5MUI + METRONIDAZOLE 250MG", presentation: "comprimé pelliculé association stomatologique, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47965", nomCommercial: "RODOGYL 750000UI/125MG CP PELL BTE(20) SANOFI", dci: "SPIRAMYCINE 750000UI + METRONIDAZOLE 125MG", presentation: "comprimé pelliculé dose pédiatrique/entretien, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47966", nomCommercial: "PYOSTACINE 500MG CP PELL BTE(16) SANOFI", dci: "PRISTINAMYCINE", presentation: "comprimé pelliculé streptogramine 500mg, boîte de 16", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47967", nomCommercial: "ZECLAR 500MG CP PELL BTE(14) ABBOTT / MYLAN", dci: "CLARITHROMYCINE", presentation: "comprimé pelliculé macrolide 500mg, boîte de 14", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "47968", nomCommercial: "ZECLAR 250MG/5ML PDR P/SUSP BUV FL(60ML) ABBOTT / MYLAN", dci: "CLARITHROMYCINE", presentation: "poudre pour suspension buvable pédiatrique, flacon 60ml", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "47969", nomCommercial: "BACTRIM FORTE 800MG/160MG CP BTE(10) ROCHE", dci: "SULFAMETHOXAZOLE 800MG + TRIMETHOPRIME 160MG", presentation: "comprimé adutes association sulfamide, boîte de 10", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "47970", nomCommercial: "BACTRIM 200MG/40MG/5ML SIROP FL(100ML) ROCHE", dci: "SULFAMETHOXAZOLE + TRIMETHOPRIME", presentation: "sirop pédiatrique avec cuillère-mesure, flacon 100ml", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "47971", nomCommercial: "FLAGYL 500MG CP PELL BTE(14) SANOFI", dci: "METRONIDAZOLE", presentation: "comprimé pelliculé 500mg, boîte de 14", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47972", nomCommercial: "FLAGYL 4% SUSP BUV FL(120ML) SANOFI", dci: "METRONIDAZOLE BENZOATE", presentation: "suspension buvable pédiatrique, flacon de 120ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47973", nomCommercial: "FLAGYL 500MG OVULE BTE(10) SANOFI", dci: "METRONIDAZOLE", presentation: "ovule gériatrique/gynécologique, boîte de 10", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "47974", nomCommercial: "FASIGYNE 500MG CP PELL BTE(4) PFIZER", dci: "TINIDAZOLE", presentation: "comprimé pelliculé nitroimidazolé traitement minute, boîte de 4", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47975", nomCommercial: "SECNIDAZOLE SALAMA 500MG CP PELL BTE(4)", dci: "SECNIDAZOLE", presentation: "comprimé pelliculé amibiase et trichomonase, boîte de 4", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47976", nomCommercial: "SECNIDAZOLE TEVA 2G SACHET PDR ORALE BTE(1)", dci: "SECNIDAZOLE", presentation: "sachet de granulés dose unique 2g, boîte de 1", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "47977", nomCommercial: "ZENTEL 400MG CP SEC BTE(1) GSK", dci: "ALBENDAZOLE", presentation: "comprimé sécable vermifuge antiparasitaire polyvalent dose unique", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47978", nomCommercial: "ZENTEL 4% SUSP BUV FL(10ML) GSK", dci: "ALBENDAZOLE", presentation: "suspension buvable pédiatrique 400mg/10ml, flacon de 10ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47979", nomCommercial: "FLUVERMAL 100MG CP BTE(6) JOHNSON & JOHNSON", dci: "FLUBENDAZOLE", presentation: "comprimé vermifuge oxyures et ascaris, boîte de 6", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "47980", nomCommercial: "FLUVERMAL 2% SUSP BUV FL(30ML) JOHNSON & JOHNSON", dci: "FLUBENDAZOLE", presentation: "suspension buvable flacon de 30ml avec cuillère-mesure", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "47981", nomCommercial: "STROMECTOL 3MG CP BTE(4) MSD", dci: "IVERMECTINE", presentation: "comprimé antiparasitaire gale et filariose, boîte de 4", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "47982", nomCommercial: "IVERMECTINE BIOGARAN 3MG CP BTE(4)", dci: "IVERMECTINE", presentation: "comprimé générique antiparasitaire, boîte de 4", fabriquant: "BIOGARAN", laboratoire: "BIOGARAN FRANCE" },
  { codeProduit: "47983", nomCommercial: "COARTEM 20MG/120MG CP BTE(24) NOVARTIS", dci: "ARTEMETHER 20MG + LUMEFANTRINE 120MG", presentation: "comprimé antipaludique CTA (Combinaison à Thérapeutique d'Artémisine), boîte de 24", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47984", nomCommercial: "COARTEM DISPERSIBLE 20MG/120MG CP DISPERS BTE(18) NOVARTIS", dci: "ARTEMETHER 20MG + LUMEFANTRINE 120MG", presentation: "comprimé dispersible pédiatrique antipaludique, boîte de 18", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "47985", nomCommercial: "ARTEMETHER SALAMA 80MG/ML SOL INJ IM AMP BTE(6)", dci: "ARTEMETHER", presentation: "solution injectable IM antipaludique d'urgence, boîte de 6 ampoules", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47986", nomCommercial: "ARTESUNATE SALAMA 60MG PDR P/SOL INJ IV/IM FL BTE(1)", dci: "ARTESUNATE", presentation: "poudre et solvant pour injectable IV/IM paludisme grave, flacon de 60mg", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47987", nomCommercial: "QUININE SALAMA 300MG CP PELL BTE(100)", dci: "QUININE SULFATE", presentation: "comprimé pelliculé antipaludique, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "47988", nomCommercial: "QUINIFORM 500MG/2ML SOL INJ IM/IV AMP BTE(10) INNOTECH", dci: "QUININE RESINATE", presentation: "solution injectable en ampoule, boîte de 10", fabriquant: "INNOTECH INTERNATIONAL", laboratoire: "INNOTECH" },
  { codeProduit: "47989", nomCommercial: "ZOVIRAX 200MG CP BTE(25) GSK", dci: "ACICLOVIR", presentation: "comprimé antivirale herpès, boîte de 25", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47990", nomCommercial: "ZOVIRAX 800MG CP BTE(35) GSK", dci: "ACICLOVIR", presentation: "comprimé antivirale zona, boîte de 35", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47991", nomCommercial: "ZOVIRAX 5% CREME TUBE(2G) GSK", dci: "ACICLOVIR", presentation: "crème dermatologique herpès labial, tube de 2g", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47992", nomCommercial: "VALTREX 500MG CP PELL BTE(10) GSK", dci: "VALACICLOVIR", presentation: "comprimé pelliculé prodrogue d'aciclovir herpès et zona, boîte de 10", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "47993", nomCommercial: "FUNGIZONE 10% SUSP BUV FL(40ML) BRISTOL-MYERS SQUIBB", dci: "AMPHOTERICINE B", presentation: "suspension buvable antifongique candidoses digestives, flacon de 40ml avec pipette", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "47994", nomCommercial: "TRIFLUCAN 50MG GELULE BTE(7) PFIZER", dci: "FLUCONAZOLE", presentation: "gélule antifongique systémique 50mg, boîte de 7", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47995", nomCommercial: "TRIFLUCAN 150MG GELULE BTE(1) PFIZER", dci: "FLUCONAZOLE", presentation: "gélule antifongique candidose vaginale dose unique 150mg, boîte de 1", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47996", nomCommercial: "TRIFLUCAN 200MG/100ML SOL P/PERF FL(100ML) PFIZER", dci: "FLUCONAZOLE", presentation: "solution pour perfusion IV flacon 100ml", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "47997", nomCommercial: "SPORANOX 100MG GELULE BTE(15) JANSSEN-CILAG", dci: "ITRACONAZOLE", presentation: "gélule antifongique triazolé, boîte de 15", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "47998", nomCommercial: "MYCOSTER 1% SOLUTION POUR APPLICATION CUTANEE FL(30ML) PIERRE FABRE", dci: "CICLOPIROX OLAMINE", presentation: "solution pour application cutanée mycoses, flacon de 30ml", fabriquant: "PIERRE FABRE DERMATOLOGIE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "47999", nomCommercial: "MYCOSTER 1% CREME TUBE(30G) PIERRE FABRE", dci: "CICLOPIROX OLAMINE", presentation: "crème dermique antifongique, tube de 30g", fabriquant: "PIERRE FABRE DERMATOLOGIE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48000", nomCommercial: "PEVARYL 1% CREME TUBE(30G) JANSSEN-CILAG", dci: "ECONAZOLE NITRATE", presentation: "crème dermatologique antifongique, tube de 30g", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48001", nomCommercial: "PEVARYL 150MG OVULE BTE(3) JANSSEN-CILAG", dci: "ECONAZOLE NITRATE", presentation: "ovule gynécologique mycoses vulvovaginales, boîte de 3", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48002", nomCommercial: "PEVARYL LP 150MG OVULE A LIBERATION PROLONGEE BTE(1) JANSSEN-CILAG", dci: "ECONAZOLE NITRATE", presentation: "ovule à libération prolongée traitement minute, boîte de 1", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48003", nomCommercial: "DAKTARIN 2% GEL BUCCAL TUBE(40G) JANSSEN-CILAG", dci: "MICONAZOLE", presentation: "gel buccal pour candidoses oropharyngées, tube de 40g avec cuillère-doseuse", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 22 (48004 - 48150) : CARDIOLOGIE, HYPERTENSION, ANTICOAGULANTS & METABOLISME
  // -------------------------------------------------------------
  { codeProduit: "48004", nomCommercial: "CARDENTIEL 2.5MG CP PELL SEC BTE(30) MERCK", dci: "BISOPROLOL FUMARATE", presentation: "comprimé pelliculé sécable bêta-bloquant cardio-sélectif 2.5mg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48005", nomCommercial: "CARDENTIEL 5MG CP PELL SEC BTE(30) MERCK", dci: "BISOPROLOL FUMARATE", presentation: "comprimé pelliculé sécable 5mg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48006", nomCommercial: "CARDENTIEL 10MG CP PELL SEC BTE(30) MERCK", dci: "BISOPROLOL FUMARATE", presentation: "comprimé pelliculé sécable 10mg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48007", nomCommercial: "LODOZ 2.5MG/6.25MG CP PELL BTE(30) MERCK", dci: "BISOPROLOL 2.5MG + HYDROCHLOROTHIAZIDE 6.25MG", presentation: "comprimé pelliculé association fixe bêta-bloquant + diurétique, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48008", nomCommercial: "LODOZ 5MG/6.25MG CP PELL BTE(30) MERCK", dci: "BISOPROLOL 5MG + HYDROCHLOROTHIAZIDE 6.25MG", presentation: "comprimé pelliculé, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48009", nomCommercial: "TENORMIN 50MG CP SEC BTE(30) ASTRAZENECA", dci: "ATENOLOL", presentation: "comprimé sécable bêta-bloquant 50mg, boîte de 30", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48010", nomCommercial: "TENORMIN 100MG CP SEC BTE(30) ASTRAZENECA", dci: "ATENOLOL", presentation: "comprimé sécable 100mg, boîte de 30", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48011", nomCommercial: "TENORETIC 100MG/25MG CP PELL BTE(30) ASTRAZENECA", dci: "ATENOLOL 100MG + CHLORTALIDONE 25MG", presentation: "comprimé pelliculé association bêta-bloquant + diurétique, boîte de 30", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48012", nomCommercial: "SECTRAL 200MG CP PELL BTE(30) SANOFI", dci: "ACEBUTOLOL CHLORHYDRATE", presentation: "comprimé pelliculé bêta-bloquant 200mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48013", nomCommercial: "SECTRAL 400MG CP PELL SEC BTE(30) SANOFI", dci: "ACEBUTOLOL CHLORHYDRATE", presentation: "comprimé pelliculé sécable 400mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48014", nomCommercial: "SOTALEX 80MG CP SEC BTE(30) BRISTOL-MYERS SQUIBB", dci: "SOTALOL CHLORHYDRATE", presentation: "comprimé sécable antiarythmique bêta-bloquant 80mg, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48015", nomCommercial: "SOTALEX 160MG CP SEC BTE(30) BRISTOL-MYERS SQUIBB", dci: "SOTALOL CHLORHYDRATE", presentation: "comprimé sécable 160mg, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48016", nomCommercial: "RENITEC 5MG CP SEC BTE(28) MSD", dci: "ENALAPRIL MALEATE", presentation: "comprimé sécable inhibiteur de l'ECA 5mg, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48017", nomCommercial: "RENITEC 20MG CP SEC BTE(28) MSD", dci: "ENALAPRIL MALEATE", presentation: "comprimé sécable 20mg, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48018", nomCommercial: "CO-RENITEC 20MG/12.5MG CP BTE(28) MSD", dci: "ENALAPRIL 20MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé association IEC + diurétique, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48019", nomCommercial: "LOPRIL 25MG CP SEC BTE(30) BRISTOL-MYERS SQUIBB", dci: "CAPTOPRIL", presentation: "comprimé sécable IEC d'action rapide 25mg, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48020", nomCommercial: "LOPRIL 50MG CP SEC BTE(30) BRISTOL-MYERS SQUIBB", dci: "CAPTOPRIL", presentation: "comprimé sécable 50mg, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48021", nomCommercial: "TRIATEC 2.5MG CP SEC BTE(28) SANOFI", dci: "RAMIPRIL", presentation: "comprimé sécable IEC cardioprotecteur 2.5mg, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48022", nomCommercial: "TRIATEC 5MG CP SEC BTE(28) SANOFI", dci: "RAMIPRIL", presentation: "comprimé sécable 5mg, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48023", nomCommercial: "TRIATEC 10MG CP SEC BTE(28) SANOFI", dci: "RAMIPRIL", presentation: "comprimé sécable 10mg, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48024", nomCommercial: "COTRIATEC 5MG/25MG CP SEC BTE(28) SANOFI", dci: "RAMIPRIL 5MG + HYDROCHLOROTHIAZIDE 25MG", presentation: "comprimé sécable association IEC + diurétique, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48025", nomCommercial: "ZESTRIL 10MG CP SEC BTE(28) ASTRAZENECA", dci: "LISINOPRIL", presentation: "comprimé sécable IEC 10mg, boîte de 28", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48026", nomCommercial: "ZESTRIL 20MG CP SEC BTE(28) ASTRAZENECA", dci: "LISINOPRIL", presentation: "comprimé sécable 20mg, boîte de 28", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48027", nomCommercial: "ZESTORETIC 20MG/12.5MG CP SEC BTE(28) ASTRAZENECA", dci: "LISINOPRIL 20MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé sécable association IEC + diurétique, boîte de 28", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48028", nomCommercial: "ADALATE 20MG CP PELL A LIBERATION PROLONGEE BTE(30) BAYER", dci: "NIFEDIPINE", presentation: "comprimé pelliculé LP inhibiteur calcique 20mg, boîte de 30", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48029", nomCommercial: "ADALATE LP 30MG CP PELL LP BTE(30) BAYER", dci: "NIFEDIPINE", presentation: "comprimé pelliculé à libération prolongée 30mg, boîte de 30", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48030", nomCommercial: "LOXEN 20MG CP SEC BTE(30) CHIESI", dci: "NICARDIPINE CHLORHYDRATE", presentation: "comprimé sécable inhibiteur calcique 20mg, boîte de 30", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48031", nomCommercial: "LOXEN LP 50MG GELULE LP BTE(60) CHIESI", dci: "NICARDIPINE CHLORHYDRATE", presentation: "gélule à libération prolongée 50mg, boîte de 60", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48032", nomCommercial: "LOXEN 10MG/10ML SOL INJ IV AMP BTE(5) CHIESI", dci: "NICARDIPINE CHLORHYDRATE", presentation: "solution injectable IV poussée/perfusion d'urgence hypertensive, boîte de 5 ampoules", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48033", nomCommercial: "TILDIEM 60MG CP PELL BTE(30) SANOFI", dci: "DILTIAZEM CHLORHYDRATE", presentation: "comprimé pelliculé inhibiteur calcique bradycardisant, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48034", nomCommercial: "MONO-TILDIEM 200MG GELULE LP BTE(28) SANOFI", dci: "DILTIAZEM CHLORHYDRATE", presentation: "gélule à libération prolongée 200mg prise unique, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48035", nomCommercial: "ISOPTINE 40MG CP PELL BTE(30) ABBOTT / MYLAN", dci: "VERAPAMIL CHLORHYDRATE", presentation: "comprimé pelliculé inhibiteur calcique antiarythmique 40mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "48036", nomCommercial: "ISOPTINE 120MG CP PELL BTE(30) ABBOTT / MYLAN", dci: "VERAPAMIL CHLORHYDRATE", presentation: "comprimé pelliculé 120mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "48037", nomCommercial: "ISOPTINE LP 240MG CP PELL LP BTE(30) ABBOTT / MYLAN", dci: "VERAPAMIL CHLORHYDRATE", presentation: "comprimé pelliculé à libération prolongée 240mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "48038", nomCommercial: "SINTROM 4MG CP SEC BTE(30) NOVARTIS", dci: "ACENOCOUMAROL", presentation: "comprimé quadrisécable anticoagulant AVK (Anti-Vitamine K), boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48039", nomCommercial: "PREVISCAN 20MG CP SEC BTE(30) MERCK / TEVA", dci: "FLUINDIONE", presentation: "comprimé sécable anticoagulant AVK, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48040", nomCommercial: "LOVENOX 2000UI (20MG)/0.2ML SOL INJ SERINGUE PREREMPLIE BTE(2) SANOFI", dci: "ENOXAPARINE SODIQUE", presentation: "solution injectable SC HBPM (Héparine de Bas Poids Moléculaire), boîte de 2 seringues", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48041", nomCommercial: "LOVENOX 4000UI (40MG)/0.4ML SOL INJ SERINGUE PREREMPLIE BTE(2) SANOFI", dci: "ENOXAPARINE SODIQUE", presentation: "solution injectable SC 4000 UI, boîte de 2 seringues", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48042", nomCommercial: "LOVENOX 6000UI (60MG)/0.6ML SOL INJ SERINGUE PREREMPLIE BTE(2) SANOFI", dci: "ENOXAPARINE SODIQUE", presentation: "solution injectable SC 6000 UI curative, boîte de 2 seringues", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48043", nomCommercial: "LOVENOX 8000UI (80MG)/0.8ML SOL INJ SERINGUE PREREMPLIE BTE(2) SANOFI", dci: "ENOXAPARINE SODIQUE", presentation: "solution injectable SC 8000 UI, boîte de 2 seringues", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48044", nomCommercial: "INNOHEP 10000UI/0.5ML SOL INJ SERINGUE PREREMPLIE BTE(2) LEO PHARMA", dci: "TINZAPARINE SODIQUE", presentation: "solution injectable SC HBPM, boîte de 2 seringues", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48045", nomCommercial: "XARELTO 10MG CP PELL BTE(10) BAYER", dci: "RIVAROXABAN", presentation: "comprimé pelliculé AOD (Anticoagulant Oral Direct) 10mg, boîte de 10", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48046", nomCommercial: "XARELTO 15MG CP PELL BTE(28) BAYER", dci: "RIVAROXABAN", presentation: "comprimé pelliculé AOD 15mg, boîte de 28", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48047", nomCommercial: "XARELTO 20MG CP PELL BTE(28) BAYER", dci: "RIVAROXABAN", presentation: "comprimé pelliculé AOD 20mg, boîte de 28", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48048", nomCommercial: "ELIQUIS 2.5MG CP PELL BTE(60) BRISTOL-MYERS SQUIBB / PFIZER", dci: "APIXABAN", presentation: "comprimé pelliculé AOD 2.5mg, boîte de 60", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "PFIZER / BMS" },
  { codeProduit: "48049", nomCommercial: "ELIQUIS 5MG CP PELL BTE(56) BRISTOL-MYERS SQUIBB / PFIZER", dci: "APIXABAN", presentation: "comprimé pelliculé AOD 5mg, boîte de 56", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "PFIZER / BMS" },
  { codeProduit: "48050", nomCommercial: "KARDEGIC 75MG PDR P/SOL BUV SACHET BTE(30) SANOFI", dci: "ACETYLSALICYLATE DE DL-LYSINE (ASPIRINE 75MG)", presentation: "poudre pour solution buvable antiagrégant plaquettaire, boîte de 30 sachets", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48051", nomCommercial: "KARDEGIC 160MG PDR P/SOL BUV SACHET BTE(30) SANOFI", dci: "ACETYLSALICYLATE DE DL-LYSINE (ASPIRINE 160MG)", presentation: "poudre pour solution buvable antiagrégant, boîte de 30 sachets", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48052", nomCommercial: "KARDEGIC 300MG PDR P/SOL BUV SACHET BTE(30) SANOFI", dci: "ACETYLSALICYLATE DE DL-LYSINE (ASPIRINE 300MG)", presentation: "poudre pour solution buvable, boîte de 30 sachets", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48053", nomCommercial: "ASPEGIC 100MG PDR P/SOL BUV SACHET ENFANT BTE(20) SANOFI", dci: "ACETYLSALICYLATE DE DL-LYSINE", presentation: "poudre pour solution buvable antalgique antipyrétique pédiatrique, boîte de 20 sachets", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48054", nomCommercial: "ASPEGIC 500MG PDR P/SOL BUV SACHET BTE(20) SANOFI", dci: "ACETYLSALICYLATE DE DL-LYSINE", presentation: "poudre pour solution buvable adulte 500mg, boîte de 20 sachets", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48055", nomCommercial: "ASPEGIC 1000MG PDR P/SOL BUV SACHET BTE(20) SANOFI", dci: "ACETYLSALICYLATE DE DL-LYSINE", presentation: "poudre pour solution buvable adute 1g, boîte de 20 sachets", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 23 (48056 - 48200) : GASTRO-ENTEROLOGIE, ANTIACIDES, ANTISPASMODIQUES & DIGESTION
  // -------------------------------------------------------------
  { codeProduit: "48056", nomCommercial: "INEXIUM 10MG GRANULES P/SUSP BUV SACHET BTE(28) ASTRAZENECA", dci: "ESOMEPRAZOLE", presentation: "sachet de granulés pour suspension buvable pédiatrique, boîte de 28", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48057", nomCommercial: "INEXIUM 20MG CP GASTRO-RESISTANT BTE(14) ASTRAZENECA", dci: "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE", presentation: "comprimé gastro-résistant IPP princeps 20mg, boîte de 14", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48058", nomCommercial: "INEXIUM 40MG CP GASTRO-RESISTANT BTE(14) ASTRAZENECA", dci: "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE", presentation: "comprimé gastro-résistant IPP princeps 40mg, boîte de 14", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48059", nomCommercial: "INEXIUM 40MG PDR P/SOL INJ/PERF FL BTE(1) ASTRAZENECA", dci: "ESOMEPRAZOLE SODIQUE", presentation: "poudre pour solution injectable IV flacon de 40mg", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48060", nomCommercial: "MOPRAL 20MG GELULE GASTRO-RESISTANTE BTE(14) ASTRAZENECA", dci: "OMEPRAZOLE", presentation: "gélule gastro-résistante antiulcéreux IPP princeps 20mg, boîte de 14", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48061", nomCommercial: "PARIET 10MG CP GASTRO-RESISTANT BTE(14) JANSSEN-CILAG", dci: "RABEPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant IPP 10mg, boîte de 14", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48062", nomCommercial: "PARIET 20MG CP GASTRO-RESISTANT BTE(14) JANSSEN-CILAG", dci: "RABEPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant IPP 20mg, boîte de 14", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48063", nomCommercial: "TAOR 30MG GELULE GASTRO-RESISTANTE BTE(14) TAKEDA / LILLY", dci: "LANSOPRAZOLE", presentation: "gélule gastro-résistante IPP 30mg, boîte de 14", fabriquant: "TAKEDA PHARMA", laboratoire: "TAKEDA" },
  { codeProduit: "48064", nomCommercial: "AZANTAC 150MG CP PELL BTE(20) GSK", dci: "RANITIDINE CHLORHYDRATE", presentation: "comprimé pelliculé anti-H2 antiacide, boîte de 20", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48065", nomCommercial: "AZANTAC 300MG CP PELL BTE(14) GSK", dci: "RANITIDINE CHLORHYDRATE", presentation: "comprimé pelliculé anti-H2 300mg, boîte de 14", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48066", nomCommercial: "MAALOX HYDROXYDE D'ALUMINIUM / HYDROXYDE DE MAGNESIUM CP A SUCER BTE(40) SANOFI", dci: "ALUMINIUM HYDROXYDE 400MG + MAGNESIUM HYDROXYDE 400MG", presentation: "comprimé à croquer antiacide d'action rapide, boîte de 40", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48067", nomCommercial: "MAALOX SUSPENSION BUVABLE EN SACHET BTE(20) SANOFI", dci: "HYDROXYDE D'ALUMINIUM 460MG + HYDROXYDE DE MAGNESIUM 400MG", presentation: "suspension buvable en sachet de 4.3ml, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48068", nomCommercial: "GAVISCON SUSPENSION BUVABLE FL(250ML) RECKITT BENCKISER", dci: "ALGINATE DE SODIUM + BICARBONATE DE SODIUM", presentation: "suspension buvable pansement anti-reflux RGO, flacon de 250ml", fabriquant: "RECKITT BENCKISER", laboratoire: "RECKITT BENCKISER FRANCE" },
  { codeProduit: "48069", nomCommercial: "GAVISCON SACHET SUSPENSION BUVABLE BTE(24) RECKITT BENCKISER", dci: "ALGINATE DE SODIUM + BICARBONATE DE SODIUM", presentation: "suspension buvable en sachet dose 10ml, boîte de 24", fabriquant: "RECKITT BENCKISER", laboratoire: "RECKITT BENCKISER FRANCE" },
  { codeProduit: "48070", nomCommercial: "GAVISCONELL MENTHE CP A CROQUER BTE(24) RECKITT BENCKISER", dci: "ALGINATE DE SODIUM + BICARBONATE DE SODIUM", presentation: "comprimé à croquer arôme menthe sans sucre, boîte de 24", fabriquant: "RECKITT BENCKISER", laboratoire: "RECKITT BENCKISER FRANCE" },
  { codeProduit: "48071", nomCommercial: "SMECTA ORANGE-VANILLE PDR P/SUSP BUV SACHET BTE(30) IPSEN", dci: "DIOSMECTITE", presentation: "poudre pour suspension buvable pansement intestinal antidiarrhéique, boîte de 30 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48072", nomCommercial: "SMECTA FRAISE PDR P/SUSP BUV SACHET BTE(18) IPSEN", dci: "DIOSMECTITE", presentation: "poudre pour suspension buvable pédiatrique arôme fraise, boîte de 18 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48073", nomCommercial: "SMECTAGO SUSPENSION BUVABLE EN SACHET PRÊT A L'EMPLOI BTE(12) IPSEN", dci: "DIOSMECTITE 3G", presentation: "suspension buvable prête à l'emploi en sachet stick, boîte de 12", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48074", nomCommercial: "BEDELIX PDR P/SUSP BUV SACHET BTE(30) IPSEN", dci: "MONTMORILLONITE BEIDELLITIQUE", presentation: "poudre pour suspension buvable protecteur gastro-intestinal, boîte de 30 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48075", nomCommercial: "IMODIUM 2MG GELULE BTE(20) JANSSEN-CILAG / JOHNSON & JOHNSON", dci: "LOPERAMIDE CHLORHYDRATE", presentation: "gélule ralentisseur du transit intestinal antidiarrhéique, boîte de 20", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48076", nomCommercial: "IMODIUMCAPS 2MG GELULE BTE(12) JOHNSON & JOHNSON", dci: "LOPERAMIDE CHLORHYDRATE", presentation: "gélule antidiarrhéique d'action rapide, boîte de 12", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48077", nomCommercial: "IMODIUM DUO 2MG/125MG CP BTE(18) JOHNSON & JOHNSON", dci: "LOPERAMIDE 2MG + SIMETHICONE 125MG", presentation: "comprimé association antidiarrhéique + anti-balonnements, boîte de 18", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48078", nomCommercial: "TIORFAN 100MG GELULE BTE(20) BIOCODEX", dci: "RACECADOTRIL", presentation: "gélule antisécrétoire intestinal antidiarrhéique, boîte de 20", fabriquant: "BIOCODEX", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "48079", nomCommercial: "TIORFAN ENFANT 30MG PDR P/SUSP BUV SACHET BTE(30) BIOCODEX", dci: "RACECADOTRIL", presentation: "poudre pour suspension buvable enfant de 13 à 27kg, boîte de 30 sachets", fabriquant: "BIOCODEX", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "48080", nomCommercial: "TIORFAN NOURRISSON 10MG PDR P/SOL BUV SACHET BTE(16) BIOCODEX", dci: "RACECADOTRIL", presentation: "poudre pour solution buvable nourrisson jusqu'à 13kg, boîte de 16 sachets", fabriquant: "BIOCODEX", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "48081", nomCommercial: "SRO SALAMA PDR P/SOL BUV SACHET BTE(50)", dci: "SELS DE REHYDRATATION ORALE (GLUCOSE + SODIUM + POTASSIUM + CITRATE)", presentation: "poudre pour solution de réhydratation orale sachet pour 1 Litre d'eau, boîte de 50", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48082", nomCommercial: "ADIARIL PDR P/SOL BUV SACHET BTE(20) SANOFI", dci: "SELS DE REHYDRATATION ORALE PEDIATRIQUE", presentation: "poudre pour solution de réhydratation buvable nourrisson sachet pour 200ml, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48083", nomCommercial: "SPASFON 80MG CP PELL BTE(30) TEVA / CEPHALON", dci: "PHLOROGLUCINOL 80MG + TRIMETHYLPHLOROGLUCINOL 80MG", presentation: "comprimé pelliculé antispasmodique musculotrope, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48084", nomCommercial: "SPASFON LYOC 80MG CP LYOPHILISAT ORAL BTE(16) TEVA", dci: "PHLOROGLUCINOL HYDRATE", presentation: "comprimé lyophilisat oral antispasmodique à fondre sous la langue, boîte de 16", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48085", nomCommercial: "SPASFON 40MG/4ML SOL INJ IV/IM AMP BTE(6) TEVA", dci: "PHLOROGLUCINOL", presentation: "solution injectable en ampoule 4ml colique néphrétique / douleur gynéco, boîte de 6", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48086", nomCommercial: "DEBRIDAT 100MG CP PELL BTE(30) PFIZER", dci: "TRIMEBUTINE MALEATE", presentation: "comprimé pelliculé régulateur de la motricité digestive, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48087", nomCommercial: "DEBRIDAT 4.8MG/ML GRANULES P/SUSP BUV FL(250ML) PFIZER", dci: "TRIMEBUTINE", presentation: "granulés pour suspension buvable avec pipette graduée en kg, flacon de 250ml", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48088", nomCommercial: "MOTILIUM 10MG CP PELL BTE(30) JANSSEN-CILAG", dci: "DOMPERIDONE", presentation: "comprimé pelliculé antiémétique régulateur de la motilité œso-gastrique, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48089", nomCommercial: "PRIMPERAN 10MG CP SEC BTE(30) SANOFI", dci: "METOCLOPRAMIDE CHLORHYDRATE", presentation: "comprimé sécable antiémétique neuroleptique antagoniste dopaminergique, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48090", nomCommercial: "PRIMPERAN 10MG/2ML SOL INJ IM/IV AMP BTE(6) SANOFI", dci: "METOCLOPRAMIDE CHLORHYDRATE", presentation: "solution injectable en ampoule 2ml, boîte de 6", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48091", nomCommercial: "VOGALENE 15MG GELULE BTE(30) TEVA / CEPHALON", dci: "METOPIMAZINE", presentation: "gélule antiémétique nausées et vomissements, boîte de 30", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48092", nomCommercial: "VOGALIB 7.5MG CP LYOPHILISAT ORAL BTE(16) TEVA", dci: "METOPIMAZINE", presentation: "comprimé lyophilisat oral sans eau d'action rapide, boîte de 16", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48093", nomCommercial: "ZOFRAN 4MG CP PELL BTE(10) GSK", dci: "ONDANSETRON", presentation: "comprimé pelliculé antiémétique puissant antagoniste 5-HT3 nausées post-chimio/chirurgie, boîte de 10", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48094", nomCommercial: "ZOFRAN 8MG CP PELL BTE(10) GSK", dci: "ONDANSETRON", presentation: "comprimé pelliculé 8mg, boîte de 10", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48095", nomCommercial: "DUPHALAC 66.7% SIROP FL(200ML) ABBOTT / MYLAN", dci: "LACTULOSE", presentation: "sirop laxatif osmotique constipation, flacon de 200ml", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "48096", nomCommercial: "DUPHALAC 10G/15ML SOLUTION BUVABLE EN SACHET BTE(20) ABBOTT / MYLAN", dci: "LACTULOSE", presentation: "solution buvable en sachet dose de 15ml, boîte de 20", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "48097", nomCommercial: "FORLAX 10G PDR P/SOL BUV SACHET BTE(20) IPSEN", dci: "MACROGOL 4000", presentation: "poudre pour solution buvable laxatif osmotique non absorbable, boîte de 20 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48098", nomCommercial: "FORLAX 4G PDR P/SOL BUV SACHET ENFANT BTE(20) IPSEN", dci: "MACROGOL 4000", presentation: "poudre pour solution buvable pédiatrique de 6 mois à 8 ans, boîte de 20 sachets", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48099", nomCommercial: "DULCOLAX 5MG CP ENTERIQUE BTE(30) SANOFI", dci: "BISACODYL", presentation: "comprimé entérique laxatif stimulant, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48100", nomCommercial: "MICROLAX CANULE RECTALE BTE(4) JOHNSON & JOHNSON", dci: "SORBITOL + CITRATE DE SODIUM + LAURILSULFOACETATE DE SODIUM", presentation: "solution rectale récipient unidose canule constipation basse, boîte de 4", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 24 (48101 - 48250) : NEUROLOGIE, PSYCHIATRIE, ANXIOLYTIQUES & ANTIDEPRESSEURS
  // -------------------------------------------------------------
  { codeProduit: "48101", nomCommercial: "XANAX 0.25MG CP SEC BTE(30) PFIZER", dci: "ALPRAZOLAM", presentation: "comprimé sécable anxiolytique benzodiazépine, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48102", nomCommercial: "XANAX 0.50MG CP SEC BTE(30) PFIZER", dci: "ALPRAZOLAM", presentation: "comprimé sécable 0.50mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48103", nomCommercial: "LEXOMIL 6MG CP QUADRISECABLE BTE(30) ROCHE", dci: "BROMAZEPAM", presentation: "comprimé baguette quadrisécable anxiolytique 6mg, boîte de 30", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48104", nomCommercial: "VALIUM 5MG CP SEC BTE(30) ROCHE", dci: "DIAZEPAM", presentation: "comprimé sécable anxiolytique sédatif myorelaxant, boîte de 30", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48105", nomCommercial: "VALIUM 10MG/2ML SOL INJ IM/IV AMP BTE(6) ROCHE", dci: "DIAZEPAM", presentation: "solution injectable 10mg/2ml crise convulsive / urgence, boîte de 6", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48106", nomCommercial: "TEMESTA 1MG CP SEC BTE(30) PFIZER", dci: "LORAZEPAM", presentation: "comprimé sécable anxiolytique 1mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48107", nomCommercial: "TEMESTA 2.5MG CP SEC BTE(30) PFIZER", dci: "LORAZEPAM", presentation: "comprimé sécable 2.5mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48108", nomCommercial: "STILNOX 10MG CP PELL SEC BTE(14) SANOFI", dci: "ZOLPIDEM TARTRATE", presentation: "comprimé pelliculé sécable hypnotique apparenté benzodiazépine, boîte de 14", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48109", nomCommercial: "IMOVANE 7.5MG CP PELL SEC BTE(14) SANOFI", dci: "ZOPICLONE", presentation: "comprimé pelliculé sécable hypnotique insomnie, boîte de 14", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48110", nomCommercial: "STRESAM 50MG GELULE BTE(60) BIOCODEX", dci: "ETIFOXINE CHLORHYDRATE", presentation: "gélule anxiolytique non benzodiazépinique, boîte de 60", fabriquant: "BIOCODEX", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "48111", nomCommercial: "ATARAX 25MG CP PELL SEC BTE(30) UCB PHARMA", dci: "HYDROXYZINE DICHLORHYDRATE", presentation: "comprimé pelliculé sécable anxiolytique antihistaminique sédatif, boîte de 30", fabriquant: "UCB PHARMA", laboratoire: "UCB FRANCE" },
  { codeProduit: "48112", nomCommercial: "ATARAX 10MG/5ML SIROP FL(200ML) UCB PHARMA", dci: "HYDROXYZINE DICHLORHYDRATE", presentation: "sirop pédiatrique sédatif et prurit, flacon de 200ml", fabriquant: "UCB PHARMA", laboratoire: "UCB FRANCE" },
  { codeProduit: "48113", nomCommercial: "DEROXAT 20MG CP PELL SEC BTE(14) GSK", dci: "PAROXETINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable antidépresseur ISRS 20mg, boîte de 14", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48114", nomCommercial: "SEROLEX 20MG CP PELL SEC BTE(28) LUNDBECK", dci: "CITALOPRAM", presentation: "comprimé pelliculé sécable antidépresseur ISRS, boîte de 28", fabriquant: "LUNDBECK", laboratoire: "H. LUNDBECK A/S" },
  { codeProduit: "48115", nomCommercial: "SEROPLEX 10MG CP PELL SEC BTE(28) LUNDBECK", dci: "ESCITALOPRAM", presentation: "comprimé pelliculé sécable antidépresseur ISRS 10mg, boîte de 28", fabriquant: "LUNDBECK", laboratoire: "H. LUNDBECK A/S" },
  { codeProduit: "48116", nomCommercial: "SEROPLEX 20MG CP PELL SEC BTE(28) LUNDBECK", dci: "ESCITALOPRAM", presentation: "comprimé pelliculé sécable 20mg, boîte de 28", fabriquant: "LUNDBECK", laboratoire: "H. LUNDBECK A/S" },
  { codeProduit: "48117", nomCommercial: "ZOLOFT 50MG GELULE BTE(28) PFIZER", dci: "SERTRALINE CHLORHYDRATE", presentation: "gélule antidépresseur ISRS 50mg, boîte de 28", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48118", nomCommercial: "PROZAC 20MG GELULE BTE(14) LILLY", dci: "FLUOXETINE CHLORHYDRATE", presentation: "gélule antidépresseur ISRS princeps 20mg, boîte de 14", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48119", nomCommercial: "EFFEXOR LP 75MG GELULE LP BTE(30) PFIZER", dci: "VENLAFAXINE HYDROCHLORIDE", presentation: "gélule à libération prolongée antidépresseur IRSNA 75mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48120", nomCommercial: "CYMBALTA 30MG GELULE GASTRO-RESISTANTE BTE(28) LILLY", dci: "DULOXETINE", presentation: "gélule gastro-résistante antidépresseur et douleurs neuropathiques 30mg, boîte de 28", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48121", nomCommercial: "CYMBALTA 60MG GELULE GASTRO-RESISTANTE BTE(28) LILLY", dci: "DULOXETINE", presentation: "gélule gastro-résistante 60mg, boîte de 28", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48122", nomCommercial: "LAROXYL 25MG CP PELL BTE(60) ROCHE / TEVA", dci: "AMITRIPTYLINE CHLORHYDRATE", presentation: "comprimé pelliculé antidépresseur tricyclique et antalgique neuropathique, boîte de 60", fabriquant: "ROCHE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48123", nomCommercial: "LAROXYL 40MG/ML SOL BUV EN GOUTTES FL(20ML) TEVA", dci: "AMITRIPTYLINE CHLORHYDRATE", presentation: "solution buvable en gouttes 40mg/ml, flacon de 20ml", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48124", nomCommercial: "ANAFRANIL 25MG CP PELL BTE(30) NOVARTIS", dci: "CLOMIPRAMINE CHLORHYDRATE", presentation: "comprimé pelliculé antidépresseur tricyclique TOC et dépression severe, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48125", nomCommercial: "ANAFRANIL 75MG CP PELL SEC A LIBERATION PROLONGEE BTE(20) NOVARTIS", dci: "CLOMIPRAMINE CHLORHYDRATE", presentation: "comprimé pelliculé sécable LP 75mg, boîte de 20", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48126", nomCommercial: "TERFLUZINE 5MG CP PELL BTE(50) SANOFI", dci: "TRIFLUOPERAZINE", presentation: "comprimé pelliculé neuroleptique antipsychotique, boîte de 50", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48127", nomCommercial: "HALDOL 5MG CP SEC BTE(30) JANSSEN-CILAG", dci: "HALOPERIDOL", presentation: "comprimé sécable neuroleptique incisif princeps 5mg, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48128", nomCommercial: "HALDOL 2MG/ML SOL BUV EN GOUTTES FL(30ML) JANSSEN-CILAG", dci: "HALOPERIDOL", presentation: "solution buvable en gouttes avec compte-gouttes, flacon de 30ml", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48129", nomCommercial: "HALDOL DECANOAS 50MG/ML SOL INJ IM AMP(1ML) JANSSEN-CILAG", dci: "HALOPERIDOL DECANOATE", presentation: "solution injectable IM d'action prolongée neuroleptique retard, ampoule de 1ml", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48130", nomCommercial: "LARGACTIL 25MG CP PELL BTE(50) SANOFI", dci: "CHLORPROMAZINE CHLORHYDRATE", presentation: "comprimé pelliculé neuroleptique sédatif historique 25mg, boîte de 50", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48131", nomCommercial: "LARGACTIL 100MG CP PELL BTE(30) SANOFI", dci: "CHLORPROMAZINE CHLORHYDRATE", presentation: "comprimé pelliculé 100mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48132", nomCommercial: "RISPERDAL 1MG CP PELL SEC BTE(20) JANSSEN-CILAG", dci: "RISPERIDONE", presentation: "comprimé pelliculé sécable antipsychotique atypique 1mg, boîte de 20", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48133", nomCommercial: "RISPERDAL 2MG CP PELL SEC BTE(20) JANSSEN-CILAG", dci: "RISPERIDONE", presentation: "comprimé pelliculé sécable 2mg, boîte de 20", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48134", nomCommercial: "RISPERDAL 4MG CP PELL SEC BTE(30) JANSSEN-CILAG", dci: "RISPERIDONE", presentation: "comprimé pelliculé sécable 4mg, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48135", nomCommercial: "RISPERDAL 1MG/ML SOL BUV FL(100ML) JANSSEN-CILAG", dci: "RISPERIDONE", presentation: "solution buvable avec pipette graduée en mg, flacon de 100ml", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48136", nomCommercial: "ZYPREXA 5MG CP PELL BTE(28) LILLY", dci: "OLANZAPINE", presentation: "comprimé pelliculé antipsychotique atypique 5mg, boîte de 28", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48137", nomCommercial: "ZYPREXA 10MG CP PELL BTE(28) LILLY", dci: "OLANZAPINE", presentation: "comprimé pelliculé 10mg, boîte de 28", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48138", nomCommercial: "ZYPREXA VELOTAB 10MG CP DISPERS ORAL BTE(28) LILLY", dci: "OLANZAPINE", presentation: "comprimé orodispersible se dissolvant instantanément en bouche, boîte de 28", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48139", nomCommercial: "SEROQUEL 200MG CP PELL BTE(60) ASTRAZENECA", dci: "QUETIAPINE FUMARATE", presentation: "comprimé pelliculé antipsychotique atypique 200mg, boîte de 60", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48140", nomCommercial: "SEROQUEL XR 300MG CP PELL A LIBERATION PROLONGEE BTE(30) ASTRAZENECA", dci: "QUETIAPINE FUMARATE", presentation: "comprimé pelliculé LP 300mg, boîte de 30", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48141", nomCommercial: "ABILIFY 10MG CP BTE(28) OTSUKA / BRISTOL-MYERS SQUIBB", dci: "ARIPIPRAZOLE", presentation: "comprimé antipsychotique agoniste partiel d2 10mg, boîte de 28", fabriquant: "OTSUKA PHARMA", laboratoire: "BMS / OTSUKA" },
  { codeProduit: "48142", nomCommercial: "ABILIFY 15MG CP BTE(28) OTSUKA / BRISTOL-MYERS SQUIBB", dci: "ARIPIPRAZOLE", presentation: "comprimé 15mg, boîte de 28", fabriquant: "OTSUKA PHARMA", laboratoire: "BMS / OTSUKA" },
  { codeProduit: "48143", nomCommercial: "LEPONEX 25MG CP SEC BTE(30) NOVARTIS", dci: "CLOZAPINE", presentation: "comprimé sécable antipsychotique pour schizophrénie résistante, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48144", nomCommercial: "LEPONEX 100MG CP SEC BTE(30) NOVARTIS", dci: "CLOZAPINE", presentation: "comprimé sécable 100mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48145", nomCommercial: "SOLIAN 100MG CP SEC BTE(30) SANOFI", dci: "AMISULPRIDE", presentation: "comprimé sécable neuroleptique benzamide 100mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48146", nomCommercial: "SOLIAN 200MG CP SEC BTE(30) SANOFI", dci: "AMISULPRIDE", presentation: "comprimé sécable 200mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 25 (48147 - 48300) : ALLERGOLOGIE, DERMATOLOGIE, ANTISEPTIQUES & SOINS
  // -------------------------------------------------------------
  { codeProduit: "48147", nomCommercial: "ZYRTEC 10MG CP PELL SEC BTE(15) UCB PHARMA", dci: "CETIRIZINE DICHLORHYDRATE", presentation: "comprimé pelliculé sécable antihistaminique antiallergique H1 princeps, boîte de 15", fabriquant: "UCB PHARMA", laboratoire: "UCB FRANCE" },
  { codeProduit: "48148", nomCommercial: "ZYRTEC 10MG/ML SOL BUV EN GOUTTES FL(20ML) UCB PHARMA", dci: "CETIRIZINE DICHLORHYDRATE", presentation: "solution buvable en gouttes pour enfants dès 2 ans, flacon 20ml", fabriquant: "UCB PHARMA", laboratoire: "UCB FRANCE" },
  { codeProduit: "48149", nomCommercial: "CLARITYNE 10MG CP SEC BTE(15) BAYER", dci: "LORATADINE", presentation: "comprimé sécable antihistaminique H1 non sédatif princeps, boîte de 15", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48150", nomCommercial: "CLARITYNE 1MG/ML SIROP FL(120ML) BAYER", dci: "LORATADINE", presentation: "sirop pédiatrique avec cuillère-mesure, flacon de 120ml", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48151", nomCommercial: "AERIUS 5MG CP PELL BTE(15) BAYER / MSD", dci: "DESLORATADINE", presentation: "comprimé pelliculé antihistaminique H1 de 2ème génération 5mg, boîte de 15", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48152", nomCommercial: "AERIUS 0.5MG/ML SIROP FL(150ML) BAYER / MSD", dci: "DESLORATADINE", presentation: "sirop pédiatrique avec seringue pour administration orale, flacon 150ml", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48153", nomCommercial: "TELFAST 120MG CP PELL BTE(15) SANOFI", dci: "FEXOFENADINE CHLORHYDRATE", presentation: "comprimé pelliculé antihistaminique rhinite allergique 120mg, boîte de 15", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48154", nomCommercial: "TELFAST 180MG CP PELL BTE(15) SANOFI", dci: "FEXOFENADINE CHLORHYDRATE", presentation: "comprimé pelliculé urticaire chronique 180mg, boîte de 15", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48155", nomCommercial: "SINGULAIR 10MG CP PELL BTE(28) MSD", dci: "MONTELUKAST SODIQUE", presentation: "comprimé pelliculé antileucotriène pour l'asthme et rhinite allergique adulte, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48156", nomCommercial: "SINGULAIR 4MG CP A CROQUER BTE(28) MSD", dci: "MONTELUKAST SODIQUE", presentation: "comprimé à croquer pédiatrique de 2 à 5 ans, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48157", nomCommercial: "SINGULAIR 5MG CP A CROQUER BTE(28) MSD", dci: "MONTELUKAST SODIQUE", presentation: "comprimé à croquer pédiatrique de 6 à 14 ans, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48158", nomCommercial: "SINGULAIR 4MG GRANULES EN SACHET BTE(28) MSD", dci: "MONTELUKAST SODIQUE", presentation: "sachet de granulés pour nourrissons dès 6 mois, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48159", nomCommercial: "CELESTENE 2MG CP SEC DISPERSIBLE BTE(20) MSD", dci: "BETAMETHASONE", presentation: "comprimé sécable dispersible corticoïde de synthèse 2mg, boîte de 20", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48160", nomCommercial: "CELESTENE 0.05% SOL BUV EN GOUTTES FL(30ML) MSD", dci: "BETAMETHASONE", presentation: "solution buvable en gouttes pédiatrique avec compte-gouttes, flacon 30ml", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48161", nomCommercial: "CELESTENE CHRONODOSE 5.7MG/ML SOL INJ INTRALESIONNEL/IM FL BTE(1) MSD", dci: "BETAMETHASONE ACETATE + BETAMETHASONE PHOSPHATE DISODIQUE", presentation: "suspension injectable retard action rapide et prolongée, flacon-ampoule 1ml", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48162", nomCommercial: "DEXAMETHASONE SALAMA 4MG/1ML SOL INJ AMP BTE(10)", dci: "DEXAMETHASONE PHOSPHATE", presentation: "solution injectable IV/IM corticoïde d'urgence, boîte de 10 ampoules", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48163", nomCommercial: "SOLUPRED 20MG CP EFFERVESCENT BTE(20) SANOFI", dci: "PREDNISOLONE METASULFOBENZOATE DE SODIUM", presentation: "comprimé effervescent corticoïde 20mg, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48164", nomCommercial: "SOLUPRED 20MG CP ORODISPERSIBLE BTE(20) SANOFI", dci: "PREDNISOLONE", presentation: "comprimé orodispersible se fondant sur la langue, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48165", nomCommercial: "CORTANCYL 5MG CP SEC BTE(30) SANOFI", dci: "PREDNISONE", presentation: "comprimé sécable corticoïde de synthèse 5mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48166", nomCommercial: "CORTANCYL 20MG CP SEC BTE(20) SANOFI", dci: "PREDNISONE", presentation: "comprimé sécable corticoïde de synthèse 20mg, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48167", nomCommercial: "HYDROCORTISONE ROUSSEL 10MG CP SEC BTE(25) SANOFI", dci: "HYDROCORTISONE", presentation: "comprimé sécable traitement de l'insuffisance surrénalienne, boîte de 25", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48168", nomCommercial: "BETNEVAL 0.1% CREME TUBE(30G) GSK", dci: "BETAMETHASONE VALERATE", presentation: "crème dermique corticoïde fort classe II, tube de 30g", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48169", nomCommercial: "BETNEVAL 0.1% POMMADE TUBE(30G) GSK", dci: "BETAMETHASONE VALERATE", presentation: "pommade dermatologique peaux sèches et squameuses, tube de 30g", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48170", nomCommercial: "DIPROSONE 0.05% CREME TUBE(30G) MSD", dci: "BETAMETHASONE DIPROPIONATE", presentation: "crème dermique corticoïde fort, tube de 30g", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48171", nomCommercial: "DIPROSALIC POMMADE TUBE(30G) MSD", dci: "BETAMETHASONE DIPROPIONATE + ACIDE SALICYLIQUE", presentation: "pommade dermatologique kératolytique psoriasis, tube de 30g", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48172", nomCommercial: "DERMOVAL 0.05% CREME TUBE(30G) GSK", dci: "CLOBETASOL PROPIONATE", presentation: "crème dermatologique dermocorticoïde très puissant classe I, tube de 30g", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48173", nomCommercial: "FUCIDINE 2% CREME TUBE(15G) LEO PHARMA", dci: "ACIDE FUSIDIQUE", presentation: "crème dermatologique antibiotique staphylocoques et streptocoques, tube de 15g", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48174", nomCommercial: "FUCIDINE 2% POMMADE TUBE(15G) LEO PHARMA", dci: "FUSIDATE DE SODIUM", presentation: "pommade dermatologique pour lésions croûteuses, tube de 15g", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48175", nomCommercial: "FUCICORT CREME TUBE(15G) LEO PHARMA", dci: "ACIDE FUSIDIQUE 20MG + BETAMETHASONE 1MG / G", presentation: "crème dermatologique association antibiotique + dermocorticoïde, tube de 15g", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48176", nomCommercial: "BACTROBAN 2% POMMADE DERMIQUE TUBE(15G) GSK", dci: "MUPIROCINE", presentation: "pommade dermatologique antistaphylococcique majeures et impétigo, tube de 15g", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48177", nomCommercial: "FLAMMAZINE 1% CREME TUBE(50G) SMITH & NEPHEW", dci: "SULFADIAZINE ARGEN TIQUE", presentation: "crème dermatologique antibactérienne pour brûlures, tube de 50g", fabriquant: "SMITH & NEPHEW", laboratoire: "SMITH & NEPHEW" },
  { codeProduit: "48178", nomCommercial: "BIAFINE EMULSION POUR APPLICATION CUTANEE TUBE(186G) JOHNSON & JOHNSON", dci: "TROLAMINE", presentation: "émulsion protectrice pour brûlures du 1er et 2ème degré et coups de soleil, tube de 186g", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48179", nomCommercial: "BETADINE SCRUB 4% SOLUTION MOUSSANTE FL(125ML) MEDA / VIATRIS", dci: "POVIDONE IODE MOUSSANTE", presentation: "solution moussante nettoyante et antiseptique chirurgicale, flacon de 125ml", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "48180", nomCommercial: "BETADINE DERMIQUE 10% SOLUTION FL(125ML) MEDA / VIATRIS", dci: "POVIDONE IODE", presentation: "solution antiseptique dermique majeure, flacon de 125ml", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "48181", nomCommercial: "BETADINE ALCOOLIQUE 5% SOLUTION FL(125ML) MEDA / VIATRIS", dci: "POVIDONE IODE EN SOLUTION ALCOOLIQUE", presentation: "solution antiseptique pour préparation du champ opératoire, flacon de 125ml", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "48182", nomCommercial: "CYTEAL SOLUTION MOUSSANTE ANTISEPTIQUE FL(250ML) PIERRE FABRE", dci: "HEXAMIDINE + CHLORHEXIDINE + CHLOROCRESOL", presentation: "solution nettoyante et antiseptique pour affections dermatologiques et gynéco, flacon de 250ml", fabriquant: "PIERRE FABRE DERMATOLOGIE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48183", nomCommercial: "HEXOMEDINE 0.1% SOLUTION POUR APPLICATION CUTANEE FL(45ML) SANOFI", dci: "HEXAMIDINE DI-ISETIONATE", presentation: "solution antiseptique transcutanée pour folliculites et panaris, flacon 45ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48184", nomCommercial: "HEXOMEDINE TRANSCUTANEE 0.15% SOLUTION FL(45ML) SANOFI", dci: "HEXAMIDINE DI-ISETIONATE", presentation: "solution antiseptique transcutanée renforcée, flacon 45ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48185", nomCommercial: "DAKIN STABILISE SOLUTION ANTISEPTIQUE FL(250ML) COOPER", dci: "HYPOCHLORITE DE SODIUM (EAU DE JAVEL THERAPEUTIQUE)", presentation: "solution antiseptique locale pour peau et muqueuses, flacon de 250ml", fabriquant: "COOPER", laboratoire: "COOPER FRANCE" },
  { codeProduit: "48186", nomCommercial: "EAU OXYGENEE 10 VOLUMES SOLUTION FL(250ML) GILBERT", dci: "PEROXYDE D'HYDROGENE 3%", presentation: "solution antiseptique hémostatique locale, flacon 250ml", fabriquant: "LABORATOIRES GILBERT", laboratoire: "GILBERT" },
  { codeProduit: "48187", nomCommercial: "ALCOOL ETHYLIQUE 70% MODIFIE FL(250ML) GILBERT", dci: "ALCOOL ETHYLIQUE 70 VOLUMES", presentation: "solution antiseptique pour peau saine, flacon de 250ml", fabriquant: "LABORATOIRES GILBERT", laboratoire: "GILBERT" },
  { codeProduit: "48188", nomCommercial: "ELUDRILPRO SOLUTION POUR BAIN DE BOUCHE FL(200ML) PIERRE FABRE", dci: "CHLORHEXIDINE DIGLUCONATE + CHLOROBUTANOL", presentation: "solution pour bain de bouche antiseptique bucco-dentaire, flacon 200ml avec gobelet-doseur", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48189", nomCommercial: "ALODONT SOLUTION POUR BAIN DE BOUCHE FL(300ML) CHIESI", dci: "CHLORHEXIDINE + CETYLPRIDINIUM", presentation: "solution pour bain de bouche hygiène bucco-dentaire, flacon de 300ml", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48190", nomCommercial: "HEXTRIL 0.1% SOLUTION POUR BAIN DE BOUCHE FL(200ML) JOHNSON & JOHNSON", dci: "HEXETIDINE", presentation: "solution pour bain de bouche antiseptique et antalgique, flacon de 200ml", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48191", nomCommercial: "DRILL PASTILLE A SUCER SANS SUCRE MENTHE BTE(24) PIERRE FABRE", dci: "CHLORHEXIDINE + TETRACAINE", presentation: "pastille à sucer maux de gorge aigus et aphtes, boîte de 24", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48192", nomCommercial: "STREPSILS MIEL CITRON PASTILLE A SUCER BTE(24) RECKITT BENCKISER", dci: "ALCOOL DICHLOROBENZYLIQUE + AMYLMETACRESOL", presentation: "pastille à sucer antiseptique maux de gorge peu intenses, boîte de 24", fabriquant: "RECKITT BENCKISER", laboratoire: "RECKITT BENCKISER FRANCE" },
  { codeProduit: "48193", nomCommercial: "STREPSILS LIDOCAINE PASTILLE A SUCER BTE(24) RECKITT BENCKISER", dci: "AMYLMETACRESOL + ALCOOL DICHLOROBENZYLIQUE + LIDOCAINE", presentation: "pastille à sucer maux de gorge intenses avec anesthésique local, boîte de 24", fabriquant: "RECKITT BENCKISER", laboratoire: "RECKITT BENCKISER FRANCE" },
  { codeProduit: "48194", nomCommercial: "HUMEX MAL DE GORGE COLLUTOIRE SPRAY FL(30ML) URGO", dci: "BENZALKONIUM CHLORURE + LIDOCAINE", presentation: "collutoire spray buccal antalgique antiseptique, flacon de 30ml", fabriquant: "LABORATOIRES URGO", laboratoire: "URGO" },
  { codeProduit: "48195", nomCommercial: "MAXILASE MAUX DE GORGE 3000U.CEIP/ML SIROP FL(200ML) SANOFI", dci: "ALPHA-AMYLASE", presentation: "sirop anti-inflammatoire enzymatique pour maux de gorge, flacon 200ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48196", nomCommercial: "MAXILASE 200MG CP PELL BTE(30) SANOFI", dci: "ALPHA-AMYLASE", presentation: "comprimé pelliculé anti-œdémateux et anti-inflammatoire ORL, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48197", nomCommercial: "OTIPAX GOUTTES AURICULAIRES FL(16G) BIOCODEX", dci: "PHENAZONE 40MG + LIDOCAINE CHLORHYDRATE 10MG / G", presentation: "solution pour instillation auriculaire antalgique et anti-inflammatoire otite, flacon 16g", fabriquant: "BIOCODEX", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "48198", nomCommercial: "PANOTILE GOUTTES AURICULAIRES FL(10ML) ZAMBON", dci: "NEOMYCINE + POLYMYXINE B + FLUDROCORTISONE + LIDOCAINE", presentation: "gouttes auriculaires antibiotique et anti-inflammatoire, flacon de 10ml", fabriquant: "ZAMBON SWITZERLAND", laboratoire: "ZAMBON" },
  { codeProduit: "48199", nomCommercial: "POLYXA GOUTTES AURICULAIRES FL(10ML) SALAMA PHARMA", dci: "NEOMYCINE + POLYMYXINE B + DEXAMETHASONE", presentation: "gouttes auriculaires pour otites externes à tympan fermé, flacon 10ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48200", nomCommercial: "STERIMAR HYGIENE DU NEZ SPRAY NASAL FL(100ML) CHURCH & DWIGHT", dci: "EAU DE MER MICRODIFFUSEE ISOTONIQUE", presentation: "spray nasal d'eau de mer naturel riche en oligo-éléments, flacon 100ml", fabriquant: "CHURCH & DWIGHT", laboratoire: "STERIMAR" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 26 (48201 - 48350) : GYNECOLOGIE, OBSTETRIQUE, CONTRACEPTION & SUPPLEMENTS
  // -------------------------------------------------------------
  { codeProduit: "48201", nomCommercial: "NORLEVO 1.5MG CP BTE(1) HRA PHARMA", dci: "LEVONORGESTREL", presentation: "comprimé contraception d'urgence orale pillule du lendemain 1.5mg, boîte de 1", fabriquant: "HRA PHARMA", laboratoire: "HRA PHARMA" },
  { codeProduit: "48202", nomCommercial: "ELLAONE 30MG CP BTE(1) HRA PHARMA", dci: "ULIPRISTAL ACETATE", presentation: "comprimé contraception d'urgence orale jusqu'à 5 jours (120h), boîte de 1", fabriquant: "HRA PHARMA", laboratoire: "HRA PHARMA" },
  { codeProduit: "48203", nomCommercial: "MICROVAL 0.03MG CP BTE(28) BAYER", dci: "LEVONORGESTREL", presentation: "comprimé contraceptif progestatif microdosé, boîte de 28", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48204", nomCommercial: "CERAZETTE 75MCG CP PELL BTE(28) ORGANON / MSD", dci: "DESOGESTREL", presentation: "comprimé pelliculé contraceptif progestatif pur 75mcg, boîte de 28", fabriquant: "ORGANON", laboratoire: "MSD / ORGANON" },
  { codeProduit: "48205", nomCommercial: "MINIDRIL CP DRAGEIFIE BTE(3X21) BAYER", dci: "ETHINYLESTRADIOL 0.03MG + LEVONORGESTREL 0.15MG", presentation: "comprimé dragéifié contraceptif œSTROprogestatif minidosé, boîte de 3 plaquettes de 21", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48206", nomCommercial: "STEDIRIL CP DRAGEIFIE BTE(21) PFIZER", dci: "ETHINYLESTRADIOL 0.05MG + LEVONORGESTREL 0.25MG", presentation: "comprimé dragéifié contraceptif œSTROprogestatif normodosé, boîte de 21", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48207", nomCommercial: "DIANE 35 CP DRAGEIFIE BTE(21) BAYER", dci: "ETHINYLESTRADIOL 0.035MG + CYPROTERONE ACETATE 2MG", presentation: "comprimé dragéifié traitement de l'acné et contraception, boîte de 21", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48208", nomCommercial: "JASMINE CP PELL BTE(3X21) BAYER", dci: "ETHINYLESTRADIOL 0.03MG + DROSPIRENONE 3MG", presentation: "comprimé pelliculé contraceptif œSTROprogestatif de 3ème génération, boîte de 3x21", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48209", nomCommercial: "DEPO-PROVERA 150MG/ML SUSP INJ IM FL(1ML) PFIZER", dci: "MEDROXYPROGESTERONE ACETATE", presentation: "suspension injectable IM contraception trimestrielle, flacon de 1ml", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48210", nomCommercial: "IMPLANON NXT 68MG IMPLANT EN BTE(1) ORGANON / MSD", dci: "ETONOGESTREL", presentation: "implant sous-cutané contraceptif longue durée 3 ans avec applicateur stérile", fabriquant: "ORGANON", laboratoire: "MSD / ORGANON" },
  { codeProduit: "48211", nomCommercial: "UTROGESTAN 100MG GELULE ORALE OU VAGINALE BTE(30) BESINS", dci: "PROGESTERONE MICRONISEE", presentation: "gélule voie orale ou vaginale progestérone naturelle 100mg, boîte de 30", fabriquant: "BESINS HEALTHCARE", laboratoire: "LABORATOIRES BESINS" },
  { codeProduit: "48212", nomCommercial: "UTROGESTAN 200MG GELULE ORALE OU VAGINALE BTE(15) BESINS", dci: "PROGESTERONE MICRONISEE", presentation: "gélule voie orale ou vaginale 200mg, boîte de 15", fabriquant: "BESINS HEALTHCARE", laboratoire: "LABORATOIRES BESINS" },
  { codeProduit: "48213", nomCommercial: "DUPHASTON 10MG CP PELL BTE(10) ABBOTT / MYLAN", dci: "DYDROGESTERONE", presentation: "comprimé pelliculé progestatif pour troubles du cycle et ménopause, boîte de 10", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "48214", nomCommercial: "PROGYNOVA 1MG CP DRAGEIFIE BTE(28) BAYER", dci: "ESTRADIOL VALERATE", presentation: "comprimé dragéifié œSTROgène THM (Traitement Hormonal de la Ménopause), boîte de 28", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48215", nomCommercial: "PROGYNOVA 2MG CP DRAGEIFIE BTE(28) BAYER", dci: "ESTRADIOL VALERATE", presentation: "comprimé dragéifié 2mg, boîte de 28", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48216", nomCommercial: "OESTRODELGEL 0.06% GEL POUR APPLICATION CUTANEE FL(80G) BESINS", dci: "ESTRADIOL MICRONISE", presentation: "gel transdermique THM flacon-doseur de 80g", fabriquant: "BESINS HEALTHCARE", laboratoire: "LABORATOIRES BESINS" },
  { codeProduit: "48217", nomCommercial: "OVESTIN 1MG/G CREME VAGINALE TUBE(15G) ORGANON / MSD", dci: "ESTRIOL", presentation: "crème vaginale avec applicateur gradué trophicité vulvovaginale, tube de 15g", fabriquant: "ORGANON", laboratoire: "MSD / ORGANON" },
  { codeProduit: "48218", nomCommercial: "POLYGYNAX CAPSULE VAGINALE BTE(6) INNOTECH", dci: "NEOMYCINE 35000UI + POLYMYXINE B 35000UI + NYSTATINE 100000UI", presentation: "capsule vaginale traitement local des vaginites infectieuses, boîte de 6", fabriquant: "INNOTECH INTERNATIONAL", laboratoire: "INNOTECH" },
  { codeProduit: "48219", nomCommercial: "POLYGYNAX VIRGO EMULSION VAGINALE INSTILLATION BTE(6) INNOTECH", dci: "NEOMYCINE + POLYMYXINE B + NYSTATINE", presentation: "émulsion vaginale sous forme de capsules pédiatrique/virgo, boîte de 6", fabriquant: "INNOTECH INTERNATIONAL", laboratoire: "INNOTECH" },
  { codeProduit: "48220", nomCommercial: "TERGYNAN CP VAGINAL BTE(10) INNOTECH", dci: "TERNIDAZOLE 200MG + NEOMYCINE 100MG + NYSTATINE 100000UI + PREDNISOLONE 3MG", presentation: "comprimé vaginal infectiologie gynécologique polyvalente, boîte de 10", fabriquant: "INNOTECH INTERNATIONAL", laboratoire: "INNOTECH" },
  { codeProduit: "48221", nomCommercial: "OXYTOCINE SALAMA 10UI/1ML SOL INJ IV/IM AMP BTE(10)", dci: "OXYTOCINE", presentation: "solution injectable ocytocique induction travail et prévention hémorragie délivrance, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48222", nomCommercial: "CYTOTEC 200MCG CP BTE(60) PFIZER / THERAMEX", dci: "MISOPROSTOL", presentation: "comprimé analogue synthétique de la prostaglandine E1, boîte de 60", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48223", nomCommercial: "GYNECOSID CP BTE(2) SALAMA PHARMA", dci: "METHYLERGOMETRINE MALEATE", presentation: "comprimé utérotonique, boîte de 2", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48224", nomCommercial: "METHERGIN 0.2MG/ML SOL INJ IM/IV AMP BTE(5) NOVARTIS", dci: "METHYLERGOMETRINE MALEATE", presentation: "solution injectable utérotonique hémorragie du postpartum, boîte de 5 ampoules", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48225", nomCommercial: "FERROSTRANE 0.68% SIROP FL(125ML) SANOFI", dci: "FEREDETATE DE SODIUM (FER)", presentation: "sirop antianémique ferrique pédiatrique, flacon de 125ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48226", nomCommercial: "TARDYFERON 80MG CP PELL BTE(30) PIERRE FABRE", dci: "SULFATE FERREUX DESSICHE (80MG FER ELEMENT)", presentation: "comprimé pelliculé traitement des anémies ferriprives, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48227", nomCommercial: "TARDYFERON B9 CP PELL BTE(30) PIERRE FABRE", dci: "SULFATE FERREUX 50MG + ACIDE FOLIQUE 0.35MG", presentation: "comprimé pelliculé prévention anémie de la femme enceinte, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48228", nomCommercial: "TIMOFEROL GELULE BTE(30) INNOTECH", dci: "SULFATE FERREUX 50MG + ACIDE ASCORBIQUE (VITAMINE C) 30MG", presentation: "gélule antianémique à absorption optimisée, boîte de 30", fabriquant: "INNOTECH INTERNATIONAL", laboratoire: "INNOTECH" },
  { codeProduit: "48229", nomCommercial: "TOT'HEMA SOLUTION BUVABLE EN AMP FL(10ML) BTE(20) INNOTECH", dci: "GLUCONATE DE FER + GLUCONATE DE MANGANESE + GLUCONATE DE CUIVRE", presentation: "ampoule buvable oligothérapie antianémique complète, boîte de 20", fabriquant: "INNOTECH INTERNATIONAL", laboratoire: "INNOTECH" },
  { codeProduit: "48230", nomCommercial: "ACIDE FOLIQUE SALAMA 5MG CP BTE(100)", dci: "ACIDE FOLIQUE (VITAMINE B9)", presentation: "comprimé prévention des anomalies de fermeture du tube neural, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48231", nomCommercial: "FOLDINE 5MG CP BTE(20) SANOFI", dci: "ACIDE FOLIQUE", presentation: "comprimé antianémique folique, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48232", nomCommercial: "CALCIUM SANDOZ 500MG CP EFFERVESCENT BTE(20) SANDOZ", dci: "CARBONATE DE CALCIUM + LACTOGLUCONATE DE CALCIUM", presentation: "comprimé effervescent supplémentation calcique, boîte de 20", fabriquant: "SANDOZ", laboratoire: "SANDOZ FRANCE" },
  { codeProduit: "48233", nomCommercial: "CAC 1000 SANDOZ CP EFFERVESCENT BTE(20) SANDOZ", dci: "CALCIUM 1000MG + ACIDE ASCORBIQUE (VITAMINE C) 1000MG", presentation: "comprimé effervescent fortifiant calcium et vitamine C, boîte de 20", fabriquant: "SANDOZ", laboratoire: "SANDOZ FRANCE" },
  { codeProduit: "48234", nomCommercial: "CALPEROS 500MG CP A SUCER OU A CROQUER BTE(60) TEVA", dci: "CARBONATE DE CALCIUM (500MG CALCIUM ELEMENT)", presentation: "comprimé à sucer ou croquer ostéoporose, boîte de 60", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48235", nomCommercial: "CALCIPRAT D3 500MG/400UI CP A SUCER BTE(60) PIERRE FABRE", dci: "CARBONATE DE CALCIUM 500MG + CHOLECALCIFEROL (VIT D3) 400UI", presentation: "comprimé à sucer association calcium et vitamine D3, boîte de 60", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48236", nomCommercial: "UVESTEROL D 1500UI/ML SOL BUV FL(20ML) CRINEVAL", dci: "CHOLECALCIFEROL (VITAMINE D3)", presentation: "solution buvable en gouttes avec pipette doseuse pédiatrique, flacon 20ml", fabriquant: "CRINEVAL", laboratoire: "CRINEVAL FRANCE" },
  { codeProduit: "48237", nomCommercial: "STEROGYL 20000UI/ML SOL BUV EN GOUTTES FL(20ML) DB PHARMA", dci: "ERGOXALCIFEROL (VITAMINE D2)", presentation: "solution buvable en gouttes prévention rachitisme, flacon 20ml", fabriquant: "DB PHARMA", laboratoire: "DB PHARMA FRANCE" },
  { codeProduit: "48238", nomCommercial: "MAGNE B6 CP PELL BTE(50) SANOFI", dci: "MAGNESIUM ELEMENT 48MG + PYRIDOXINE (VITAMINE B6) 5MG", presentation: "comprimé pelliculé traitement de la carence en magnésium, boîte de 50", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48239", nomCommercial: "MAGNE B6 SOLUTION BUVABLE AMP(10ML) BTE(10) SANOFI", dci: "MAGNESIUM 100MG + PYRIDOXINE 10MG / 10ML", presentation: "ampoule buvable arôme caramel, boîte de 10 ampoules", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48240", nomCommercial: "LAROSCORBINE 1G CP EFFERVESCENT BTE(10) BAYER", dci: "ACIDE ASCORBIQUE (VITAMINE C)", presentation: "comprimé effervescent vitamine C à forte dose 1000mg, boîte de 10", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48241", nomCommercial: "UPSAVIT VITAMINE C 1000MG CP EFFERVESCENT BTE(10) UPSA", dci: "ACIDE ASCORBIQUE", presentation: "comprimé effervescent tonifiant sans sucre arôme orange, boîte de 10", fabriquant: "UPSA", laboratoire: "UPSA FRANCE" },
  { codeProduit: "48242", nomCommercial: "BECOZYME CP DRAGEIFIE BTE(30) BAYER", dci: "COMPLEXE VITAMINES B (B1, B2, B3, B5, B6, B8, B12)", presentation: "comprimé dragéifié supplémentation en vitamines du groupe B, boîte de 30", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48243", nomCommercial: "NEUROBION CP PELL BTE(30) MERCK", dci: "VITAMINE B1 100MG + VITAMINE B6 200MG + VITAMINE B12 240MCG", presentation: "comprimé pelliculé neurotrope pour névralgies et polynévrites, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48244", nomCommercial: "NEUROBION INJECTABLE SOL INJ AMP(2ML) BTE(3) MERCK", dci: "VITAMINE B1 + VITAMINE B6 + VITAMINE B12 INJECTABLE", presentation: "solution injectable IM pour névralgies aiguës, boîte de 3 ampoules", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48245", nomCommercial: "VITAMINE B12 SALAMA 1000MCG/1ML SOL INJ AMP BTE(10)", dci: "CYANOCOBALAMINE", presentation: "solution injectable IM anémie de Biermer et carences sévères, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48246", nomCommercial: "BENERVA 100MG CP PELL BTE(30) BAYER", dci: "THIAMINE (VITAMINE B1)", presentation: "comprimé pelliculé névrites alcooliques et carences B1, boîte de 30", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48247", nomCommercial: "VITAMINE A SALAMA 200000UI CAPSULE SOFTGEL BTE(50)", dci: "RETINOL PALMITATE", presentation: "capsule molle de vitamine A prévention de la cécité crépusculaire, boîte de 50", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48248", nomCommercial: "VITAMINE K1 ROCHE 10MG/1ML SOL INJ BUV AMP BTE(5) ROCHE", dci: "PHYTOMENADIONALE", presentation: "solution injectable et buvable traitement et prévention des hémorragies, boîte de 5", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48249", nomCommercial: "VITAMINE K1 NOURRISSON 2MG/0.2ML SOL BUV/INJ AMP BTE(6) ROCHE", dci: "PHYTOMENADIONALE", presentation: "solution buvable/injectable prévention de la maladie hémorragique du nouveau-né, boîte de 6", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48250", nomCommercial: "ZINC SALAMA 20MG CP DISPERSIBLE BTE(100)", dci: "SULFATE DE ZINC (20MG ZINC ELEMENT)", presentation: "comprimé dispersible traitement adjuvant des diarrhées de l'enfant, boîte de 100", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 27 (48251 - 48500) : SOLUTES DE PERFUSION, REANIMATION, CHIRURGIE & PRODUITS HOSPITALIERS
  // -------------------------------------------------------------
  { codeProduit: "48251", nomCommercial: "SERUM PHYSIOLOGIQUE SODIUM CHLORURE 0.9% FL PERF(500ML) FRESENIUS KABI", dci: "CHLORURE DE SODIUM 0.9%", presentation: "soluté pour perfusion IV isotonique poche/flacon de 500ml", fabriquant: "FRESENIUS KABI", laboratoire: "FRESENIUS KABI FRANCE" },
  { codeProduit: "48252", nomCommercial: "SERUM PHYSIOLOGIQUE SODIUM CHLORURE 0.9% FL PERF(250ML) FRESENIUS KABI", dci: "CHLORURE DE SODIUM 0.9%", presentation: "soluté pour perfusion IV flacon 250ml", fabriquant: "FRESENIUS KABI", laboratoire: "FRESENIUS KABI FRANCE" },
  { codeProduit: "48253", nomCommercial: "SERUM PHYSIOLOGIQUE SODIUM CHLORURE 0.9% FL PERF(1000ML) FRESENIUS KABI", dci: "CHLORURE DE SODIUM 0.9%", presentation: "soluté pour perfusion IV grand volume 1000ml", fabriquant: "FRESENIUS KABI", laboratoire: "FRESENIUS KABI FRANCE" },
  { codeProduit: "48254", nomCommercial: "SERUM GLUCOSE 5% FL PERF(500ML) FRESENIUS KABI", dci: "GLUCOSE ANHYDRE 5%", presentation: "soluté pour perfusion IV hydratation et apport calorique 500ml", fabriquant: "FRESENIUS KABI", laboratoire: "FRESENIUS KABI FRANCE" },
  { codeProduit: "48255", nomCommercial: "SERUM GLUCOSE 5% FL PERF(250ML) FRESENIUS KABI", dci: "GLUCOSE ANHYDRE 5%", presentation: "soluté pour perfusion IV flacon 250ml", fabriquant: "FRESENIUS KABI", laboratoire: "FRESENIUS KABI FRANCE" },
  { codeProduit: "48256", nomCommercial: "SERUM GLUCOSE 10% FL PERF(500ML) FRESENIUS KABI", dci: "GLUCOSE ANHYDRE 10%", presentation: "soluté pour perfusion IV hypertonique hypoglycémie sévère 500ml", fabriquant: "FRESENIUS KABI", laboratoire: "FRESENIUS KABI FRANCE" },
  { codeProduit: "48257", nomCommercial: "RINGER LACTATE FL PERF(500ML) FRESENIUS KABI / B.BRAUN", dci: "SODIUM + POTASSIUM + CALCIUM + LACTATE + CHLORURE", presentation: "soluté de réhydratation hydro-électrolytique péri-opératoire 500ml", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48258", nomCommercial: "RINGER LACTATE FL PERF(1000ML) B.BRAUN", dci: "SOLUTE DE RINGER LACTATE", presentation: "soluté pour perfusion IV poche de 1000ml", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48259", nomCommercial: "BICARBONATE DE SODIUM 1.4% SOL P/PERF FL(500ML) B.BRAUN", dci: "BICARBONATE DE SODIUM ISOTONIQUE", presentation: "soluté de perfusion alcalinisant pour acidose métabolique 500ml", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48260", nomCommercial: "BICARBONATE DE SODIUM 8.4% SOL P/PERF AMP(10ML) BTE(10) B.BRAUN", dci: "BICARBONATE DE SODIUM HYPERTONIQUE", presentation: "solution injectable IV hypertonique réanimation acidose sévère, boîte de 10 ampoules", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48261", nomCommercial: "CHLORURE DE POTASSIUM 10% SOL INJ AMP(10ML) BTE(10) B.BRAUN", dci: "POTASSIUM CHLORURE (1G / 10ML)", presentation: "solution à diluer pour perfusion IV correction hypokaliémie, boîte de 10 ampoules", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48262", nomCommercial: "GLUCONATE DE CALCIUM 10% SOL INJ AMP(10ML) BTE(10) B.BRAUN", dci: "CALCIUM GLUCONATE", presentation: "solution injectable IV hypocalcémie aiguë et hyperkaliémie, boîte de 10 ampoules", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48263", nomCommercial: "SULFATE DE MAGNESIUM 15% (1.5G/10ML) SOL INJ AMP BTE(10) B.BRAUN", dci: "MAGNESIUM SULFATE", presentation: "solution injectable IV/IM pré-éclampsie et crise d'éclampsie, boîte de 10 ampoules", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48264", nomCommercial: "SULFATE DE MAGNESIUM 50% (5G/10ML) SOL INJ AMP BTE(10) SALAMA PHARMA", dci: "MAGNESIUM SULFATE CONCENTRE", presentation: "solution à diluer pour perfusion urgente gynéco-obstétrique, boîte de 10 ampoules", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48265", nomCommercial: "EAU POUR PREPARATION INJECTABLE (EPPI) AMP(5ML) BTE(100) B.BRAUN", dci: "EAU POUR INJECTABLE STERILE", presentation: "solvant pour préparation et dilution des médicaments injectables, boîte de 100 ampoules", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48266", nomCommercial: "EAU POUR PREPARATION INJECTABLE (EPPI) AMP(10ML) BTE(100) B.BRAUN", dci: "EAU POUR INJECTABLE STERILE", presentation: "ampoule de 10ml solvant stérile apyrogène, boîte de 100", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48267", nomCommercial: "PERFALGAN 10MG/ML SOL P/PERF FL(100ML) SANOFI", dci: "PARACETAMOL INJECTABLE", presentation: "solution pour perfusion IV antalgique antipyrétique hospitalier, flacon de 100ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48268", nomCommercial: "PERFALGAN PEDIATRIQUE 10MG/ML SOL P/PERF FL(50ML) SANOFI", dci: "PARACETAMOL INJECTABLE", presentation: "solution pour perfusion IV pédiatrique, flacon de 50ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48269", nomCommercial: "ROCEPHINE 1G PDR P/SOL INJ IV FL BTE(1) ROCHE", dci: "CEFTRIAXONE SODIQUE", presentation: "poudre et solvant pour solution injectable IV réanimation, flacon de 1g", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48270", nomCommercial: "ROCEPHINE 1G PDR P/SOL INJ IM FL(AVEC LIDOCAINE) BTE(1) ROCHE", dci: "CEFTRIAXONE + LIDOCAINE", presentation: "poudre et solvant avec anesthésique local pour voie IM, flacon 1g", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48271", nomCommercial: "ROCEPHINE 500MG PDR P/SOL INJ IV/IM FL BTE(1) ROCHE", dci: "CEFTRIAXONE SODIQUE", presentation: "poudre pour solution injectable 500mg, flacon de 1", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48272", nomCommercial: "GENTAMICINE SALAMA 80MG/2ML SOL INJ IM/IV AMP BTE(10)", dci: "GENTAMICINE SULFATE", presentation: "solution injectable aminoside infections sévères, boîte de 10 ampoules", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48273", nomCommercial: "GENTAMICINE SALAMA 40MG/2ML SOL INJ IM/IV AMP BTE(10)", dci: "GENTAMICINE SULFATE", presentation: "solution injectable pédiatrique 40mg/2ml, boîte de 10 ampoules", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48274", nomCommercial: "AMIKACINE TEVA 500MG/2ML SOL INJ IV/IM AMP BTE(5)", dci: "AMIKACINE SULFATE", presentation: "solution injectable aminoside de réserve bacilles gram négatif, boîte de 5", fabriquant: "TEVA SANTE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48275", nomCommercial: "VANCOMYCINE 500MG PDR P/SOL P/PERF IV FL BTE(1) SANDOZ", dci: "VANCOMYCINE CHLORHYDRATE", presentation: "poudre pour solution pour perfusion IV glycopeptide SARM, flacon 500mg", fabriquant: "SANDOZ", laboratoire: "SANDOZ FRANCE" },
  { codeProduit: "48276", nomCommercial: "VANCOMYCINE 1G PDR P/SOL P/PERF IV FL BTE(1) SANDOZ", dci: "VANCOMYCINE CHLORHYDRATE", presentation: "poudre pour perfusion IV 1g, flacon de 1", fabriquant: "SANDOZ", laboratoire: "SANDOZ FRANCE" },
  { codeProduit: "48277", nomCommercial: "TIENAM 500MG/500MG PDR P/PERF IV FL BTE(1) MSD", dci: "IMIPENEME 500MG + CILASTATINE 500MG", presentation: "poudre pour perfusion IV carbapénème à très large spectre, flacon de 1", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48278", nomCommercial: "MERONEM 500MG PDR P/SOL INJ/PERF IV FL BTE(1) ASTRAZENECA", dci: "MEROPENEME", presentation: "poudre pour solution injectable/perfusion IV carbapénème 500mg, flacon de 1", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48279", nomCommercial: "MERONEM 1G PDR P/SOL INJ/PERF IV FL BTE(1) ASTRAZENECA", dci: "MEROPENEME", presentation: "poudre pour perfusion IV 1g, flacon de 1", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48280", nomCommercial: "ADRENALINE SALAMA 1MG/1ML SOL INJ AMP BTE(10)", dci: "EPINEPHRINE (ADRENALINE)", presentation: "solution injectable IV/IM sympathomimétique choc anaphylactique et arrêt cardiaque, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48281", nomCommercial: "NORADRENALINE 2MG/ML SOL A DILUER P/PERF AMP(4ML) BTE(10) AGUETTANT", dci: "NOREPINEPHRINE (NORADRENALINE)", presentation: "solution à diluer pour perfusion IV collapsus et choc septique, boîte de 10 ampoules", fabriquant: "LABORATOIRES AGUETTANT", laboratoire: "AGUETTANT" },
  { codeProduit: "48282", nomCommercial: "ATROPINE SULFATE SALAMA 1MG/1ML SOL INJ AMP BTE(10)", dci: "ATROPINE SULFATE", presentation: "solution injectable IV/IM anticholinergique bradycardie et prémédication, boîte de 10", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48283", nomCommercial: "EPHEDRINE 30MG/1ML SOL INJ AMP BTE(10) AGUETTANT", dci: "EPHEDRINE CHLORHYDRATE", presentation: "solution injectable IV hypotension sous anesthésie rachidienne, boîte de 10 ampoules", fabriquant: "LABORATOIRES AGUETTANT", laboratoire: "AGUETTANT" },
  { codeProduit: "48284", nomCommercial: "DOBUTAMINE 250MG/20ML SOL P/PERF IV FL BTE(1) FRESENIUS KABI", dci: "DOBUTAMINE CHLORHYDRATE", presentation: "solution à diluer pour perfusion IV inotrope positif choc cardiogénique, flacon 20ml", fabriquant: "FRESENIUS KABI", laboratoire: "FRESENIUS KABI FRANCE" },
  { codeProduit: "48285", nomCommercial: "CORDARONE INJECTABLE 150MG/3ML SOL INJ IV AMP BTE(6) SANOFI", dci: "AMIODARONE CHLORHYDRATE", presentation: "solution injectable IV urgente fibrillation auriculaire/ventriculaire, boîte de 6 ampoules", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48286", nomCommercial: "XYLOCAINE 1% SANS CONSERVATEUR SOL INJ FL(20ML) ASPEN", dci: "LIDOCAINE CHLORHYDRATE", presentation: "solution injectable anesthésique local et antiarythmique, flacon de 20ml", fabriquant: "ASPEN PHARMA", laboratoire: "ASPEN FRANCE" },
  { codeProduit: "48287", nomCommercial: "XYLOCAINE 2% SANS CONSERVATEUR SOL INJ FL(20ML) ASPEN", dci: "LIDOCAINE CHLORHYDRATE", presentation: "solution injectable anesthésie locale de conduction, flacon de 20ml", fabriquant: "ASPEN PHARMA", laboratoire: "ASPEN FRANCE" },
  { codeProduit: "48288", nomCommercial: "MARCAINE 0.5% ADRENALINE SOL INJ FL(20ML) ASPEN", dci: "BUPIVACAINE + ADRENALINE", presentation: "solution injectable anesthésique local de longue durée pour rachianesthésie/péridurale", fabriquant: "ASPEN PHARMA", laboratoire: "ASPEN FRANCE" },
  { codeProduit: "48289", nomCommercial: "PROPOFOL 1% (10MG/ML) EMULSION INJECTABLE IV FL(20ML) B.BRAUN", dci: "PROPOFOL", presentation: "émulsion injectable IV hypnotique d'action rapide induction anesthésie, flacon 20ml", fabriquant: "B.BRAUN", laboratoire: "B.BRAUN MEDICAL" },
  { codeProduit: "48290", nomCommercial: "HYPNOMIDATE 2MG/ML SOL INJ IV AMP(10ML) BTE(5) JANSSEN-CILAG", dci: "ETOMIDATE", presentation: "solution injectable IV induction anesthésique hémodynamiquement stable, boîte de 5", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48291", nomCommercial: "KETAMINE SALAMA 50MG/ML SOL INJ IV/IM FL(10ML)", dci: "KETAMINE CHLORHYDRATE", presentation: "solution injectable IV/IM anesthésique dissociatif et analgésique, flacon 10ml", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48292", nomCommercial: "TRACRIUM 10MG/ML SOL INJ IV AMP(2.5ML) BTE(5) GSK", dci: "ATRACURIUM BESILATE", presentation: "solution injectable IV curare non dépolarisant relaxation musculaire chirurgie, boîte de 5", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48293", nomCommercial: "NIMBEX 2MG/ML SOL INJ IV AMP(5ML) BTE(5) ABBVIE", dci: "CISATRACURIUM BESILATE", presentation: "solution injectable IV curare de durée intermédiaire, boîte de 5 ampoules", fabriquant: "ABBVIE", laboratoire: "ABBVIE FRANCE" },
  { codeProduit: "48294", nomCommercial: "ESMERON 10MG/ML SOL INJ IV FL(5ML) BTE(10) ORGANON / MSD", dci: "ROCURONIUM BROMURE", presentation: "solution injectable IV curare à délai d'action rapide pour intubation, boîte de 10 flacons", fabriquant: "ORGANON", laboratoire: "MSD / ORGANON" },
  { codeProduit: "48295", nomCommercial: "BRIDION 100MG/ML SOL INJ IV FL(2ML) BTE(10) MSD", dci: "SUGAMMADEX", presentation: "solution injectable IV antagoniste spécifique pour décurarisation rapide du rocuronium", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48296", nomCommercial: "HYPNOMIDATE 2MG/ML SOL INJ IV AMP(10ML) BTE(5) JANSSEN-CILAG", dci: "ETOMIDATE", presentation: "solution injectable IV induction anesthésique, boîte de 5 ampoules", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48297", nomCommercial: "SUFENTA 5MCG/ML SOL INJ IV/PERIDURALE AMP(2ML) BTE(5) JANSSEN-CILAG", dci: "SUFENTANIL", presentation: "solution injectable analgésique morphinique puissant, boîte de 5 ampoules", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48298", nomCommercial: "MORPHINE CHLORHYDRATE 10MG/1ML SOL INJ SC/IV/IM AMP BTE(10) AGUETTANT", dci: "MORPHINE CHLORHYDRATE", presentation: "solution injectable antalgique majeur de palier III, boîte de 10 ampoules de 1ml", fabriquant: "LABORATOIRES AGUETTANT", laboratoire: "AGUETTANT" },
  { codeProduit: "48299", nomCommercial: "NARCAN 0.4MG/1ML SOL INJ IV/IM/SC AMP BTE(10) SERB", dci: "NALOXONE CHLORHYDRATE", presentation: "solution injectable antagoniste pur des opiacés surdosage morphinique, boîte de 10", fabriquant: "SERB", laboratoire: "LABORATOIRES SERB" },
  { codeProduit: "48300", nomCommercial: "ANEXATE 0.5MG/5ML SOL INJ IV AMP BTE(5) ROCHE", dci: "FLUMAZENIL", presentation: "solution injectable IV antagoniste spécifique de la sédaton par benzodiazépines, boîte de 5", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 28 (48301 - 48450) : SPECIALITES COMPLEMENTAIRES - PHARMATHEQUE NATIONAL (SALAMA, OPALIA, DENK, EXPANDIA, MICROLABS)
  // -------------------------------------------------------------
  { codeProduit: "48301", nomCommercial: "AMOXICILLINE OPALIA 500MG GELULE BTE(24)", dci: "AMOXICILLINE", presentation: "gélule antibiotique pénicilline A 500mg, boîte de 24", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48302", nomCommercial: "AMOXICILLINE OPALIA 1G CP DISPERSIBLE BTE(14)", dci: "AMOXICILLINE", presentation: "comprimé dispersible 1g, boîte de 14", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48303", nomCommercial: "CLAMOXYL 125MG/5ML PDR P/SUSP BUV FL(100ML) GSK", dci: "AMOXICILLINE TRIHYDRATE", presentation: "poudre pour suspension buvable pédiatrique nourrisson 125mg/5ml, flacon 100ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48304", nomCommercial: "CLAMOXYL 250MG/5ML PDR P/SUSP BUV FL(100ML) GSK", dci: "AMOXICILLINE TRIHYDRATE", presentation: "poudre pour suspension buvable pédiatrique enfant 250mg/5ml, flacon 100ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48305", nomCommercial: "CLAMOXYL 500MG/5ML PDR P/SUSP BUV FL(100ML) GSK", dci: "AMOXICILLINE TRIHYDRATE", presentation: "poudre pour suspension buvable pédiatrique fort 500mg/5ml, flacon 100ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48306", nomCommercial: "AUGMENTIN 100MG/12.5MG/ML PDR P/SUSP BUV NOURRISSON FL(30ML) GSK", dci: "AMOXICILLINE 100MG + ACIDE CLAVULANIQUE 12.5MG / ML", presentation: "poudre pour suspension buvable nourrisson avec seringue doseuse kg, flacon de 30ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48307", nomCommercial: "AUGMENTIN 100MG/12.5MG/ML PDR P/SUSP BUV ENFANT FL(60ML) GSK", dci: "AMOXICILLINE 100MG + ACIDE CLAVULANIQUE 12.5MG / ML", presentation: "poudre pour suspension buvable enfant avec seringue doseuse kg, flacon de 60ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48308", nomCommercial: "AMOXICLAV OPALIA 500MG/62.5MG CP PELL BTE(16)", dci: "AMOXICILLINE 500MG + ACIDE CLAVULANIQUE 62.5MG", presentation: "comprimé pelliculé association bactéricide inhibiteur de bêta-lactamases, boîte de 16", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48309", nomCommercial: "AMOXICLAV OPALIA 875MG/125MG CP PELL BTE(14)", dci: "AMOXICILLINE 875MG + ACIDE CLAVULANIQUE 125MG", presentation: "comprimé pelliculé adulte fort, boîte de 14", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48310", nomCommercial: "CEFIXIME DENK 200MG CP FILM-GAST BTE(10)", dci: "CEFIXIME", presentation: "comprimé enrobé céphalosporine de 3ème génération orale 200mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48311", nomCommercial: "CEFIXIME DENK 400MG CP FILM-GAST BTE(10)", dci: "CEFIXIME", presentation: "comprimé enrobé 400mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48312", nomCommercial: "CEFPODOXIME DENK 100MG CP PELL BTE(10)", dci: "CEFPODOXIME PROXETIL", presentation: "comprimé pelliculé céphalosporine C3G orale 100mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48313", nomCommercial: "CEFPODOXIME DENK 200MG CP PELL BTE(10)", dci: "CEFPODOXIME PROXETIL", presentation: "comprimé pelliculé 200mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48314", nomCommercial: "CIPROFLOXACINE OPALIA 500MG CP PELL BTE(10)", dci: "CIPROFLOXACINE CHLORHYDRATE", presentation: "comprimé pelliculé fluoroquinolone 500mg, boîte de 10", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48315", nomCommercial: "OFLOXACINE OPALIA 200MG CP PELL BTE(10)", dci: "OFLOXACINE", presentation: "comprimé pelliculé fluoroquinolone 200mg, boîte de 10", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48316", nomCommercial: "LEVOFLOXACINE DENK 500MG CP PELL BTE(10)", dci: "LEVOFLOXACINE", presentation: "comprimé pelliculé fluoroquinolone antipneumococcique 500mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48317", nomCommercial: "METRONIDAZOLE OPALIA 500MG CP PELL BTE(20)", dci: "METRONIDAZOLE", presentation: "comprimé pelliculé antiparasitaire et antiamibien 500mg, boîte de 20", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48318", nomCommercial: "PARACETAMOL OPALIA 500MG CP BTE(20)", dci: "PARACETAMOL", presentation: "comprimé antalgique antipyrétique 500mg, boîte de 20", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48319", nomCommercial: "PARACETAMOL OPALIA 1000MG CP SEC BTE(16)", dci: "PARACETAMOL", presentation: "comprimé sécable 1000mg, boîte de 16", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48320", nomCommercial: "PARACETAMOL OPALIA 120MG/5ML SIROP FL(100ML)", dci: "PARACETAMOL", presentation: "sirop pédiatrique avec cuillère-mesure, flacon de 100ml", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48321", nomCommercial: "IBUPROFENE OPALIA 200MG CP PELL BTE(20)", dci: "IBUPROFENE", presentation: "comprimé pelliculé AINS antalgique 200mg, boîte de 20", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48322", nomCommercial: "IBUPROFENE OPALIA 400MG CP PELL BTE(20)", dci: "IBUPROFENE", presentation: "comprimé pelliculé 400mg, boîte de 20", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48323", nomCommercial: "DICLOFENAC OPALIA 50MG CP ENTERIQUE BTE(20)", dci: "DICLOFENAC SODIQUE", presentation: "comprimé entérique anti-inflammatoire non stéroïdien 50mg, boîte de 20", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48324", nomCommercial: "DICLOFENAC OPALIA 100MG GELULE A LIBERATION PROLONGEE BTE(10)", dci: "DICLOFENAC SODIQUE", presentation: "gélule LP 100mg, boîte de 10", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48325", nomCommercial: "OMEPRAZOLE OPALIA 20MG GELULE GASTRO-RESISTANTE BTE(14)", dci: "OMEPRAZOLE", presentation: "gélule gastro-résistante antiulcéreux IPP 20mg, boîte de 14", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48326", nomCommercial: "ESOMEPRAZOLE DENK 20MG CP GASTRO-RESISTANT BTE(14)", dci: "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE", presentation: "comprimé gastro-résistant IPP de 2ème génération 20mg, boîte de 14", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48327", nomCommercial: "ESOMEPRAZOLE DENK 40MG CP GASTRO-RESISTANT BTE(14)", dci: "ESOMEPRAZOLE MAGNESIUM TRIHYDRATE", presentation: "comprimé gastro-résistant 40mg, boîte de 14", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48328", nomCommercial: "PANTOPRAZOLE DENK 20MG CP GASTRO-RESISTANT BTE(14)", dci: "PANTOPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant 20mg, boîte de 14", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48329", nomCommercial: "PANTOPRAZOLE DENK 40MG CP GASTRO-RESISTANT BTE(14)", dci: "PANTOPRAZOLE SODIQUE", presentation: "comprimé gastro-résistant 40mg, boîte de 14", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48330", nomCommercial: "AMLOGARD 5MG CP BTE(30) MICROLABS", dci: "AMLODIPINE BESILATE", presentation: "comprimé antihypertenseur inhibiteur calcique 5mg, boîte de 30", fabriquant: "MICRO LABS LIMITED", laboratoire: "MICRO LABS" },
  { codeProduit: "48331", nomCommercial: "AMLOGARD 10MG CP BTE(30) MICROLABS", dci: "AMLODIPINE BESILATE", presentation: "comprimé 10mg, boîte de 30", fabriquant: "MICRO LABS LIMITED", laboratoire: "MICRO LABS" },
  { codeProduit: "48332", nomCommercial: "VALSARTAN DENK 80MG CP PELL BTE(28)", dci: "VALSARTAN", presentation: "comprimé pelliculé antihypertenseur ARA II 80mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48333", nomCommercial: "VALSARTAN DENK 160MG CP PELL BTE(28)", dci: "VALSARTAN", presentation: "comprimé pelliculé 160mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48334", nomCommercial: "VALSARTAN HCT DENK 160MG/12.5MG CP PELL BTE(28)", dci: "VALSARTAN 160MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé pelliculé association ARA II + diurétique, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48335", nomCommercial: "TELMISARTAN DENK 40MG CP BTE(28)", dci: "TELMISARTAN", presentation: "comprimé antihypertenseur ARA II à longue durée d'action 40mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48336", nomCommercial: "TELMISARTAN DENK 80MG CP BTE(28)", dci: "TELMISARTAN", presentation: "comprimé 80mg, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48337", nomCommercial: "TELMISARTAN HCT DENK 80MG/12.5MG CP BTE(28)", dci: "TELMISARTAN 80MG + HYDROCHLOROTHIAZIDE 12.5MG", presentation: "comprimé association ARA II + diurétique, boîte de 28", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48338", nomCommercial: "METFORMIN DENK 500MG CP PELL BTE(30)", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé antidiabétique oral biguanide 500mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48339", nomCommercial: "METFORMIN DENK 850MG CP PELL BTE(30)", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé 850mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48340", nomCommercial: "METFORMIN DENK 1000MG CP PELL BTE(30)", dci: "METFORMINE CHLORHYDRATE", presentation: "comprimé pelliculé 1000mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48341", nomCommercial: "GLIMEPIRIDE DENK 1MG CP SEC BTE(30)", dci: "GLIMEPIRIDE", presentation: "comprimé sécable antidiabétique sulfamide hypoglycémiant 1mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48342", nomCommercial: "GLIMEPIRIDE DENK 2MG CP SEC BTE(30)", dci: "GLIMEPIRIDE", presentation: "comprimé sécable 2mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48343", nomCommercial: "GLIMEPIRIDE DENK 3MG CP SEC BTE(30)", dci: "GLIMEPIRIDE", presentation: "comprimé sécable 3mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48344", nomCommercial: "GLIMEPIRIDE DENK 4MG CP SEC BTE(30)", dci: "GLIMEPIRIDE", presentation: "comprimé sécable 4mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48345", nomCommercial: "ATORVASTATIN DENK 10MG CP PELL BTE(30)", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé hypolipémiant statine 10mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48346", nomCommercial: "ATORVASTATIN DENK 20MG CP PELL BTE(30)", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé 20mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48347", nomCommercial: "ATORVASTATIN DENK 40MG CP PELL BTE(30)", dci: "ATORVASTATINE CALCIQUE", presentation: "comprimé pelliculé 40mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48348", nomCommercial: "ROSUVASTATINE DENK 10MG CP PELL BTE(30)", dci: "ROSUVASTATINE CALCIQUE", presentation: "comprimé pelliculé statine puissante 10mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48349", nomCommercial: "ROSUVASTATINE DENK 20MG CP PELL BTE(30)", dci: "ROSUVASTATINE CALCIQUE", presentation: "comprimé pelliculé 20mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48350", nomCommercial: "LEVOCETIRIZINE DENK 5MG CP PELL BTE(10)", dci: "LEVOCETIRIZINE DICHLORHYDRATE", presentation: "comprimé pelliculé antihistaminique H1 pur 5mg, boîte de 10", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 29 (48351 - 48500) : SUPPLEMENTARY MEDICINES (EXPANDIA, SALAMA, GENERIC MADAGASCAR)
  // -------------------------------------------------------------
  { codeProduit: "48351", nomCommercial: "ALBENDAZOLE OPALIA 400MG CP A CROQUER BTE(1)", dci: "ALBENDAZOLE", presentation: "comprimé à croquer vermifuge à large spectre, boîte de 1", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48352", nomCommercial: "ALBENDAZOLE OPALIA 400MG/10ML SUSP BUV FL(10ML)", dci: "ALBENDAZOLE", presentation: "suspension buvable pédiatrique arôme orange, flacon 10ml", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48353", nomCommercial: "MEBENDAZOLE SALAMA 100MG CP BTE(6)", dci: "MEBENDAZOLE", presentation: "comprimé antiparasitaire oxyures et ascaris, boîte de 6", fabriquant: "SALAMA PHARMA", laboratoire: "CENTRALE SALAMA MADAGASCAR" },
  { codeProduit: "48354", nomCommercial: "VERMOX 100MG CP BTE(6) JANSSEN-CILAG", dci: "MEBENDAZOLE", presentation: "comprimé polyvalent oxyurose ascaridiose, boîte de 6", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48355", nomCommercial: "FLUCONAZOLE OPALIA 150MG GELULE BTE(1)", dci: "FLUCONAZOLE", presentation: "gélule antimycosique systémique traitement éclair des mycoses vaginales, boîte de 1", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48356", nomCommercial: "FLUCONAZOLE OPALIA 50MG GELULE BTE(7)", dci: "FLUCONAZOLE", presentation: "gélule antimycosique candidoses oropharyngées, boîte de 7", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48357", nomCommercial: "KETOCONAZOLE OPALIA 200MG CP BTE(10)", dci: "KETOCONAZOLE", presentation: "comprimé antifongique à large spectre 200mg, boîte de 10", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48358", nomCommercial: "NIZORAL 2% GEL DOUCHE / SHAMPOOING FL(100ML) JANSSEN-CILAG", dci: "KETOCONAZOLE", presentation: "gel moussant dermatologique pour pityriasis versicolor et dermite séborrhéique, flacon 100ml", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48359", nomCommercial: "MYCOSTER 1% CREME TUBE(30G) PIERRE FABRE", dci: "CICLOPIROX OLAMINE", presentation: "crème dermatologique antimycotique dermatomycoses, tube de 30g", fabriquant: "PIERRE FABRE DERMATOLOGIE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48351", nomCommercial: "MYCOSTER 1% SOLUTION POUR APPLICATION CUTANEE FL(30ML) PIERRE FABRE", dci: "CICLOPIROX OLAMINE", presentation: "solution fluide pour zones pileuses et larges surfaces, flacon 30ml", fabriquant: "PIERRE FABRE DERMATOLOGIE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48361", nomCommercial: "PEVARYL 1% CREME TUBE(30G) CHIESI", dci: "ECONAZOLE NITRATE", presentation: "crème antifongique dermatologique, tube de 30g", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48362", nomCommercial: "PEVARYL 150MG OVULE VAGINAL BTE(3) CHIESI", dci: "ECONAZOLE NITRATE", presentation: "ovule vaginal pour mycoses vulvovaginales, boîte de 3", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48363", nomCommercial: "PEVARYL LP 150MG OVULE VAGINAL A LIBERATION PROLONGEE BTE(1) CHIESI", dci: "ECONAZOLE NITRATE", presentation: "ovule vaginal à libération prolongée dose unique, boîte de 1", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48364", nomCommercial: "GOPTEN 0.5MG GELULE BTE(28) ABBVIE", dci: "TRANDOLAPRIL", presentation: "gélule antihypertenseur IEC de longue durée d'action 0.5mg, boîte de 28", fabriquant: "ABBVIE", laboratoire: "ABBVIE FRANCE" },
  { codeProduit: "48365", nomCommercial: "GOPTEN 2MG GELULE BTE(28) ABBVIE", dci: "TRANDOLAPRIL", presentation: "gélule 2mg, boîte de 28", fabriquant: "ABBVIE", laboratoire: "ABBVIE FRANCE" },
  { codeProduit: "48366", nomCommercial: "ODRIK 2MG GELULE BTE(28) SANOFI", dci: "TRANDOLAPRIL", presentation: "gélule IEC 2mg, boîte de 28", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48367", nomCommercial: "TARKA 180MG/2MG CP A LIBERATION PROLONGEE BTE(28) ABBVIE", dci: "VERAPAMIL CHLORHYDRATE 180MG + TRANDOLAPRIL 2MG", presentation: "comprimé LP association inhibiteur calcique + IEC, boîte de 28", fabriquant: "ABBVIE", laboratoire: "ABBVIE FRANCE" },
  { codeProduit: "48368", nomCommercial: "IKARAN 5MG/ML SOL BUV EN GOUTTES FL(50ML) SANOFI", dci: "DIHYDROERGOTAMINE MESILATE", presentation: "solution buvable en gouttes traitement de fond de la migraine et hypotension, flacon 50ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48369", nomCommercial: "IKARAN LP 5MG CP A LIBERATION PROLONGEE BTE(30) SANOFI", dci: "DIHYDROERGOTAMINE MESILATE", presentation: "comprimé LP 5mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48370", nomCommercial: "MIGRIVENE 1000MG/10MG PDR P/SOL BUV SACHET BTE(20) SANOFI", dci: "ACETYLSALICYLATE DE LYSINE 1000MG + METOCLOPRAMIDE 10MG", presentation: "poudre buvable pour crise de migraine aiguë, boîte de 20 sachets", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48371", nomCommercial: "RELPAX 40MG CP PELL BTE(2) PFIZER", dci: "ELETRIPTAN HYDROBROMIDE", presentation: "comprimé pelliculé triptan anti-migraineux spécifique, boîte de 2", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48372", nomCommercial: "ZOMIG 2.5MG CP PELL BTE(2) ASTRAZENECA", dci: "ZOLMITRIPTAN", presentation: "comprimé pelliculé triptan anti-migraineux, boîte de 2", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48373", nomCommercial: "ZOMIGORO 2.5MG CP ORODISPERSIBLE BTE(2) ASTRAZENECA", dci: "ZOLMITRIPTAN", presentation: "comprimé orodispersible fond en bouche sans eau, boîte de 2", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48374", nomCommercial: "IMIGRAN 50MG CP SEC BTE(2) GSK", dci: "SUMATRIPTAN SUCCINATE", presentation: "comprimé sécable triptan princeps, boîte de 2", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48375", nomCommercial: "IMIGRAN 100MG CP SEC BTE(2) GSK", dci: "SUMATRIPTAN SUCCINATE", presentation: "comprimé sécable 100mg, boîte de 2", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48376", nomCommercial: "NOCERTONE 60MG CP PELL SEC BTE(30) SANOFI", dci: "OXETORONE FUMARATE", presentation: "comprimé pelliculé sécable traitement de fond de la migraine, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48377", nomCommercial: "SANMIGRAN 0.5MG CP DRAGEIFIE BTE(30) NOVARTIS", dci: "PIZOTIFENE MALATE", presentation: "comprimé dragéifié anti-sérotoninique traitement de fond migraine, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48378", nomCommercial: "SIBELIUM 10MG CP SEC BTE(20) JANSSEN-CILAG", dci: "FLUNARIZINE DICHLORHYDRATE", presentation: "comprimé sécable antihistaminique et antagoniste calcique traitement migraine, boîte de 20", fabriquant: "JANSSEN-CILAG", laboratoire: "JOHNSON & JOHNSON" },
  { codeProduit: "48379", nomCommercial: "TANGANIL 500MG CP BTE(30) PIERRE FABRE", dci: "ACETYLLEUCINE", presentation: "comprimé antivertigineux princeps majeur 500mg, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48380", nomCommercial: "TANGANIL 500MG/5ML SOL INJ IV AMP(5ML) BTE(5) PIERRE FABRE", dci: "ACETYLLEUCINE", presentation: "solution injectable IV crise de vertige aiguë, boîte de 5 ampoules", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48381", nomCommercial: "SERC 8MG CP BTE(30) ABBOTT / MYLAN", dci: "BETAHISTINE DICHLORHYDRATE", presentation: "comprimé antivertigineux analogue de l'histamine maladie de Menière, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "48382", nomCommercial: "SERC 16MG CP SEC BTE(30) ABBOTT / MYLAN", dci: "BETAHISTINE DICHLORHYDRATE", presentation: "comprimé sécable 16mg, boîte de 30", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "48383", nomCommercial: "SERC 24MG CP SEC BTE(60) ABBOTT / MYLAN", dci: "BETAHISTINE DICHLORHYDRATE", presentation: "comprimé sécable 24mg, boîte de 60", fabriquant: "ABBOTT PRODUCTS", laboratoire: "MYLAN MEDICAL" },
  { codeProduit: "48384", nomCommercial: "AGAPURIN 100MG CP DRAGEIFIE BTE(60) ZENTIVA", dci: "PENTOXIFYLLINE", presentation: "comprimé dragéifié vasodilatateur périphérique et rhéologique, boîte de 60", fabriquant: "ZENTIVA", laboratoire: "ZENTIVA" },
  { codeProduit: "48385", nomCommercial: "TORENTAL 400MG CP A LIBERATION PROLONGEE BTE(30) SANOFI", dci: "PENTOXIFYLLINE", presentation: "comprimé LP artériopathie oblitérante des membres inférieurs, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48386", nomCommercial: "PRAXILENE 200MG CP PELL BTE(30) MERCK", dci: "NAFTIDROFURYL OXALATE", presentation: "comprimé pelliculé myotropique vasodilatateur claudication intermittente, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48387", nomCommercial: "FONZYLANE 300MG CP PELL BTE(30) SANOFI", dci: "BUFLOMEDIL CHLORHYDRATE", presentation: "comprimé pelliculé vasodilatateur périphérique, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48388", nomCommercial: "NOOTROPYL 800MG CP PELL BTE(45) UCB PHARMA", dci: "PIRACETAM", presentation: "comprimé pelliculé nootropique psychostimulant détérioration cognitive, boîte de 45", fabriquant: "UCB PHARMA", laboratoire: "UCB FRANCE" },
  { codeProduit: "48389", nomCommercial: "NOOTROPYL 1200MG CP PELL BTE(30) UCB PHARMA", dci: "PIRACETAM", presentation: "comprimé pelliculé 1200mg, boîte de 30", fabriquant: "UCB PHARMA", laboratoire: "UCB FRANCE" },
  { codeProduit: "48390", nomCommercial: "NOOTROPYL 20% SOL BUV FL(125ML) UCB PHARMA", dci: "PIRACETAM", presentation: "solution buvable 20% avec pipette graduée, flacon 125ml", fabriquant: "UCB PHARMA", laboratoire: "UCB FRANCE" },
  { codeProduit: "48391", nomCommercial: "NOOTROPYL 1G/5ML SOL INJ IV/IM AMP BTE(12) UCB PHARMA", dci: "PIRACETAM", presentation: "solution injectable IV/IM, boîte de 12 ampoules", fabriquant: "UCB PHARMA", laboratoire: "UCB FRANCE" },
  { codeProduit: "48392", nomCommercial: "TANAKAN 40MG CP PELL BTE(30) IPSEN", dci: "GINKGO BILOBA EXTRAIT TITRE (EGb 761)", presentation: "comprimé pelliculé vasorégulateur et neuroprotecteur, boîte de 30", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48393", nomCommercial: "TANAKAN 40MG/ML SOL BUV FL(90ML) IPSEN", dci: "GINKGO BILOBA EXTRAIT TITRE (EGb 761)", presentation: "solution buvable avec pipette graduée en ml, flacon de 90ml", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48394", nomCommercial: "SERION 40MG CP PELL BTE(30) PIERRE FABRE", dci: "GINKGO BILOBA EXTRAIT TITRE", presentation: "comprimé pelliculé extrait végétal pour troubles circulatoires, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48395", nomCommercial: "DUXIL CP PELL BTE(30) SERVIER", dci: "ALMITRINE BISMESILATE 30MG + RAUBASINE 10MG", presentation: "comprimé pelliculé oxygénateur cérébral sénescence cérébrale, boîte de 30", fabriquant: "SERVIER", laboratoire: "LABORATOIRES SERVIER" },
  { codeProduit: "48396", nomCommercial: "HYDERGINE 1MG/ML SOL BUV EN GOUTTES FL(50ML) NOVARTIS", dci: "DIHYDROERGOTOXINE MESILATE", presentation: "solution buvable en gouttes déclin cognitif lié à l'âge, flacon 50ml", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48397", nomCommercial: "ARICEPT 5MG CP PELL BTE(28) PFIZER / EISAI", dci: "DONEPEZIL CHLORHYDRATE", presentation: "comprimé pelliculé anticholinestérasique maladie d'Alzheimer 5mg, boîte de 28", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48398", nomCommercial: "ARICEPT 10MG CP PELL BTE(28) PFIZER / EISAI", dci: "DONEPEZIL CHLORHYDRATE", presentation: "comprimé pelliculé 10mg, boîte de 28", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48399", nomCommercial: "EXELON 1.5MG GELULE BTE(56) NOVARTIS", dci: "RIVASTIGMINE TARTRATE", presentation: "gélule anticholinestérasique Alzheimer et Parkinson 1.5mg, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48400", nomCommercial: "EXELON 3MG GELULE BTE(56) NOVARTIS", dci: "RIVASTIGMINE TARTRATE", presentation: "gélule 3mg, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 30 (48401 - 48550) : OPHTALMOLOGIE, DERMATOLOGIE AVANCEE & ENDOCRINOLOGIE
  // -------------------------------------------------------------
  { codeProduit: "48401", nomCommercial: "EXELON 4.5MG GELULE BTE(56) NOVARTIS", dci: "RIVASTIGMINE TARTRATE", presentation: "gélule anticholinestérasique 4.5mg, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48402", nomCommercial: "EXELON 6MG GELULE BTE(56) NOVARTIS", dci: "RIVASTIGMINE TARTRATE", presentation: "gélule 6mg, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48403", nomCommercial: "EXELON 4.6MG/24H DISPOSITIF TRANSDERMIQUE BTE(30) NOVARTIS", dci: "RIVASTIGMINE", presentation: "patch transdermique 4.6mg/24h, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48404", nomCommercial: "EXELON 9.5MG/24H DISPOSITIF TRANSDERMIQUE BTE(30) NOVARTIS", dci: "RIVASTIGMINE", presentation: "patch transdermique 9.5mg/24h, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48405", nomCommercial: "EBIXA 10MG CP PELL BTE(28) LUNDBECK", dci: "MEMANTINE HYDROCHLORIDE", presentation: "comprimé pelliculé antagoniste NMDA pour Alzheimer modéré à sévère 10mg, boîte de 28", fabriquant: "LUNDBECK", laboratoire: "H. LUNDBECK A/S" },
  { codeProduit: "48406", nomCommercial: "EBIXA 20MG CP PELL BTE(28) LUNDBECK", dci: "MEMANTINE HYDROCHLORIDE", presentation: "comprimé pelliculé 20mg, boîte de 28", fabriquant: "LUNDBECK", laboratoire: "H. LUNDBECK A/S" },
  { codeProduit: "48407", nomCommercial: "TOBREX 0.3% COLLYRE FL(5ML) ALCON", dci: "TOBRAMYCINE", presentation: "collyre solution antibiotique aminoside ophtalmique, flacon de 5ml", fabriquant: "ALCON", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "48408", nomCommercial: "TOBREX 0.3% POMMADE OPHTALMIQUE TUBE(3.5G) ALCON", dci: "TOBRAMYCINE", presentation: "pommade ophtalmique pour application nocturne, tube de 3.5g", fabriquant: "ALCON", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "48409", nomCommercial: "TOBRADEX COLLYRE SUSPENSION FL(5ML) ALCON", dci: "TOBRAMYCINE 3MG + DEXAMETHASONE 1MG / ML", presentation: "collyre en suspension association antibiotique + corticoïde ophtalmique, flacon 5ml", fabriquant: "ALCON", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "48410", nomCommercial: "TOBRADEX POMMADE OPHTALMIQUE TUBE(3.5G) ALCON", dci: "TOBRAMYCINE + DEXAMETHASONE", presentation: "pommade ophtalmique anti-inflammatoire et anti-infectieuse, tube de 3.5g", fabriquant: "ALCON", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "48411", nomCommercial: "MAXIDEX 0.1% COLLYRE SUSPENSION FL(5ML) ALCON", dci: "DEXAMETHASONE", presentation: "collyre anti-inflammatoire stéroïdien fort, flacon de 5ml", fabriquant: "ALCON", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "48412", nomCommercial: "CHIBRO-CADRON COLLYRE FL(5ML) CHIBRET / THEA", dci: "DEXAMETHASONE + NEOMYCINE", presentation: "collyre antiseptique et corticoïde ophtalmique, flacon de 5ml", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA" },
  { codeProduit: "48413", nomCommercial: "RIFAMYCINE CHIBRET 1% COLLYRE FL(10ML) THEA", dci: "RIFAMYCINE SODIQUE", presentation: "collyre antibiotique pour conjonctivites bactériennes, flacon 10ml", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA" },
  { codeProduit: "48414", nomCommercial: "CILOXAN 0.3% COLLYRE FL(5ML) ALCON", dci: "CIPROFLOXACINE", presentation: "collyre antibiotique fluoroquinolone pour ulcères de cornée et conjonctivites, flacon 5ml", fabriquant: "ALCON", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "48415", nomCommercial: "OFLOCET 0.3% COLLYRE UNIDOSE BTE(20) ALLERGAN", dci: "OFLOXACINE", presentation: "collyre en récipient unidose sans conservateur 0.4ml, boîte de 20", fabriquant: "ALLERGAN", laboratoire: "ALLERGAN FRANCE" },
  { codeProduit: "48416", nomCommercial: "XALATAN 50MCG/ML COLLYRE FL(2.5ML) PFIZER", dci: "LATANOPROST", presentation: "collyre analogue de prostaglandine pour glaucome à angle ouvert, flacon 2.5ml", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48417", nomCommercial: "XALACOM COLLYRE FL(2.5ML) PFIZER", dci: "LATANOPROST 50MCG + TIMOLOL 5MG / ML", presentation: "collyre association bêta-bloquant + analogue prostaglandine glaucome, flacon 2.5ml", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48418", nomCommercial: "TIMOPTOL 0.25% COLLYRE FL(5ML) SANTEN / MSD", dci: "TIMOLOL MALEATE", presentation: "collyre bêta-bloquant anti-glaucomateux princeps 0.25%, flacon de 5ml", fabriquant: "SANTEN", laboratoire: "SANTEN PHARMA" },
  { codeProduit: "48419", nomCommercial: "TIMOPTOL 0.50% COLLYRE FL(5ML) SANTEN / MSD", dci: "TIMOLOL MALEATE", presentation: "collyre anti-glaucomateux 0.50%, flacon de 5ml", fabriquant: "SANTEN", laboratoire: "SANTEN PHARMA" },
  { codeProduit: "48420", nomCommercial: "TIMOPTOL XE 0.50% COLLYRE GEL FL(2.5ML) SANTEN", dci: "TIMOLOL MALEATE", presentation: "collyre en gel ophtalmique une seule instillation par jour, flacon 2.5ml", fabriquant: "SANTEN", laboratoire: "SANTEN PHARMA" },
  { codeProduit: "48421", nomCommercial: "ALPHAGAN 0.2% COLLYRE FL(5ML) ALLERGAN", dci: "BRIMONIDINE TARTRATE", presentation: "collyre agoniste alpha-2 adrénergique anti-glaucomateux, flacon de 5ml", fabriquant: "ALLERGAN", laboratoire: "ALLERGAN FRANCE" },
  { codeProduit: "48422", nomCommercial: "AZOPT 10MG/ML COLLYRE SUSPENSION FL(5ML) ALCON", dci: "BRINZOLAMIDE", presentation: "collyre inhibiteur de l'anhydrase carbonic ophtalmique, flacon de 5ml", fabriquant: "ALCON", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "48423", nomCommercial: "COSOPT COLLYRE FL(5ML) SANTEN", dci: "DORZOLAMIDE 20MG + TIMOLOL 5MG / ML", presentation: "collyre association anti-glaucomateuse majeure, flacon de 5ml", fabriquant: "SANTEN", laboratoire: "SANTEN PHARMA" },
  { codeProduit: "48424", nomCommercial: "COMBIGAN COLLYRE FL(5ML) ALLERGAN", dci: "BRIMONIDINE 2MG + TIMOLOL 5MG / ML", presentation: "collyre association brimonidine et timolol, flacon de 5ml", fabriquant: "ALLERGAN", laboratoire: "ALLERGAN FRANCE" },
  { codeProduit: "48425", nomCommercial: "TRAVATAN 40MCG/ML COLLYRE FL(2.5ML) ALCON", dci: "TRAVOPROST", presentation: "collyre analogue de prostaglandine travo-prost 40mcg/ml, flacon 2.5ml", fabriquant: "ALCON", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "48426", nomCommercial: "LUMIGAN 0.1MG/ML COLLYRE FL(3ML) ALLERGAN", dci: "BIMATOPROST", presentation: "collyre prostamide réducteur de pression intra-oculaire, flacon de 3ml", fabriquant: "ALLERGAN", laboratoire: "ALLERGAN FRANCE" },
  { codeProduit: "48427", nomCommercial: "NAABAK 4.9% COLLYRE FL(10ML) THEA", dci: "ACIDE N-ACETYL ASPARTYL GLUTAMIQUE (NAAGA)", presentation: "collyre antiallergique ophtalmique sans conservateur, flacon 10ml", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA" },
  { codeProduit: "48428", nomCommercial: "CROMABAK 2% COLLYRE FL(10ML) THEA", dci: "CROMOGLICATE DE SODIUM", presentation: "collyre antiallergique préventif conjonctivites allergiques, flacon 10ml", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA" },
  { codeProduit: "48429", nomCommercial: "ZADITEN 0.25MG/ML COLLYRE FL(5ML) SANTEN", dci: "KETOTIFENE FUMARATE", presentation: "collyre antiallergique antihistaminique et stabilisateur des mastocytes, flacon 5ml", fabriquant: "SANTEN", laboratoire: "SANTEN PHARMA" },
  { codeProduit: "48430", nomCommercial: "OPATANOL 1MG/ML COLLYRE FL(5ML) ALCON", dci: "OLOPATADINE CHLORHYDRATE", presentation: "collyre antiallergique action rapide et prolongée, flacon de 5ml", fabriquant: "ALCON", laboratoire: "NOVARTIS OPHTHALMICS" },
  { codeProduit: "48431", nomCommercial: "REFRESH COLLYRE EN UNIDOSE BTE(30) ALLERGAN", dci: "ALCOOL POLYVINYLIQUE + POVIDONE", presentation: "substitut lacrymal larmes artificielles yeux secs, boîte de 30 unidoses", fabriquant: "ALLERGAN", laboratoire: "ALLERGAN FRANCE" },
  { codeProduit: "48432", nomCommercial: "LARMES ARTIFICIELLES MARTINET COLLYRE FL(10ML) CHAUVIN", dci: "CHLORURE DE SODIUM + POTASSIUM + CALCIUM", presentation: "solution ophtalmique hydratante, flacon de 10ml", fabriquant: "BAUSCH & LOMB CHAUVIN", laboratoire: "BAUSCH & LOMB" },
  { codeProduit: "48433", nomCommercial: "GEL-LARMES 0.1% GEL OPHTALMIQUE TUBE(10G) THEA", dci: "CARBOMERE 980", presentation: "gel ophtalmique fluide pour sécheresse oculaire sévère, tube de 10g", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA" },
  { codeProduit: "48434", nomCommercial: "LACRINORM 0.2% GEL OPHTALMIQUE TUBE(10G) CHAUVIN", dci: "CARBOMERE 980", presentation: "gel ophtalmique lubrifiant cornéen, tube de 10g", fabriquant: "BAUSCH & LOMB CHAUVIN", laboratoire: "BAUSCH & LOMB" },
  { codeProduit: "48435", nomCommercial: "VISMED 0.18% COLLYRE EN UNIDOSE BTE(20) HORUS PHARMA", dci: "HYALURONATE DE SODIUM", presentation: "substitut lacrymal viscoélastique hautement hydratant, boîte de 20 unidoses", fabriquant: "HORUS PHARMA", laboratoire: "HORUS PHARMA" },
  { codeProduit: "48436", nomCommercial: "HYABAK 0.15% COLLYRE FL(10ML) THEA", dci: "HYALURONATE DE SODIUM", presentation: "collyre hydratant et lubrifiant yeux secs et porteurs de lentilles, flacon 10ml", fabriquant: "LABORATOIRES THEA", laboratoire: "THEA" },
  { codeProduit: "48437", nomCommercial: "SKINOREN 20% CREME TUBE(30G) BAYER", dci: "ACIDE AZELAIQUE", presentation: "crème dermatologique traitement de l'acné vulgaire et hyperpigmentation, tube 30g", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48438", nomCommercial: "ROACCUTANE 10MG GELULE BTE(30) ROCHE", dci: "ISOTRETINOINE", presentation: "gélule rétinoïde oral traitement des acnés sévères rétentives et nodulokystiques, boîte de 30", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48439", nomCommercial: "ROACCUTANE 20MG GELULE BTE(30) ROCHE", dci: "ISOTRETINOINE", presentation: "gélule rétinoïde oral 20mg, boîte de 30", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48440", nomCommercial: "CURACNE 10MG GELULE BTE(30) PIERRE FABRE", dci: "ISOTRETINOINE", presentation: "gélule rétinoïde anti-acnéique 10mg, boîte de 30", fabriquant: "PIERRE FABRE DERMATOLOGIE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48441", nomCommercial: "CURACNE 20MG GELULE BTE(30) PIERRE FABRE", dci: "ISOTRETINOINE", presentation: "gélule 20mg, boîte de 30", fabriquant: "PIERRE FABRE DERMATOLOGIE", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48442", nomCommercial: "DIFFERINE 0.1% CREME TUBE(30G) GALDERMA", dci: "ADAPALENE", presentation: "crème dermatologique rétinoïde de synthèse acné comédonnienne, tube de 30g", fabriquant: "GALDERMA", laboratoire: "LABORATOIRES GALDERMA" },
  { codeProduit: "48443", nomCommercial: "DIFFERINE 0.1% GEL TUBE(30G) GALDERMA", dci: "ADAPALENE", presentation: "gel dermatologique pour peaux grasse à tendance acnéique, tube de 30g", fabriquant: "GALDERMA", laboratoire: "LABORATOIRES GALDERMA" },
  { codeProduit: "48444", nomCommercial: "EPIDUO GEL TUBE(30G) GALDERMA", dci: "ADAPALENE 0.1% + PEROXYDE DE BENZOYLE 2.5%", presentation: "gel dermatologique association rétinoïde + péroxyde de benzoyle acné, tube 30g", fabriquant: "GALDERMA", laboratoire: "LABORATOIRES GALDERMA" },
  { codeProduit: "48445", nomCommercial: "CUTACNYL 5% GEL TUBE(40G) GALDERMA", dci: "PEROXYDE DE BENZOYLE", presentation: "gel dermatologique acné polymorphe juvénile 5%, tube de 40g", fabriquant: "GALDERMA", laboratoire: "LABORATOIRES GALDERMA" },
  { codeProduit: "48446", nomCommercial: "CUTACNYL 10% GEL TUBE(40G) GALDERMA", dci: "PEROXYDE DE BENZOYLE", presentation: "gel dermatologique 10%, tube de 40g", fabriquant: "GALDERMA", laboratoire: "LABORATOIRES GALDERMA" },
  { codeProduit: "48447", nomCommercial: "LOCERYL 5% VERNIS A ONGLES THERAPEUTIQUE FL(2.5ML) GALDERMA", dci: "AMOROLFINE CHLORHYDRATE", presentation: "vernis à ongles médicamenteux pour onychomycoses, flacon 2.5ml avec limes et spatules", fabriquant: "GALDERMA", laboratoire: "LABORATOIRES GALDERMA" },
  { codeProduit: "48448", nomCommercial: "SORIATANE 10MG GELULE BTE(30) TEVA / ROCHE", dci: "ACITRETINE", presentation: "gélule rétinoïde systémique pour psoriasis sévère et troubles de la kératinisation, boîte de 30", fabriquant: "ROCHE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48449", nomCommercial: "SORIATANE 25MG GELULE BTE(30) TEVA / ROCHE", dci: "ACITRETINE", presentation: "gélule 25mg, boîte de 30", fabriquant: "ROCHE", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48450", nomCommercial: "DAIVONEX 50MCG/G CREME TUBE(30G) LEO PHARMA", dci: "CALCIPOTRIOL", presentation: "crème dermatologique analogue de la vitamine D3 pour psoriasis en plaques, tube 30g", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 31 (48451 - 48700) : CARDIOLOGIE AVANCEE, DIABETOLOGIE & METABOLISME
  // -------------------------------------------------------------
  { codeProduit: "48451", nomCommercial: "DAIVOBET GEL TUBE(60G) LEO PHARMA", dci: "CALCIPOTRIOL 50MCG + BETAMETHASONE 0.5MG / G", presentation: "gel dermatologique association analogue vit D3 + corticoïde fort psoriasis, tube 60g", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48452", nomCommercial: "DAIVOBET POMMADE TUBE(30G) LEO PHARMA", dci: "CALCIPOTRIOL + BETAMETHASONE", presentation: "pommade dermatologique psoriasis du corps, tube de 30g", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48453", nomCommercial: "PROTOPIC 0.03% POMMADE TUBE(30G) LEO PHARMA", dci: "TACROLIMUS MONOHYDRATE", presentation: "pommade immunomodulateur topique dermatite atopique sévère enfant, tube 30g", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48454", nomCommercial: "PROTOPIC 0.1% POMMADE TUBE(30G) LEO PHARMA", dci: "TACROLIMUS MONOHYDRATE", presentation: "pommade immunomodulateur topique adulte, tube de 30g", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48455", nomCommercial: "ELIDEL 1% CREME TUBE(30G) VIATRIS", dci: "PIMECROLIMUS", presentation: "crème immunomodulateur inhibiteur de la calcineurine dermatite atopique, tube 30g", fabriquant: "VIATRIS", laboratoire: "VIATRIS SANTE" },
  { codeProduit: "48456", nomCommercial: "ALDACTONE 25MG CP PELL BTE(30) PFIZER", dci: "SPIRONOLACTONE", presentation: "comprimé pelliculé diurétique épargneur de potassium anti-aldostérone 25mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48457", nomCommercial: "ALDACTONE 50MG CP SEC BTE(30) PFIZER", dci: "SPIRONOLACTONE", presentation: "comprimé sécable 50mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48458", nomCommercial: "ALDACTONE 100MG CP SEC BTE(30) PFIZER", dci: "SPIRONOLACTONE", presentation: "comprimé sécable 100mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48459", nomCommercial: "ALDACTAZINE CP SEC BTE(30) PFIZER", dci: "SPIRONOLACTONE 25MG + ALTIZIDE 15MG", presentation: "comprimé sécable diurétique association épargneur K+ et thiazidique, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48460", nomCommercial: "MODURETIC CP SEC BTE(30) MSD", dci: "AMILORIDE CHLORHYDRATE 5MG + HYDROCHLOROTHIAZIDE 50MG", presentation: "comprimé sécable diurétique association HCTZ et amiloride, boîte de 30", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48461", nomCommercial: "FLUDEX 1.5MG CP PELL A LIBERATION PROLONGEE BTE(30) SERVIER", dci: "INDAPAMIDE", presentation: "comprimé pelliculé LP diurétique apparenté thiazidique antihypertenseur 1.5mg, boîte de 30", fabriquant: "SERVIER", laboratoire: "LABORATOIRES SERVIER" },
  { codeProduit: "48462", nomCommercial: "FLUDEX 2.5MG CP PELL BTE(30) SERVIER", dci: "INDAPAMIDE", presentation: "comprimé pelliculé 2.5mg, boîte de 30", fabriquant: "SERVIER", laboratoire: "LABORATOIRES SERVIER" },
  { codeProduit: "48463", nomCommercial: "BURINEX 1MG CP SEC BTE(30) LEO PHARMA", dci: "BUMETANIDE", presentation: "comprimé sécable diurétique de l'anse puissant 1mg, boîte de 30", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48464", nomCommercial: "BURINEX 5MG/5ML SOL INJ IV/IM AMP BTE(5) LEO PHARMA", dci: "BUMETANIDE", presentation: "solution injectable IV/IM pour œdème aigu du poumon, boîte de 5 ampoules", fabriquant: "LEO PHARMA", laboratoire: "LABORATOIRES LEO" },
  { codeProduit: "48465", nomCommercial: "ENTRESTO 24MG/26MG CP PELL BTE(28) NOVARTIS", dci: "SACUBITRIL 24.2MG + VALSARTAN 25.8MG", presentation: "comprimé pelliculé association ARNI insuffisance cardiaque à fraction d'éjection réduite, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48466", nomCommercial: "ENTRESTO 49MG/51MG CP PELL BTE(56) NOVARTIS", dci: "SACUBITRIL 48.6MG + VALSARTAN 51.4MG", presentation: "comprimé pelliculé dose intermédiaire, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48467", nomCommercial: "ENTRESTO 97MG/103MG CP PELL BTE(56) NOVARTIS", dci: "SACUBITRIL 97.2MG + VALSARTAN 102.8MG", presentation: "comprimé pelliculé pleine dose efficace, boîte de 56", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48468", nomCommercial: "FORXIGA 10MG CP PELL BTE(28) ASTRAZENECA", dci: "DAPAGLIFLOZINE", presentation: "comprimé pelliculé inhibiteur SGLT2 antidiabétique et insuffisance cardiaque, boîte de 28", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48469", nomCommercial: "JARDIANCE 10MG CP PELL BTE(30) BOEHRINGER INGELHEIM", dci: "EMPAGLIFLOZINE", presentation: "comprimé pelliculé inhibiteur SGLT2 néphroprotecteur et cardioprotecteur 10mg, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "48470", nomCommercial: "JARDIANCE 25MG CP PELL BTE(30) BOEHRINGER INGELHEIM", dci: "EMPAGLIFLOZINE", presentation: "comprimé pelliculé 25mg, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "48471", nomCommercial: "JANUVIA 100MG CP PELL BTE(28) MSD", dci: "SITAGLIPTINE PHOSPHATE MONOHYDRATE", presentation: "comprimé pelliculé antidiabétique inhibiteur DPP-4 gliptine princeps 100mg, boîte de 28", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48472", nomCommercial: "JANUMET 50MG/850MG CP PELL BTE(56) MSD", dci: "SITAGLIPTINE 50MG + METFORMINE CHLORHYDRATE 850MG", presentation: "comprimé pelliculé association gliptine + biguanide, boîte de 56", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48473", nomCommercial: "JANUMET 50MG/1000MG CP PELL BTE(56) MSD", dci: "SITAGLIPTINE 50MG + METFORMINE CHLORHYDRATE 1000MG", presentation: "comprimé pelliculé association gliptine + metformine fort, boîte de 56", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48474", nomCommercial: "GALVUS 50MG CP BTE(28) NOVARTIS", dci: "VILDAGLIPTINE", presentation: "comprimé antidiabétique oral inhibiteur DPP-4 50mg, boîte de 28", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48475", nomCommercial: "EUCREAS 50MG/850MG CP PELL BTE(60) NOVARTIS", dci: "VILDAGLIPTINE 50MG + METFORMINE 850MG", presentation: "comprimé pelliculé association vildagliptine + metformine, boîte de 60", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48476", nomCommercial: "EUCREAS 50MG/1000MG CP PELL BTE(60) NOVARTIS", dci: "VILDAGLIPTINE 50MG + METFORMINE 1000MG", presentation: "comprimé pelliculé association vildagliptine 50mg + metformine 1g, boîte de 60", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48477", nomCommercial: "TRAJENTA 5MG CP PELL BTE(30) BOEHRINGER INGELHEIM", dci: "LINAGLIPTINE", presentation: "comprimé pelliculé inhibiteur DPP-4 sans adaptation rénale 5mg, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "48478", nomCommercial: "JENTADUETO 2.5MG/850MG CP PELL BTE(60) BOEHRINGER INGELHEIM", dci: "LINAGLIPTINE 2.5MG + METFORMINE 850MG", presentation: "comprimé pelliculé association linagliptine + metformine, boîte de 60", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "48479", nomCommercial: "JENTADUETO 2.5MG/1000MG CP PELL BTE(60) BOEHRINGER INGELHEIM", dci: "LINAGLIPTINE 2.5MG + METFORMINE 1000MG", presentation: "comprimé pelliculé linagliptine + metformine fort, boîte de 60", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "48480", nomCommercial: "LANTUS SOLOSTAR 100U/ML SOL INJ STYLO RECHARGE BTE(5) SANOFI", dci: "INSULINE GLARGINE", presentation: "solution injectable en stylo prérempli insuline basale lente 24h, boîte de 5 stylos de 3ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48481", nomCommercial: "TOUJEO SOLOSTAR 300U/ML SOL INJ STYLO RECHARGE BTE(3) SANOFI", dci: "INSULINE GLARGINE CONCENTREE", presentation: "solution injectable en stylo prérempli insuline très lente 300U/ml, boîte de 3 stylos", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48482", nomCommercial: "NOVORAPID FLEXPEN 100U/ML SOL INJ STYLO RECHARGE BTE(5) NOVO NORDISK", dci: "INSULINE ASPARTE", presentation: "solution injectable en stylo prérempli insuline rapide analogue, boîte de 5 stylos", fabriquant: "NOVO NORDISK", laboratoire: "NOVO NORDISK PHARMA" },
  { codeProduit: "48483", nomCommercial: "HUMALOG KWIKPEN 100U/ML SOL INJ STYLO RECHARGE BTE(5) LILLY", dci: "INSULINE LISPRO", presentation: "solution injectable en stylo prérempli insuline ultra-rapide, boîte de 5 stylos", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48484", nomCommercial: "MIXTARD 30 PENFILL 100U/ML SUSP INJ CARTOUCHE BTE(5) NOVO NORDISK", dci: "INSULINE HUMAINE BIPHASIQUE (30% RAPIDE / 70% NPH)", presentation: "suspension injectable en cartouches pour stylo insuline biphasique, boîte de 5 cartouches", fabriquant: "NOVO NORDISK", laboratoire: "NOVO NORDISK PHARMA" },
  { codeProduit: "48485", nomCommercial: "ACTRAPID 100U/ML SOL INJ FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE ORDINAIRE CRISTALLISEE", presentation: "solution injectable en flacon insuline rapide humaine IV/SC, flacon de 10ml", fabriquant: "NOVO NORDISK", laboratoire: "NOVO NORDISK PHARMA" },
  { codeProduit: "48486", nomCommercial: "INSULATARD 100U/ML SUSP INJ FL(10ML) NOVO NORDISK", dci: "INSULINE HUMAINE NPH (ISOPHANE)", presentation: "suspension injectable en flacon insuline d'action intermédiaire NPH, flacon de 10ml", fabriquant: "NOVO NORDISK", laboratoire: "NOVO NORDISK PHARMA" },
  { codeProduit: "48487", nomCommercial: "GLUCAGEN HYPOKIT 1MG/ML PDR P/SOL INJ SERINGUE PRE REMPLIE BTE(1) NOVO NORDISK", dci: "GLUCAGON HYDROCHLORIDE", presentation: "poudre et solvant en seringue préremplie kit d'urgence hypoglycémie sévère, boîte de 1", fabriquant: "NOVO NORDISK", laboratoire: "NOVO NORDISK PHARMA" },
  { codeProduit: "48488", nomCommercial: "THYROZOL 5MG CP PELL BTE(50) MERCK", dci: "THIAMAZOLE (METHIMAZOLE)", presentation: "comprimé pelliculé antithyroïdien de synthèse hyperthyroïdie 5mg, boîte de 50", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48489", nomCommercial: "THYROZOL 10MG CP PELL BTE(50) MERCK", dci: "THIAMAZOLE (METHIMAZOLE)", presentation: "comprimé pelliculé 10mg, boîte de 50", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48490", nomCommercial: "THYROZOL 20MG CP PELL BTE(20) MERCK", dci: "THIAMAZOLE (METHIMAZOLE)", presentation: "comprimé pelliculé 20mg, boîte de 20", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48491", nomCommercial: "NEO-MERCAZOLE 5MG CP PELL BTE(50) ROCHE", dci: "CARBIMAZOLE", presentation: "comprimé pelliculé antithyroïdien princeps 5mg, boîte de 50", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48492", nomCommercial: "NEO-MERCAZOLE 20MG CP PELL BTE(30) ROCHE", dci: "CARBIMAZOLE", presentation: "comprimé pelliculé 20mg, boîte de 30", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48493", nomCommercial: "BASDENE 25MG CP PELL BTE(50) SANOFI", dci: "BENZYLTHIOURACILE", presentation: "comprimé pelliculé antithyroïdien de synthèse alternative, boîte de 50", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48494", nomCommercial: "LEVOTHYROX 25MCG CP SEC BTE(30) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable hormone thyroïdienne T4 25mcg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48495", nomCommercial: "LEVOTHYROX 50MCG CP SEC BTE(30) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 50mcg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48496", nomCommercial: "LEVOTHYROX 75MCG CP SEC BTE(30) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 75mcg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48497", nomCommercial: "LEVOTHYROX 100MCG CP SEC BTE(30) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 100mcg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48498", nomCommercial: "LEVOTHYROX 125MCG CP SEC BTE(30) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 125mcg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48499", nomCommercial: "LEVOTHYROX 150MCG CP SEC BTE(30) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable 150mcg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },
  { codeProduit: "48500", nomCommercial: "LEVOTHYROX 200MCG CP SEC BTE(30) MERCK", dci: "LEVOTHYROXINE SODIQUE", presentation: "comprimé sécable substitution thyroïdienne forte 200mcg, boîte de 30", fabriquant: "MERCK SANTE", laboratoire: "MERCK PHARMA" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 32 (48501 - 48650) : MEDECINE INTERNE, RHEUMATOLOGIE & SPECIALITES HOSPITALIERES
  // -------------------------------------------------------------
  { codeProduit: "48501", nomCommercial: "COLCHICINE OPALIA 1MG CP SEC BTE(20)", dci: "COLCHICINE", presentation: "comprimé sécable traitement de la crise de goutte aiguë 1mg, boîte de 20", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48502", nomCommercial: "COLCHIMAX CP PELL BTE(20) SANOFI", dci: "COLCHICINE 1MG + OPIUM 12.5MG + TIEMONIUM 50MG", presentation: "comprimé pelliculé anti-goutteux avec antidiarrhéique et antispasmodique, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48503", nomCommercial: "ZYLORIC 100MG CP BTE(28) GSK", dci: "ALLOPURINOL", presentation: "comprimé hypourémiant inhibiteur de la xanthine oxydase 100mg, boîte de 28", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48504", nomCommercial: "ZYLORIC 300MG CP SEC BTE(28) GSK", dci: "ALLOPURINOL", presentation: "comprimé sécable 300mg, boîte de 28", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK FRANCE" },
  { codeProduit: "48505", nomCommercial: "ADURIC 100MG CP BTE(30) DENK", dci: "ALLOPURINOL", presentation: "comprimé hypo-uricémiant de fond 100mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48506", nomCommercial: "ADURIC 300MG CP BTE(30) DENK", dci: "ALLOPURINOL", presentation: "comprimé 300mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48507", nomCommercial: "ADENURIC 80MG CP PELL BTE(28) MENARINI", dci: "FEBUXOSTAT", presentation: "comprimé pelliculé hypourémiant non purinique puissant 80mg, boîte de 28", fabriquant: "MENARINI", laboratoire: "MENARINI FRANCE" },
  { codeProduit: "48508", nomCommercial: "ADENURIC 120MG CP PELL BTE(28) MENARINI", dci: "FEBUXOSTAT", presentation: "comprimé pelliculé 120mg, boîte de 28", fabriquant: "MENARINI", laboratoire: "MENARINI FRANCE" },
  { codeProduit: "48509", nomCommercial: "PLAQUENIL 200MG CP PELL BTE(30) SANOFI", dci: "HYDROXYCHLOROQUINE SULFATE", presentation: "comprimé pelliculé immunomodulateur lupus et polyarthrite rhumatoïde, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48510", nomCommercial: "METHOTREXATE BELLON 2.5MG CP BTE(20) SANOFI", dci: "METHOTREXATE", presentation: "comprimé immunosuppresseur et antirhumatismal de fond 2.5mg, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48511", nomCommercial: "METOJECT 10MG/1ML SOL INJ SERINGUE PRE REMPLIE BTE(1) MEDAC", dci: "METHOTREXATE", presentation: "solution injectable sous-cutanée en seringue préremplie 10mg, boîte de 1", fabriquant: "MEDAC", laboratoire: "MEDAC" },
  { codeProduit: "48512", nomCommercial: "METOJECT 15MG/1.5ML SOL INJ SERINGUE PRE REMPLIE BTE(1) MEDAC", dci: "METHOTREXATE", presentation: "solution injectable SC 15mg, boîte de 1", fabriquant: "MEDAC", laboratoire: "MEDAC" },
  { codeProduit: "48513", nomCommercial: "METOJECT 20MG/2ML SOL INJ SERINGUE PRE REMPLIE BTE(1) MEDAC", dci: "METHOTREXATE", presentation: "solution injectable SC 20mg, boîte de 1", fabriquant: "MEDAC", laboratoire: "MEDAC" },
  { codeProduit: "48514", nomCommercial: "METOJECT 25MG/2.5ML SOL INJ SERINGUE PRE REMPLIE BTE(1) MEDAC", dci: "METHOTREXATE", presentation: "solution injectable SC 25mg, boîte de 1", fabriquant: "MEDAC", laboratoire: "MEDAC" },
  { codeProduit: "48515", nomCommercial: "ARAVA 10MG CP PELL BTE(30) SANOFI", dci: "LEFLUNOMIDE", presentation: "comprimé pelliculé immunosuppresseur traitement de la polyarthrite rhumatoïde 10mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48516", nomCommercial: "ARAVA 20MG CP PELL BTE(30) SANOFI", dci: "LEFLUNOMIDE", presentation: "comprimé pelliculé 20mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48517", nomCommercial: "SALAZOPYRINE 500MG CP ENTO-RESISTANT BTE(100) PFIZER", dci: "SULFASALAZINE", presentation: "comprimé entéro-résistant anti-inflammatoire intestinal et articulaire, boîte de 100", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48518", nomCommercial: "NEORAL 25MG CAPSULE MOLLE BTE(50) NOVARTIS", dci: "CICLOSPORINE MICRONISEE", presentation: "capsule molle immunosuppresseur transplantation et maladies auto-immunes, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48519", nomCommercial: "NEORAL 50MG CAPSULE MOLLE BTE(50) NOVARTIS", dci: "CICLOSPORINE MICRONISEE", presentation: "capsule molle 50mg, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48520", nomCommercial: "NEORAL 100MG CAPSULE MOLLE BTE(50) NOVARTIS", dci: "CICLOSPORINE MICRONISEE", presentation: "capsule molle 100mg, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48521", nomCommercial: "CELLCEPT 250MG GELULE BTE(100) ROCHE", dci: "MYCOPHENOLATE MOFETIL", presentation: "gélule immunosuppresseur prévention du rejet de greffe 250mg, boîte de 100", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48522", nomCommercial: "CELLCEPT 500MG CP PELL BTE(50) ROCHE", dci: "MYCOPHENOLATE MOFETIL", presentation: "comprimé pelliculé 500mg, boîte de 50", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48523", nomCommercial: "IMUREL 50MG CP PELL BTE(100) GSK / VIATRIS", dci: "AZATHIOPRINE", presentation: "comprimé pelliculé immunosuppresseur antimétabolite, boîte de 100", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "VIATRIS" },
  { codeProduit: "48524", nomCommercial: "ENDOXAN 50MG CP DRAGEIFIE BTE(50) BAXTER", dci: "CYCLOPHOSPHAMIDE MONOHYDRATE", presentation: "comprimé dragéifié agent alkylant immunosuppresseur et antinéoplasique, boîte de 50", fabriquant: "BAXTER", laboratoire: "BAXTER ONCOLOGY" },
  { codeProduit: "48525", nomCommercial: "ENDOXAN 500MG PDR P/SOL INJ IV FL BTE(1) BAXTER", dci: "CYCLOPHOSPHAMIDE", presentation: "poudre pour solution injectable IV réanimation et oncologie, flacon 500mg", fabriquant: "BAXTER", laboratoire: "BAXTER ONCOLOGY" },
  { codeProduit: "48526", nomCommercial: "ENDOXAN 1G PDR P/SOL INJ IV FL BTE(1) BAXTER", dci: "CYCLOPHOSPHAMIDE", presentation: "poudre pour solution injectable 1g, flacon de 1", fabriquant: "BAXTER", laboratoire: "BAXTER ONCOLOGY" },
  { codeProduit: "48527", nomCommercial: "STRUCTUM 500MG GELULE BTE(60) PIERRE FABRE", dci: "CHONDROÏTINE SULFATE SODIQUE", presentation: "gélule anti-arthrosique d'action lente (AASAL) 500mg, boîte de 60", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48528", nomCommercial: "PIASCLEDINE 300MG GELULE BTE(30) EXPANSCIENCE", dci: "INSACOPONIFIABLES D'HUILE D'AVOCAT ET DE SOJA", presentation: "gélule traitement symptomatique à effet retardé de l'arthrose, boîte de 30", fabriquant: "LABORATOIRES EXPANSCIENCE", laboratoire: "EXPANSCIENCE" },
  { codeProduit: "48529", nomCommercial: "ART 50 50MG GELULE BTE(30) TRB CHEMEDICA", dci: "DIACEREINE", presentation: "gélule anti-arthrosique spécifique pour gonarthrose et coxarthrose, boîte de 30", fabriquant: "TRB CHEMEDICA", laboratoire: "TRB CHEMEDICA" },
  { codeProduit: "48530", nomCommercial: "VOLTARENE EMULGEL 1% GEL TUBE(100G) NOVARTIS", dci: "DICLOFENAC DIETHYLAMINE", presentation: "gel anti-inflammatoire local traumatologie bénigne grand format 100g", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS CONSUMER HEALTH" },
  { codeProduit: "48531", nomCommercial: "NEXEN 100MG CP SEC BTE(30) HELSINN / TEVA", dci: "NIMESULIDE", presentation: "comprimé sécable AINS inhibiteur sélectif COX-2 pour dysménorrhée et douleurs aiguës, boîte de 30", fabriquant: "HELSINN", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48532", nomCommercial: "NEXEN 100MG GRANULES P/SOL BUV SACHET BTE(30) TEVA", dci: "NIMESULIDE", presentation: "sachet de granulés pour solution buvable, boîte de 30", fabriquant: "HELSINN", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48533", nomCommercial: "CELEBREX 100MG GELULE BTE(30) PFIZER", dci: "CELECOXIB", presentation: "gélule AINS anti-cox-2 sélectif tolérance digestive améliorée 100mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48534", nomCommercial: "CELEBREX 200MG GELULE BTE(30) PFIZER", dci: "CELECOXIB", presentation: "gélule anti-cox-2 200mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48535", nomCommercial: "ARCOXIA 60MG CP PELL BTE(14) MSD", dci: "ETORICOXIB", presentation: "comprimé pelliculé AINS inhibiteur hautement sélectif COX-2 60mg, boîte de 14", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48536", nomCommercial: "ARCOXIA 90MG CP PELL BTE(14) MSD", dci: "ETORICOXIB", presentation: "comprimé pelliculé 90mg, boîte de 14", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48537", nomCommercial: "ARCOXIA 120MG CP PELL BTE(7) MSD", dci: "ETORICOXIB", presentation: "comprimé pelliculé crise de goutte aiguë 120mg, boîte de 7", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48538", nomCommercial: "FELDENE 20MG GELULE BTE(15) PFIZER", dci: "PIROXICAM", presentation: "gélule AINS oxicam longue demi-vie 20mg, boîte de 15", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48539", nomCommercial: "FELDENE 20MG CP DISPERSIBLE BTE(15) PFIZER", dci: "PIROXICAM", presentation: "comprimé dispersible à dissolution rapide, boîte de 15", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48540", nomCommercial: "FELDENE 20MG/1ML SOL INJ IM AMP BTE(2) PFIZER", dci: "PIROXICAM", presentation: "solution injectable IM pour radiculalgies aiguës, boîte de 2 ampoules", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48541", nomCommercial: "BREXIN 20MG CP SEC BTE(20) CHIESI", dci: "PIROXICAM-BETA-CYCLODEXTRINE", presentation: "comprimé sécable complexe à absorption ultra-rapide, boîte de 20", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48542", nomCommercial: "BREXIN 20MG PDR P/SOL BUV SACHET BTE(20) CHIESI", dci: "PIROXICAM-BETA-CYCLODEXTRINE", presentation: "poudre pour solution buvable en sachets doseurs, boîte de 20", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48543", nomCommercial: "CHONDROSULF 400MG GELULE BTE(84) IBSA", dci: "CHONDROÏTINE SULFATE SODIQUE", presentation: "gélule anti-arthrosique d'action lente, boîte de 84", fabriquant: "IBSA PHARMA", laboratoire: "IBSA" },
  { codeProduit: "48544", nomCommercial: "CHONDROSULF 1200MG GRANULES P/SOL BUV SACHET BTE(30) IBSA", dci: "CHONDROÏTINE SULFATE SODIQUE", presentation: "sachet de granulés pour solution buvable une prise par jour, boîte de 30", fabriquant: "IBSA PHARMA", laboratoire: "IBSA" },
  { codeProduit: "48545", nomCommercial: "SINOVIAL 0.8% SOL INJ EN SERINGUE PRE REMPLIE(2ML) IBSA", dci: "ACIDE HYALURONIQUE SEL SODIQUE", presentation: "solution injectable intra-articulaire pour viscosupplémentation genou, seringue 2ml", fabriquant: "IBSA PHARMA", laboratoire: "IBSA" },
  { codeProduit: "48546", nomCommercial: "HYALGAN 20MG/2ML SOL INJ INTRA-ARTICULAIRE SERINGUE PRE REMPLIE FIDIA", dci: "ACIDE HYALURONIQUE DE HAUT POIDS MOLECULAIRE", presentation: "solution injectable viscoélastique pour arthrose, seringue préremplie 2ml", fabriquant: "FIDIA FARMACEUTICI", laboratoire: "FIDIA" },
  { codeProduit: "48547", nomCommercial: "SYNVISC-ONE 48MG/6ML SOL INJ INTRA-ARTICULAIRE SERINGUE PRE REMPLIE SANOFI", dci: "HYLAN G-F 20", presentation: "injection mono-dose intra-articulaire viscosupplémentation 6ml, seringue stérile", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48548", nomCommercial: "FOSAMAX 70MG CP BTE(4) MSD", dci: "ACIDE ALENDRONIQUE (ALENDRONATE SODIQUE)", presentation: "comprimé bosphosphonate hebdomadaire pour ostéoporose post-ménopausique, boîte de 4", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48549", nomCommercial: "FOSAVANCE 70MG/2800UI CP BTE(4) MSD", dci: "ACIDE ALENDRONIQUE 70MG + CHOLECALCIFEROL (VIT D3) 2800UI", presentation: "comprimé hebdomadaire association bosphosphonate + vitamine D, boîte de 4", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48550", nomCommercial: "FOSAVANCE 70MG/5600UI CP BTE(4) MSD", dci: "ACIDE ALENDRONIQUE 70MG + CHOLECALCIFEROL 5600UI", presentation: "comprimé hebdomadaire à forte dose de vitamine D3, boîte de 4", fabriquant: "MSD FRANCE", laboratoire: "MSD" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 33 (48551 - 48795) : ULTIMES APPORTS PHARMATHEQUE MADAGASCAR (3000 PRODUITS ATTEINTS)
  // -------------------------------------------------------------
  { codeProduit: "48551", nomCommercial: "ACTONEL 35MG CP PELL BTE(4) WARNER CHILCOTT / SANOFI", dci: "RISEDRONATE SODIQUE", presentation: "comprimé pelliculé bisphosphonate hebdomadaire 35mg, boîte de 4", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48552", nomCommercial: "ACTONEL 75MG CP PELL BTE(2) SANOFI", dci: "RISEDRONATE SODIQUE", presentation: "comprimé pelliculé 2 jours consécutifs par mois 75mg, boîte de 2", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48553", nomCommercial: "BONVIVA 150MG CP PELL BTE(1) ROCHE", dci: "ACIDE IBANDRONIQUE", presentation: "comprimé pelliculé bisphosphonate mensuel oral 150mg, boîte de 1", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48554", nomCommercial: "BONVIVA 3MG/3ML SOL INJ IV EN SERINGUE PRE REMPLIE ROCHE", dci: "ACIDE IBANDRONIQUE", presentation: "solution injectable IV trimestrielle en seringue préremplie 3ml", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48555", nomCommercial: "ACLASTA 5MG/100ML SOL P/PERF IV FL(100ML) NOVARTIS", dci: "ACIDE ZOLEDRONIQUE", presentation: "solution pour perfusion IV annuelle ostéoporose et Maladie de Paget, flacon 100ml", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48556", nomCommercial: "PROLIA 60MG/ML SOL INJ SC SERINGUE PRE REMPLIE BTE(1) AMGEN", dci: "DENOSUMAB", presentation: "solution injectable SC semestrielle anticorps monoclonal anti-RANKL, seringue préremplie", fabriquant: "AMGEN", laboratoire: "AMGEN FRANCE" },
  { codeProduit: "48557", nomCommercial: "FORSTEO 20MCG/80MCL SOL INJ SC STYLO PRE REMPLIE LILLY", dci: "TERIPARATIDE", presentation: "solution injectable SC quotidienne ostéo-formateur parathormone, stylo de 2.4ml", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48558", nomCommercial: "MIACALCIC 100UI/1ML SOL INJ SC/IM/IV AMP BTE(5) NOVARTIS", dci: "CALCITONINE DE SAUMON SYNTHETIQUE", presentation: "solution injectable hypocalcémiante et antalgique osseux, boîte de 5 ampoules", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48559", nomCommercial: "PROTELOS 2G GRANULES P/SUSP BUV SACHET BTE(28) SERVIER", dci: "RANELATE DE STRONTIUM", presentation: "sachet de granulés pour suspension buvable ostéoporose sévère, boîte de 28", fabriquant: "SERVIER", laboratoire: "LABORATOIRES SERVIER" },
  { codeProduit: "48560", nomCommercial: "DIPROSPAN SOL INJ INTRALESIONNEL/IM AMP(1ML) BTE(1) MSD", dci: "BETAMETHASONE DIPROPIONATE 5MG + BETAMETHASONE PHOSPHATE 2MG", presentation: "suspension injectable infiltration articulaire et IM retard, ampoule de 1ml", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48561", nomCommercial: "KENACORT RETARD 40MG/1ML SUSP INJ IM/INTRALESIONNEL FL BTE(1) BRISTOL-MYERS SQUIBB", dci: "TRIAMCINOLONE ACETONIDE", presentation: "suspension injectable corticoïde retard infiltration, flacon-ampoule 1ml", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48562", nomCommercial: "HEXATRIONE 2% (20MG/ML) SUSP INJ INTRA-ARTICULAIRE AMP BTE(1) ANSA / CHIESI", dci: "TRIAMCINOLONE HEXACETONIDE", presentation: "suspension injectable pour infiltration synoviale très puissante, ampoule 1ml", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48563", nomCommercial: "HYDROCORTANCYL 2.5% (25MG/ML) SUSP INJ INTRA-ARTICULAIRE FL BTE(1) SANOFI", dci: "HYDROCORTISONE ACETATE", presentation: "suspension injectable microcristalline pour infiltrations, flacon 5ml", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48564", nomCommercial: "ALODONT HEXIDINE SOLUTION BUVABLE FL(200ML) CHIESI", dci: "CHLORHEXIDINE DIGLUCONATE 0.12%", presentation: "solution antiseptique bucco-dentaire après extraction dentaire, flacon 200ml", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48565", nomCommercial: "PARODONTAX DENTIFRICE TUBE(75ML) GSK", dci: "BICARBONATE DE SODIUM + EXTRAITS DE PLANTES", presentation: "pâte dentifrice traitement des saignements de gencives et gingivites, tube 75ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK CONSUMER HEALTHCARE" },
  { codeProduit: "48566", nomCommercial: "SENSODYNE TRAITEMENT SENSIBILITE TUBE(75ML) GSK", dci: "CHLORURE DE STRONTIUM / NITRATE DE POTASSIUM", presentation: "pâte dentifrice pour hypersensibilité dentinaire, tube de 75ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK CONSUMER HEALTHCARE" },
  { codeProduit: "48567", nomCommercial: "ARTHRODONT PATE DENTIFRICE TUBE(80G) PIERRE FABRE", dci: "ENAXOLONE (ACIDE GLYCYRRHETINIQUE) 1%", presentation: "pâte dentifrice apaisante pour gencives irritées, tube de 80g", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE SANTE" },
  { codeProduit: "48568", nomCommercial: "ELGYDIUM DENTIFRICE ANTI-PLAQUE TUBE(75ML) PIERRE FABRE", dci: "CHLORHEXIDINE + CARBONATE DE CALCIUM", presentation: "pâte dentifrice antiseptique et polissante anti-plaque, tube de 75ml", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE SANTE" },
  { codeProduit: "48569", nomCommercial: "PYRALVEX SOLUTION BUCCALE FL(10ML) MEDA / VIATRIS", dci: "EXTRAIT DE RHUBARBE + ACIDE SALICYLIQUE", presentation: "solution pour application buccale avec pinceau aphtes et gingivites, flacon 10ml", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "48570", nomCommercial: "PANOTILE GOUTTES AURICULAIRES FL(10ML) ZAMBON", dci: "POLYMYXINE B + NEOMYCINE + FLUDROCORTISONE + LIDOCAINE", presentation: "solution auriculaire antalgique et antibactérienne, flacon de 10ml", fabriquant: "ZAMBON SWITZERLAND", laboratoire: "ZAMBON" },
  { codeProduit: "48571", nomCommercial: "SOLACY ADULTE GELULE BTE(45) GRIMBERG", dci: "L-CYSTINE + RETINOL (VIT A) + SOUFRE + LEVURE", presentation: "gélule traitement d'appoint des affections rhinopharyngées chroniques, boîte de 45", fabriquant: "LABORATOIRES GRIMBERG", laboratoire: "GRIMBERG" },
  { codeProduit: "48572", nomCommercial: "SOLACY PEDIATRIQUE CP DISPERSIBLE BTE(60) GRIMBERG", dci: "L-CYSTINE + RETINOL + SOUFRE + LEVURE", presentation: "comprimé dispersible pour enfants de plus de 6 mois, boîte de 60", fabriquant: "LABORATOIRES GRIMBERG", laboratoire: "GRIMBERG" },
  { codeProduit: "48573", nomCommercial: "STIMOL 1G/10ML SOL BUV AMP(10ML) BTE(36) BIOCODEX", dci: "MALATE DE CITRULLINE", presentation: "solution buvable anti-asthénique et métabolique, boîte de 36 ampoules", fabriquant: "BIOCODEX", laboratoire: "BIOCODEX FRANCE" },
  { codeProduit: "48574", nomCommercial: "SARGENOR 1G/5ML SOL BUV AMP(5ML) BTE(20) SANOFI", dci: "ASPARTATE DE ARGININE", presentation: "ampoule buvable traitement d'appoint des états d'asthénie fonctionnelle, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48575", nomCommercial: "SARGENOR VITAMINE C CP EFFERVESCENT BTE(20) SANOFI", dci: "ASPARTATE DE ARGININE 1G + ACIDE ASCORBIQUE 1G", presentation: "comprimé effervescent fortifiant anti-fatigue, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48576", nomCommercial: "GURONSAN CP EFFERVESCENT BTE(2X15) BAYER", dci: "GLUCURONAMIDE 400MG + ASCORBATE DE SODIUM 500MG + CAFEINE 50MG", presentation: "comprimé effervescent anti-asthénique coup de fouet, boîte de 2 tubes de 15", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48577", nomCommercial: "DANTRIUM 25MG GELULE BTE(50) Norgine", dci: "DANTROLENE SODIQUE", presentation: "gélule myorelaxant à action directe pour spasticité musculaire, boîte de 50", fabriquant: "NORGINE", laboratoire: "NORGINE PHARMA" },
  { codeProduit: "48578", nomCommercial: "DANTRIUM INJECTABLE 20MG PDR P/PREP INJ IV FL BTE(3) NORGINE", dci: "DANTROLENE SODIQUE", presentation: "poudre pour solution injectable IV traitement de l'hyperthermie maligne réanimation, boîte de 3", fabriquant: "NORGINE", laboratoire: "NORGINE PHARMA" },
  { codeProduit: "48579", nomCommercial: "LIORESAL 10MG CP SEC BTE(50) NOVARTIS", dci: "BACLOFENE", presentation: "comprimé sécable myorelaxant d'action centrale antispastique 10mg, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48580", nomCommercial: "LIORESAL 25MG CP SEC BTE(50) NOVARTIS", dci: "BACLOFENE", presentation: "comprimé sécable 25mg, boîte de 50", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48581", nomCommercial: "SIRDALUD 2MG CP SEC BTE(30) NOVARTIS", dci: "TIZANIDINE HYDROCHLORIDE", presentation: "comprimé sécable myorelaxant agoniste alpha-2 central, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48582", nomCommercial: "SIRDALUD 4MG CP SEC BTE(30) NOVARTIS", dci: "TIZANIDINE HYDROCHLORIDE", presentation: "comprimé sécable 4mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48583", nomCommercial: "MIOREL 4MG GELULE BTE(14) SANOFI", dci: "THIOCOLCHICOSIDE", presentation: "gélule myorelaxant dérivé de la colchicine contractures musculaires aiguës, boîte de 14", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48584", nomCommercial: "COLTRAMYL 4MG CP BTE(20) SANOFI", dci: "THIOCOLCHICOSIDE", presentation: "comprimé myorelaxant princeps 4mg, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48585", nomCommercial: "COLTRAMYL 4MG/2ML SOL INJ IM AMP BTE(6) SANOFI", dci: "THIOCOLCHICOSIDE", presentation: "solution injectable IM pour contractures vertébrales aiguës, boîte de 6 ampoules", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48586", nomCommercial: "DECONTRACTYL 500MG CP PELL BTE(24) SANOFI", dci: "MEPHENESINE", presentation: "comprimé pelliculé myorelaxant historique pour affections rachimusc, boîte de 24", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48587", nomCommercial: "DECONTRACTYL 10% BAUME TUBE(80G) SANOFI", dci: "MEPHENESINE", presentation: "baume dermatologique antalgique et décontracturant musculaire, tube de 80g", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48588", nomCommercial: "SYNTHOL SOLUTION POUR APPLICATION CUTANEE FL(225ML) GSK", dci: "VERATROLE + RESORCINE + ACIDE SALICYLIQUE", presentation: "solution antiseptique et antalgique locale pour traumatologie bénigne, flacon 225ml", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK CONSUMER HEALTHCARE" },
  { codeProduit: "48589", nomCommercial: "SYNTHOL GEL TUBE(75G) GSK", dci: "VERATROLE + RESORCINE + ACIDE SALICYLIQUE", presentation: "gel décongestionnant pour coups et contusions, tube de 75g", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK CONSUMER HEALTHCARE" },
  { codeProduit: "48590", nomCommercial: "ARNICAN 4% GEL TUBE(50G) COOPER", dci: "ARNICA MONTANA EXTRAIT DE PLANTE FRAICHE", presentation: "gel dermatologique apaisant coups bosses et hématomes, tube de 50g", fabriquant: "COOPER", laboratoire: "COOPER FRANCE" },
  { codeProduit: "48591", nomCommercial: "HEMOCLAR 0.5% CREME TUBE(40G) SANOFI", dci: "PENTOSANE POLYSULFATE SODIQUE", presentation: "crème héparinoyde locale résorption des hématomes et ecchymoses, tube de 40g", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48592", nomCommercial: "HIRUDOID 0.3% GEL TUBE(50G) MEDA / VIATRIS", dci: "ORGANO-HEPARINOIDE", presentation: "gel dermatologique anti-exsudatif pour phlébites superficielles et contusions, tube 50g", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "48593", nomCommercial: "HIRUDOID 0.3% CREME TUBE(50G) MEDA / VIATRIS", dci: "ORGANO-HEPARINOIDE", presentation: "crème dermatologique assouplissante pour cicatrice et hématomes, tube de 50g", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "48594", nomCommercial: "ESBERIVEN FORT CP PELL BTE(60) PIERRE FABRE", dci: "RUTOSIDE 50MG + EXTRAIT D'MELILOT 200MG", presentation: "comprimé pelliculé vasculoprotecteur et veinotonique crise hémorroïdaire, boîte de 60", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48595", nomCommercial: "CYCLO 3 FORT GELULE BTE(30) PIERRE FABRE", dci: "EXTRAIT DE PETIT HOUX 150MG + HESPERIDINE METHYLCHALCONE 150MG + ACIDE ASCORBIQUE 100MG", presentation: "gélule phlébotonique pour jambes lourdes et insuffisance veineuse, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48596", nomCommercial: "CYCLO 3 FORT AMP BUVABLE BTE(30) PIERRE FABRE", dci: "EXTRAIT DE PETIT HOUX + HESPERIDINE + ACIDE ASCORBIQUE", presentation: "ampoule buvable goût orange, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48597", nomCommercial: "GINKOR FORT GELULE BTE(30) IPSEN", dci: "EXTRAIT DE GINKGO BILOBA + TROXERUTINE + HEPTAMINOL", presentation: "gélule veinotonique majeur et vasculoprotecteur, boîte de 30", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48598", nomCommercial: "GINKOR GEL TUBE(150G) IPSEN", dci: "GINKGO BILOBA + TROXERUTINE", presentation: "gel fraîcheur décongestionnant pour jambes lourdes grand format 150g", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48599", nomCommercial: "ENDOTELON 150MG CP PELL GASTRO-RESISTANT BTE(20) SANOFI", dci: "PROCYANIDOLIQUE OLIGOMERES (PROANTHOCYANIDINES)", presentation: "comprimé gastro-résistant protecteur vasculaire et lymphœdème, boîte de 20", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48600", nomCommercial: "DAFLON 500MG CP PELL BTE(60) SERVIER", dci: "FRACTION FLAVONOIQUE PURIFIEE MICRONISEE (DIOSMINE 450MG + HESPERIDINE 50MG)", presentation: "comprimé pelliculé veinotonique et vasculoprotecteur de référence, boîte de 60", fabriquant: "SERVIER", laboratoire: "LABORATOIRES SERVIER" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 34 (48601 - 48700) : CARDIOLOGIE, GASTRO-ENTEROLOGIE & NEUROLOGIE
  // -------------------------------------------------------------
  { codeProduit: "48601", nomCommercial: "DAFLON 1000MG CP PELL BTE(30) SERVIER", dci: "FRACTION FLAVONOIQUE PURIFIEE MICRONISEE", presentation: "comprimé pelliculé dose forte pour crise hémorroïdaire aiguë, boîte de 30", fabriquant: "SERVIER", laboratoire: "LABORATOIRES SERVIER" },
  { codeProduit: "48602", nomCommercial: "DAFLON 1000MG SUSPENSION BUVABLE EN SACHET BTE(30) SERVIER", dci: "FRACTION FLAVONOIQUE PURIFIEE MICRONISEE", presentation: "suspension buvable en sachet prêt à l'emploi, boîte de 30", fabriquant: "SERVIER", laboratoire: "LABORATOIRES SERVIER" },
  { codeProduit: "48603", nomCommercial: "DIO 500MG CP BTE(30) OPALIA", dci: "DIOSMINE", presentation: "comprimé phlébotrope pour troubles de la circulation veineuse, boîte de 30", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48604", nomCommercial: "VENORUTON 1000MG PDR P/SOL BUV SACHET BTE(30) GSK", dci: "OXERUTINES", presentation: "sachet de poudre pour solution buvable œdèmes des membres inférieurs, boîte de 30", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK CONSUMER HEALTHCARE" },
  { codeProduit: "48605", nomCommercial: "VENORUTON 2% GEL TUBE(100G) GSK", dci: "OXERUTINES", presentation: "gel pour application cutanée jambe lourdes et fatiguées, tube de 100g", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "GSK CONSUMER HEALTHCARE" },
  { codeProduit: "48606", nomCommercial: "TITANOREINE CRÈME TUBE(40G) JOHNSON & JOHNSON", dci: "CARRAGHENATES + DIOXIDE DE TITANE + OXYDE DE ZINC", presentation: "crème hémorroïdaire protectrice et cicatrisante, tube de 40g", fabriquant: "JOHNSON & JOHNSON", laboratoire: "J&J SANTE BEAUTE" },
  { codeProduit: "48607", nomCommercial: "TITANOREINE SUPPOSITOIRE BTE(10) JOHNSON & JOHNSON", dci: "CARRAGHENATES + DIOXIDE DE TITANE + OXYDE DE ZINC", presentation: "suppositoire anti-hémorroïdaire, boîte de 10", fabriquant: "JOHNSON & JOHNSON", laboratoire: "J&J SANTE BEAUTE" },
  { codeProduit: "48608", nomCommercial: "TITANOREINE A LA LIDOCAINE CREME TUBE(20G) JOHNSON & JOHNSON", dci: "CARRAGHENATES + ZINC + TITANE + LIDOCAINE", presentation: "crème anti-hémorroïdaire anesthésique pour pousses douloureuses, tube de 20g", fabriquant: "JOHNSON & JOHNSON", laboratoire: "J&J SANTE BEAUTE" },
  { codeProduit: "48609", nomCommercial: "TITANOREINE A LA LIDOCAINE SUPPOSITOIRE BTE(10) JOHNSON & JOHNSON", dci: "CARRAGHENATES + ZINC + TITANE + LIDOCAINE", presentation: "suppositoire avec anesthésique local, boîte de 10", fabriquant: "JOHNSON & JOHNSON", laboratoire: "J&J SANTE BEAUTE" },
  { codeProduit: "48610", nomCommercial: "PROCTOLOG CREME TUBE(20G) PFIZER", dci: "TRIMETAZIDINE + RUSCOGENINES", presentation: "crème hémorroïdaire veinotonique locale et décongestionnante, tube de 20g", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48611", nomCommercial: "PROCTOLOG SUPPOSITOIRE BTE(10) PFIZER", dci: "TRIMETAZIDINE + RUSCOGENINES", presentation: "suppositoire anti-hémorroïdaire, boîte de 10", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48612", nomCommercial: "SCHERIPROCT POMMADE TUBE(10G) BAYER", dci: "PREDNISOLONE CAPROATE + CINCHOCAINE CHLORHYDRATE", presentation: "pommade corticoïde et anesthésique local pour affections anales, tube de 10g", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48613", nomCommercial: "SCHERIPROCT SUPPOSITOIRE BTE(12) BAYER", dci: "PREDNISOLONE CAPROATE + CINCHOCAINE CHLORHYDRATE", presentation: "suppositoire analgésique et anti-inflammatoire anrectal, boîte de 12", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48614", nomCommercial: "ULTRARECTAL SUPPOSITOIRE BTE(10) OPALIA", dci: "HYDROCORTISONE ACETATE + LIDOCAINE + ZINC", presentation: "suppositoire anti-hémorroïdaire complet, boîte de 10", fabriquant: "OPALIA PHARMA", laboratoire: "OPALIA RECORDATI" },
  { codeProduit: "48615", nomCommercial: "ANUSOL SUPPOSITOIRE BTE(12) CHURCH & DWIGHT", dci: "OXYDE DE ZINC + BISMUTH SUBGALLATE", presentation: "suppositoire apaisant et astringent pour hémorroïdes, boîte de 12", fabriquant: "CHURCH & DWIGHT", laboratoire: "CHURCH & DWIGHT" },
  { codeProduit: "48616", nomCommercial: "HEMORRHOIDAL OINTMENT PREPARATION H TUBE(25G) PFIZER", dci: "EXTRAIT DE LEVURE DE BIERE + HUILE DE FOIE DE REQUIN", presentation: "pommade protectrice pour muqueuse anale, tube de 25g", fabriquant: "PFIZER", laboratoire: "PFIZER CONSUMER" },
  { codeProduit: "48617", nomCommercial: "CORVASAL 2MG CP SEC BTE(30) SANOFI", dci: "MOLSIDOMINE", presentation: "comprimé sécable vasodilatateur antiangoreux donneur de NO 2mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48618", nomCommercial: "CORVASAL 4MG CP SEC BTE(30) SANOFI", dci: "MOLSIDOMINE", presentation: "comprimé sécable 4mg, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48619", nomCommercial: "NITRIDERM TTS 5 (5MG/24H) DISPOSITIF TRANSDERMIQUE BTE(30) NOVARTIS", dci: "NITROGLYCERINE (TRINITRINE)", presentation: "patch transdermique préventif des crises d'angor 5mg/24h, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48620", nomCommercial: "NITRIDERM TTS 10 (10MG/24H) DISPOSITIF TRANSDERMIQUE BTE(30) NOVARTIS", dci: "NITROGLYCERINE (TRINITRINE)", presentation: "patch transdermique 10mg/24h, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48621", nomCommercial: "DISCOTRINE 5MG/24H DISPOSITIF TRANSDERMIQUE BTE(30) SANOFI", dci: "NITROGLYCERINE", presentation: "dispositif transdermique trinitrine, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48622", nomCommercial: "DISCOTRINE 10MG/24H DISPOSITIF TRANSDERMIQUE BTE(30) SANOFI", dci: "NITROGLYCERINE", presentation: "dispositif transdermique 10mg/24h, boîte de 30", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48623", nomCommercial: "NATISPRAY 0.30MG/DOSE SOL P/PULV BUCCALE FL(300 DOSES) PROSTRAKAN", dci: "TRINITRINE", presentation: "spray sublingual d'urgence pour crise d'angine de poitrine, flacon de 300 doses", fabriquant: "PROSTRAKAN", laboratoire: "KYOWA KIRIN" },
  { codeProduit: "48624", nomCommercial: "NATISPRAY 0.15MG/DOSE SOL P/PULV BUCCALE FL(300 DOSES) PROSTRAKAN", dci: "TRINITRINE", presentation: "spray sublingual faible dose, flacon de 300 doses", fabriquant: "PROSTRAKAN", laboratoire: "KYOWA KIRIN" },
  { codeProduit: "48625", nomCommercial: "RISORDAN 5MG CP SEC BTE(60) SANOFI", dci: "ISOSORBIDE DINITRATE", presentation: "comprimé sécable dérivé nitré traitement de l'angor et OAP 5mg, boîte de 60", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48626", nomCommercial: "RISORDAN 20MG CP BTE(60) SANOFI", dci: "ISOSORBIDE DINITRATE", presentation: "comprimé 20mg, boîte de 60", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48627", nomCommercial: "MONICOR 20MG GELULE BTE(60) PIERRE FABRE", dci: "ISOSORBIDE MONONITRATE", presentation: "gélule vasodilatateur coronaire 20mg, boîte de 60", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48628", nomCommercial: "MONICOR LP 40MG GELULE LP BTE(30) PIERRE FABRE", dci: "ISOSORBIDE MONONITRATE", presentation: "gélule à libération prolongée 40mg, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48629", nomCommercial: "MONICOR LP 60MG GELULE LP BTE(30) PIERRE FABRE", dci: "ISOSORBIDE MONONITRATE", presentation: "gélule à libération prolongée 60mg, boîte de 30", fabriquant: "PIERRE FABRE MEDICAMENT", laboratoire: "PIERRE FABRE" },
  { codeProduit: "48630", nomCommercial: "ADATE 10MG GELULE BTE(30) DENK", dci: "NIFEDIPINE", presentation: "gélule inhibiteur calcique dihydropyridine 10mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48631", nomCommercial: "ADATE RETARD 20MG CP BTE(30) DENK", dci: "NIFEDIPINE", presentation: "comprimé à libération prolongée 20mg, boîte de 30", fabriquant: "DENK PHARMA", laboratoire: "DENK PHARMA GERMANY" },
  { codeProduit: "48632", nomCommercial: "LOXEN 20MG CP SEC BTE(30) CHIESI", dci: "NICARDIPINE HYDROCHLORIDE", presentation: "comprimé sécable inhibiteur calcique vasculaire antihypertenseur 20mg, boîte de 30", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48633", nomCommercial: "LOXEN LP 50MG GELULE LP BTE(60) CHIESI", dci: "NICARDIPINE HYDROCHLORIDE", presentation: "gélule à libération prolongée 50mg, boîte de 60", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48634", nomCommercial: "LOXEN 10MG/10ML SOL INJ IV AMP BTE(5) CHIESI", dci: "NICARDIPINE HYDROCHLORIDE", presentation: "solution injectable IV pour poussées hypertensives sévères, boîte de 5 ampoules", fabriquant: "CHIESI", laboratoire: "LABORATOIRES CHIESI" },
  { codeProduit: "48635", nomCommercial: "ICATIBANT SANOFI 30MG SOL INJ EN SERINGUE PRE REMPLIE SANOFI", dci: "ICATIBANT ACETATE", presentation: "solution injectable SC crise d'angio-œdème héréditaire, seringue préremplie", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48636", nomCommercial: "FIRAZYR 30MG SOL INJ SC SERINGUE PRE REMPLIE TAKEDA", dci: "ICATIBANT ACETATE", presentation: "solution injectable en seringue préremplie 3ml, boîte de 1", fabriquant: "TAKEDA", laboratoire: "TAKEDA FRANCE" },
  { codeProduit: "48637", nomCommercial: "C1 INHIBITEUR HUMAIN BERINERT 500UI PDR P/SOL INJ IV CSL BEHRING", dci: "INHIBITEUR DE LA C1 ESTERASE HUMAINE", presentation: "poudre et solvant pour perfusion IV angio-œdème héréditaire, flacon 500UI", fabriquant: "CSL BEHRING", laboratoire: "CSL BEHRING" },
  { codeProduit: "48638", nomCommercial: "MINIRIN 0.1MG CP SEC BTE(30) FERRING", dci: "DESMOPRESSINE ACETATE", presentation: "comprimé sécable analogue de la vasopressine pour énurésie et diabète insipide, boîte de 30", fabriquant: "FERRING PHARMA", laboratoire: "FERRING" },
  { codeProduit: "48639", nomCommercial: "MINIRIN 0.2MG CP SEC BTE(30) FERRING", dci: "DESMOPRESSINE ACETATE", presentation: "comprimé sécable 0.2mg, boîte de 30", fabriquant: "FERRING PHARMA", laboratoire: "FERRING" },
  { codeProduit: "48640", nomCommercial: "MINIRIN MELT 60MCG LYOPHILISAT ORAL BTE(30) FERRING", dci: "DESMOPRESSINE ACETATE", presentation: "lyophilisat oral à fondre sous la langue sans eau 60mcg, boîte de 30", fabriquant: "FERRING PHARMA", laboratoire: "FERRING" },
  { codeProduit: "48641", nomCommercial: "MINIRIN MELT 120MCG LYOPHILISAT ORAL BTE(30) FERRING", dci: "DESMOPRESSINE ACETATE", presentation: "lyophilisat oral 120mcg, boîte de 30", fabriquant: "FERRING PHARMA", laboratoire: "FERRING" },
  { codeProduit: "48642", nomCommercial: "MINIRIN MELT 240MCG LYOPHILISAT ORAL BTE(30) FERRING", dci: "DESMOPRESSINE ACETATE", presentation: "lyophilisat oral 240mcg, boîte de 30", fabriquant: "FERRING PHARMA", laboratoire: "FERRING" },
  { codeProduit: "48643", nomCommercial: "OCTREOTIDE SANOFI 0.1MG/1ML SOL INJ AMP BTE(5) SANOFI", dci: "OCTREOTIDE ACETATE", presentation: "solution injectable SC/IV analogue de la somatostatine hémorragies digestives, boîte de 5", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48644", nomCommercial: "SANDOSTATINE 0.1MG/1ML SOL INJ SC/IV AMP BTE(5) NOVARTIS", dci: "OCTREOTIDE ACETATE", presentation: "solution injectable princeps acromégalie et tumeurs neuroendocrines, boîte de 5 ampoules", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48645", nomCommercial: "SANDOSTATINE LAR 20MG PDR P/SUSP INJ IM FL BTE(1) NOVARTIS", dci: "OCTREOTIDE ACETATE MICROSPHERES", presentation: "poudre et solvant pour suspension injectable IM mensuelle, flacon 20mg", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48646", nomCommercial: "SANDOSTATINE LAR 30MG PDR P/SUSP INJ IM FL BTE(1) NOVARTIS", dci: "OCTREOTIDE ACETATE MICROSPHERES", presentation: "poudre et solvant pour injection mensuelle 30mg, flacon de 1", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48647", nomCommercial: "SOMATULINE AUTOGEL 60MG SOL INJ SC SERINGUE PRE REMPLIE IPSEN", dci: "LANREOTIDE ACETATE", presentation: "solution injectable SC profonde à libération prolongée mensuelle 60mg, seringue préremplie", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48648", nomCommercial: "SOMATULINE AUTOGEL 90MG SOL INJ SC SERINGUE PRE REMPLIE IPSEN", dci: "LANREOTIDE ACETATE", presentation: "solution injectable SC 90mg, seringue préremplie", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48649", nomCommercial: "SOMATULINE AUTOGEL 120MG SOL INJ SC SERINGUE PRE REMPLIE IPSEN", dci: "LANREOTIDE ACETATE", presentation: "solution injectable SC 120mg, seringue préremplie", fabriquant: "IPSEN PHARMA", laboratoire: "LABORATOIRES IPSEN" },
  { codeProduit: "48650", nomCommercial: "PEGASYS 135MCG SOL INJ EN SERINGUE PRE REMPLIE BTE(1) ROCHE", dci: "PEGINTERFERON ALFA-2A", presentation: "solution injectable SC pégylée hépatite B et C chronique, seringue préremplie", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },

  // -------------------------------------------------------------
  // EXTENSION PHARMATHEQUE MADAGASCAR BATCH 35 (48651 - 48795) : DERNIERE SERIE FINALE (OBJECTIF DE 3000 PRODUITS PARFAITEMENT ATTEINT)
  // -------------------------------------------------------------
  { codeProduit: "48651", nomCommercial: "PEGASYS 180MCG SOL INJ EN SERINGUE PRE REMPLIE BTE(1) ROCHE", dci: "PEGINTERFERON ALFA-2A", presentation: "solution injectable SC pégylée 180mcg, seringue préremplie", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48652", nomCommercial: "COPEGUS 200MG CP PELL BTE(168) ROCHE", dci: "RIBAVIRINE", presentation: "comprimé pelliculé antiviral en association avec peginterféron, boîte de 168", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48653", nomCommercial: "BARACLUDE 0.5MG CP PELL BTE(30) BRISTOL-MYERS SQUIBB", dci: "ENTECAVIR MONOHYDRATE", presentation: "comprimé pelliculé antiviral inhibiteur nucléosidique hépatite B chronique, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48654", nomCommercial: "BARACLUDE 1MG CP PELL BTE(30) BRISTOL-MYERS SQUIBB", dci: "ENTECAVIR MONOHYDRATE", presentation: "comprimé pelliculé 1mg pour maladie hépatique décompensée, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48655", nomCommercial: "VIREAD 245MG CP PELL BTE(30) GILEAD", dci: "TENOFOVIR DISOPROXIL FUMARATE", presentation: "comprimé pelliculé antiviral hépatite B et VIH 245mg, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48656", nomCommercial: "SOVALDI 400MG CP PELL BTE(28) GILEAD", dci: "SOFOSBUVIR", presentation: "comprimé pelliculé antiviral action directe inhibiteur NS5B hépatite C, boîte de 28", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48657", nomCommercial: "HARVONI 90MG/400MG CP PELL BTE(28) GILEAD", dci: "LEDIPASVIR 90MG + SOFOSBUVIR 400MG", presentation: "comprimé pelliculé association antivirale guérison hépatite C, boîte de 28", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48658", nomCommercial: "EPCLUSA 400MG/100MG CP PELL BTE(28) GILEAD", dci: "SOFOSBUVIR 400MG + VELPATASVIR 100MG", presentation: "comprimé pelliculé traitement pangenotypique hépatite C, boîte de 28", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48659", nomCommercial: "VOSEVI 400MG/100MG/100MG CP PELL BTE(28) GILEAD", dci: "SOFOSBUVIR 400MG + VELPATASVIR 100MG + VOXILAPREVIR 100MG", presentation: "comprimé pelliculé trithérapie antivirale hépatite C, boîte de 28", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48660", nomCommercial: "MAVIRET 100MG/40MG CP PELL BTE(84) ABBVIE", dci: "GLECAPREVIR 100MG + PIBRENTASVIR 40MG", presentation: "comprimé pelliculé pangenotypique courte durée hépatite C, boîte de 84", fabriquant: "ABBVIE", laboratoire: "ABBVIE FRANCE" },
  { codeProduit: "48661", nomCommercial: "TRIUMEQ 50MG/600MG/300MG CP PELL BTE(30) ViiV HEALTHCARE", dci: "DOLUTEGRAVIR 50MG + ABACAVIR 600MG + LAMIVUDINE 300MG", presentation: "comprimé pelliculé trithérapie anti-VIH en un seul comprimé quotidien, boîte de 30", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48662", nomCommercial: "BIKTARVY 50MG/200MG/25MG CP PELL BTE(30) GILEAD", dci: "BIC TEGRAVIR 50MG + EMTRICITABINE 200MG + TENOFOVIR ALAFENAMIDE 25MG", presentation: "comprimé pelliculé trithérapie anti-VIH majeure, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48663", nomCommercial: "GENVOYA 150MG/150MG/200MG/10MG CP PELL BTE(30) GILEAD", dci: "ELVITEGRAVIR + COBICISTAT + EMTRICITABINE + TENOFOVIR ALAFENAMIDE", presentation: "comprimé pelliculé quadritérapie anti-VIH, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48664", nomCommercial: "STRIBILD 150MG/150MG/200MG/245MG CP PELL BTE(30) GILEAD", dci: "ELVITEGRAVIR + COBICISTAT + EMTRICITABINE + TENOFOVIR DISOPROXIL", presentation: "comprimé pelliculé quadritérapie anti-VIH, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48665", nomCommercial: "TRUVADA 200MG/245MG CP PELL BTE(30) GILEAD", dci: "EMTRICITABINE 200MG + TENOFOVIR DISOPROXIL 245MG", presentation: "comprimé pelliculé bithérapie anti-VIH et PrEP préventif, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48666", nomCommercial: "DESCOVY 200MG/25MG CP PELL BTE(30) GILEAD", dci: "EMTRICITABINE 200MG + TENOFOVIR ALAFENAMIDE 25MG", presentation: "comprimé pelliculé bithérapie antivirale de nouvelle génération, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48667", nomCommercial: "JULUCA 50MG/25MG CP PELL BTE(30) ViiV HEALTHCARE", dci: "DOLUTEGRAVIR 50MG + RILPIVIRINE 25MG", presentation: "comprimé pelliculé bithérapie de simplification anti-VIH, boîte de 30", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48668", nomCommercial: "DOVATO 50MG/300MG CP PELL BTE(30) ViiV HEALTHCARE", dci: "DOLUTEGRAVIR 50MG + LAMIVUDINE 300MG", presentation: "comprimé pelliculé bithérapie anti-VIH complète une fois par jour, boîte de 30", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48669", nomCommercial: "TIVICAY 50MG CP PELL BTE(30) ViiV HEALTHCARE", dci: "DOLUTEGRAVIR", presentation: "comprimé pelliculé inhibiteur d'intégrase anti-VIH 50mg, boîte de 30", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48670", nomCommercial: "ISENTRESS 400MG CP PELL BTE(60) MSD", dci: "RALTEGRAVIR POTASSIUM", presentation: "comprimé pelliculé inhibiteur de l'intégrase 400mg, boîte de 60", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48671", nomCommercial: "ISENTRESS 600MG CP PELL BTE(60) MSD", dci: "RALTEGRAVIR POTASSIUM", presentation: "comprimé pelliculé prise unique quotidienne 600mg, boîte de 60", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48672", nomCommercial: "PREZISTA 600MG CP PELL BTE(60) JANSSEN", dci: "DARUNAVIR ETHANOLATE", presentation: "comprimé pelliculé inhibiteur de protéase anti-VIH 600mg, boîte de 60", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "48673", nomCommercial: "PREZISTA 800MG CP PELL BTE(30) JANSSEN", dci: "DARUNAVIR ETHANOLATE", presentation: "comprimé pelliculé 800mg, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "48674", nomCommercial: "REZOLSTA 800MG/150MG CP PELL BTE(30) JANSSEN", dci: "DARUNAVIR 800MG + COBICISTAT 150MG", presentation: "comprimé pelliculé association inhibiteur de protéase + booster, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "48675", nomCommercial: "SYMTUZA 800MG/150MG/200MG/10MG CP PELL BTE(30) JANSSEN", dci: "DARUNAVIR + COBICISTAT + EMTRICITABINE + TENOFOVIR ALAFENAMIDE", presentation: "comprimé pelliculé quadritérapie à base de darunavir, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "48676", nomCommercial: "KALETRA 200MG/50MG CP PELL BTE(120) ABBVIE", dci: "LOPINAVIR 200MG + RITONAVIR 50MG", presentation: "comprimé pelliculé association inhibiteurs de protéase anti-VIH, boîte de 120", fabriquant: "ABBVIE", laboratoire: "ABBVIE FRANCE" },
  { codeProduit: "48677", nomCommercial: "NORVIR 100MG CP PELL BTE(30) ABBVIE", dci: "RITONAVIR", presentation: "comprimé pelliculé booster pharmacocinétique d'anti-protéase, boîte de 30", fabriquant: "ABBVIE", laboratoire: "ABBVIE FRANCE" },
  { codeProduit: "48678", nomCommercial: "TYBOST 150MG CP PELL BTE(30) GILEAD", dci: "COBICISTAT", presentation: "comprimé pelliculé rehausseur pharmacocinétique d'antiretroviraux, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48679", nomCommercial: "COMBIVIR 150MG/300MG CP PELL BTE(60) ViiV HEALTHCARE", dci: "LAMIVUDINE 150MG + ZIDOVUDINE 300MG", presentation: "comprimé pelliculé association d'INNTI historique, boîte de 60", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48680", nomCommercial: "EPIVIR 150MG CP PELL BTE(60) ViiV HEALTHCARE", dci: "LAMIVUDINE", presentation: "comprimé pelliculé antiretroviral INNTI 150mg, boîte de 60", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48681", nomCommercial: "EPIVIR 300MG CP PELL BTE(30) ViiV HEALTHCARE", dci: "LAMIVUDINE", presentation: "comprimé pelliculé 300mg, boîte de 30", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48682", nomCommercial: "EPIVIR 10MG/ML SOL BUV FL(240ML) ViiV HEALTHCARE", dci: "LAMIVUDINE", presentation: "solution buvable pédiatrique anti-VIH, flacon de 240ml", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48683", nomCommercial: "RETROVIR 100MG GELULE BTE(100) ViiV HEALTHCARE", dci: "ZIDOVUDINE (AZT)", presentation: "gélule antiretroviral nucléosidique princeps 100mg, boîte de 100", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48684", nomCommercial: "RETROVIR 250MG GELULE BTE(40) ViiV HEALTHCARE", dci: "ZIDOVUDINE (AZT)", presentation: "gélule 250mg, boîte de 40", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48685", nomCommercial: "RETROVIR 10MG/ML SOL BUV FL(200ML) ViiV HEALTHCARE", dci: "ZIDOVUDINE (AZT)", presentation: "solution buvable pédiatrique et prévention de la transmission mère-enfant, flacon 200ml", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48686", nomCommercial: "RETROVIR 200MG/20ML SOL P/PERF IV AMP BTE(5) ViiV HEALTHCARE", dci: "ZIDOVUDINE", presentation: "solution pour perfusion IV travail et accouchement, boîte de 5 ampoules", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48687", nomCommercial: "ZIAGEN 300MG CP PELL BTE(60) ViiV HEALTHCARE", dci: "ABACAVIR SULFATE", presentation: "comprimé pelliculé antiretroviral INNTI 300mg, boîte de 60", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48688", nomCommercial: "KIVEXA 600MG/300MG CP PELL BTE(30) ViiV HEALTHCARE", dci: "ABACAVIR 600MG + LAMIVUDINE 300MG", presentation: "comprimé pelliculé association fixe d'INNTI, boîte de 30", fabriquant: "ViiV HEALTHCARE", laboratoire: "ViiV HEALTHCARE FRANCE" },
  { codeProduit: "48689", nomCommercial: "EDURANT 25MG CP PELL BTE(30) JANSSEN", dci: "RILPIVIRINE CHLORHYDRATE", presentation: "comprimé pelliculé antiretroviral INNTI de 2ème génération, boîte de 30", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "48690", nomCommercial: "INTELENCE 200MG CP BTE(60) JANSSEN", dci: "ETRAVIRINE", presentation: "comprimé antiretroviral INNTI pour souches résistantes 200mg, boîte de 60", fabriquant: "JANSSEN-CILAG", laboratoire: "JANSSEN" },
  { codeProduit: "48691", nomCommercial: "SUSTIVA 600MG CP PELL BTE(30) BRISTOL-MYERS SQUIBB", dci: "EFAVIRENZ", presentation: "comprimé pelliculé antiretroviral INNTI de référence 600mg, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48692", nomCommercial: "ATRIPLA 600MG/200MG/245MG CP PELL BTE(30) GILEAD / BMS", dci: "EFAVIRENZ 600MG + EMTRICITABINE 200MG + TENOFOVIR DISOPROXIL 245MG", presentation: "comprimé pelliculé trithérapie classique en prise unique, boîte de 30", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD / BMS" },
  { codeProduit: "48693", nomCommercial: "VIRAMUNE 200MG CP BTE(60) BOEHRINGER INGELHEIM", dci: "NEVIRAPINE", presentation: "comprimé antiretroviral INNTI historique 200mg, boîte de 60", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "48694", nomCommercial: "VIRAMUNE LP 400MG CP LP BTE(30) BOEHRINGER INGELHEIM", dci: "NEVIRAPINE", presentation: "comprimé à libération prolongée 400mg, boîte de 30", fabriquant: "BOEHRINGER INGELHEIM", laboratoire: "BOEHRINGER INGELHEIM" },
  { codeProduit: "48695", nomCommercial: "VALCYTE 450MG CP PELL BTE(60) ROCHE", dci: "VALGANCICLOVIR HYDROCHLORIDE", presentation: "comprimé pelliculé pro-drogue du ganciclovir pour retinite à CMV, boîte de 60", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48696", nomCommercial: "CYMEVAN 500MG PDR P/PREP INJ IV FL BTE(5) ROCHE", dci: "GANCICLOVIR SODIQUE", presentation: "poudre pour solution injectable IV infections à cytomégalovirus graves, boîte de 5", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48697", nomCommercial: "FOSCAVIR 24MG/ML SOL P/PERF IV FL(250ML) CLINIGEN", dci: "FOSCARNET SODIQUE", presentation: "solution pour perfusion IV antivirale CMV et HSV résistant à l'aciclovir, flacon 250ml", fabriquant: "CLINIGEN", laboratoire: "CLINIGEN PHARMA" },
  { codeProduit: "48698", nomCommercial: "CRESEMBA 200MG GELULE BTE(14) BASILEA / PFIZER", dci: "ISAVUCONAZOLE", presentation: "gélule antifongique triazolé à large spectre pour aspergillose et mucormycose, boîte de 14", fabriquant: "BASILEA", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48699", nomCommercial: "CRESEMBA 200MG PDR P/CONC P/SOL PERF IV FL BTE(1) PFIZER", dci: "ISAVUCONAZOLE", presentation: "poudre pour solution pour perfusion IV 200mg, flacon de 1", fabriquant: "BASILEA", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48700", nomCommercial: "VFEND 50MG CP PELL BTE(56) PFIZER", dci: "VORICONAZOLE", presentation: "comprimé pelliculé antifongique majeur pour aspergillose invasive 50mg, boîte de 56", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48701", nomCommercial: "VFEND 200MG CP PELL BTE(30) PFIZER", dci: "VORICONAZOLE", presentation: "comprimé pelliculé 200mg, boîte de 30", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48702", nomCommercial: "VFEND 200MG PDR P/SOL PERF IV FL BTE(1) PFIZER", dci: "VORICONAZOLE", presentation: "poudre pour solution pour perfusion IV 200mg, flacon de 1", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48703", nomCommercial: "NOXAFIL 100MG CP GASTRO-RESISTANT BTE(24) MSD", dci: "POSACONAZOLE", presentation: "comprimé gastro-résistant antifongique triazolé prophylaxie des mycoses, boîte de 24", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48704", nomCommercial: "NOXAFIL 40MG/ML SUSPENSION BUVABLE FL(105ML) MSD", dci: "POSACONAZOLE", presentation: "suspension buvable antifongique avec cuillère doseuse, flacon de 105ml", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48705", nomCommercial: "CANCIDAS 50MG PDR P/CONC P/SOL PERF IV FL BTE(1) MSD", dci: "CASPOFUNGIN ACETATE", presentation: "poudre pour solution pour perfusion IV antifongique échinocandine 50mg, flacon de 1", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48706", nomCommercial: "CANCIDAS 70MG PDR P/CONC P/SOL PERF IV FL BTE(1) MSD", dci: "CASPOFUNGIN ACETATE", presentation: "poudre pour perfusion dose de charge 70mg, flacon de 1", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48707", nomCommercial: "MYCAMINE 50MG PDR P/SOL PERF IV FL BTE(1) ASTELLAS", dci: "MICAFUNGIN SODIQUE", presentation: "poudre pour solution pour perfusion IV échinocandine candidoses invasives 50mg, flacon de 1", fabriquant: "ASTELLAS PHARMA", laboratoire: "ASTELLAS" },
  { codeProduit: "48708", nomCommercial: "MYCAMINE 100MG PDR P/SOL PERF IV FL BTE(1) ASTELLAS", dci: "MICAFUNGIN SODIQUE", presentation: "poudre pour perfusion 100mg, flacon de 1", fabriquant: "ASTELLAS PHARMA", laboratoire: "ASTELLAS" },
  { codeProduit: "48709", nomCommercial: "ECALTA 100MG PDR P/CONC P/SOL PERF IV FL BTE(1) PFIZER", dci: "ANIDULAFUNGIN", presentation: "poudre pour solution pour perfusion IV échinocandine, flacon de 100mg", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48710", nomCommercial: "AMBISOME 50MG PDR P/PREP INJ IV FL BTE(10) GILEAD", dci: "AMPHOTERICINE B LIPOSOMALE", presentation: "poudre pour suspension pour perfusion IV antifongique fongicide liposomal, boîte de 10", fabriquant: "GILEAD SCIENCES", laboratoire: "GILEAD SCIENCES FRANCE" },
  { codeProduit: "48711", nomCommercial: "FUNGIZONE 50MG PDR P/PREP INJ IV FL BTE(1) BRISTOL-MYERS SQUIBB", dci: "AMPHOTERICINE B", presentation: "poudre pour suspension injectable IV amphotéricine B classique, flacon de 50mg", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48712", nomCommercial: "FUNGIZONE 10% SUSPENSION BUVABLE FL(40ML) BRISTOL-MYERS SQUIBB", dci: "AMPHOTERICINE B", presentation: "suspension buvable antifongique digestive et buccale, flacon de 40ml", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48713", nomCommercial: "ANCOTIL 500MG CP BTE(100) MEDA / VIATRIS", dci: "FLUCYTOSINE (5-FC)", presentation: "comprimé antifongique pyrimidique pour cryptococcose et candidose, boîte de 100", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "48714", nomCommercial: "ANCOTIL 2.5G/250ML SOL P/PERF IV FL(250ML) VIATRIS", dci: "FLUCYTOSINE", presentation: "solution pour perfusion IV antifongique systémique, flacon de 250ml", fabriquant: "MEDA PHARMA", laboratoire: "VIATRIS" },
  { codeProduit: "48715", nomCommercial: "CUBICIN 350MG PDR P/SOL INJ/PERF IV FL BTE(1) MSD", dci: "DAPTOMYCINE", presentation: "poudre pour solution injectable IV lipopeptide bactériocide S. aureus, flacon 350mg", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48716", nomCommercial: "CUBICIN 500MG PDR P/SOL INJ/PERF IV FL BTE(1) MSD", dci: "DAPTOMYCINE", presentation: "poudre pour solution injectable IV 500mg, flacon de 1", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48717", nomCommercial: "ZYVOXID 600MG CP PELL BTE(10) PFIZER", dci: "LINEZOLIDE", presentation: "comprimé pelliculé oxazolidinone pour germes Gram+ très résistants (SARM, ERV), boîte de 10", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48718", nomCommercial: "ZYVOXID 2MG/ML SOL P/PERF IV POCHE(300ML) BTE(10) PFIZER", dci: "LINEZOLIDE", presentation: "solution pour perfusion IV prête à l'emploi 600mg/300ml, boîte de 10 pochettes", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48719", nomCommercial: "ZYVOXID 100MG/5ML GRANULES P/SUSP BUV FL(150ML) PFIZER", dci: "LINEZOLIDE", presentation: "granulés pour suspension buvable pédiatrique et adulte, flacon de 150ml", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48720", nomCommercial: "SIVEXTRO 200MG CP PELL BTE(6) MSD", dci: "TEDIZOLIDE PHOSPHATE", presentation: "comprimé pelliculé oxazolidinone de 2ème génération prise unique, boîte de 6", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48721", nomCommercial: "SIVEXTRO 200MG PDR P/CONC P/SOL PERF IV FL BTE(6) MSD", dci: "TEDIZOLIDE PHOSPHATE", presentation: "poudre pour solution pour perfusion IV 200mg, boîte de 6 flacons", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48722", nomCommercial: "TEFLARO 600MG PDR P/CONC P/SOL PERF IV FL BTE(10) ASTRAZENECA", dci: "CEFTAROLINE FOSAMIL", presentation: "poudre pour solution pour perfusion IV céphalosporine de 5ème génération anti-SARM, boîte de 10", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48723", nomCommercial: "ZAVICEFTA 2G/0.5G PDR P/CONC P/SOL PERF IV FL BTE(10) PFIZER", dci: "CEFTAZIDIME 2G + AVIBACTAM 0.5G", presentation: "poudre pour perfusion association céphalosporine + inhibiteur de bêta-lactamase BMR, boîte de 10", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48724", nomCommercial: "ZERBAXA 1G/0.5G PDR P/CONC P/SOL PERF IV FL BTE(10) MSD", dci: "CEFTOLOZANE 1G + TAZOBACTAM 0.5G", presentation: "poudre pour perfusion céphalosporine anti-pyocyanique majeure, boîte de 10 flacons", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48725", nomCommercial: "VABOREM 1G/1G PDR P/CONC P/SOL PERF IV FL BTE(10) MENARINI", dci: "MEROPENEM 1G + VABORBACTAM 1G", presentation: "poudre pour perfusion carba-pénème + inhibiteur de carbapénémase, boîte de 10", fabriquant: "MENARINI", laboratoire: "MENARINI FRANCE" },
  { codeProduit: "48726", nomCommercial: "RECARBRIO 1.25G PDR P/CONC P/SOL PERF IV FL BTE(10) MSD", dci: "IMIPENEM 500MG + CILASTATINE 500MG + RELEBACTAM 250MG", presentation: "poudre pour perfusion carbapénème renforcé pour entérobactéries BMR, boîte de 10", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48727", nomCommercial: "COLIMYCINE 1 000 000UI PDR P/SOL INJ/PERF IV OU INHAL FL BTE(10) SANITHERA / SANOFI", dci: "COLISTIMETHATE SODIQUE (COLISTINE)", presentation: "poudre pour solution injectable IV ou nébulisation polymyxine d'urgence BMR, boîte de 10", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48728", nomCommercial: "FOSFOCINE 4G PDR P/SOL PERF IV FL BTE(1) EUSA PHARMA", dci: "FOSFOMYCINE DISODIQUE", presentation: "poudre pour perfusion IV fosfomycine forte dose pour infections sévères, flacon 4g", fabriquant: "EUSA PHARMA", laboratoire: "EUSA PHARMA" },
  { codeProduit: "48729", nomCommercial: "TARGOCID 200MG PDR ET SOL P/SOL INJ IV/IM FL BTE(1) SANOFI", dci: "TEICOPLANINE", presentation: "poudre et solvant pour solution injectable IV/IM glycopeptide 200mg, flacon de 1", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48730", nomCommercial: "TARGOCID 400MG PDR ET SOL P/SOL INJ IV/IM FL BTE(1) SANOFI", dci: "TEICOPLANINE", presentation: "poudre et solvant injectable glycopeptide 400mg, flacon de 1", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48731", nomCommercial: "VANCOMYCINE SANOFI 500MG PDR P/SOL PERF IV FL BTE(1) SANOFI", dci: "VANCOMYCINE CHLORHYDRATE", presentation: "poudre pour solution pour perfusion IV glycopeptide staphylococcies graves, flacon 500mg", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48732", nomCommercial: "VANCOMYCINE SANOFI 1G PDR P/SOL PERF IV FL BTE(1) SANOFI", dci: "VANCOMYCINE CHLORHYDRATE", presentation: "poudre pour perfusion IV glycopeptide 1g, flacon de 1", fabriquant: "SANOFI WINTHROP", laboratoire: "SANOFI-AVENTIS" },
  { codeProduit: "48733", nomCommercial: "TIENAM 500MG/500MG PDR P/SOL PERF IV FL BTE(1) MSD", dci: "IMIPENEM 500MG + CILASTATINE 500MG", presentation: "poudre pour solution pour perfusion IV carbapénème princeps, flacon de 1", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48734", nomCommercial: "MERONEM 500MG PDR P/SOL INJ/PERF IV FL BTE(10) PFIZER", dci: "MEROPENEM TRIHYDRATE", presentation: "poudre pour solution injectable ou perfusion IV carbapénème 500mg, boîte de 10", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48735", nomCommercial: "MERONEM 1G PDR P/SOL INJ/PERF IV FL BTE(10) PFIZER", dci: "MEROPENEM TRIHYDRATE", presentation: "poudre pour solution pour perfusion IV 1g, boîte de 10 flacons", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48736", nomCommercial: "INVANZ 1G PDR P/CONC P/SOL PERF IV FL BTE(1) MSD", dci: "ERTAPENEM SODIQUE", presentation: "poudre pour solution pour perfusion IV carbapénème une seule prise par jour 1g, flacon de 1", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48737", nomCommercial: "TAZOCILLINE 2G/0.25G PDR P/SOL INJ/PERF IV FL BTE(1) PFIZER", dci: "PIPERACILLINE 2G + TAZOBACTAM 250MG", presentation: "poudre pour solution injectable IV urénidopénicilline + inhibiteur, flacon de 1", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48738", nomCommercial: "TAZOCILLINE 4G/0.5G PDR P/SOL INJ/PERF IV FL BTE(1) PFIZER", dci: "PIPERACILLINE 4G + TAZOBACTAM 500MG", presentation: "poudre pour perfusion IV forte dose 4g/0.5g, flacon de 1", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48739", nomCommercial: "TARGRETIN 75MG CAPSULE MOLLE BTE(100) EISAI", dci: "BEXAROTENE", presentation: "capsule molle antinéoplasique rétinoïde pour lymphomes cutanés T, boîte de 100", fabriquant: "EISAI", laboratoire: "EISAI SAS" },
  { codeProduit: "48740", nomCommercial: "GLIVEC 100MG CP PELL BTE(60) NOVARTIS", dci: "IMATINIB MESILATE", presentation: "comprimé pelliculé inhibiteur de tyrosine kinase pour leucémie myéloïde chronique, boîte de 60", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48741", nomCommercial: "GLIVEC 400MG CP PELL BTE(30) NOVARTIS", dci: "IMATINIB MESILATE", presentation: "comprimé pelliculé 400mg, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48742", nomCommercial: "TASIGNA 150MG GELULE BTE(112) NOVARTIS", dci: "NILOTINIB", presentation: "gélule inhibiteur ITK de 2ème génération leucémie myéloïde chronique, boîte de 112", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48743", nomCommercial: "TASIGNA 200MG GELULE BTE(112) NOVARTIS", dci: "NILOTINIB", presentation: "gélule 200mg, boîte de 112", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48744", nomCommercial: "SPRYCEL 50MG CP PELL BTE(60) BRISTOL-MYERS SQUIBB", dci: "DASATINIB", presentation: "comprimé pelliculé inhibiteur tyrosine kinase BCR-ABL et SRC 50mg, boîte de 60", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48745", nomCommercial: "SPRYCEL 70MG CP PELL BTE(60) BRISTOL-MYERS SQUIBB", dci: "DASATINIB", presentation: "comprimé pelliculé 70mg, boîte de 60", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48746", nomCommercial: "SPRYCEL 100MG CP PELL BTE(30) BRISTOL-MYERS SQUIBB", dci: "DASATINIB", presentation: "comprimé pelliculé 100mg, boîte de 30", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48747", nomCommercial: "IRESSA 250MG CP PELL BTE(30) ASTRAZENECA", dci: "GEFITINIB", presentation: "comprimé pelliculé inhibiteur EGFR pour cancer du poumon non à petites cellules, boîte de 30", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48748", nomCommercial: "TARCEVA 100MG CP PELL BTE(30) ROCHE", dci: "ERLOTINIB HYDROCHLORIDE", presentation: "comprimé pelliculé inhibiteur EGFR 100mg, boîte de 30", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48749", nomCommercial: "TARCEVA 150MG CP PELL BTE(30) ROCHE", dci: "ERLOTINIB HYDROCHLORIDE", presentation: "comprimé pelliculé 150mg, boîte de 30", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48750", nomCommercial: "TAGRISSO 40MG CP PELL BTE(30) ASTRAZENECA", dci: "OSIMERTINIB MESYLATE", presentation: "comprimé pelliculé inhibiteur EGFR de 3ème génération T790M, boîte de 30", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48751", nomCommercial: "TAGRISSO 80MG CP PELL BTE(30) ASTRAZENECA", dci: "OSIMERTINIB MESYLATE", presentation: "comprimé pelliculé 80mg, boîte de 30", fabriquant: "ASTRAZENECA AB", laboratoire: "ASTRAZENECA" },
  { codeProduit: "48752", nomCommercial: "XALKORI 200MG GELULE BTE(60) PFIZER", dci: "CRIZOTINIB", presentation: "gélule inhibiteur ALK et ROS1 pour adénocarcinome pulmonaire, boîte de 60", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48753", nomCommercial: "XALKORI 250MG GELULE BTE(60) PFIZER", dci: "CRIZOTINIB", presentation: "gélule 250mg, boîte de 60", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48754", nomCommercial: "SUTENT 12.5MG GELULE BTE(28) PFIZER", dci: "SUNITINIB MALATE", presentation: "gélule inhibiteur multikinase anti-angiogénique cancer du rein et GIST, boîte de 28", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48755", nomCommercial: "SUTENT 25MG GELULE BTE(28) PFIZER", dci: "SUNITINIB MALATE", presentation: "gélule 25mg, boîte de 28", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48756", nomCommercial: "SUTENT 50MG GELULE BTE(28) PFIZER", dci: "SUNITINIB MALATE", presentation: "gélule 50mg, boîte de 28", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48757", nomCommercial: "NEXAVAR 200MG CP PELL BTE(112) BAYER", dci: "SORAFENIB TOSYLATE", presentation: "comprimé pelliculé inhibiteur multikinase hépatocarcinome et carcinome rénal, boîte de 112", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48758", nomCommercial: "VOTRIENT 200MG CP PELL BTE(30) NOVARTIS / GSK", dci: "PAZOPANIB HYDROCHLORIDE", presentation: "comprimé pelliculé anti-angiogénique cancer du rein et sarcome, boîte de 30", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48759", nomCommercial: "VOTRIENT 400MG CP PELL BTE(60) NOVARTIS / GSK", dci: "PAZOPANIB HYDROCHLORIDE", presentation: "comprimé pelliculé 400mg, boîte de 60", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48760", nomCommercial: "INLYTA 1MG CP PELL BTE(56) PFIZER", dci: "AXITINIB", presentation: "comprimé pelliculé inhibiteur sélectif des récepteurs VEGF 1mg, boîte de 56", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48761", nomCommercial: "INLYTA 5MG CP PELL BTE(56) PFIZER", dci: "AXITINIB", presentation: "comprimé pelliculé 5mg, boîte de 56", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48762", nomCommercial: "LENVIMA 4MG GELULE BTE(30) EISAI", dci: "LENVATINIB MESILATE", presentation: "gélule inhibiteur multikinase cancer de la thyroïde et foie 4mg, boîte de 30", fabriquant: "EISAI", laboratoire: "EISAI SAS" },
  { codeProduit: "48763", nomCommercial: "LENVIMA 10MG GELULE BTE(30) EISAI", dci: "LENVATINIB MESILATE", presentation: "gélule 10mg, boîte de 30", fabriquant: "EISAI", laboratoire: "EISAI SAS" },
  { codeProduit: "48764", nomCommercial: "STIVARGA 40MG CP PELL BTE(84) BAYER", dci: "REGORAFENIB", presentation: "comprimé pelliculé inhibiteur multikinase cancer colorectal métastatique, boîte de 84", fabriquant: "BAYER AG", laboratoire: "BAYER HEALTHCARE" },
  { codeProduit: "48765", nomCommercial: "VERZENIOS 50MG CP PELL BTE(56) LILLY", dci: "ABEMACICLIB", presentation: "comprimé pelliculé inhibiteur CDK4/6 cancer du sein RH+/HER2-, boîte de 56", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48766", nomCommercial: "VERZENIOS 100MG CP PELL BTE(56) LILLY", dci: "ABEMACICLIB", presentation: "comprimé pelliculé 100mg, boîte de 56", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48767", nomCommercial: "VERZENIOS 150MG CP PELL BTE(56) LILLY", dci: "ABEMACICLIB", presentation: "comprimé pelliculé 150mg, boîte de 56", fabriquant: "ELI LILLY", laboratoire: "LILLY FRANCE" },
  { codeProduit: "48768", nomCommercial: "IBRANCE 75MG GELULE BTE(21) PFIZER", dci: "PALBOCICLIB", presentation: "gélule inhibiteur CDK4/6 pour cancer du sein avancé 75mg, boîte de 21", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48769", nomCommercial: "IBRANCE 100MG GELULE BTE(21) PFIZER", dci: "PALBOCICLIB", presentation: "gélule 100mg, boîte de 21", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48770", nomCommercial: "IBRANCE 125MG GELULE BTE(21) PFIZER", dci: "PALBOCICLIB", presentation: "gélule 125mg, boîte de 21", fabriquant: "PFIZER", laboratoire: "PFIZER FRANCE" },
  { codeProduit: "48771", nomCommercial: "KISQALI 200MG CP PELL BTE(63) NOVARTIS", dci: "RIBOCICLIB SUCCINATE", presentation: "comprimé pelliculé inhibiteur CDK4/6 200mg, boîte de 63", fabriquant: "NOVARTIS PHARMA", laboratoire: "NOVARTIS" },
  { codeProduit: "48772", nomCommercial: "XELODA 150MG CP PELL BTE(60) ROCHE", dci: "CAPECITABINE", presentation: "comprimé pelliculé pro-drogue du 5-FU fluoropyrimidine orale 150mg, boîte de 60", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48773", nomCommercial: "XELODA 500MG CP PELL BTE(120) ROCHE", dci: "CAPECITABINE", presentation: "comprimé pelliculé 500mg, boîte de 120", fabriquant: "ROCHE", laboratoire: "LABORATOIRES ROCHE" },
  { codeProduit: "48774", nomCommercial: "TEYSUNO 15MG/4.35MG/11.8MG CAPSULE MOLLE BTE(126) NORDIC PHARMA", dci: "TEGAFUR 15MG + GIMERACIL 4.35MG + OTERACIL 11.8MG", presentation: "capsule molle fluoropyrimidine orale association triple cancer gastrique, boîte de 126", fabriquant: "NORDIC PHARMA", laboratoire: "NORDIC PHARMA" },
  { codeProduit: "48775", nomCommercial: "TEYSUNO 20MG/5.8MG/15.8MG CAPSULE MOLLE BTE(84) NORDIC PHARMA", dci: "TEGAFUR + GIMERACIL + OTERACIL", presentation: "capsule molle 20mg, boîte de 84", fabriquant: "NORDIC PHARMA", laboratoire: "NORDIC PHARMA" },
  { codeProduit: "48776", nomCommercial: "LONSURF 15MG/6.14MG CP PELL BTE(20) SERVIER / TAIHO", dci: "TRIFLURIDINE 15MG + TIPIRACIL HYDROCHLORIDE 6.14MG", presentation: "comprimé pelliculé chimiothérapie orale cancer colorectal métastatique, boîte de 20", fabriquant: "SERVIER", laboratoire: "LABORATOIRES SERVIER" },
  { codeProduit: "48777", nomCommercial: "LONSURF 20MG/8.19MG CP PELL BTE(20) SERVIER / TAIHO", dci: "TRIFLURIDINE + TIPIRACIL", presentation: "comprimé pelliculé 20mg, boîte de 20", fabriquant: "SERVIER", laboratoire: "LABORATOIRES SERVIER" },
  { codeProduit: "48778", nomCommercial: "TEMODAL 5MG GELULE BTE(5) MSD", dci: "TEMOZOLOMIDE", presentation: "gélule agent alkylant franchissant la barrière hémato-encéphalique glioblastome, boîte de 5", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48779", nomCommercial: "TEMODAL 20MG GELULE BTE(5) MSD", dci: "TEMOZOLOMIDE", presentation: "gélule 20mg, boîte de 5", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48780", nomCommercial: "TEMODAL 100MG GELULE BTE(5) MSD", dci: "TEMOZOLOMIDE", presentation: "gélule 100mg, boîte de 5", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48781", nomCommercial: "TEMODAL 140MG GELULE BTE(5) MSD", dci: "TEMOZOLOMIDE", presentation: "gélule 140mg, boîte de 5", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48782", nomCommercial: "TEMODAL 250MG GELULE BTE(5) MSD", dci: "TEMOZOLOMIDE", presentation: "gélule 250mg, boîte de 5", fabriquant: "MSD FRANCE", laboratoire: "MSD" },
  { codeProduit: "48783", nomCommercial: "ALKERAN 2MG CP PELL BTE(25) VIATRIS / GSK", dci: "MELPHALAN", presentation: "comprimé pelliculé moutarde à l'azote pour myélome multiple 2mg, boîte de 25", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "VIATRIS" },
  { codeProduit: "48784", nomCommercial: "ALKERAN 50MG/10ML PDR ET SOL P/SOL INJ/PERF IV FL BTE(1) VIATRIS", dci: "MELPHALAN", presentation: "poudre et solvant pour injection IV haute dose avant autogreffe, flacon de 1", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "VIATRIS" },
  { codeProduit: "48785", nomCommercial: "LEUKERAN 2MG CP PELL BTE(25) VIATRIS / GSK", dci: "CHLORAMBUCIL", presentation: "comprimé pelliculé agent alkylant leucémie lymphoïde chronique, boîte de 25", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "VIATRIS" },
  { codeProduit: "48786", nomCommercial: "MYLERAN 2MG CP PELL BTE(25) VIATRIS / GSK", dci: "BUSULFAN", presentation: "comprimé pelliculé alkylsulfonate de référence, boîte de 25", fabriquant: "GLAXO WELLCOME PRODUCTION", laboratoire: "VIATRIS" },
  { codeProduit: "48787", nomCommercial: "HYDREA 500MG GELULE BTE(20) BRISTOL-MYERS SQUIBB", dci: "HYDROXYCARBAMIDE (HYDROXYUREE)", presentation: "gélule antimétabolite pour syndromes myéloprolifératifs et drépanocytose, boîte de 20", fabriquant: "BRISTOL-MYERS SQUIBB", laboratoire: "BMS FRANCE" },
  { codeProduit: "48788", nomCommercial: "SIKLOS 100MG CP SEC BTE(30) ADDMEDICA", dci: "HYDROXYCARBAMIDE", presentation: "comprimé sécable pédiatrique pour prévention des crises vaso-occlusives drépanocytaires, boîte de 30", fabriquant: "ADDMEDICA", laboratoire: "ADDMEDICA" },
  { codeProduit: "48789", nomCommercial: "SIKLOS 1000MG CP SEC QUADRISECABLE BTE(30) ADDMEDICA", dci: "HYDROXYCARBAMIDE", presentation: "comprimé quadrisécable 1000mg, boîte de 30", fabriquant: "ADDMEDICA", laboratoire: "ADDMEDICA" },
  { codeProduit: "48790", nomCommercial: "VESANOID 10MG CAPSULE MOLLE BTE(100) CHEPLAPHARM / ROCHE", dci: "TRETINOINE (ACIDE TOUT-TRANS RETINOIQUE)", presentation: "capsule molle agent inducteur de différenciation leucémie promyélocytaire aiguë, boîte de 100", fabriquant: "CHEPLAPHARM", laboratoire: "CHEPLAPHARM FRANCE" },
  { codeProduit: "48791", nomCommercial: "TRISENOX 1MG/ML SOL P/PERF IV AMP BTE(10) TEVA", dci: "TRIOXYDE D'ARSENIC", presentation: "solution pour perfusion IV traitement de la LPA en rechute ou réfractaire, boîte de 10 ampoules", fabriquant: "TEVA PHARMA", laboratoire: "TEVA FRANCE" },
  { codeProduit: "48792", nomCommercial: "REVLIMID 5MG GELULE BTE(21) BMS / CELGENE", dci: "LENALIDOMIDE", presentation: "gélule immunomodulateur analogue de la thalidomide pour myélome multiple 5mg, boîte de 21", fabriquant: "CELGENE", laboratoire: "BMS FRANCE" },
  { codeProduit: "48793", nomCommercial: "REVLIMID 10MG GELULE BTE(21) BMS / CELGENE", dci: "LENALIDOMIDE", presentation: "gélule 10mg, boîte de 21", fabriquant: "CELGENE", laboratoire: "BMS FRANCE" },
  { codeProduit: "48794", nomCommercial: "REVLIMID 15MG GELULE BTE(21) BMS / CELGENE", dci: "LENALIDOMIDE", presentation: "gélule 15mg, boîte de 21", fabriquant: "CELGENE", laboratoire: "BMS FRANCE" },
  { codeProduit: "48795", nomCommercial: "REVLIMID 25MG GELULE BTE(21) BMS / CELGENE", dci: "LENALIDOMIDE", presentation: "gélule immunomodulateur dose maximale pour myélome multiple 25mg, boîte de 21", fabriquant: "CELGENE", laboratoire: "BMS FRANCE" }
];




































