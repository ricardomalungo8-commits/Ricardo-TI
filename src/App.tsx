import React, { useState, useEffect } from "react";
import { ProfessionalCV } from "./types";
import { SAMPLE_REsumes } from "./data";
import ResumeRender from "./components/ResumeRender";
import {
  FileText,
  Sparkles,
  Search,
  BookOpen,
  Briefcase,
  Copy,
  Trash2,
  Plus,
  Compass,
  FileCheck2,
  AlertCircle,
  Clock,
  Globe,
  HelpCircle,
  Lightbulb,
  CheckCircle2,
  Languages,
} from "lucide-react";

export default function App() {
  const [lang, setLang] = useState<"pt" | "en">("pt");
  
  // App lists and local database
  const [savedCVs, setSavedCVs] = useState<ProfessionalCV[]>([]);
  const [activeCV, setActiveCV] = useState<ProfessionalCV | null>(null);

  // Form parameters for creating a new resume
  const [newFullName, setNewFullName] = useState("");
  const [newTargetRole, setNewTargetRole] = useState("");
  const [newField, setNewField] = useState("Tecnologia");
  const [newInitialExperience, setNewInitialExperience] = useState("");

  // Vacancy tailoring parameters
  const [targetVacancy, setTargetVacancy] = useState("");
  
  // Status and logs
  const [loading, setLoading] = useState(false);
  const [loadingStep, setLoadingStep] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [hasApiKey, setHasApiKey] = useState<boolean | null>(null);
  const [optimizationNotes, setOptimizationNotes] = useState<string | null>(null);

  // Localization translation definitions
  const t = {
    pt: {
      appName: "PLIGHT AI CV Builder",
      appSlogan: "Gerador, Editor e Otimizador de Currículos Profissionais",
      badgeActive: "IA Conectada com Rigor",
      badgeNoKey: "IA Offline (Usando Local)",
      keyWarning: "Chave GEMINI_API_KEY ausente ou incorreta no painel. Insira-a para desbloquear a Otimização e Geração Automática por IA.",
      sidebarHeader: "A sua Biblioteca de Currículos",
      btnNewBlank: "Criar em Branco",
      btnLoadExamples: "Recarregar Exemplos",
      noSaved: "Não possui currículos guardados nesta sessão.",
      emptySelectorText: "Selecione ou crie um currículo para começar a editar.",
      
      // AI Creator tab
      tabCreateHeader: "Gera Código de Currículo com IA",
      lblFullName: "Nome Completo",
      lblTargetRole: "Cargo / Posição Alvo",
      lblField: "Área de Atuação",
      lblInitialExp: "Experiência Curta / Notas Principais",
      fieldTech: "Tecnologia / TI",
      fieldBiz: "Negócios & Administração",
      fieldMarketing: "Marketing & Comunicação",
      fieldFinance: "Finanças & Contabilidade",
      fieldSales: "Vendas & Atendimento",
      phIntialExp: "Ex: Tenho 3 anos de experiência em vendas no retalho e trabalhei com liderança de equipas...",
      btnGenerateCV: "Gerar Currículo por IA",
      
      // CV Tailoring Tab
      tabOptimizeHeader: "Personalizar Consoante a Vaga",
      lblVacancy: "Copiar e Colar a Vaga de Emprego",
      phVacancy: "Cole aqui os requisitos do LinkedIn, funções e conhecimentos exigidos para a vaga que deseja se candidatar...",
      btnTailor: "Otimizar Currículo para a Vaga",
      blankAlert: "Por favor crie ou selecione um Currículo na Biblioteca antes para que a Inteligência Artificial possa otimizar os seus dados para esta vaga.",
      
      // Loading states
      stepWriting: "Analisando perfil corporativo...",
      stepStructuring: "Estruturando currículo nos padrões rigorosos...",
      stepFinalizing: "Sincronizando conquistas em português...",
      stepTailoring: "Fazendo correspondência rigorosa com as palavras-chave da vaga...",
      stepNotes: "Gerando relatório estratégico de otimização ATS...",
      
      // Optimization notes panel
      reportTitle: "Relatório de Otimização e Ajustes IA:",
      reportHelp: "O Currículo foi modificado de forma adaptativa. Veja os principais termos técnicos incorporados para aumentar a sua compatibilidade com o algoritmo recrutador.",
      
      placeholderMainTitle: "Crie um Currículo Excelente",
      placeholderMainDesc: "Use a biblioteca na barra lateral para começar com os modelos profissionalmente predefinidos (em português ou inglês), clique direto no currículo para editar qualquer palavra ou cole uma vaga para otimizar.",
      duplicateLabel: "Duplicar",
      deleteLabel: "Eliminar",
      createdSuccess: "Novo currículo criado!",
      tailorSuccess: "Currículo personalizado para a vaga com total rigor!",
      duplicateSuccess: "Currículo duplicado!",
      blankSuccess: "Modelo em branco criado! Clique em qualquer campo da folha para editar.",
      btnImportJson: "Importar Cópia (JSON)",
    },
    en: {
      appName: "PLIGHT AI CV Builder",
      appSlogan: "Professional Resume Generator, Editor & Talent Optimizer",
      badgeActive: "AI Core Online & Rigorous",
      badgeNoKey: "AI Offline Mode (Using Local)",
      keyWarning: "Missing GEMINI_API_KEY in Secrets. Please configure to unleash AI Geração and Vacancy Optimization.",
      sidebarHeader: "Your Resume Library",
      btnNewBlank: "Create Blank CV",
      btnLoadExamples: "Reload Standard Samples",
      noSaved: "No saved resumes in this session.",
      emptySelectorText: "Select or create a resume to begin editing.",

      // AI Creator tab
      tabCreateHeader: "Generate Draft Resume with AI",
      lblFullName: "Full Name",
      lblTargetRole: "Target Position / Title",
      lblField: "Field of Expertise",
      lblInitialExp: "Short Bio / Previous experience notes",
      fieldTech: "Technology / IT",
      fieldBiz: "Business & Management",
      fieldMarketing: "Marketing & Communication",
      fieldFinance: "Finance & Accounting",
      fieldSales: "Sales & Client Service",
      phIntialExp: "E.g. I have 4 years in logistics, handled client coordination in Lisbon...",
      btnGenerateCV: "Generate AI Draft Resume",

      // CV Tailoring Tab
      tabOptimizeHeader: "Tailor to Specific Job Listing",
      lblVacancy: "Paste the Target Job Description",
      phVacancy: "Paste requirements, keyword listings and responsibilities from LinkedIn or Indeed here...",
      btnTailor: "Tailor Resume to Vacancy",
      blankAlert: "Please create or select an active Resume in the library first, so the AI knows what data to adapt.",

      // Loading states
      stepWriting: "Reviewing professional profile coordinates...",
      stepStructuring: "Structuring high-contrast resume template parameters...",
      stepFinalizing: "Drafting bullet points with powerful active verbs...",
      stepTailoring: "Performing rigorous semantic match with the vacancy's keyword taxonomy...",
      stepNotes: "Formulating ATS parsing reports and strategy metrics...",

      // Optimization notes panel
      reportTitle: "AI Optimization Advisor Notes:",
      reportHelp: "Your resume has been tailored dynamically. See the key vocabulary and context adjustments updated for maximizing resume parsing compatibility.",

      placeholderMainTitle: "Craft an Impressive Resume",
      placeholderMainDesc: "Select one of the pre-configured starter resumes from the left panel, click directly on any element in the paper preview to edit, or paste a vacancy criteria list to tailor with AI.",
      duplicateLabel: "Duplicate",
      deleteLabel: "Delete",
      createdSuccess: "New resume drafted!",
      tailorSuccess: "Resume tailored to job description with rigorous detail!",
      duplicateSuccess: "Resume duplicated successfully!",
      blankSuccess: "Blank CV layout generated! Click any text placeholder in the document area to fill.",
      btnImportJson: "Import Backup (JSON)",
    }
  }[lang];

  // Load configured keys and database on mount
  useEffect(() => {
    // Check API Key
    const checkConfig = async () => {
      try {
        const res = await fetch("/api/config");
        const data = await res.json();
        setHasApiKey(data.hasApiKey);
      } catch (e) {
        console.error("Failed to check server API status", e);
        setHasApiKey(false);
      }
    };
    checkConfig();

    // Load from LocalStorage
    const stored = localStorage.getItem("plight_resumes_database_v2");
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as ProfessionalCV[];
        setSavedCVs(parsed);
        if (parsed.length > 0) {
          setActiveCV(parsed[0]);
        }
      } catch (err) {
        console.error("Failed to load saved database from LocalStorage", err);
      }
    } else {
      // First time loading: pre-populate with sample resumes
      setSavedCVs(SAMPLE_REsumes);
      localStorage.setItem("plight_resumes_database_v2", JSON.stringify(SAMPLE_REsumes));
      setActiveCV(SAMPLE_REsumes[0]);
    }
  }, []);

  // Save changes automatically
  const persistChanges = (newList: ProfessionalCV[]) => {
    setSavedCVs(newList);
    localStorage.setItem("plight_resumes_database_v2", JSON.stringify(newList));
  };

  // Sync active CV updates to list
  const updateActiveCV = (updated: ProfessionalCV) => {
    setActiveCV(updated);
    const updatedList = savedCVs.map((item) => (item.id === updated.id ? updated : item));
    persistChanges(updatedList);
  };

  // Create a brand new blank CV (Default model)
  const handleCreateBlankNode = () => {
    const defaultCV: ProfessionalCV = {
      id: "cv_" + Date.now(),
      title: lang === "pt" ? "Currículo em Branco" : "Blank Resume Model",
      fullName: lang === "pt" ? "Seu Nome Completo" : "Your Full Name",
      headline: lang === "pt" ? "Profissão principal / Título de Destaque" : "Professional Headline / Summary Title",
      email: "seuemail@provedor.com",
      phone: "+351 900 000 000",
      location: lang === "pt" ? "Lisboa, Portugal" : "Lisbon, Portugal",
      linkedin: "linkedin.com/in/perfil-exemplo",
      website: "oseusite.com",
      summary: lang === "pt" 
        ? "Escreva de forma sucinta um parágrafo que resume as suas maiores competências profissionais e objetivos na carreira."
        : "Explain in a concise summary your prominent technical qualities, achievements, and mid-term professional objects.",
      experience: [
        {
          role: lang === "pt" ? "Cargo Recente" : "Recent Professional Role",
          company: "Empresa S.A.",
          location: "Lisboa",
          period: "2023 - Present",
          description: lang === "pt" 
            ? "• Detalhe uma tarefa importante com foco em objetivos resolvidos.\n• Mostre números, como faturamento melhorado ou custos diminuídos."
            : "• Detail a key responsibility focused on concrete problem solving.\n• Spotlight metrics, like cost reduction or revenue increase."
        }
      ],
      education: [
        {
          degree: lang === "pt" ? "Mestrado / Licenciatura em Ciências" : "Degree or Specialized Course",
          school: "Instituição de Ensino",
          location: "Portugal",
          period: "2018 - 2022"
        }
      ],
      skills: ["Comunicação", "Resolução de Problemas", "Gestão de Tempo"],
      languages: [{ name: "Português", level: "Nativo" }],
      certifications: ["Certificação Profissional"],
      templateStyle: "modern",
      colorTheme: "slate",
      createdAt: new Date().toLocaleDateString()
    };

    const expanded = [defaultCV, ...savedCVs];
    persistChanges(expanded);
    setActiveCV(defaultCV);
    setOptimizationNotes(null);
    alert(t.blankSuccess);
  };

  // Import JSON backup file
  const handleImportJsonFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string) as ProfessionalCV;
        if (!parsed.fullName || !parsed.experience) {
          throw new Error("Invalid format");
        }
        
        const importedCV: ProfessionalCV = {
          ...parsed,
          id: "cv_imported_" + Date.now(),
          title: parsed.title ? `♻️ ${parsed.title}` : `♻️ Importado (${parsed.fullName})`,
          createdAt: new Date().toLocaleDateString()
        };

        const expanded = [importedCV, ...savedCVs];
        persistChanges(expanded);
        setActiveCV(importedCV);
        setOptimizationNotes(null);
        alert(lang === "pt" ? "Currículo importado com sucesso da sua cópia de segurança!" : "Resume backup imported successfully!");
      } catch (err) {
        alert(lang === "pt" ? "Ficheiro inválido. Por favor certifique-se que o ficheiro JSON está íntegro." : "Invalid file format. Make sure the JSON file is correct.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  // Duplicate an existing CV
  const handleDuplicateCV = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const source = savedCVs.find((item) => item.id === id);
    if (!source) return;

    const copyCV: ProfessionalCV = {
      ...source,
      id: "cv_" + Date.now(),
      title: `${source.title} (Cópia)`,
      createdAt: new Date().toLocaleDateString()
    };

    const expanded = [copyCV, ...savedCVs];
    persistChanges(expanded);
    setActiveCV(copyCV);
    alert(t.duplicateSuccess);
  };

  // Delete resume
  const handleDeleteCV = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (!window.confirm(lang === "pt" ? "Tem a certeza que deseja excluir este currículo?" : "Are you sure you want to delete this resume?")) {
      return;
    }

    const filtered = savedCVs.filter((item) => item.id !== id);
    persistChanges(filtered);
    
    if (activeCV && activeCV.id === id) {
      setActiveCV(filtered.length > 0 ? filtered[0] : null);
      setOptimizationNotes(null);
    }
  };

  // Restore defaults
  const handleReloadExamples = () => {
    if (window.confirm(lang === "pt" ? "Isto irá reiniciar a sua biblioteca local para os exemplos iniciais. Deseja continuar?" : "This resets your local library database to standard presets. Continue?")) {
      setSavedCVs(SAMPLE_REsumes);
      localStorage.setItem("plight_resumes_database_v2", JSON.stringify(SAMPLE_REsumes));
      setActiveCV(SAMPLE_REsumes[0]);
      setOptimizationNotes(null);
    }
  };

  // Trigger Step Simulators for AI visual engagement
  const handleSimulateSteps = (mode: "create" | "tailor") => {
    const steps = mode === "create" 
      ? [t.stepWriting, t.stepStructuring, t.stepFinalizing] 
      : [t.stepWriting, t.stepTailoring, t.stepNotes];
    
    let currentIdx = 0;
    setLoadingStep(steps[0]);
    const timer = setInterval(() => {
      currentIdx++;
      if (currentIdx < steps.length) {
        setLoadingStep(steps[currentIdx]);
      } else {
        clearInterval(timer);
      }
    }, 2500);

    return () => clearInterval(timer);
  };

  // CALL SERVER BACKEND: Build completely new cv
  const handleAICreateDraft = async () => {
    if (!newFullName.trim() || !newTargetRole.trim()) {
      setError(lang === "pt" ? "Por favor informe o Nome e o Cargo Desejado." : "Please fill Name and Target Position first.");
      return;
    }

    setLoading(true);
    setError(null);
    setOptimizationNotes(null);

    const cleaner = handleSimulateSteps("create");

    try {
      const response = await fetch("/api/cv/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: newFullName,
          targetRole: newTargetRole,
          field: newField,
          initialExperience: newInitialExperience,
          language: lang
        })
      });

      if (!response.ok) {
        throw new Error(lang === "pt" ? "Falha na resposta do servidor AI." : "AI draft server experienced an exception error.");
      }

      const rawJson = await response.json();

      // Incorporate into a brand-new professional CV construct
      const newDraftedCV: ProfessionalCV = {
        id: "cv_" + Date.now(),
        title: `${rawJson.headline?.split("|")[0]?.trim() || newTargetRole} (Gerado IA)`,
        fullName: rawJson.fullName || newFullName,
        headline: rawJson.headline || `${newTargetRole} Consultant`,
        email: "seu.email@exemplo.com",
        phone: "+351 912 345 678",
        location: "Lisboa, Portugal",
        summary: rawJson.summary || "",
        experience: rawJson.experience || [],
        education: rawJson.education || [],
        skills: rawJson.skills || [],
        languages: [{ name: lang === "pt" ? "Português" : "Portuguese", level: lang === "pt" ? "Nativo" : "Native" }],
        certifications: rawJson.certifications || [],
        templateStyle: "modern",
        colorTheme: "indigo",
        createdAt: new Date().toLocaleDateString()
      };

      const expanded = [newDraftedCV, ...savedCVs];
      persistChanges(expanded);
      setActiveCV(newDraftedCV);
      
      // Clean form
      setNewFullName("");
      setNewTargetRole("");
      setNewInitialExperience("");

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Erro inseperado na geração.");
    } finally {
      setLoading(false);
      cleaner();
    }
  };

  // CALL SERVER BACKEND: Custom tailor current CV to vacancy (Job description)
  const handleAITailorCV = async () => {
    if (!activeCV) {
      setError(t.blankAlert);
      return;
    }
    if (!targetVacancy.trim()) {
      setError(lang === "pt" ? "Cole a descrição ou requisitos da vaga para prosseguir." : "Paste a vacancy listing requirements description first.");
      return;
    }

    setLoading(true);
    setError(null);
    setOptimizationNotes(null);

    const cleaner = handleSimulateSteps("tailor");

    try {
      const response = await fetch("/api/cv/tailor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          cvData: activeCV,
          targetVacancy: targetVacancy,
          language: lang
        })
      });

      if (!response.ok) {
        throw new Error("Vacancy Tailoring backend returned unsuccessful response status.");
      }

      const modifiedJson = await response.json();

      // Map back onto the active CV
      const tailoredCV: ProfessionalCV = {
        ...activeCV,
        fullName: modifiedJson.fullName || activeCV.fullName,
        headline: modifiedJson.headline || activeCV.headline,
        summary: modifiedJson.summary || activeCV.summary,
        skills: modifiedJson.skills || activeCV.skills,
        experience: modifiedJson.experience || activeCV.experience,
        education: modifiedJson.education || activeCV.education,
        certifications: modifiedJson.certifications || activeCV.certifications,
        targetVacancy: targetVacancy
      };

      // Set advisor notes explaining AI's logic
      setOptimizationNotes(modifiedJson.optimizationNotes || "Otimizações de correspondência semântica concluídas.");

      // Save list
      updateActiveCV(tailorCVTitleUpdate(tailoredCV));
      setTargetVacancy("");

    } catch (err: any) {
      console.error(err);
      setError(err.message || "Paradox or error performing vacancy custom optimization.");
    } finally {
      setLoading(false);
      cleaner();
    }
  };

  const tailorCVTitleUpdate = (cvObj: ProfessionalCV): ProfessionalCV => {
    // Modify draft title internal label to show it is targeted for reference
    if (!cvObj.title.includes("🔗")) {
      cvObj.title = `${cvObj.title} 🔗 (Focada)`;
    }
    return cvObj;
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-3 md:p-6" id="applet-viewport-root">
      
      {/* Background aesthetic highlights */}
      <div className="absolute top-0 left-1/4 w-[400px] h-[150px] bg-indigo-500/5 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-20 right-1/4 w-[400px] h-[150px] bg-amber-500/5 blur-[120px] pointer-events-none rounded-full" />

      <main className="max-w-7xl mx-auto space-y-6 relative z-10 select-none">
        
        {/* APP BRAND BAR / HEADER */}
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-slate-900" id="header-brand-bar">
          <div className="flex items-center space-x-3.5 select-text">
            <div className="p-2.5 bg-gradient-to-tr from-indigo-600 to-amber-500 text-slate-950 rounded-2xl shadow-xl ring-4 ring-indigo-500/10">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] uppercase font-bold tracking-widest bg-amber-500/15 text-amber-500 px-2.5 py-0.5 rounded border border-amber-500/20">
                  CV IA Rigoroso
                </span>
                {hasApiKey !== false ? (
                  <span className="text-[10px] flex items-center bg-green-500/10 text-green-400 border border-green-500/20 px-2 py-0.5 rounded">
                    <CheckCircle2 className="w-3 h-3 mr-1" /> {t.badgeActive}
                  </span>
                ) : (
                  <span className="text-[10px] flex items-center bg-amber-500/10 text-amber-500 border border-amber-500/20 px-2 py-0.5 rounded animate-pulse">
                    <AlertCircle className="w-3 h-3 mr-1" /> {t.badgeNoKey}
                  </span>
                )}
              </div>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tight mt-1">
                {t.appName}
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">{t.appSlogan}</p>
            </div>
          </div>

          {/* Localization English/Portuguese Toggle */}
          <div className="flex items-center bg-slate-900 border border-slate-850 p-1 rounded-xl text-xs" id="lang-menu">
            <span className="text-slate-500 hidden sm:flex items-center px-2 font-bold text-[10px] uppercase tracking-wider">
              <Globe className="w-3.5 h-3.5 mr-1" />
              Idioma / Language:
            </span>
            <div className="flex bg-slate-950 p-1 rounded-lg border border-slate-900">
              <button
                id="lang-btn-pt"
                type="button"
                onClick={() => setLang("pt")}
                className={`px-3 py-1.5 rounded-md font-bold transition-all ${
                  lang === "pt" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                PT-PT
              </button>
              <button
                id="lang-btn-en"
                type="button"
                onClick={() => setLang("en")}
                className={`px-3 py-1.5 rounded-md font-bold transition-all ${
                  lang === "en" ? "bg-amber-500 text-slate-950" : "text-slate-400 hover:text-white"
                }`}
              >
                EN-US
              </button>
            </div>
          </div>
        </header>

        {/* Warning card for offline mode */}
        {hasApiKey === false && (
          <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-500 text-xs flex items-start gap-3">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block mb-0.5">Offline Playground Mode:</span>
              <p className="leading-relaxed text-slate-300">{t.keyWarning}</p>
            </div>
          </div>
        )}

        {/* MAIN BODY WORKSPACE GRID */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="main-application-panel">
          
          {/* LEFT SIDEBAR: LIST, DESIGN CREATOR AND CUSTOM OPTIMIZER (5/12) */}
          <div className="lg:col-span-5 space-y-5" id="controls-left-side">
            
            {/* 1. LIBRARY OF SAVED SYSTEM RESUMES */}
            <div className="bg-slate-900/40 border border-slate-900 p-5 rounded-2xl space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center">
                  <BookOpen className="w-4 h-4 text-indigo-400 mr-2" />
                  {t.sidebarHeader}
                </span>
                
                <span className="text-[10px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-900">
                  {savedCVs.length} total
                </span>
              </div>

              {/* Sidebar Library Scroller */}
              {savedCVs.length > 0 ? (
                <div className="grid grid-cols-1 gap-2.5 max-h-[220px] overflow-y-auto pr-1" id="saved-cvs-grid">
                  {savedCVs.map((item) => {
                    const isSelected = activeCV?.id === item.id;
                    return (
                      <div
                        key={item.id}
                        id={`saved-cv-item-${item.id}`}
                        onClick={() => {
                          setActiveCV(item);
                          setOptimizationNotes(null);
                        }}
                        className={`p-3 rounded-xl border text-left transition select-none flex items-center justify-between gap-2 cursor-pointer ${
                          isSelected
                            ? "bg-slate-900 border-indigo-500 ring-2 ring-indigo-500/25 shadow-inner"
                            : "bg-slate-950/60 border-slate-900/80 hover:bg-slate-900/50 hover:border-slate-800"
                        }`}
                      >
                        <div className="flex-1 min-w-0">
                          <h4 className="text-xs font-bold text-slate-200 truncate font-sans">
                            {item.title}
                          </h4>
                          <p className="text-[10px] text-slate-400 font-medium truncate mt-0.5">
                            {item.fullName} | {item.headline?.split("|")[0]}
                          </p>
                        </div>

                        {/* Duplication / Deletion list buttons */}
                        <div className="flex items-center space-x-1 shrink-0">
                          <button
                            id={`btn-duplicate-saved-cv-${item.id}`}
                            type="button"
                            onClick={(e) => handleDuplicateCV(item.id, e)}
                            className="p-1.5 text-slate-500 hover:text-indigo-400 hover:bg-indigo-500/10 rounded transition"
                            title={t.duplicateLabel}
                          >
                            <Copy className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            id={`btn-delete-saved-cv-${item.id}`}
                            type="button"
                            onClick={(e) => handleDeleteCV(item.id, e)}
                            className="p-1.5 text-slate-500 hover:text-red-400 hover:bg-red-500/10 rounded transition"
                            title={t.deleteLabel}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-6 text-xs text-slate-600 border border-slate-900 border-dashed rounded-xl">
                  {t.noSaved}
                </div>
              )}

              {/* Sidebar Action Buttons */}
              <div className="space-y-2.5 pt-1">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    id="btn-sidebar-new-blank"
                    type="button"
                    onClick={handleCreateBlankNode}
                    className="flex items-center justify-center p-2.5 border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300 rounded-xl text-xs font-extrabold transition cursor-pointer"
                  >
                    <Plus className="w-4 h-4 mr-1.5 text-indigo-400" />
                    {t.btnNewBlank}
                  </button>

                  <button
                    id="btn-sidebar-reload-examples"
                    type="button"
                    onClick={handleReloadExamples}
                    className="flex items-center justify-center p-2.5 border border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-300 rounded-xl text-xs font-bold transition cursor-pointer"
                  >
                    {t.btnLoadExamples}
                  </button>
                </div>

                {/* Hidden File input for JSON backups */}
                <div className="relative">
                  <input
                    id="input-sidebar-import-json-file"
                    type="file"
                    accept=".json"
                    onChange={handleImportJsonFile}
                    className="hidden"
                  />
                  <button
                    id="btn-sidebar-trigger-import-json"
                    type="button"
                    onClick={() => document.getElementById("input-sidebar-import-json-file")?.click()}
                    className="w-full flex items-center justify-center p-2.5 border border-dashed border-slate-800 bg-slate-950 hover:bg-slate-900 text-slate-400 hover:text-white rounded-xl text-xs font-semibold transition cursor-pointer gap-2"
                  >
                    <Languages className="w-3.5 h-3.5 text-emerald-500" />
                    {t.btnImportJson}
                  </button>
                </div>
              </div>

            </div>

            {/* 2. CREATOR TAB: AI RESUME DRAFT DESIGN GENERAL */}
            <div className="bg-slate-900/40 border border-slate-900 p-5 rounded-2xl space-y-3.5 select-text">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center">
                <Sparkles className="w-4 h-4 text-indigo-400 mr-2" />
                {t.tabCreateHeader}
              </span>

              <div className="space-y-3">
                
                {/* Full name input */}
                <div>
                  <label htmlFor="input-newFullName" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {t.lblFullName}
                  </label>
                  <input
                    id="input-newFullName"
                    type="text"
                    value={newFullName}
                    onChange={(e) => setNewFullName(e.target.value)}
                    placeholder="Ex: Ricardo Malungo"
                    className="w-full bg-slate-950/80 border border-slate-905 p-2.5 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-700"
                  />
                </div>

                {/* Target role input */}
                <div>
                  <label htmlFor="input-newTargetRole" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {t.lblTargetRole}
                  </label>
                  <input
                    id="input-newTargetRole"
                    type="text"
                    value={newTargetRole}
                    onChange={(e) => setNewTargetRole(e.target.value)}
                    placeholder="Ex: Consultor BI, Rececionista, Engenheiro Civil"
                    className="w-full bg-slate-950/80 border border-slate-905 p-2.5 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-700"
                  />
                </div>

                {/* Category area */}
                <div>
                  <label htmlFor="select-newField" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {t.lblField}
                  </label>
                  <select
                    id="select-newField"
                    value={newField}
                    onChange={(e) => setNewField(e.target.value)}
                    className="w-full bg-slate-950/80 border border-slate-905 p-2.5 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="Tecnologia">{t.fieldTech}</option>
                    <option value="Business">{t.fieldBiz}</option>
                    <option value="Marketing">{t.fieldMarketing}</option>
                    <option value="Finance">{t.fieldFinance}</option>
                    <option value="Sales">{t.fieldSales}</option>
                  </select>
                </div>

                {/* Micro CV facts */}
                <div>
                  <label htmlFor="textarea-newInitialExperience" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {t.lblInitialExp}
                  </label>
                  <textarea
                    id="textarea-newInitialExperience"
                    rows={2}
                    value={newInitialExperience}
                    onChange={(e) => setNewInitialExperience(e.target.value)}
                    placeholder={t.phIntialExp}
                    className="w-full bg-slate-950/80 border border-slate-905 p-2.5 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-indigo-500 placeholder-slate-700 resize-none font-sans"
                  />
                </div>

                {/* Action builder button */}
                <button
                  id="btn-ai-generate-cv-trigger"
                  type="button"
                  onClick={handleAICreateDraft}
                  disabled={loading || !newFullName || !newTargetRole}
                  className="w-full font-sans py-3 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-black transition cursor-pointer shadow-lg hover:shadow-indigo-500/25 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4 shrink-0" />
                  {t.btnGenerateCV}
                </button>

              </div>
            </div>

            {/* 3. VACANCY TAILORING TAB (CUSTOM MATCH KEYWORD ATS CRITERIA) */}
            <div className="bg-slate-900/40 border border-slate-900 p-5 rounded-2xl space-y-3.5 select-text">
              <span className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center">
                <Compass className="w-4 h-4 text-emerald-400 mr-2" />
                {t.tabOptimizeHeader}
              </span>

              <div className="space-y-3">
                <div className="bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/20 text-[11px] text-slate-350 leading-relaxed font-sans">
                  Insira uma descrição de vaga (requisitos) do mercado moderno para que o currículo seja reestruturado de forma a realçar as vossas conquistas e competências associadas de forma rigorosa.
                </div>

                <div>
                  <label htmlFor="textarea-targetVacancy" className="block text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                    {t.lblVacancy}
                  </label>
                  <textarea
                    id="textarea-targetVacancy"
                    rows={4}
                    value={targetVacancy}
                    onChange={(e) => setTargetVacancy(e.target.value)}
                    placeholder={t.phVacancy}
                    disabled={!activeCV}
                    className="w-full bg-slate-950/80 border border-slate-905 p-3 rounded-xl text-xs text-white focus:outline-none focus:ring-1 focus:ring-emerald-500 placeholder-slate-700 font-sans resize-y"
                  />
                </div>

                {/* Submit vacancy tailor option */}
                <button
                  id="btn-ai-tailor-cv-trigger"
                  type="button"
                  onClick={handleAITailorCV}
                  disabled={loading || !activeCV || !targetVacancy.trim()}
                  className="w-full py-3 bg-emerald-700 hover:bg-emerald-600 disabled:opacity-50 text-white rounded-xl text-xs font-black transition cursor-pointer shadow-lg flex items-center justify-center gap-2"
                >
                  <FileCheck2 className="w-4 h-4 shrink-0" />
                  {t.btnTailor}
                </button>

              </div>
            </div>

          </div>

          {/* RIGHT SIDEBAR: PAPER PREVIEW & LIVE CANVAS AND DETAILS Relatórios (7/12) */}
          <div className="lg:col-span-7 space-y-5" id="display-right-side">
            
            {/* Server communication standard error panel */}
            {error && (
              <div className="p-4 bg-red-500/15 border border-red-500/25 rounded-2xl text-red-400 text-xs flex gap-2">
                <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold block mb-0.5">Erro detectado:</span>
                  <p>{error}</p>
                </div>
              </div>
            )}

            {/* AI Optimization Relay Notes (Glow effect ATS checklist) */}
            {optimizationNotes && activeCV && (
              <div className="p-4 bg-slate-900/60 border border-emerald-500/30 rounded-2xl space-y-2 relative select-text" id="ai-optimization-report-box">
                <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <CheckCircle2 className="w-4.5 h-4.5" />
                  <span>{t.reportTitle}</span>
                </div>
                <div className="text-[11px] text-slate-300 leading-relaxed font-sans bg-slate-950/50 p-3 rounded-xl border border-slate-900 shadow-inner">
                  <p className="font-semibold text-slate-400 mb-1">{t.reportHelp}</p>
                  <div className="mt-1 whitespace-pre-line text-emerald-300 font-medium">
                    {optimizationNotes}
                  </div>
                </div>
              </div>
            )}

            {/* Interactive loaders */}
            {loading ? (
              <div className="bg-slate-900/30 aspect-[1/1.4] w-full rounded-2xl border border-slate-900 flex flex-col items-center justify-center p-8 space-y-4" id="matrix-loading-viewport">
                <div className="relative">
                  <div className="w-14 h-14 rounded-full border-4 border-slate-800 border-t-amber-500 animate-spin" />
                  <Sparkles className="w-5 h-5 text-amber-500 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                </div>
                <div className="text-center max-w-sm space-y-1.5 font-sans">
                  <h3 className="text-xs font-black tracking-widest text-white uppercase animate-pulse">
                    Sincronizando Inteligência Artificial
                  </h3>
                  <div className="text-xs text-amber-500 font-mono bg-slate-950/80 px-4 py-2 rounded-xl border border-amber-500/10 shadow-inner">
                    {loadingStep || "Aguardando canal de dados..."}
                  </div>
                  <p className="text-[10px] text-slate-500 leading-relaxed pt-1">
                    Isso leva cerca de 10-15 segundos. Estamos a gerar dados rigorosamente estruturados para otimizar os seus resultados nos processos seletivos.
                  </p>
                </div>
              </div>
            ) : activeCV ? (
              <div className="animate-fadeIn" id="generated-outcome-viewport">
                {/* Visualizer Renderer canvas module */}
                <ResumeRender
                  cv={activeCV}
                  onChange={updateActiveCV}
                  lang={lang}
                />
              </div>
            ) : (
              /* Dynamic placeholder empty state */
              <div className="bg-slate-900/10 border border-dashed border-slate-800 aspect-[1/1.3] w-full rounded-2xl flex flex-col items-center justify-center p-8 text-center" id="empty-state-placeholder">
                <FileText className="w-12 h-12 text-slate-800 mb-4 animate-[bounce_3s_infinite]" />
                <h3 className="text-sm font-extrabold text-slate-400 tracking-tight">{t.placeholderMainTitle}</h3>
                <p className="text-xs text-slate-600 max-w-sm mt-1.5 leading-relaxed font-sans">
                  {t.placeholderMainDesc}
                </p>
                
                <button
                  id="btn-empty-create-blank"
                  type="button"
                  onClick={handleCreateBlankNode}
                  className="mt-5 text-xs bg-indigo-600/95 hover:bg-indigo-600 text-white font-bold px-4 py-2.5 rounded-xl shadow-lg transition"
                >
                  {t.btnNewBlank}
                </button>
              </div>
            )}

          </div>

        </section>

      </main>
    </div>
  );
}
