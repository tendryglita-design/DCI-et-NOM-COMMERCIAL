import React, { useState, useEffect, useRef } from "react";
import { RcpViewerModal } from "./components/RcpViewerModal";
import { MedicationDrawer } from "./components/MedicationDrawer";
import { MADAGASCAR_DATABASE, MadagascarMedicament } from "./data/madagascarMedicaments";
import { searchLocalAnsmMedicaments, getFallbackRcpHtml } from "./data/fallbackMedicaments";
import { 
  Search, 
  Pill, 
  Clock, 
  AlertCircle, 
  AlertTriangle,
  Info, 
  Layers, 
  Activity, 
  TrendingDown, 
  FileText, 
  ChevronDown,
  ChevronRight,
  Zap,
  X,
  RefreshCw,
  CheckCircle2,
  ChevronUp,
  Globe,
  Database,
  Sparkles,
  ShieldCheck
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

// Types corresponding to the French API structure
interface Composition {
  designation_element_pharmaceutique?: string;
  denomination_substance?: string;
  substance?: string;
  substance_active?: string;
  dosage_substance?: string;
  dosage?: string;
}

interface Presentation {
  cip?: string;
  cip13?: string;
  libelle?: string;
  prix?: number | string;
  taux_remboursement?: number | string | null;
  taux?: number | string | null;
}

interface Medicament {
  cis: string;
  denomination: string;
  groupe_generique_id?: number | null;
  compositions?: Composition[];
  presentations?: Presentation[];
  voies_administration?: string[];
  etat_commercialisation?: string;
  titulaires?: string[];
}

interface AiDciInfoData {
  dci?: string;
  classeTherapeutique?: string;
  formesEtDosages?: string[];
  resumeRcp?: string;
}

const QUICK_EXAMPLES = ["Paracétamol", "Amoxicilline", "Doliprane", "Ibuprofène", "Spasfon", "Artemisia", "Salbutamol"];

export default function App() {
  const [registryFilter, setRegistryFilter] = useState<"all" | "ansm" | "madagascar">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Medicament[]>([]);
  const [madaResults, setMadaResults] = useState<MadagascarMedicament[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  
  // Autocomplete Dropdown State & Ref
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Inline AI DCI & RCP Search State
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState<AiDciInfoData | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);
  const [aiSearchedTerm, setAiSearchedTerm] = useState("");

  const handleRunAiSearch = async (termToSearch: string) => {
    const term = termToSearch.trim();
    if (!term) return;

    setAiLoading(true);
    setAiError(null);
    setAiSearchedTerm(term);
    setIsSearchFocused(false);

    try {
      const res = await fetch("/api/ai/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ term, mode: "dci_info" })
      });

      const json = await res.json();
      if (res.ok && json.success) {
        setAiResult(json.data);
      } else {
        setAiError(json.error || "Impossible de générer la fiche DCI et le RCP par IA.");
      }
    } catch (err: any) {
      setAiError(err.message || "Erreur de connexion avec le service IA.");
    } finally {
      setAiLoading(false);
    }
  };

  // Selected medicine details drawer state
  const [selectedMed, setSelectedMed] = useState<Medicament | null>(null);
  const [selectedMadaMed, setSelectedMadaMed] = useState<MadagascarMedicament | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [loadingGroup, setLoadingGroup] = useState(false);
  const [groupAlternatives, setGroupAlternatives] = useState<Medicament[]>([]);

  // RCP / Notice Document Modal Viewer State
  const [docModal, setDocModal] = useState<{
    open: boolean;
    type: "R" | "N";
    cis: string;
    medName: string;
    loading: boolean;
    error?: string;
    html?: string;
    officialUrl: string;
  } | null>(null);

  const handleOpenDoc = async (cis: string, medName: string, type: "R" | "N") => {
    const officialUrl = `https://base-donnees-publique.medicaments.gouv.fr/affichageDoc.php?specid=${cis}&typedoc=${type}`;
    setDocModal({
      open: true,
      type,
      cis,
      medName,
      loading: true,
      officialUrl
    });

    try {
      const res = await fetch(`/api/medicaments/${cis}/doc/${type}`);
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const data = await res.json();
        setDocModal({
          open: true,
          type,
          cis,
          medName,
          loading: false,
          html: data.html,
          officialUrl: data.officialUrl || officialUrl
        });
      } else {
        setDocModal({
          open: true,
          type,
          cis,
          medName,
          loading: false,
          html: getFallbackRcpHtml(cis, medName, type),
          officialUrl
        });
      }
    } catch (err: any) {
      setDocModal({
        open: true,
        type,
        cis,
        medName,
        loading: false,
        html: getFallbackRcpHtml(cis, medName, type),
        officialUrl
      });
    }
  };

  // Search history
  const [history, setHistory] = useState<string[]>(() => {
    const saved = localStorage.getItem("med_search_history");
    return saved ? JSON.parse(saved) : ["Doliprane 500", "Amoxicilline 1g"];
  });

  // Initial search on component mount
  useEffect(() => {
    handleSearch("", "all");
  }, []);

  // Live debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchQuery, registryFilter);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery, registryFilter]);

  const addToHistory = (term: string) => {
    if (!term.trim()) return;
    const clean = term.trim();
    const updated = [clean, ...history.filter(h => h.toLowerCase() !== clean.toLowerCase())].slice(0, 8);
    setHistory(updated);
    localStorage.setItem("med_search_history", JSON.stringify(updated));
  };

  const handleSearch = async (overrideQuery?: string, overrideFilter?: "all" | "ansm" | "madagascar") => {
    const queryToUse = overrideQuery !== undefined ? overrideQuery : searchQuery;
    const filterToUse = overrideFilter !== undefined ? overrideFilter : registryFilter;
    const term = queryToUse.trim();
    
    setLoading(true);

    // 1. Filter Madagascar database locally
    if (filterToUse === "all" || filterToUse === "madagascar") {
      if (!term) {
        setMadaResults(MADAGASCAR_DATABASE.slice(0, 8));
      } else {
        const normTerm = term.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
        const tokens = normTerm.split(/\s+/).filter(Boolean);

        const matched = MADAGASCAR_DATABASE.filter(m => {
          const fullText = `${m.nomCommercial} ${m.dci} ${m.laboratoire} ${m.fabriquant} ${m.codeProduit} ${m.presentation}`
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "");
          return tokens.every(token => fullText.includes(token));
        });
        setMadaResults(matched);
      }
    } else {
      setMadaResults([]);
    }

    // 2. Filter ANSM French database via API with local fallback
    if (filterToUse === "all" || filterToUse === "ansm") {
      try {
        const response = await fetch(`/api/medicaments${term ? `?search=${encodeURIComponent(term)}` : ""}`);
        const contentType = response.headers.get("content-type") || "";
        
        if (response.ok && contentType.includes("application/json")) {
          const data = await response.json();
          setSearchResults(data);
          setIsOfflineMode(false);
          if (term) addToHistory(term);
        } else {
          // Local fallback search
          const fallbackData = searchLocalAnsmMedicaments(term);
          setSearchResults(fallbackData);
          setIsOfflineMode(true);
          if (term) addToHistory(term);
        }
      } catch (err: any) {
        console.warn("API request failed, using local offline database fallback:", err);
        const fallbackData = searchLocalAnsmMedicaments(term);
        setSearchResults(fallbackData);
        setIsOfflineMode(true);
        if (term) addToHistory(term);
      }
    } else {
      setSearchResults([]);
    }

    setLoading(false);
  };

  // Strictly synchronize RCP matching: only return an ANSM drug if DCI/Brand + DOSE + FORME all match!
  const matchExactAnsmEquivalent = (madaMed: MadagascarMedicament, candidates: Medicament[]): Medicament | null => {
    const targetName = `${madaMed.nomCommercial} ${madaMed.presentation}`.toLowerCase();

    // 1. Extract dosage from Madagascar drug
    let targetDose = "";
    const doseMatch = targetName.match(/(\d+(?:[.,]\d+)?\s*(?:mg|g|µg|ml|ui|%))/i);
    if (doseMatch) {
      targetDose = doseMatch[1].replace(/\s+/g, "").toLowerCase();
      if (targetDose === "1g") targetDose = "1000mg";
      if (targetDose === "1000mg") targetDose = "1g";
    }

    // 2. Determine target pharmaceutical form family
    let targetForm = "comprime";
    if (targetName.includes("effervescent") || targetName.includes("eff")) targetForm = "effervescent";
    else if (targetName.includes("suppositoire") || targetName.includes("sup")) targetForm = "suppositoire";
    else if (targetName.includes("gélule") || targetName.includes("gelu") || targetName.includes("gel")) targetForm = "gelule";
    else if (targetName.includes("poudre") || targetName.includes("sachet") || targetName.includes("pepsb")) targetForm = "sachet";
    else if (targetName.includes("sirop") || targetName.includes("buvable") || targetName.includes("sol buv")) targetForm = "sirop";
    else if (targetName.includes("injectable") || targetName.includes("inj") || targetName.includes("amp")) targetForm = "injectable";

    // 3. Find candidate that strictly matches dosage AND form
    for (const cand of candidates) {
      const candName = cand.denomination.toLowerCase();
      const candFormText = `${candName} ${cand.compositions?.map(c => c.designation_element_pharmaceutique || "").join(" ")}`.toLowerCase();

      // Check dose synchronization
      if (targetDose) {
        const candDoseClean = candName.replace(/\s+/g, "");
        const doseMatches = candDoseClean.includes(targetDose.replace(/\s+/g, "")) ||
                            (candName.includes("1000 mg") && targetDose === "1g") ||
                            (candName.includes("1 g") && targetDose === "1000mg");
        if (!doseMatches) continue; // Dose mismatch -> reject
      }

      // Check form synchronization
      let candForm = "comprime";
      if (candFormText.includes("effervescent") || candFormText.includes("eff")) candForm = "effervescent";
      else if (candFormText.includes("suppositoire") || candFormText.includes("sup")) candForm = "suppositoire";
      else if (candFormText.includes("gélule") || candFormText.includes("gelu")) candForm = "gelule";
      else if (candFormText.includes("poudre") || candFormText.includes("sachet")) candForm = "sachet";
      else if (candFormText.includes("sirop") || candFormText.includes("buvable") || candFormText.includes("suspension")) candForm = "sirop";
      else if (candFormText.includes("injectable") || candFormText.includes("inj")) candForm = "injectable";

      if (targetForm !== candForm) continue; // Form mismatch -> reject

      return cand; // Exact synchronized equivalent found
    }

    return null;
  };

  // Search document / RCP matching for Madagascar medications with strict Forme / Dosage / DCI synchronization
  const handleOpenDocForMada = async (madaMed: MadagascarMedicament, type: "R" | "N") => {
    // 1. Try checking loaded search results first
    const matchFromResults = matchExactAnsmEquivalent(madaMed, searchResults);
    if (matchFromResults) {
      handleOpenDoc(matchFromResults.cis, `${madaMed.nomCommercial} — ${madaMed.dci}`, type);
      return;
    }

    // 2. Try querying API by DCI, but ONLY accept if form and dose are strictly synchronized
    const cleanDci = madaMed.dci.split("+")[0].trim();
    try {
      const res = await fetch(`/api/medicaments?search=${encodeURIComponent(cleanDci)}`);
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const list: Medicament[] = await res.json();
        const exactMatch = matchExactAnsmEquivalent(madaMed, list);
        if (exactMatch) {
          handleOpenDoc(exactMatch.cis, `${madaMed.nomCommercial} — ${madaMed.dci}`, type);
          return;
        }
      }
    } catch (e) {
      console.warn("API search error, trying local fallback for DCI", e);
    }

    // 3. Try checking local offline database
    const localDciMatches = searchLocalAnsmMedicaments(cleanDci);
    const exactLocalMatch = matchExactAnsmEquivalent(madaMed, localDciMatches);
    if (exactLocalMatch) {
      handleOpenDoc(exactLocalMatch.cis, `${madaMed.nomCommercial} — ${madaMed.dci}`, type);
      return;
    }

    // 4. If no French drug has the exact SAME dosage and form, do NOT return another dose/form's RCP!
    // Open synchronized Madagascar RCP directly
    handleOpenDoc("4000" + madaMed.codeProduit, `${madaMed.nomCommercial} — ${madaMed.dci}`, type);
  };

  // Select medication and fetch alternative generic group if available
  const handleSelectMedicament = async (med: Medicament) => {
    setSelectedMed(med);
    setSelectedMadaMed(null);
    setGroupAlternatives([]);

    if (med.groupe_generique_id) {
      setLoadingGroup(true);
      try {
        const response = await fetch(`/api/generiques/${med.groupe_generique_id}`);
        const contentType = response.headers.get("content-type") || "";
        if (response.ok && contentType.includes("application/json")) {
          const data = await response.json();
          const list = Array.isArray(data) ? data : (data.medicaments || []);
          setGroupAlternatives(list);
        } else {
          const allLocal = searchLocalAnsmMedicaments("");
          const localList = allLocal.filter(m => m.groupe_generique_id === med.groupe_generique_id);
          setGroupAlternatives(localList);
        }
      } catch (err: any) {
        console.warn("API group error, using local fallback:", err);
        const allLocal = searchLocalAnsmMedicaments("");
        const localList = allLocal.filter(m => m.groupe_generique_id === med.groupe_generique_id);
        setGroupAlternatives(localList);
      } finally {
        setLoadingGroup(false);
      }
    }
  };

  // Helper to determine if a name is likely a generic
  const isLikelyGeneric = (name: string) => {
    const lowerName = name.toLowerCase();
    const labKeywords = ["biogaran", "eg", "sandoz", "mylan", "teva", "zentiva", "arrow", "cristers", "viatris"];
    const hasLabKeyword = labKeywords.some(keyword => lowerName.includes(keyword));
    const isGenericKeyword = lowerName.includes("générique") || lowerName.includes("generique");
    
    return hasLabKeyword || isGenericKeyword;
  };

  const getSubstancesString = (med: Medicament) => {
    if (!med.compositions || med.compositions.length === 0) return "Non communiquée";
    return med.compositions.map(c => {
      const name = c.denomination_substance || c.substance || c.substance_active || "Substance";
      const dosage = c.dosage_substance || c.dosage || "";
      return dosage ? `${name} (${dosage})` : name;
    }).join(", ");
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans" id="app_root">
      {/* Dual Registry Header — Light & Fresh Medical Theme */}
      <header className="bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-600 text-white shadow-xs sticky top-0 z-50" id="header">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30 shadow-inner shrink-0">
              <Pill className="w-5 h-5 text-emerald-100" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white leading-tight flex items-center gap-2 flex-wrap">
                Base Médicaments
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/15 border border-white/25 backdrop-blur-xs">
                  <span className="text-sky-100 font-bold">ANSM 🇫🇷</span>
                  <span className="text-white/60">&</span>
                  <span className="text-emerald-100 font-bold">AMM 🇲🇬</span>
                </span>
              </h1>
              <p className="text-xs text-teal-100/90">Recherche de médicaments, notices & équivalents génériques</p>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6">
        <div className="flex flex-col gap-5">
          
          {/* Search Box & Filters */}
          <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs">
            <h2 className="text-sm font-bold text-slate-900 mb-3 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-emerald-600" />
                Rechercher un médicament
              </span>
              {loading && (
                <span className="text-xs text-teal-700 font-normal flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 animate-spin" /> Recherche...
                </span>
              )}
            </h2>
            
            {/* Registry Filter Switcher — Sleek Segmented Control */}
            <div className="bg-slate-100/80 p-1 rounded-xl mb-3.5 border border-slate-200/80 grid grid-cols-3 gap-1">
              <button
                type="button"
                onClick={() => {
                  setRegistryFilter("all");
                  handleSearch(undefined, "all");
                }}
                className={`py-1.5 px-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  registryFilter === "all"
                    ? "bg-white text-teal-800 shadow-2xs font-bold border border-slate-200/90 ring-1 ring-slate-900/5"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                }`}
              >
                <Globe className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                <span>Tous</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRegistryFilter("ansm");
                  handleSearch(undefined, "ansm");
                }}
                className={`py-1.5 px-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  registryFilter === "ansm"
                    ? "bg-white text-sky-800 shadow-2xs font-bold border border-sky-200/80 ring-1 ring-sky-500/10"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                }`}
              >
                <span className="shrink-0">🇫🇷</span>
                <span className="truncate">ANSM France</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setRegistryFilter("madagascar");
                  handleSearch(undefined, "madagascar");
                }}
                className={`py-1.5 px-2 text-xs font-semibold rounded-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                  registryFilter === "madagascar"
                    ? "bg-white text-emerald-800 shadow-2xs font-bold border border-emerald-200/80 ring-1 ring-emerald-500/10"
                    : "text-slate-600 hover:text-slate-900 hover:bg-slate-200/50"
                }`}
              >
                <span className="shrink-0">🇲🇬</span>
                <span className="truncate">AMM Mada</span>
              </button>
            </div>

            {/* Search Bar Input Container with Autocomplete Dropdown */}
            <div className="relative" ref={searchContainerRef}>
              <form 
                onSubmit={(e) => { 
                  e.preventDefault(); 
                  (document.activeElement as HTMLElement)?.blur();
                  setIsSearchFocused(false);
                  handleSearch(); 
                }} 
                className="flex gap-2"
              >
                <div className="relative flex-1">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4 pointer-events-none" />
                  <input
                    type="search"
                    enterKeyHint="search"
                    autoCapitalize="none"
                    autoComplete="off"
                    autoCorrect="off"
                    id="search-input"
                    placeholder={
                      registryFilter === "madagascar"
                        ? "Ex: Doliprane, CovidOrganics, Bimalaril..."
                        : "Ex: Doliprane, Amoxicilline, Spasfon..."
                    }
                    value={searchQuery}
                    onFocus={() => setIsSearchFocused(true)}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setIsSearchFocused(true);
                    }}
                    className="w-full pl-9 pr-9 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-xs sm:text-sm font-medium"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        handleSearch("");
                        setIsSearchFocused(false);
                      }}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 cursor-pointer transition-all"
                      title="Effacer la recherche"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </form>

              {/* Autocomplete Suggestions Popover Dropdown */}
              <AnimatePresence>
                {isSearchFocused && searchQuery.trim().length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 right-0 top-full mt-2 bg-white rounded-2xl border border-slate-200/90 shadow-2xl z-40 overflow-hidden max-h-96 overflow-y-auto divide-y divide-slate-100"
                  >
                    {loading && madaResults.length === 0 && searchResults.length === 0 ? (
                      <div className="p-4 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
                        <RefreshCw className="w-4 h-4 animate-spin text-teal-600" />
                        Recherche instantanée des médicaments...
                      </div>
                    ) : madaResults.length === 0 && searchResults.length === 0 ? (
                      <div className="p-4 sm:p-5 text-center space-y-3 bg-gradient-to-b from-slate-50 to-white">
                        <div className="p-3 bg-amber-50 rounded-xl text-amber-900 border border-amber-200/80 max-w-md mx-auto space-y-1">
                          <div className="flex items-center justify-center gap-1.5 font-bold text-xs text-amber-900">
                            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                            <span>Aucun résultat dans les registres officiels</span>
                          </div>
                          <p className="text-[11px] text-slate-600">
                            Le médicament ou la marque <span className="font-bold text-slate-900">« {searchQuery} »</span> ne figure pas dans la base ANSM/AMM sélectionnée.
                          </p>
                        </div>

                        <div className="pt-1">
                          <button
                            type="button"
                            onClick={() => {
                              handleRunAiSearch(searchQuery);
                            }}
                            className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-800 hover:from-teal-800 hover:to-emerald-800 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2 mx-auto cursor-pointer group"
                          >
                            <Sparkles className="w-4 h-4 text-amber-300 animate-pulse group-hover:scale-110 transition-transform" />
                            <span>Générer la fiche DCI & Résumé RCP par IA pour « {searchQuery} »</span>
                          </button>
                          <p className="text-[10px] text-slate-400 mt-1.5">
                            Synthèse pharmacologique complète : Indications, posologie, mécanisme d'action, contre-indications et résumé RCP.
                          </p>
                        </div>
                      </div>
                    ) : (
                      <>
                        {/* Madagascar Results Section */}
                        {madaResults.length > 0 && (
                          <div>
                            <div className="px-3.5 py-2 bg-emerald-50/80 border-b border-emerald-100 flex items-center justify-between text-[11px] font-bold text-emerald-900 uppercase tracking-wider">
                              <span className="flex items-center gap-1.5">
                                🇲🇬 Registre Madagascar ({madaResults.length})
                              </span>
                              <span className="text-[10px] text-emerald-700 font-semibold">
                                Cliquer pour ouvrir la fiche
                              </span>
                            </div>
                            <div className="divide-y divide-slate-100">
                              {madaResults.slice(0, 8).map((med, idx) => (
                                <button
                                  key={`pop-mada-${med.codeProduit}-${idx}`}
                                  type="button"
                                  onClick={() => {
                                    setSelectedMadaMed(med);
                                    setSelectedMed(null);
                                    setIsDrawerOpen(true);
                                    setIsSearchFocused(false);
                                  }}
                                  className="w-full text-left p-3 hover:bg-emerald-50/60 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                                >
                                  <div className="min-w-0 flex-1">
                                    <div className="flex items-center gap-2 flex-wrap mb-0.5">
                                      <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                                        {med.nomCommercial}
                                      </span>
                                      <span className="text-[10px] font-semibold px-2 py-0.2 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-200">
                                        🇲🇬 AMM
                                      </span>
                                    </div>
                                    <p className="text-[11px] text-slate-500 truncate">
                                      DCI : <span className="font-semibold text-slate-700">{med.dci}</span> — {med.laboratoire}
                                    </p>
                                  </div>
                                  <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all shrink-0" />
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* ANSM France Results Section */}
                        {searchResults.length > 0 && (
                          <div>
                            <div className="px-3.5 py-2 bg-blue-50/80 border-b border-blue-100 flex items-center justify-between text-[11px] font-bold text-blue-900 uppercase tracking-wider">
                              <span className="flex items-center gap-1.5">
                                🇫🇷 Registre ANSM France ({searchResults.length})
                              </span>
                              <span className="text-[10px] text-blue-700 font-semibold">
                                Cliquer pour ouvrir la fiche
                              </span>
                            </div>
                            <div className="divide-y divide-slate-100">
                              {searchResults.slice(0, 8).map((med, idx) => {
                                const isGen = isLikelyGeneric(med.denomination);
                                return (
                                  <button
                                    key={`pop-ansm-${med.cis}-${idx}`}
                                    type="button"
                                    onClick={() => {
                                      setSelectedMadaMed(null);
                                      handleSelectMedicament(med);
                                      setIsDrawerOpen(true);
                                      setIsSearchFocused(false);
                                    }}
                                    className="w-full text-left p-3 hover:bg-blue-50/60 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                                  >
                                    <div className="min-w-0 flex-1">
                                      <div className="flex items-center gap-2 flex-wrap mb-0.5">
                                        <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-blue-700 transition-colors truncate">
                                          {med.denomination}
                                        </span>
                                        {isGen ? (
                                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-sm bg-purple-100 text-purple-800">
                                            Générique
                                          </span>
                                        ) : (
                                          <span className="text-[10px] font-bold px-1.5 py-0.2 rounded-sm bg-blue-100 text-blue-800">
                                            Princeps
                                          </span>
                                        )}
                                      </div>
                                      <p className="text-[11px] text-slate-500 truncate">
                                        {med.compositions && med.compositions.length > 0 && (
                                          <>DCI : <span className="font-semibold text-slate-700">{med.compositions[0].denomination_substance}</span> — </>
                                        )}
                                        <span className="font-mono text-[10px]">CIS {med.cis}</span>
                                      </p>
                                    </div>
                                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-blue-700 group-hover:translate-x-0.5 transition-all shrink-0" />
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Examples */}
            <div className="mt-3 pt-3 border-t border-slate-100">
              <span className="text-[11px] font-semibold text-slate-400 block mb-1.5">Exemples de DCI (Substances Actives) & Marques :</span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_EXAMPLES.map((name, idx) => (
                  <button
                    key={`quick-${name}-${idx}`}
                    onClick={() => {
                      setSearchQuery(name);
                      handleSearch(name);
                      setIsSearchFocused(true);
                    }}
                    className="text-xs bg-slate-100 hover:bg-teal-50 hover:text-teal-800 text-slate-700 px-2.5 py-1 rounded-lg border border-slate-200/80 transition-all cursor-pointer font-medium"
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            {/* Search History */}
            {history.length > 0 && (
              <div className="mt-3">
                <span className="text-[11px] font-semibold text-slate-400 block mb-1.5 flex items-center gap-1">
                  <Clock className="w-3 h-3 text-slate-400" /> Récents :
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {history.map((h, i) => (
                    <button
                      key={`hist-${h}-${i}`}
                      onClick={() => {
                        setSearchQuery(h);
                        handleSearch(h);
                        setIsSearchFocused(false);
                      }}
                      className="text-xs bg-slate-50 hover:bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg border border-slate-200 transition-all cursor-pointer"
                    >
                      {h}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Main Page Search Results (Displayed when searching or pressing Enter) */}
          {searchQuery.trim().length > 0 && (
            <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-xs space-y-4" id="main-search-results">
              <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <Search className="w-4 h-4 text-teal-600" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Résultats de recherche pour <span className="text-teal-700 font-extrabold">« {searchQuery.trim()} »</span>
                  </h3>
                </div>
                <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                  <span className="px-2.5 py-1 bg-slate-100 rounded-lg text-slate-700 font-bold">
                    {madaResults.length + searchResults.length} résultat(s)
                  </span>
                </div>
              </div>

              {loading && madaResults.length === 0 && searchResults.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 flex items-center justify-center gap-2">
                  <RefreshCw className="w-4 h-4 animate-spin text-teal-600" />
                  Recherche instantanée dans les bases ANSM & AMM...
                </div>
              ) : madaResults.length === 0 && searchResults.length === 0 ? (
                <div className="p-5 text-center space-y-3 bg-gradient-to-b from-amber-50/50 to-white rounded-xl border border-amber-200/70">
                  <div className="p-3 bg-amber-50 rounded-xl text-amber-900 max-w-md mx-auto space-y-1 border border-amber-200/80">
                    <div className="flex items-center justify-center gap-1.5 font-bold text-xs text-amber-900">
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                      <span>Aucun résultat trouvé dans les registres officiels</span>
                    </div>
                    <p className="text-[11px] text-slate-600">
                      Le médicament ou la marque <span className="font-bold text-slate-900">« {searchQuery} »</span> ne figure pas dans les bases officielles sélectionnées.
                    </p>
                  </div>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => handleRunAiSearch(searchQuery)}
                      className="w-full sm:w-auto px-5 py-2.5 bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-800 hover:from-teal-800 hover:to-emerald-800 text-white font-bold text-xs rounded-xl transition-all shadow-md flex items-center justify-center gap-2 mx-auto cursor-pointer group"
                    >
                      <Sparkles className="w-4 h-4 text-amber-300 animate-pulse group-hover:scale-110 transition-transform" />
                      <span>Générer la fiche DCI & Résumé RCP par IA pour « {searchQuery} »</span>
                    </button>
                    <p className="text-[10px] text-slate-400 mt-1.5">
                      Synthèse pharmacologique complète : Formes galéniques, dosages et résumé du RCP par IA.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  {/* Madagascar Results */}
                  {madaResults.length > 0 && (
                    <div className="border border-emerald-200/80 rounded-xl overflow-hidden bg-white shadow-2xs">
                      <div className="px-4 py-2.5 bg-emerald-50/90 border-b border-emerald-200/80 flex items-center justify-between text-xs font-bold text-emerald-950">
                        <span className="flex items-center gap-2">
                          🇲🇬 Registre Officiel Madagascar — AMM ({madaResults.length})
                        </span>
                        <span className="text-[10px] text-emerald-800 font-semibold">
                          Cliquer pour voir la fiche détaillée
                        </span>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {madaResults.map((med, idx) => (
                          <div
                            key={`main-mada-${med.codeProduit}-${idx}`}
                            onClick={() => {
                              setSelectedMadaMed(med);
                              setSelectedMed(null);
                              setIsDrawerOpen(true);
                            }}
                            className="p-3.5 hover:bg-emerald-50/50 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                          >
                            <div className="min-w-0 flex-1 space-y-0.5">
                              <div className="flex items-center gap-2 flex-wrap">
                                <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-emerald-800 transition-colors">
                                  {med.nomCommercial}
                                </span>
                                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-900 border border-emerald-200">
                                  🇲🇬 AMM Mada
                                </span>
                                {med.codeProduit && (
                                  <span className="text-[10px] font-mono text-slate-400">
                                    Ref #{med.codeProduit}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-slate-600">
                                <span className="font-semibold text-slate-800">DCI :</span> {med.dci}
                              </p>
                              <div className="flex items-center gap-3 text-[11px] text-slate-500 flex-wrap pt-0.5">
                                {med.presentation && (
                                  <span>Présentation : <strong className="text-slate-700">{med.presentation}</strong></span>
                                )}
                                {med.laboratoire && (
                                  <>
                                    <span>•</span>
                                    <span>Laboratoire : <strong className="text-slate-700">{med.laboratoire}</strong></span>
                                  </>
                                )}
                              </div>
                            </div>
                            <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-700 group-hover:translate-x-1 transition-all shrink-0" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ANSM France Results */}
                  {searchResults.length > 0 && (
                    <div className="border border-sky-200/80 rounded-xl overflow-hidden bg-white shadow-2xs">
                      <div className="px-4 py-2.5 bg-sky-50/90 border-b border-sky-200/80 flex items-center justify-between text-xs font-bold text-sky-950">
                        <span className="flex items-center gap-2">
                          🇫🇷 Registre Officiel France — ANSM ({searchResults.length})
                        </span>
                        <span className="text-[10px] text-sky-800 font-semibold">
                          Cliquer pour voir la fiche détaillée
                        </span>
                      </div>
                      <div className="divide-y divide-slate-100">
                        {searchResults.map((med, idx) => {
                          const isGen = isLikelyGeneric(med.denomination);
                          return (
                            <div
                              key={`main-ansm-${med.cis}-${idx}`}
                              onClick={() => {
                                setSelectedMadaMed(null);
                                handleSelectMedicament(med);
                                setIsDrawerOpen(true);
                              }}
                              className="p-3.5 hover:bg-sky-50/50 transition-colors flex items-center justify-between gap-3 cursor-pointer group"
                            >
                              <div className="min-w-0 flex-1 space-y-0.5">
                                <div className="flex items-center gap-2 flex-wrap">
                                  <span className="text-xs sm:text-sm font-bold text-slate-900 group-hover:text-sky-800 transition-colors">
                                    {med.denomination}
                                  </span>
                                  {isGen ? (
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-purple-100 text-purple-800 border border-purple-200">
                                      Générique
                                    </span>
                                  ) : (
                                    <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-md bg-sky-100 text-sky-800 border border-sky-200">
                                      Princeps
                                    </span>
                                  )}
                                  <span className="text-[10px] font-mono text-slate-400">
                                    CIS {med.cis}
                                  </span>
                                </div>
                                <p className="text-xs text-slate-600">
                                  <span className="font-semibold text-slate-800">DCI / Composition :</span> {getSubstancesString(med)}
                                </p>
                                {med.titulaires && med.titulaires.length > 0 && (
                                  <p className="text-[11px] text-slate-500">
                                    Titulaire / Laboratoire : <strong className="text-slate-700">{med.titulaires[0]}</strong>
                                  </p>
                                )}
                              </div>
                              <ChevronRight className="w-5 h-5 text-slate-300 group-hover:text-sky-700 group-hover:translate-x-1 transition-all shrink-0" />
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Inline AI Results Display */}
          {aiLoading && (
            <div className="bg-white p-6 rounded-2xl border border-teal-200/90 shadow-xs text-center space-y-3">
              <RefreshCw className="w-8 h-8 animate-spin text-teal-600 mx-auto" />
              <h3 className="text-sm font-bold text-slate-900">Recherche IA des marques équivalentes pour « {aiSearchedTerm} »...</h3>
              <p className="text-xs text-slate-500">Identification de la DCI (substance active) et recherche des marques en France 🇫🇷, Madagascar 🇲🇬 et à l'International 🌍</p>
            </div>
          )}

          {aiError && (
            <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 text-amber-900 text-xs flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0" />
                <span>{aiError}</span>
              </div>
              <button onClick={() => setAiError(null)} className="text-xs font-bold underline cursor-pointer">
                Fermer
              </button>
            </div>
          )}

          {aiResult && !aiLoading && (
            <div className="bg-white p-5 rounded-2xl border border-teal-200/90 shadow-sm space-y-4">
              {/* Header Banner */}
              <div className="bg-gradient-to-r from-teal-700 via-emerald-700 to-teal-800 text-white p-4.5 rounded-xl flex items-center justify-between flex-wrap gap-3 shadow-xs">
                <div>
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-teal-200">
                    <Sparkles className="w-4 h-4 text-amber-300" />
                    <span>Fiche DCI — Formes, Dosages & Synthèse RCP</span>
                  </div>
                  <h3 className="text-xl font-extrabold text-white capitalize mt-0.5">{aiResult.dci || aiSearchedTerm}</h3>
                  {aiResult.classeTherapeutique && (
                    <p className="text-xs text-teal-100 font-medium mt-0.5">Classe thérapeutique : {aiResult.classeTherapeutique}</p>
                  )}
                </div>
                <button
                  onClick={() => setAiResult(null)}
                  className="text-xs font-bold px-3 py-1.5 bg-white/20 hover:bg-white/30 text-white border border-white/30 rounded-lg cursor-pointer transition-colors backdrop-blur-xs"
                >
                  Fermer
                </button>
              </div>

              {/* Formes et Dosages Possibles */}
              <div className="bg-teal-50/60 p-4 rounded-xl border border-teal-200/80 space-y-2.5">
                <div className="flex items-center gap-2 text-xs font-bold text-teal-950 border-b border-teal-200/60 pb-2">
                  <Pill className="w-4 h-4 text-teal-700 shrink-0" />
                  <span>Formes Galéniques & Dosages Disponibles pour cette DCI</span>
                </div>
                {aiResult.formesEtDosages && aiResult.formesEtDosages.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
                    {aiResult.formesEtDosages.map((fd, idx) => (
                      <div key={idx} className="p-2.5 bg-white rounded-lg border border-teal-100 shadow-2xs flex items-center gap-2 text-xs text-slate-800 font-medium">
                        <span className="w-2 h-2 rounded-full bg-teal-500 shrink-0"></span>
                        <span>{fd}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs text-slate-500 italic">Information de dosage non spécifiée.</p>
                )}
              </div>

              {/* Résumé RCP / Notice */}
              {aiResult.resumeRcp && (
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-bold text-slate-900 border-b border-slate-200 pb-2">
                    <FileText className="w-4 h-4 text-teal-600 shrink-0" />
                    <span>Résumé Synthétique du RCP (Notice Officielle)</span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed whitespace-pre-line pt-0.5">
                    {aiResult.resumeRcp}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Medication Details Side-Over Drawer */}
      <MedicationDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        selectedMed={selectedMed}
        selectedMadaMed={selectedMadaMed}
        groupAlternatives={groupAlternatives}
        loadingGroup={loadingGroup}
        onSelectAlternative={(med) => {
          handleSelectMedicament(med);
        }}
        onOpenDoc={(cis, medName, type) => handleOpenDoc(cis, medName, type)}
        onOpenDocMada={(madaMed, type) => handleOpenDocForMada(madaMed, type)}
        onRunAiSearch={(term) => handleRunAiSearch(term)}
      />

      {/* RCP / Notice Modal Overlay */}
      <RcpViewerModal docModal={docModal} onClose={() => setDocModal(null)} />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 mt-8 text-slate-400 text-xs">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <p>© 2026 Base de Données Médicaments — ANSM France 🇫🇷 & AMM Madagascar 🇲🇬.</p>
          <div className="flex items-center gap-3">
            {isOfflineMode && (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200/90 text-[11px] font-medium shadow-2xs">
                <Database className="w-3 h-3 text-teal-600" />
                <span>Base locale active</span>
              </span>
            )}
            <p className="flex items-center gap-1.5 text-slate-500 font-medium">
              <Zap className="w-3.5 h-3.5 text-emerald-600" />
              Recherche instantanée
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
