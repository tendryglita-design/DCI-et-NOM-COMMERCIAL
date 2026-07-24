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
  }
];


