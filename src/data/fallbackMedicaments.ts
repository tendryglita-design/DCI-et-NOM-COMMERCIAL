export interface Medicament {
  cis: string;
  denomination: string;
  groupe_generique_id?: number;
  compositions?: {
    denomination_substance: string;
    dosage_substance?: string;
    designation_element_pharmaceutique?: string;
  }[];
  presentations?: {
    cip13: string;
    libelle: string;
    prix?: number | null;
    taux_remboursement?: number | null;
  }[];
  voies_administration?: string[];
  etat_commercialisation?: string;
}

export const FALLBACK_MEDICAMENTS: Medicament[] = [
  {
    cis: "69309629",
    denomination: "DOLIPRANE 1000 mg, gélule",
    groupe_generique_id: 1,
    compositions: [{ denomination_substance: "PARACÉTAMOL", dosage_substance: "1000 mg", designation_element_pharmaceutique: "gélule" }],
    presentations: [{ cip13: "3400935391157", libelle: "Plaquette(s) thermoformée(s) PVC-Aluminium de 8 gélule(s)", prix: 1.16, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60234100",
    denomination: "DOLIPRANE 1000 mg, comprimé",
    groupe_generique_id: 1,
    compositions: [{ denomination_substance: "PARACÉTAMOL", dosage_substance: "1000 mg", designation_element_pharmaceutique: "comprimé" }],
    presentations: [{ cip13: "3400930012347", libelle: "Boite de 8 comprimés", prix: 1.08, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "63368332",
    denomination: "DOLIPRANE 500 mg, comprimé",
    groupe_generique_id: 2,
    compositions: [{ denomination_substance: "PARACÉTAMOL", dosage_substance: "500 mg", designation_element_pharmaceutique: "comprimé" }],
    presentations: [{ cip13: "3400935391218", libelle: "Plaquette de 16 comprimés", prix: 1.05, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "64539416",
    denomination: "CLAMOXYL 1 g, comprimé dispersible",
    groupe_generique_id: 5,
    compositions: [{ denomination_substance: "AMOXICILLINE ANHYDRE", dosage_substance: "1 g", designation_element_pharmaceutique: "comprimé dispersible" }],
    presentations: [{ cip13: "3400935391348", libelle: "Boite de 14 comprimés", prix: 3.52, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "64911902",
    denomination: "NUROFEN 400 mg, comprimé enrobé",
    groupe_generique_id: 3,
    compositions: [{ denomination_substance: "IBUPROFÈNE", dosage_substance: "400 mg", designation_element_pharmaceutique: "comprimé" }],
    presentations: [{ cip13: "3400935391447", libelle: "Boite de 12 comprimés", prix: 2.90, taux_remboursement: null }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "68081368",
    denomination: "SPASFON, comprimé enrobé",
    groupe_generique_id: 6,
    compositions: [{ denomination_substance: "PHLOROGLUCINOL", dosage_substance: "80 mg", designation_element_pharmaceutique: "comprimé" }],
    presentations: [{ cip13: "3400935391553", libelle: "Boite de 30 comprimés", prix: 3.12, taux_remboursement: 30 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "63636264",
    denomination: "GAVISCON, suspension buvable en flacon",
    groupe_generique_id: 7,
    compositions: [{ denomination_substance: "ALGINATE DE SODIUM", dosage_substance: "500 mg" }, { denomination_substance: "BICARBONATE DE SODIUM", dosage_substance: "267 mg" }],
    presentations: [{ cip13: "3400935391669", libelle: "Flacon de 250 ml", prix: 2.45, taux_remboursement: 15 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "60928110",
    denomination: "VENTOLINE 100 microgrammes/dose, suspension pour inhalation en flacon pressurisé",
    groupe_generique_id: 8,
    compositions: [{ denomination_substance: "SALBUTAMOL", dosage_substance: "100 µg" }],
    presentations: [{ cip13: "3400935391775", libelle: "Flacon de 200 doses", prix: 3.75, taux_remboursement: 65 }],
    voies_administration: ["inhalée"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "61833327",
    denomination: "AERIUS 5 mg, comprimé pelliculé",
    groupe_generique_id: 9,
    compositions: [{ denomination_substance: "DESLORATADINE", dosage_substance: "5 mg" }],
    presentations: [{ cip13: "3400935391881", libelle: "Boite de 30 comprimés", prix: 3.42, taux_remboursement: 35 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "64755969",
    denomination: "KARDEGIC 75 mg, poudre pour solution buvable en sachet-dose",
    groupe_generique_id: 10,
    compositions: [{ denomination_substance: "ACÉTYLSALICYLATE DE DL-LYSINE", dosage_substance: "135 mg", designation_element_pharmaceutique: "Correspondant à de l'acide acétylsalicylique (75 mg)" }],
    presentations: [{ cip13: "3400935391997", libelle: "Boite de 30 sachets", prix: 2.10, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  },
  {
    cis: "67143532",
    denomination: "TAHOR 10 mg, comprimé pelliculé",
    groupe_generique_id: 12,
    compositions: [{ denomination_substance: "ATORVASTATINE", dosage_substance: "10 mg" }],
    presentations: [{ cip13: "3400935392000", libelle: "Boite de 28 comprimés", prix: 6.80, taux_remboursement: 65 }],
    voies_administration: ["orale"],
    etat_commercialisation: "Commercialisée"
  }
];

export function searchLocalAnsmMedicaments(query: string): Medicament[] {
  const normQuery = query.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  if (!normQuery) return FALLBACK_MEDICAMENTS;
  return FALLBACK_MEDICAMENTS.filter(med => {
    const normDenom = med.denomination.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    const hasSubstance = med.compositions?.some(comp => {
      const subName = (comp.denomination_substance || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      return subName.includes(normQuery);
    });
    return normDenom.includes(normQuery) || hasSubstance;
  });
}
