import React, { useState, useEffect } from "react";
import { RcpViewerModal } from "./components/RcpViewerModal";
import { MADAGASCAR_DATABASE, MadagascarMedicament } from "./data/madagascarMedicaments";
import { searchLocalAnsmMedicaments, getFallbackRcpHtml } from "./data/fallbackMedicaments";
import { 
  Search, 
  Pill, 
  BookOpen, 
  Database, 
  Clock, 
  CheckCircle, 
  AlertCircle, 
  Copy, 
  RefreshCw, 
  Info, 
  Layers, 
  Activity, 
  TrendingDown, 
  FileText, 
  CornerDownRight, 
  HelpCircle,
  Sparkles,
  ChevronRight,
  ShieldCheck,
  Zap,
  Server,
  ExternalLink,
  X,
  Maximize2,
  Globe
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
}

interface CacheItem {
  url: string;
  timeLeftSeconds: number;
}

const QUICK_EXAMPLES = ["Doliprane", "Amoxicilline", "Spasfon", "CovidOrganics", "Bimalaril", "Homeopharma"];

export default function App() {
  const [activeTab, setActiveTab] = useState<"search" | "doc" | "cache">("search");
  const [registryFilter, setRegistryFilter] = useState<"all" | "ansm" | "madagascar">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Medicament[]>([]);
  const [madaResults, setMadaResults] = useState<MadagascarMedicament[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isOfflineMode, setIsOfflineMode] = useState(false);
  
  // Selected medicine details & generic group alternatives
  const [selectedMed, setSelectedMed] = useState<Medicament | null>(null);
  const [selectedMadaMed, setSelectedMadaMed] = useState<MadagascarMedicament | null>(null);
  const [loadingGroup, setLoadingGroup] = useState(false);
  const [groupAlternatives, setGroupAlternatives] = useState<Medicament[]>([]);
  const [groupError, setGroupError] = useState<string | null>(null);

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

  // Backend Cache monitor data
  const [cacheItems, setCacheItems] = useState<CacheItem[]>([]);
  const [cacheSize, setCacheSize] = useState(0);

  // Clipboard feedback state
  const [copied, setCopied] = useState(false);

  // Fetch cache state from server
  const fetchCacheStatus = async () => {
    try {
      const res = await fetch("/api/cache/status");
      if (res.ok) {
        const data = await res.json();
        setCacheItems(data.keys || []);
        setCacheSize(data.size || 0);
      }
    } catch (e) {
      console.warn("Could not retrieve cache state", e);
    }
  };

  useEffect(() => {
    fetchCacheStatus();
    const interval = setInterval(fetchCacheStatus, 10000);
    return () => clearInterval(interval);
  }, []);

  // Initial search on component mount to display initial medications list
  useEffect(() => {
    handleSearch("", "all");
  }, []);

  // Live debounced search as user types on mobile or desktop
  useEffect(() => {
    const timer = setTimeout(() => {
      handleSearch(searchQuery, registryFilter);
    }, 250);
    return () => clearTimeout(timer);
  }, [searchQuery, registryFilter]);

  const handleClearCache = async () => {
    try {
      const res = await fetch("/api/cache/clear", { method: "POST" });
      if (res.ok) {
        await fetchCacheStatus();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const saveHistory = (query: string) => {
    const trimmed = query.trim();
    if (!trimmed) return;
    const filtered = [trimmed, ...history.filter(h => h.toLowerCase() !== trimmed.toLowerCase())].slice(0, 6);
    setHistory(filtered);
    localStorage.setItem("med_search_history", JSON.stringify(filtered));
  };

  // Local Madagascar search helper for offline/Vercel static fallback
  const searchClientMada = (targetQuery: string): MadagascarMedicament[] => {
    const normQuery = targetQuery.toLowerCase().trim().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
    if (!normQuery) return MADAGASCAR_DATABASE;
    return MADAGASCAR_DATABASE.filter((m) => {
      const nom = m.nomCommercial.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const dci = m.dci.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const fab = m.fabriquant.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const lab = m.laboratoire.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
      const code = m.codeProduit.toLowerCase();
      return nom.includes(normQuery) || dci.includes(normQuery) || fab.includes(normQuery) || lab.includes(normQuery) || code.includes(normQuery);
    });
  };

  // Main search action
  const handleSearch = async (queryToSearch?: string, filterOverride?: "all" | "ansm" | "madagascar") => {
    const targetQuery = queryToSearch !== undefined ? queryToSearch : searchQuery;
    const filter = filterOverride || registryFilter;

    setLoading(true);
    setError(null);
    setSelectedMed(null);
    setSelectedMadaMed(null);
    setGroupAlternatives([]);
    setGroupError(null);

    if (queryToSearch === undefined && targetQuery.trim()) {
      saveHistory(targetQuery);
    }

    try {
      // 1. Fetch French ANSM Database
      if (filter === "all" || filter === "ansm") {
        const q = targetQuery.trim();
        try {
          const response = await fetch(`/api/medicaments?search=${encodeURIComponent(q || "doliprane")}`);
          const contentType = response.headers.get("content-type") || "";
          if (response.ok && contentType.includes("application/json")) {
            const isFallbackHeader = response.headers.get("X-API-Fallback") === "true";
            setIsOfflineMode(isFallbackHeader);
            const data: Medicament[] = await response.json();
            setSearchResults(data);
          } else {
            setSearchResults(searchLocalAnsmMedicaments(q));
          }
        } catch {
          setSearchResults(searchLocalAnsmMedicaments(q));
        }
      } else {
        setSearchResults([]);
      }

      // 2. Fetch Madagascar AMM Database
      if (filter === "all" || filter === "madagascar") {
        const q = targetQuery.trim();
        try {
          const madaRes = await fetch(`/api/madagascar/medicaments?search=${encodeURIComponent(q)}`);
          const contentType = madaRes.headers.get("content-type") || "";
          if (madaRes.ok && contentType.includes("application/json")) {
            const madaData: MadagascarMedicament[] = await madaRes.json();
            setMadaResults(madaData);
            if (filter === "madagascar" && madaData.length === 1) {
              setSelectedMadaMed(madaData[0]);
            }
          } else {
            const localMada = searchClientMada(q);
            setMadaResults(localMada);
            if (filter === "madagascar" && localMada.length === 1) {
              setSelectedMadaMed(localMada[0]);
            }
          }
        } catch {
          const localMada = searchClientMada(q);
          setMadaResults(localMada);
          if (filter === "madagascar" && localMada.length === 1) {
            setSelectedMadaMed(localMada[0]);
          }
        }
      } else {
        setMadaResults([]);
      }

    } catch (err: any) {
      console.warn("Search API fallback active:", err);
    } finally {
      setLoading(false);
      fetchCacheStatus();
    }
  };

  // Open RCP/Notice for a Madagascar Medicine by mapping to its active ingredient (DCI) or CIS code
  const handleOpenDocForMadaMed = async (madaMed: MadagascarMedicament, type: "R" | "N") => {
    if (madaMed.hasRcp === false) {
      alert(`Le produit "${madaMed.nomCommercial}" ne dispose pas de fiche RCP officielle ANSM/DPA.`);
      return;
    }

    // If exact CIS equivalence is mapped
    if (madaMed.cisEquiv) {
      handleOpenDoc(madaMed.cisEquiv, madaMed.nomCommercial, type);
      return;
    }

    // Otherwise, search ANSM for the active substance (DCI)
    const cleanDci = madaMed.dci.split("+")[0].trim();
    try {
      const res = await fetch(`/api/medicaments?search=${encodeURIComponent(cleanDci)}`);
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const list: Medicament[] = await res.json();
        if (list.length > 0) {
          handleOpenDoc(list[0].cis, `${madaMed.nomCommercial} (${madaMed.dci})`, type);
          return;
        }
      }
    } catch (e) {
      console.warn("API search error, trying local fallback for DCI", e);
    }

    // Local fallback for DCI
    const localDciMatches = searchLocalAnsmMedicaments(cleanDci);
    if (localDciMatches.length > 0) {
      handleOpenDoc(localDciMatches[0].cis, `${madaMed.nomCommercial} (${madaMed.dci})`, type);
      return;
    }

    // Fallback: search by brand name
    const brandShort = madaMed.nomCommercial.split(" ")[0];
    try {
      const res = await fetch(`/api/medicaments?search=${encodeURIComponent(brandShort)}`);
      const contentType = res.headers.get("content-type") || "";
      if (res.ok && contentType.includes("application/json")) {
        const list: Medicament[] = await res.json();
        if (list.length > 0) {
          handleOpenDoc(list[0].cis, madaMed.nomCommercial, type);
          return;
        }
      }
    } catch (e) {
      console.warn(e);
    }

    const localBrandMatches = searchLocalAnsmMedicaments(brandShort);
    if (localBrandMatches.length > 0) {
      handleOpenDoc(localBrandMatches[0].cis, madaMed.nomCommercial, type);
      return;
    }

    // Ultimate fallback: open document modal with generated Madagascar/DCI synthetic RCP
    handleOpenDoc("4000" + madaMed.codeProduit, `${madaMed.nomCommercial} — ${madaMed.dci}`, type);
  };

  // Select medication and fetch alternative generic group if available
  const handleSelectMedicament = async (med: Medicament) => {
    setSelectedMed(med);
    setGroupAlternatives([]);
    setGroupError(null);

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
          // Local fallback for generic group on static deploys (Vercel/GitHub Pages)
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
        fetchCacheStatus();
      }
    }
  };

  // Copy code utility
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Helper to determine if a name is likely a generic
  const isLikelyGeneric = (name: string, princepsName?: string) => {
    const lowerName = name.toLowerCase();
    const labKeywords = ["biogaran", "eg", "sandoz", "mylan", "teva", "zentiva", "arrow", "cristers", "viatris"];
    const hasLabKeyword = labKeywords.some(keyword => lowerName.includes(keyword));
    const isGenericKeyword = lowerName.includes("générique") || lowerName.includes("generique");
    
    // If it shares identical name structure or has lab suffix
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

  const pythonCode = `import requests
import time

# Configuration de l'API publique Médicaments FR
BASE_URL = "https://api-medicaments.fr/v1"
HEADERS = {
    "User-Agent": "MedicamentsClient/1.0 (Contact: mail@example.com)",
    "Accept": "application/json"
}

def rechercher_medicament_et_alternatives(nom_recherche: str):
    """
    Recherche un médicament par son nom commercial, affiche ses détails
    puis récupère toutes les alternatives du même groupe générique.
    """
    print(f"\\n🔎 Recherche de : '{nom_recherche}'")
    
    try:
        # Étape 1 : Recherche multi-mots (Logique AND)
        search_url = f"{BASE_URL}/medicaments"
        params = {"search": nom_recherche}
        
        response = requests.get(search_url, params=params, headers=HEADERS)
        
        # Gestion des codes d'erreur API clés
        if response.status_code == 429:
            print("⚠️ Erreur 429 : Rate limiting dépassé. Recharge en cours (3 jetons/sec).")
            return
        elif response.status_code != 200:
            print(f"❌ Erreur API : Code statut {response.status_code}")
            return
            
        medicaments = response.json()
        if not medicaments:
            print("❌ Aucun médicament trouvé avec ce nom.")
            return
            
        print(f"✅ {len(medicaments)} spécialités trouvées. Analyse du premier résultat :")
        med = medicaments[0]
        
        cis = med.get("cis")
        denomination = med.get("denomination")
        groupe_id = med.get("groupe_generique_id")
        
        print(f"\\n💊 Spécialité : {denomination}")
        print(f"   • Code CIS : {cis}")
        
        # Affichage des substances actives (DCI)
        compositions = med.get("compositions", [])
        substances = []
        for comp in compositions:
            sub = comp.get("denomination_substance") or comp.get("substance") or comp.get("substance_active")
            dosage = comp.get("dosage_substance") or comp.get("dosage") or ""
            if sub:
                substances.append(f"{sub} {dosage}".strip())
        print(f"   • Substance(s) active(s) : {', '.join(substances) or 'Inconnue'}")
        
        # Affichage des tarifs et présentations de remboursement
        presentations = med.get("presentations", [])
        if presentations:
            print("   • Présentations disponibles :")
            for pres in presentations[:2]:  # Limiter à 2 présentations pour l'affichage
                libelle = pres.get("libelle", "Présentation")
                prix = pres.get("prix")
                taux = pres.get("taux_remboursement") or pres.get("taux")
                prix_str = f"{prix} €" if prix is not None else "Non remboursable / Prix libre"
                taux_str = f"remboursé à {taux}%" if taux else "Non remboursé"
                print(f"     - {libelle[:65]}... | Prix : {prix_str} ({taux_str})")
        
        # Étape 2 : Récupération des Génériques & Alternatives
        if groupe_id:
            print(f"\\n🧬 Groupe Générique ID détecté : {groupe_id}")
            print("   Interrogation de l'API pour récupérer toutes les spécialités du groupe...")
            
            # Appel de l'endpoint groupe
            generiques_url = f"{BASE_URL}/generiques/{groupe_id}"
            gen_response = requests.get(generiques_url, headers=HEADERS)
            
            if gen_response.status_code == 200:
                alternatives = gen_response.json()
                # Gère le cas où l'API renvoie une liste ou un dictionnaire contenant une clé 'medicaments'
                specialites = alternatives if isinstance(alternatives, list) else alternatives.get("medicaments", [])
                
                print(f"   👉 Alternatives trouvées ({len(specialites)} médicaments dans le groupe) :")
                
                for sp in specialites:
                    sp_name = sp.get("denomination")
                    sp_cis = sp.get("cis")
                    
                    # Distinguer Princeps vs Générique (Biogaran, EG, Sandoz, Mylan, etc.)
                    marques_generiques = ["biogaran", "eg", "sandoz", "mylan", "teva", "zentiva", "arrow", "cristers", "viatris"]
                    is_generique = any(brand in sp_name.lower() for brand in marques_generiques) or "generique" in sp_name.lower()
                    
                    label = "🧪 [Générique]" if is_generique else "🌟 [Princeps/Autre]"
                    
                    # On affiche une flèche devant si c'est la spécialité recherchée initialement
                    prefixe = "       ➔" if sp_cis == cis else "       •"
                    print(f"{prefixe} {label} {sp_name} (CIS: {sp_cis})")
            else:
                print("   ❌ Impossible de récupérer les alternatives de ce groupe générique.")
        else:
            print("\\nℹ️ Cette spécialité n'est rattachée à aucun groupe générique officiel.")
            
    except Exception as e:
        print(f"❌ Erreur réseau lors de l'accès à l'API : {e}")

# Exécution de test sur l'Amoxicilline
if __name__ == "__main__":
    rechercher_medicament_et_alternatives("Amoxicilline 500")
`;

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans" id="app_root">
      {/* Premium Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-xs" id="header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center text-white shadow-md shadow-teal-100">
              <Pill className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900 flex items-center gap-2">
                Médicaments FR <span className="text-xs bg-teal-50 text-teal-700 font-semibold px-2 py-0.5 rounded-full border border-teal-200">API Publique</span>
              </h1>
              <p className="text-xs text-slate-500">Recherche de spécialités, princeps et groupes génériques officiels</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex bg-slate-100 p-1 rounded-xl border border-slate-200 w-full sm:w-auto" id="nav-tabs">
            <button
              id="tab-search"
              onClick={() => setActiveTab("search")}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === "search" 
                  ? "bg-white text-teal-700 shadow-sm" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Search className="w-4 h-4" />
              <span>Recherche & Analyse</span>
            </button>
            <button
              id="tab-doc"
              onClick={() => setActiveTab("doc")}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all ${
                activeTab === "doc" 
                  ? "bg-white text-teal-700 shadow-sm" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Guide Développeur</span>
            </button>
            <button
              id="tab-cache"
              onClick={() => setActiveTab("cache")}
              className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all relative ${
                activeTab === "cache" 
                  ? "bg-white text-teal-700 shadow-sm" 
                  : "text-slate-600 hover:text-slate-900 hover:bg-slate-50"
              }`}
            >
              <Database className="w-4 h-4" />
              <span>Moniteur de Cache</span>
              {cacheSize > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-500 text-white font-bold text-[10px] w-4.5 h-4.5 rounded-full flex items-center justify-center border-2 border-white">
                  {cacheSize}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <AnimatePresence mode="wait">
          
          {/* SEARCH & ANALYSIS TAB */}
          {activeTab === "search" && (
            <motion.div
              key="search-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              id="search-tab-content"
            >
              
              {/* Left Column: Search & List */}
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs">
                  <h2 className="text-base font-semibold text-slate-900 mb-4 flex items-center gap-2">
                    <Search className="w-5 h-5 text-teal-600" />
                    Rechercher un médicament
                  </h2>
                  
                  {isOfflineMode && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="mb-4 p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 flex gap-2.5 items-start leading-relaxed"
                    >
                      <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                      <div>
                        <span className="font-semibold block mb-0.5">Base de secours active</span>
                        L'API publique nationale rencontre des perturbations. L'application a basculé automatiquement sur sa base locale (Doliprane, Amoxicilline, Ibuprofène, Spasfon, Gaviscon, Ventoline, Aerius, Kardegic, Tahor...).
                      </div>
                    </motion.div>
                  )}
                  
                  {/* Registry Filter Switcher */}
                  <div className="flex bg-slate-100 p-1 rounded-xl mb-4 border border-slate-200">
                    <button
                      type="button"
                      onClick={() => {
                        setRegistryFilter("all");
                        handleSearch(undefined, "all");
                      }}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                        registryFilter === "all"
                          ? "bg-white text-teal-800 shadow-2xs font-bold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      Tous les registres
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRegistryFilter("ansm");
                        handleSearch(undefined, "ansm");
                      }}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                        registryFilter === "ansm"
                          ? "bg-white text-teal-800 shadow-2xs font-bold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      🇫🇷 ANSM (France)
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setRegistryFilter("madagascar");
                        handleSearch(undefined, "madagascar");
                      }}
                      className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                        registryFilter === "madagascar"
                          ? "bg-white text-teal-800 shadow-2xs font-bold"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      🇲🇬 Madagascar (AMM)
                    </button>
                  </div>

                  {/* Search Bar */}
                  <form 
                    onSubmit={(e) => { 
                      e.preventDefault(); 
                      (document.activeElement as HTMLElement)?.blur();
                      handleSearch(); 
                    }} 
                    className="flex gap-2"
                  >
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5 pointer-events-none" />
                      <input
                        type="search"
                        enterKeyHint="search"
                        autoCapitalize="none"
                        autoComplete="off"
                        autoCorrect="off"
                        id="search-input"
                        placeholder={
                          registryFilter === "madagascar"
                            ? "Ex: Doliprane, CovidOrganics, Bimalaril, Amoxicilline..."
                            : "Ex: Doliprane, Amoxicilline, Spasfon..."
                        }
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all text-sm"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery("");
                            handleSearch("");
                          }}
                          className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-200 cursor-pointer transition-all"
                          title="Effacer la recherche"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                    <button
                      type="submit"
                      id="search-btn"
                      disabled={loading}
                      className="px-4 sm:px-5 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-medium text-sm rounded-xl transition-all shadow-xs flex items-center justify-center cursor-pointer shrink-0"
                    >
                      {loading ? <RefreshCw className="w-5 h-5 animate-spin" /> : "Rechercher"}
                    </button>
                  </form>

                  {/* Examples */}
                  <div className="mt-4">
                    <span className="text-xs text-slate-500 block mb-2">Exemples rapides :</span>
                    <div className="flex flex-wrap gap-1.5">
                      {QUICK_EXAMPLES.map((name, idx) => (
                        <button
                          key={`quick-${name}-${idx}`}
                          onClick={() => {
                            setSearchQuery(name);
                            handleSearch(name);
                          }}
                          className="text-xs bg-slate-100 hover:bg-teal-50 hover:text-teal-700 hover:border-teal-200 border border-slate-200 px-3 py-1.5 rounded-lg text-slate-600 font-medium cursor-pointer transition-all"
                        >
                          {name}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* History */}
                  {history.length > 0 && (
                    <div className="mt-4 pt-4 border-t border-slate-100">
                      <span className="text-xs text-slate-500 flex items-center gap-1.5 mb-2">
                        <Clock className="w-3.5 h-3.5" />
                        Historique récent :
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {history.map((h, i) => (
                          <button
                            key={`hist-${h}-${i}`}
                            onClick={() => {
                              setSearchQuery(h);
                              handleSearch(h);
                            }}
                            className="text-xs text-slate-600 hover:text-teal-700 bg-slate-50 hover:bg-teal-50 px-2.5 py-1 rounded-md border border-slate-100 cursor-pointer transition-all"
                          >
                            {h}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Search Results List */}
                <div className="bg-white rounded-2xl border border-slate-200 shadow-xs flex-1 flex flex-col overflow-hidden min-h-[300px]">
                  <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-slate-800">
                      Résultats ({searchResults.length + madaResults.length})
                    </h3>
                    <span className="text-xs text-slate-400">Cliquez pour analyser</span>
                  </div>

                  <div className="flex-1 overflow-y-auto max-h-[500px] p-4 divide-y divide-slate-100" id="results-list">
                    {loading ? (
                      <div className="h-full flex flex-col items-center justify-center py-12 text-slate-400">
                        <RefreshCw className="w-8 h-8 animate-spin text-teal-600 mb-2" />
                        <span className="text-sm">Interrogation des registres officiels...</span>
                      </div>
                    ) : error ? (
                      <div className="py-12 px-4 flex flex-col items-center text-center text-slate-500">
                        <AlertCircle className="w-10 h-10 text-amber-500 mb-3" />
                        <p className="text-sm font-medium mb-1">{error}</p>
                        <p className="text-xs text-slate-400 max-w-xs">
                          Astuce: Vérifiez l'orthographe ou essayez un exemple ci-dessus.
                        </p>
                      </div>
                    ) : (searchResults.length === 0 && madaResults.length === 0) ? (
                      <div className="h-full flex flex-col items-center justify-center py-16 text-slate-400 text-center px-6">
                        <Pill className="w-12 h-12 text-slate-300 mb-3" />
                        <p className="text-sm font-medium">Base Agence du Médicament de Madagascar & ANSM</p>
                        <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">
                          Recherchez un médicament enregistré à Madagascar (AMM du 02/05/2025) ou en France pour consulter sa DCI, son fabriquant et son RCP.
                        </p>
                      </div>
                    ) : (
                      <>
                        {/* Madagascar registered medicines */}
                        {madaResults.length > 0 && (
                          <div className="pb-2">
                            <div className="px-2 py-1.5 mb-2 bg-emerald-50 text-emerald-800 text-[11px] font-bold uppercase tracking-wider rounded-lg border border-emerald-200 flex items-center justify-between">
                              <span className="flex items-center gap-1.5">
                                🇲🇬 Enregistrés à Madagascar (AMM 02/05/2025)
                              </span>
                              <span className="bg-emerald-200 text-emerald-900 px-2 py-0.2 rounded-full font-mono text-[10px]">
                                {madaResults.length}
                              </span>
                            </div>
                            {madaResults.map((med, idx) => {
                              const isSelected = selectedMadaMed?.codeProduit === med.codeProduit;
                              return (
                                <button
                                  key={`mada-${med.codeProduit}-${idx}`}
                                  onClick={() => {
                                    setSelectedMadaMed(med);
                                    setSelectedMed(null);
                                  }}
                                  className={`w-full text-left p-3.5 my-1 rounded-xl flex items-start gap-3 transition-all cursor-pointer border ${
                                    isSelected 
                                      ? "bg-emerald-50/80 border-emerald-300 text-emerald-950 shadow-xs" 
                                      : "hover:bg-slate-50 border-slate-100"
                                  }`}
                                >
                                  <div className="mt-0.5 w-7 h-7 rounded-lg bg-emerald-100 text-emerald-700 font-bold text-xs flex items-center justify-center shrink-0">
                                    🇲🇬
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-200">
                                        Code AMM: {med.codeProduit}
                                      </span>
                                      <span className="text-[10px] font-semibold text-slate-500 truncate max-w-[150px]">
                                        {med.laboratoire}
                                      </span>
                                    </div>
                                    <h4 className="text-sm font-bold text-slate-900 line-clamp-2 leading-snug">
                                      {med.nomCommercial}
                                    </h4>
                                    <p className="text-xs text-slate-600 mt-1">
                                      <span className="font-semibold text-slate-700">DCI:</span> {med.dci}
                                    </p>
                                    <p className="text-[11px] text-slate-400 mt-0.5 truncate">
                                      {med.presentation}
                                    </p>
                                  </div>
                                  <ChevronRight className={`w-5 h-5 self-center shrink-0 transition-transform ${
                                    isSelected ? "text-emerald-600 translate-x-1" : "text-slate-300"
                                  }`} />
                                </button>
                              );
                            })}
                          </div>
                        )}

                        {/* ANSM French registry results */}
                        {searchResults.length > 0 && (
                          <div className="pt-2">
                            {madaResults.length > 0 && (
                              <div className="px-2 py-1.5 mb-2 bg-blue-50 text-blue-800 text-[11px] font-bold uppercase tracking-wider rounded-lg border border-blue-200 flex items-center justify-between">
                                <span>🇫🇷 Base Publique ANSM (France)</span>
                                <span className="bg-blue-200 text-blue-900 px-2 py-0.2 rounded-full font-mono text-[10px]">
                                  {searchResults.length}
                                </span>
                              </div>
                            )}
                            {searchResults.map((med, idx) => {
                              const isSelected = selectedMed?.cis === med.cis;
                              const isGen = isLikelyGeneric(med.denomination);
                              return (
                                <button
                                  key={`ansm-${med.cis}-${idx}`}
                                  onClick={() => {
                                    handleSelectMedicament(med);
                                    setSelectedMadaMed(null);
                                  }}
                                  className={`w-full text-left p-3.5 my-1 rounded-xl flex items-start gap-3 transition-all cursor-pointer border ${
                                    isSelected 
                                      ? "bg-teal-50/70 border-teal-200 text-teal-900 shadow-xs" 
                                      : "hover:bg-slate-50 border-slate-100"
                                  }`}
                                >
                                  <div className={`mt-0.5 w-7 h-7 rounded-lg flex items-center justify-center shrink-0 ${
                                    isGen ? "bg-purple-50 text-purple-600" : "bg-teal-50 text-teal-600"
                                  }`}>
                                    <Pill className="w-4 h-4" />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 flex-wrap mb-1">
                                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                                        isGen 
                                          ? "bg-purple-100 text-purple-800 border border-purple-200" 
                                          : "bg-teal-100 text-teal-800 border border-teal-200"
                                      }`}>
                                        {isGen ? "Générique" : "Princeps / Référence"}
                                      </span>
                                      <span className="text-[10px] font-mono text-slate-400">CIS: {med.cis}</span>
                                    </div>
                                    <h4 className="text-sm font-medium text-slate-800 line-clamp-2 leading-snug">
                                      {med.denomination}
                                    </h4>
                                    <p className="text-xs text-slate-500 mt-1 truncate">
                                      {getSubstancesString(med)}
                                    </p>
                                  </div>
                                  <ChevronRight className={`w-5 h-5 self-center shrink-0 transition-transform ${
                                    isSelected ? "text-teal-600 translate-x-1" : "text-slate-300"
                                  }`} />
                                </button>
                              );
                            })}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </div>

              {/* Right Column: Detailed View & Alternates */}
              <div className="lg:col-span-7 flex flex-col gap-6" id="analysis-panel">
                {selectedMadaMed ? (
                  <div className="flex flex-col gap-6">
                    {/* Madagascar Medicine details card */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                      <div className="px-6 py-5 bg-gradient-to-r from-emerald-700 via-teal-800 to-emerald-900 text-white">
                        <div className="flex items-center justify-between gap-2 mb-2">
                          <span className="text-xs bg-white/20 text-white font-bold px-2.5 py-1 rounded-full backdrop-blur-xs flex items-center gap-1.5">
                            🇲🇬 Enregistrement AMM Madagascar
                          </span>
                          <span className="text-xs bg-emerald-900/60 text-emerald-100 font-mono px-2.5 py-1 rounded-full border border-emerald-400/30">
                            Code: {selectedMadaMed.codeProduit}
                          </span>
                        </div>
                        <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                          {selectedMadaMed.nomCommercial}
                        </h2>
                        <p className="text-xs text-emerald-100/90 mt-1 font-medium">
                          DCI: {selectedMadaMed.dci}
                        </p>
                      </div>

                      <div className="p-6 flex flex-col gap-6">
                        {/* Core AMM Attributes */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-200/80">
                          <div>
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                              Dénomination Commune (DCI) :
                            </span>
                            <span className="text-sm font-bold text-slate-900">
                              {selectedMadaMed.dci}
                            </span>
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                              Code Produit (AMM) :
                            </span>
                            <span className="text-sm font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 inline-block">
                              {selectedMadaMed.codeProduit}
                            </span>
                          </div>
                          <div className="sm:col-span-2">
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                              Forme & Présentation :
                            </span>
                            <span className="text-xs font-medium text-slate-800 leading-relaxed">
                              {selectedMadaMed.presentation}
                            </span>
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                              Laboratoire Titulaire :
                            </span>
                            <span className="text-xs font-bold text-slate-800">
                              {selectedMadaMed.laboratoire}
                            </span>
                          </div>
                          <div>
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                              Fabricant :
                            </span>
                            <span className="text-xs font-medium text-slate-700">
                              {selectedMadaMed.fabriquant}
                            </span>
                          </div>
                          {selectedMadaMed.paysFabricant && (
                            <div>
                              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                                Pays de fabrication :
                              </span>
                              <span className="text-xs font-medium text-slate-700">
                                {selectedMadaMed.paysFabricant}
                              </span>
                            </div>
                          )}
                          <div>
                            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block mb-0.5">
                              Statut Enregistrement :
                            </span>
                            <span className="text-xs font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full border border-emerald-200 inline-block">
                              {selectedMadaMed.statut || "Enregistré (Valide)"}
                            </span>
                          </div>
                        </div>

                        {/* Interactive RCP & Equivalent Documents Link */}
                        {selectedMadaMed.hasRcp !== false ? (
                          <div className="p-4 bg-teal-50/70 rounded-2xl border border-teal-200 flex flex-col gap-3">
                            <div className="flex items-center gap-2">
                              <ShieldCheck className="w-5 h-5 text-teal-700 shrink-0" />
                              <div>
                                <h3 className="text-sm font-bold text-teal-950">
                                  Interactions, Posologie & Notice (RCP Officiel)
                                </h3>
                                <p className="text-xs text-teal-800/80">
                                  Consultez la fiche médicale structurée issue du registre ANSM pour la DCI "{selectedMadaMed.dci}".
                                </p>
                              </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-1">
                              <button
                                onClick={() => handleOpenDocForMadaMed(selectedMadaMed, "R")}
                                className="px-4 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-semibold text-xs rounded-xl shadow-2xs flex items-center justify-center gap-2 cursor-pointer transition-all"
                              >
                                <FileText className="w-4 h-4" />
                                <span>Consulter le RCP Médical</span>
                              </button>
                              <button
                                onClick={() => handleOpenDocForMadaMed(selectedMadaMed, "N")}
                                className="px-4 py-2.5 bg-white border border-teal-300 text-teal-800 hover:bg-teal-100 font-semibold text-xs rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
                              >
                                <BookOpen className="w-4 h-4" />
                                <span>Consulter la Notice Patient</span>
                              </button>
                            </div>

                            <button
                              onClick={() => {
                                setSearchQuery(selectedMadaMed.dci.split("+")[0].trim());
                                setRegistryFilter("all");
                                handleSearch(selectedMadaMed.dci.split("+")[0].trim(), "all");
                              }}
                              className="mt-1 text-xs text-teal-700 hover:text-teal-900 font-medium flex items-center justify-center gap-1 hover:underline cursor-pointer"
                            >
                              <Search className="w-3.5 h-3.5" />
                              <span>Rechercher tous les génériques alternatifs pour "{selectedMadaMed.dci}"</span>
                            </button>
                          </div>
                        ) : (
                          <div className="p-4 bg-amber-50/80 rounded-2xl border border-amber-200 flex items-start gap-3 text-amber-900">
                            <Info className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                            <div className="text-xs">
                              <p className="font-bold text-amber-950 mb-0.5">Pas de Fiche RCP Officielle ANSM</p>
                              <p className="text-amber-800/90 leading-relaxed">
                                Ce produit est un produit phytothérapeutique, une préparation traditionnelle ou un produit naturel enregistré localement (AMM Madagascar). Il ne dispose pas de fiche RCP ANSM européenne.
                              </p>
                            </div>
                          </div>
                        )}

                      </div>
                    </div>
                  </div>
                ) : selectedMed ? (
                  <div className="flex flex-col gap-6">
                    
                    {/* Medicine details */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
                      <div className="px-6 py-5 bg-gradient-to-r from-teal-600 to-teal-800 text-white">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="text-xs bg-white/20 text-white font-bold px-2.5 py-1 rounded-full backdrop-blur-xs">
                            Code CIS: {selectedMed.cis}
                          </span>
                          {selectedMed.groupe_generique_id && (
                            <span className="text-xs bg-white/20 text-white font-semibold px-2.5 py-1 rounded-full backdrop-blur-xs flex items-center gap-1">
                              <Layers className="w-3.5 h-3.5" />
                              Groupe Générique #{selectedMed.groupe_generique_id}
                            </span>
                          )}
                        </div>
                        <h2 className="text-lg sm:text-xl font-bold tracking-tight">
                          {selectedMed.denomination}
                        </h2>
                      </div>

                      <div className="p-6 flex flex-col gap-6">
                        {/* Active Ingredients (Compositions) */}
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                            <Activity className="w-4 h-4 text-teal-600" />
                            Formule & Substances Actives (DCI)
                          </h3>
                          {selectedMed.compositions && selectedMed.compositions.length > 0 ? (
                            <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/60 divide-y divide-slate-200/50">
                              {selectedMed.compositions.map((comp, idx) => (
                                <div key={idx} className="py-2.5 first:pt-0 last:pb-0 flex justify-between items-center gap-4">
                                  <div>
                                    <span className="text-sm font-semibold text-slate-800">
                                      {comp.denomination_substance || comp.substance || "Substance Active"}
                                    </span>
                                    {comp.designation_element_pharmaceutique && (
                                      <p className="text-[11px] text-slate-400">{comp.designation_element_pharmaceutique}</p>
                                    )}
                                  </div>
                                  <span className="text-sm font-mono font-medium text-slate-600 bg-white px-2.5 py-1 rounded-md border border-slate-100 shrink-0 shadow-2xs">
                                    {comp.dosage_substance || comp.dosage || "Dosage non précisé"}
                                  </span>
                                </div>
                              ))}
                            </div>
                          ) : (
                            <div className="bg-amber-50 text-amber-800 px-4 py-3 rounded-xl border border-amber-100 text-sm flex gap-2">
                              <Info className="w-5 h-5 shrink-0 mt-0.5" />
                              <p>Aucune information de composition n'est disponible dans l'API publique pour cette spécialité.</p>
                            </div>
                          )}
                        </div>

                        {/* Commercial presentations & Pricing */}
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                            <TrendingDown className="w-4 h-4 text-emerald-600" />
                            Présentations Commerciales & Tarifs Officiels
                          </h3>
                          {selectedMed.presentations && selectedMed.presentations.length > 0 ? (
                            <div className="flex flex-col gap-3">
                              {selectedMed.presentations.map((pres, idx) => {
                                const rate = pres.taux_remboursement || pres.taux;
                                const priceVal = pres.prix;
                                return (
                                  <div key={idx} className="bg-white border border-slate-200 rounded-xl p-4 shadow-2xs flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <div className="flex-1 min-w-0">
                                      <span className="text-xs font-mono font-bold text-slate-400 block mb-1">
                                        CIP13: {pres.cip || pres.cip13 || "Inconnu"}
                                      </span>
                                      <p className="text-xs text-slate-700 font-medium leading-relaxed">
                                        {pres.libelle}
                                      </p>
                                    </div>
                                    
                                    <div className="flex sm:flex-col items-end gap-3 sm:gap-1.5 justify-between w-full sm:w-auto shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                                      <div className="text-right">
                                        <span className="text-xs text-slate-400 block sm:inline">Prix officiel :</span>{" "}
                                        <span className="text-sm font-mono font-bold text-slate-900 bg-slate-50 px-2 py-0.5 rounded-md">
                                          {priceVal ? `${priceVal} €` : "Non précisé"}
                                        </span>
                                      </div>
                                      <div className="text-right">
                                        {rate ? (
                                          <span className="text-xs bg-emerald-50 text-emerald-700 font-bold px-2 py-1 rounded-md border border-emerald-100">
                                            Remboursé à {rate}%
                                          </span>
                                        ) : (
                                          <span className="text-xs bg-slate-100 text-slate-500 font-medium px-2 py-1 rounded-md border border-slate-200">
                                            Non remboursable
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  </div>
                                );
                              })}
                            </div>
                          ) : (
                            <div className="bg-slate-50 border border-slate-200 text-slate-500 p-4 rounded-xl text-xs text-center">
                              Aucune présentation commerciale trouvée pour ce médicament.
                            </div>
                          )}
                        </div>

                        {/* Extra properties */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                          <div>
                            <span className="text-xs text-slate-400 block mb-0.5">Voie(s) d'administration :</span>
                            <span className="text-xs font-medium text-slate-700 bg-slate-100 px-2 py-1 rounded-md inline-block">
                              {selectedMed.voies_administration?.join(", ") || "Non précisée"}
                            </span>
                          </div>
                          <div>
                            <span className="text-xs text-slate-400 block mb-0.5">Statut de commercialisation :</span>
                            <span className={`text-xs font-semibold px-2 py-1 rounded-md inline-block ${
                              selectedMed.etat_commercialisation?.toLowerCase() === "commercialisée" 
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200" 
                                : "bg-amber-50 text-amber-700 border border-amber-200"
                            }`}>
                              {selectedMed.etat_commercialisation || "Inconnu"}
                            </span>
                          </div>
                        </div>

                        {/* Official ANSM Documents & RCP Section */}
                        <div className="pt-4 border-t border-slate-100">
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                            <FileText className="w-4 h-4 text-blue-600" />
                            Documents Officiels ANSM & RCP (Fiches Médicales)
                          </h3>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {/* RCP Button */}
                            <div className="bg-blue-50/60 border border-blue-200/80 rounded-xl p-3.5 flex flex-col justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-blue-600 text-white">
                                    Professionnels
                                  </span>
                                  <span className="text-xs font-bold text-blue-900">RCP Officiel</span>
                                </div>
                                <p className="text-xs text-blue-800/80 leading-snug">
                                  Résumé des Caractéristiques du Produit (Indications, posologie, contre-indications, effets indésirables).
                                </p>
                              </div>
                              <div className="flex gap-2 mt-1">
                                <button
                                  onClick={() => handleOpenDoc(selectedMed.cis, selectedMed.denomination, "R")}
                                  className="flex-1 text-xs font-semibold bg-blue-600 hover:bg-blue-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                                >
                                  <FileText className="w-3.5 h-3.5" />
                                  Consulter le RCP
                                </button>
                                <a
                                  href={`https://base-donnees-publique.medicaments.gouv.fr/affichageDoc.php?specid=${selectedMed.cis}&typedoc=R`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs font-medium text-blue-700 bg-white hover:bg-blue-100 border border-blue-200 px-2.5 py-2 rounded-lg flex items-center justify-center gap-1 transition-colors shrink-0"
                                  title="Ouvrir sur gouv.fr"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </div>

                            {/* Patient Notice Button */}
                            <div className="bg-emerald-50/60 border border-emerald-200/80 rounded-xl p-3.5 flex flex-col justify-between gap-2">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded bg-emerald-600 text-white">
                                    Patients
                                  </span>
                                  <span className="text-xs font-bold text-emerald-900">Notice Patient</span>
                                </div>
                                <p className="text-xs text-emerald-800/80 leading-snug">
                                  Notice officielle d'utilisation (Posologie recommandée, précautions, stockage).
                                </p>
                              </div>
                              <div className="flex gap-2 mt-1">
                                <button
                                  onClick={() => handleOpenDoc(selectedMed.cis, selectedMed.denomination, "N")}
                                  className="flex-1 text-xs font-semibold bg-emerald-600 hover:bg-emerald-700 text-white px-3 py-2 rounded-lg flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                                >
                                  <FileText className="w-3.5 h-3.5" />
                                  Consulter la Notice
                                </button>
                                <a
                                  href={`https://base-donnees-publique.medicaments.gouv.fr/affichageDoc.php?specid=${selectedMed.cis}&typedoc=N`}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-xs font-medium text-emerald-700 bg-white hover:bg-emerald-100 border border-emerald-200 px-2.5 py-2 rounded-lg flex items-center justify-center gap-1 transition-colors shrink-0"
                                  title="Ouvrir la notice sur gouv.fr"
                                >
                                  <ExternalLink className="w-3.5 h-3.5" />
                                </a>
                              </div>
                            </div>
                          </div>

                          <div className="mt-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-[11px] text-slate-500 bg-slate-50 p-3 rounded-xl border border-slate-200/60">
                            <span className="flex items-center gap-1.5">
                              <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                              Source officielle : Base de données publique des médicaments (ANSM / Ministère de la Santé)
                            </span>
                            <a
                              href={`https://base-donnees-publique.medicaments.gouv.fr/extrait.php?specid=${selectedMed.cis}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-teal-700 font-semibold hover:underline flex items-center gap-1 shrink-0"
                            >
                              Fiche gouv.fr <ExternalLink className="w-3 h-3" />
                            </a>
                          </div>
                        </div>

                      </div>
                    </div>

                    {/* Generics alternatives list (fetched automatically using group ID) */}
                    <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6" id="alternatives-section">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2">
                          <Layers className="w-5 h-5 text-purple-600 animate-pulse" />
                          <div>
                            <h3 className="text-sm font-bold text-slate-900">
                              Génériques & Spécialités Alternatives
                            </h3>
                            <p className="text-xs text-slate-500">Même groupe de formule active officielle</p>
                          </div>
                        </div>
                        {selectedMed.groupe_generique_id ? (
                          <span className="text-xs bg-purple-50 text-purple-700 border border-purple-200 px-2.5 py-1 rounded-lg font-bold">
                            Rattaché au Groupe #{selectedMed.groupe_generique_id}
                          </span>
                        ) : (
                          <span className="text-xs bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-lg font-semibold">
                            Aucun groupe associé
                          </span>
                        )}
                      </div>

                      {selectedMed.groupe_generique_id ? (
                        loadingGroup ? (
                          <div className="py-8 flex flex-col items-center text-slate-400">
                            <RefreshCw className="w-6 h-6 animate-spin text-purple-600 mb-2" />
                            <span className="text-xs">Chargement des alternatives du groupe...</span>
                          </div>
                        ) : groupError ? (
                          <div className="p-4 bg-amber-50 text-amber-800 rounded-xl border border-amber-100 text-xs flex gap-2">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{groupError}</span>
                          </div>
                        ) : groupAlternatives.length > 0 ? (
                          <div className="flex flex-col gap-2">
                            <div className="text-xs text-slate-400 bg-slate-50 px-3 py-2 rounded-lg mb-2 flex items-center gap-1.5">
                              <Info className="w-3.5 h-3.5 text-slate-500" />
                              <span>Ce groupe contient <b>{groupAlternatives.length}</b> spécialités d'alternatives thérapeutiques (princeps originaux et génériques de laboratoires) :</span>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[300px] overflow-y-auto pr-1">
                              {groupAlternatives.map((alt, idx) => {
                                const isCurrent = alt.cis === selectedMed.cis;
                                const isGen = isLikelyGeneric(alt.denomination);
                                return (
                                  <div
                                    key={`alt-${alt.cis}-${idx}`}
                                    className={`p-3 rounded-xl border flex items-center justify-between gap-3 transition-all ${
                                      isCurrent 
                                        ? "bg-teal-50/50 border-teal-300 ring-2 ring-teal-500/10" 
                                        : "bg-white hover:bg-slate-50 border-slate-200"
                                    }`}
                                  >
                                    <div className="min-w-0">
                                      <div className="flex items-center gap-1.5 mb-1 flex-wrap">
                                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-sm ${
                                          isGen 
                                            ? "bg-purple-100 text-purple-800" 
                                            : "bg-teal-100 text-teal-800"
                                        }`}>
                                          {isGen ? "Générique" : "Princeps"}
                                        </span>
                                        {isCurrent && (
                                          <span className="text-[10px] bg-slate-900 text-white px-1.5 py-0.5 rounded-sm font-semibold">
                                            Sélectionné
                                          </span>
                                        )}
                                        <span className="text-[9px] text-slate-400 font-mono">CIS: {alt.cis}</span>
                                      </div>
                                      <p className="text-xs font-semibold text-slate-800 line-clamp-1 leading-snug" title={alt.denomination}>
                                        {alt.denomination}
                                      </p>
                                    </div>
                                    {!isCurrent && (
                                      <button
                                        onClick={() => handleSelectMedicament(alt)}
                                        className="text-[10px] text-purple-700 hover:bg-purple-50 hover:text-purple-800 border border-purple-200 font-bold px-2 py-1 rounded-md shrink-0 transition-all cursor-pointer"
                                      >
                                        Analyser
                                      </button>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        ) : (
                          <div className="p-4 bg-slate-50 text-slate-500 border border-slate-200 rounded-xl text-xs text-center">
                            Aucun autre médicament n'est rattaché à ce groupe générique dans l'API.
                          </div>
                        )
                      ) : (
                        <div className="bg-slate-50/60 border border-dashed border-slate-200 rounded-xl p-6 text-center text-slate-500">
                          <HelpCircle className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                          <p className="text-xs font-semibold text-slate-700">Aucun groupe générique associé</p>
                          <p className="text-[11px] text-slate-400 mt-1 max-w-xs mx-auto">
                            Ce médicament n'est pas lié à un groupe générique de substitution. Il n'a donc pas de génériques directs répertoriés.
                          </p>
                        </div>
                      )}
                    </div>

                  </div>
                ) : (
                  <div className="h-full bg-white rounded-2xl border border-slate-200 shadow-xs p-12 flex flex-col items-center justify-center text-center text-slate-400 min-h-[400px]">
                    <div className="w-16 h-16 rounded-full bg-teal-50 flex items-center justify-center text-teal-600 mb-4 animate-bounce">
                      <Search className="w-8 h-8" />
                    </div>
                    <h3 className="text-base font-bold text-slate-800 mb-1">
                      Analyseur de Médicaments
                    </h3>
                    <p className="text-xs text-slate-500 max-w-sm">
                      Faites une recherche sur la gauche et sélectionnez un produit pour explorer sa formule active, ses tarifs et son groupe de génériques officiels.
                    </p>
                    
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 w-full max-w-md text-left">
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-1">
                          <CheckCircle className="w-3.5 h-3.5 text-teal-600" />
                          Substances
                        </span>
                        <p className="text-[10px] text-slate-400">Dénomination Commune Internationale (DCI) et dosage précis.</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-1">
                          <TrendingDown className="w-3.5 h-3.5 text-teal-600" />
                          Remboursement
                        </span>
                        <p className="text-[10px] text-slate-400">Taux officiel de prise en charge de la Sécurité Sociale.</p>
                      </div>
                      <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                        <span className="text-xs font-bold text-slate-700 flex items-center gap-1 mb-1">
                          <Layers className="w-3.5 h-3.5 text-teal-600" />
                          Alternatives
                        </span>
                        <p className="text-[10px] text-slate-400">Génériques équivalents du même groupe thérapeutique.</p>
                      </div>
                    </div>
                  </div>
                )}
              </div>

            </motion.div>
          )}

          {/* DEVELOPER GUIDE TAB */}
          {activeTab === "doc" && (
            <motion.div
              key="doc-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8"
              id="doc-tab-content"
            >
              {/* Left sidebar index */}
              <div className="lg:col-span-3 flex flex-col gap-4">
                <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs sticky top-24">
                  <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Sections du Guide</h3>
                  <div className="flex flex-col gap-1.5">
                    <a href="#code-python" className="text-xs font-medium text-teal-700 hover:text-teal-900 bg-teal-50 px-3 py-2 rounded-lg flex items-center gap-2">
                      <FileText className="w-4 h-4" />
                      1. Client Python Fonctionnel
                    </a>
                    <a href="#architecture" className="text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-3 py-2 rounded-lg flex items-center gap-2">
                      <Server className="w-4 h-4 text-slate-400" />
                      2. Architecture Préconisée
                    </a>
                    <a href="#erreurs" className="text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-3 py-2 rounded-lg flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-slate-400" />
                      3. Gestion des Erreurs & Limits
                    </a>
                    <a href="#ameliorations" className="text-xs font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-50 px-3 py-2 rounded-lg flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-slate-400" />
                      4. Pistes d'Améliorations
                    </a>
                  </div>
                  
                  <div className="mt-6 pt-5 border-t border-slate-100 bg-amber-50/50 p-3 rounded-xl border border-amber-100">
                    <div className="flex gap-1.5 items-start text-[11px] text-amber-800">
                      <ShieldCheck className="w-4 h-4 shrink-0 text-amber-600" />
                      <div>
                        <span className="font-bold">Pas de Clé Requise</span>
                        <p className="text-amber-700/90 mt-0.5">L'API publique française Médicaments FR est ouverte et gratuite d'accès.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right detailed content area */}
              <div className="lg:col-span-9 flex flex-col gap-8">
                
                {/* 1. Python code client */}
                <section id="code-python" className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs scroll-mt-24">
                  <div className="flex items-center justify-between mb-4 flex-wrap gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 font-bold text-sm">1</div>
                      <h2 className="text-base sm:text-lg font-bold text-slate-900">Exemple de Code Client Python</h2>
                    </div>
                    <button
                      onClick={() => copyToClipboard(pythonCode)}
                      className="text-xs bg-slate-100 hover:bg-teal-50 hover:text-teal-700 border border-slate-200 font-bold px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      {copied ? <CheckCircle className="w-4 h-4 text-emerald-600" /> : <Copy className="w-4 h-4" />}
                      <span>{copied ? "Copié !" : "Copier le code"}</span>
                    </button>
                  </div>
                  
                  <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                    Voici un code Python robuste utilisant la bibliothèque <code>requests</code>. Il implémente la recherche intelligente et l'association automatique aux groupes génériques correspondants. Le script inclut des vérifications sur le statut de retour de l'API (ex: Rate-limiting 429).
                  </p>

                  <div className="relative rounded-xl overflow-hidden bg-slate-900 border border-slate-800">
                    <div className="bg-slate-800 px-4 py-2 text-slate-400 text-xs font-mono flex items-center justify-between">
                      <span>medicaments_client.py</span>
                      <span className="text-[10px] text-teal-400 font-bold">Python 3 + Requests</span>
                    </div>
                    <pre className="p-4 text-xs font-mono text-slate-300 overflow-x-auto max-h-[450px]">
                      {pythonCode}
                    </pre>
                  </div>
                </section>

                {/* 2. Architecture precondised */}
                <section id="architecture" className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs scroll-mt-24">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 font-bold text-sm">2</div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">Architecture de l'Application Préconisée</h2>
                  </div>

                  <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                    Pour concevoir un produit réactif, sécurisé et respectueux des contraintes de l'API publique, nous préconisons une architecture <b>Full-Stack (Client/Serveur Proxy)</b> comme celle implémentée sur ce prototype.
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
                      <span className="text-xs font-bold text-slate-800 block mb-2 flex items-center gap-1">
                        <CornerDownRight className="w-3.5 h-3.5 text-teal-600" />
                        A. Frontend (SPA)
                      </span>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        <b>Rôle :</b> Interface Utilisateur Réactive (React / Tailwind).<br />
                        <b>Fonction :</b> Collecte la saisie de l'utilisateur, interroge le backend local sans soucis de CORS, et met en page de façon ergonomique les princeps et génériques.
                      </p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
                      <span className="text-xs font-bold text-slate-800 block mb-2 flex items-center gap-1">
                        <CornerDownRight className="w-3.5 h-3.5 text-teal-600" />
                        B. Backend Proxy (Express)
                      </span>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        <b>Rôle :</b> Passerelle API & Cache local.<br />
                        <b>Fonction :</b> Reçoit les requêtes du navigateur, y applique une couche de cache mémoire (30 min) pour économiser la bande passante et éviter le rate-limiting de l'API publique française.
                      </p>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-xl border border-slate-200/60">
                      <span className="text-xs font-bold text-slate-800 block mb-2 flex items-center gap-1">
                        <CornerDownRight className="w-3.5 h-3.5 text-teal-600" />
                        C. Base Publique Externe
                      </span>
                      <p className="text-xs text-slate-500 leading-relaxed">
                        <b>Rôle :</b> Base de données "Médicaments FR".<br />
                        <b>Fonction :</b> Fournit les informations à jour. Ses données proviennent directement de l'ANSM, de la HAS et de l'Assurance Maladie.
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 p-4 bg-teal-50/50 rounded-xl border border-teal-100 flex gap-3">
                    <Zap className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-teal-900 mb-0.5">Pourquoi passer par un Proxy plutôt qu'un appel direct du navigateur ?</h4>
                      <p className="text-[11px] text-teal-800/90 leading-relaxed">
                        L'API publique française n'autorise pas toujours l'accès direct par le navigateur en fonction des configurations CORS et des contextes de bac à sable (comme l'iFrame de prévisualisation). Le serveur proxy résout instantanément ce problème, permet de cacher les requêtes et peut même simuler un mode hors-ligne.
                      </p>
                    </div>
                  </div>
                </section>

                {/* 3. Error Handling and limits */}
                <section id="erreurs" className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs scroll-mt-24">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 font-bold text-sm">3</div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">Gestion des Erreurs & Rate Limiting</h2>
                  </div>

                  <p className="text-xs text-slate-600 mb-4 leading-relaxed">
                    Voici comment sécuriser votre logique métier face aux situations d'erreurs courantes rencontrées avec l'API publique :
                  </p>

                  <div className="space-y-4">
                    <div className="flex gap-4 items-start border-l-4 border-red-500 bg-red-50/50 p-4 rounded-r-xl">
                      <AlertCircle className="w-5 h-5 text-red-600 shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-red-900 mb-1">Rate Limiting (Code d'erreur HTTP 429)</h4>
                        <p className="text-[11px] text-red-800/90 leading-relaxed">
                          L'API publique limite les requêtes à <b>1000 jetons par IP</b> avec une recharge de <b>3 jetons/seconde</b>. Si vous dépassez cette limite, l'API renvoie un statut <code>429 Too Many Requests</code>. 
                          <br /><b>Conseil :</b> Côté client, interceptez ce code, affichez un message clair demandant d'attendre ("API momentanément indisponible, veuillez patienter quelques secondes") et mettez en place un mécanisme d'attente exponentielle (Exponential Backoff).
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start border-l-4 border-amber-500 bg-amber-50/50 p-4 rounded-r-xl">
                      <Info className="w-5 h-5 text-amber-600 shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-amber-900 mb-1">Médicament non trouvé (Recherche vide)</h4>
                        <p className="text-[11px] text-amber-800/90 leading-relaxed">
                          La recherche multi-mots utilise une logique <b>AND</b>. Si vous saisissez "Doliprane 1000g" (avec un 'g' en trop), l'API renvoie un tableau vide <code>[]</code> avec un code statut <code>200 OK</code>.
                          <br /><b>Conseil :</b> Ne considérez pas cela comme une erreur réseau. Détectez simplement la longueur du tableau retourné. Si <code>len(results) == 0</code>, invitez l'utilisateur à raccourcir sa recherche ou à enlever les termes superflus (ex: rechercher "Doliprane" plutôt que "Doliprane comprimé sécable").
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4 items-start border-l-4 border-purple-500 bg-purple-50/50 p-4 rounded-r-xl">
                      <Layers className="w-5 h-5 text-purple-600 shrink-0" />
                      <div>
                        <h4 className="text-xs font-bold text-purple-900 mb-1">Absence de Groupe Générique (Médicament Isolé)</h4>
                        <p className="text-[11px] text-purple-800/90 leading-relaxed">
                          La plupart des princeps récents ou des médicaments spécialisés (orphelins, innovations récentes, vaccins spécifiques) n'ont pas de génériques associés et la clé <code>groupe_generique_id</code> est nulle ou absente.
                          <br /><b>Conseil :</b> Côté UX, masquez élégamment la section "Génériques" ou affichez un message pédagogique simple : "Ce médicament n'est rattaché à aucun groupe générique de substitution officiel".
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

                {/* 4. Improvement Ideas */}
                <section id="ameliorations" className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-xs scroll-mt-24">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-8 h-8 rounded-lg bg-teal-50 flex items-center justify-center text-teal-600 font-bold text-sm">4</div>
                    <h2 className="text-base sm:text-lg font-bold text-slate-900">Suggestions d'Amélioration & Mode Hors-Ligne</h2>
                  </div>

                  <p className="text-xs text-slate-600 mb-6 leading-relaxed">
                    Si vous souhaitez transformer ce prototype en une application de production robuste, voici 3 axes d'amélioration majeurs à implémenter :
                  </p>

                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                        <Database className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 mb-1">A. Export complet de la base (~20 Mo) & Mode Hors-Ligne</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          L'API propose l'endpoint <code>GET /v1/medicaments/export</code> permettant de télécharger l'intégralité de la base de données française (fichiers JSON ou CSV compilés, pesant environ 20 Mo compressés).
                          <br /><b className="text-slate-700">Implémentation :</b> Mettez en place une tâche planifiée côté serveur (un script de cron quotidien ou bi-quotidien) qui télécharge l'export, analyse le fichier, et l'injecte dans une base locale comme <b>SQLite</b> ou <b>PostgreSQL</b>. Votre application n'interrogera plus l'API distante en temps réel, garantissant des temps de réponse inférieurs à 5ms et une disponibilité de 100% même sans connexion internet !
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 mb-1">B. Mise en cache persistante (Redis ou MongoDB)</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Dans ce prototype, nous utilisons un cache en mémoire vive (RAM) de type <code>Map()</code>. Si le serveur redémarre, le cache est vidé.
                          <br /><b className="text-slate-700">Implémentation :</b> Pour un vrai service de production, utilisez un store de cache persistant externe comme <b>Redis</b> ou <b>Memcached</b>. Vous pourrez y stocker les recherches fréquentes avec une durée de vie (TTL) d'un jour, respectant ainsi parfaitement les serveurs de l'État tout en augmentant la vitesse pour vos utilisateurs.
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-4">
                      <div className="w-10 h-10 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
                        <Sparkles className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-sm font-bold text-slate-900 mb-1">C. Suggestions d'auto-complétion à la saisie (Debounce)</h4>
                        <p className="text-xs text-slate-500 leading-relaxed">
                          Plutôt que d'attendre que l'utilisateur clique sur "Rechercher", vous pouvez lancer la recherche automatiquement après chaque frappe de touche.
                          <br /><b className="text-slate-700">Implémentation :</b> Utilisez une fonction de <b>Debounce</b> (d'au moins 300ms) pour éviter de déclencher une requête à chaque lettre saisie, ce qui épuiserait votre rate-limiting en quelques secondes. Dès que l'utilisateur s'arrête d'écrire, lancez l'appel API en tâche de fond.
                        </p>
                      </div>
                    </div>
                  </div>
                </section>

              </div>
            </motion.div>
          )}

          {/* CACHE MONITOR TAB */}
          {activeTab === "cache" && (
            <motion.div
              key="cache-tab"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="max-w-3xl mx-auto"
              id="cache-tab-content"
            >
              <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
                <div className="flex items-center justify-between border-b border-slate-100 pb-5 mb-6 flex-wrap gap-4">
                  <div>
                    <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Database className="w-5 h-5 text-teal-600" />
                      Moniteur de Cache du Serveur Proxy
                    </h2>
                    <p className="text-xs text-slate-500">Statut du cache mémoire local configuré dans server.ts</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <button
                      onClick={fetchCacheStatus}
                      className="px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      Rafraîchir
                    </button>
                    
                    <button
                      onClick={handleClearCache}
                      className="px-3 py-2 bg-rose-50 hover:bg-rose-100 text-rose-700 border border-rose-200 text-xs font-semibold rounded-lg flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      Vider le cache
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">Requêtes actuellement en Cache</span>
                      <span className="text-xl font-bold text-slate-800">{cacheSize} requêtes</span>
                    </div>
                  </div>

                  <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl flex items-center gap-4">
                    <div className="w-10 h-10 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs text-slate-400 block">Durée de validité (TTL)</span>
                      <span className="text-sm font-bold text-slate-800">30 minutes</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Liste des URL stockées :</h3>
                  {cacheItems.length > 0 ? (
                    <div className="border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-100 max-h-[300px] overflow-y-auto">
                      {cacheItems.map((item, idx) => (
                        <div key={idx} className="p-3.5 bg-white flex items-center justify-between gap-4 text-xs">
                          <div className="min-w-0 flex-1">
                            <span className="font-mono text-slate-500 truncate block text-[11px]" title={item.url}>
                              {item.url}
                            </span>
                          </div>
                          <span className="text-emerald-700 font-medium bg-emerald-50 px-2 py-1 rounded-sm border border-emerald-100 shrink-0 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {item.timeLeftSeconds}s restantes
                          </span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-slate-50 border border-slate-200/60 text-slate-500 p-8 rounded-xl text-center text-xs">
                      <Info className="w-6 h-6 text-slate-300 mx-auto mb-2" />
                      Le cache est actuellement vide. Lancez une recherche pour voir les appels s'enregistrer en direct !
                    </div>
                  )}
                </div>

                <div className="mt-8 pt-6 border-t border-slate-100 bg-teal-50/50 p-4 rounded-xl border border-teal-100/50 text-[11px] text-teal-800 leading-relaxed">
                  <span className="font-bold block mb-1">🧪 Comment tester le cache ?</span>
                  <ol className="list-decimal pl-4 space-y-1">
                    <li>Allez sur l'onglet <b>Recherche & Analyse</b> et saisissez un médicament (ex: "Doliprane").</li>
                    <li>La première recherche interroge le serveur public (temps d'appel standard).</li>
                    <li>Recliquez sur "Rechercher" ou sur un exemple identique : l'affichage est <b>instantané (0ms)</b> car l'URL est servie par le cache local.</li>
                    <li>Revenez ici pour voir l'URL enregistrée et la durée de validité restante !</li>
                  </ol>
                </div>

              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* RCP / Notice Modal Overlay */}
      <RcpViewerModal docModal={docModal} onClose={() => setDocModal(null)} />

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-6 mt-12 text-slate-400 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© 2026 Assistant Médicaments FR - Conçu pour les développeurs & professionnels de santé.</p>
          <p className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-teal-600" />
            Sources officielles ANSM / HAS / Assurance Maladie via api-medicaments.fr
          </p>
        </div>
      </footer>
    </div>
  );
}
