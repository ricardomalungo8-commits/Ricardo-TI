import React, { useState } from "react";
import { ProfessionalCV, JobExperience, Education, Language } from "../types";
import { 
  Printer, 
  Download, 
  Plus, 
  Trash2, 
  Briefcase, 
  GraduationCap, 
  Check, 
  Sparkles, 
  Phone, 
  Mail, 
  MapPin, 
  Linkedin, 
  Globe, 
  Award, 
  Languages 
} from "lucide-react";

interface ResumeRenderProps {
  cv: ProfessionalCV;
  onChange: (updatedCv: ProfessionalCV) => void;
  lang: "en" | "pt";
}

export default function ResumeRender({ cv, onChange, lang }: ResumeRenderProps) {
  const [editingField, setEditingField] = useState<string | null>(null);
  const [tempValue, setTempValue] = useState<string>("");

  const t = {
    en: {
      editTip: "💡 Tip: Click any header, summary or field to edit text on-the-fly!",
      printBtn: "Print / PDF",
      addExp: "Add Experience",
      addEdu: "Add Education",
      addSkill: "Add Skill",
      addLang: "Add Language",
      addCert: "Add Certification",
      rolePlaceholder: "Job Title",
      companyPlaceholder: "Company Name",
      periodPlaceholder: "Period (e.g., 2021 - Present)",
      locPlaceholder: "Location",
      descPlaceholder: "Describe tasks and achievements...",
      degreePlaceholder: "Degree/Study field",
      schoolPlaceholder: "School/University",
      langNamePlaceholder: "Language",
      langLevelPlaceholder: "Level (e.g. Native)",
      certPlaceholder: "Certification Name",
      expHeader: "Professional Experience",
      eduHeader: "Education",
      skillsHeader: "Core Expertise",
      langHeader: "Languages",
      certHeader: "Certifications",
      notesHeader: "AI Optimizer Notes:",
      styleLabel: "Resume Layout Template",
      themeColorLabel: "Color Theme Accent",
      classicStyle: "Executive Classic (Serif)",
      modernStyle: "Modern Elegance (Balanced)",
      minimalStyle: "Tech Minimalist (High-Contrast)",
      emailLabel: "Email",
      phoneLabel: "Phone",
      locLabel: "Location",
      downloadBackup: "Download Backup (JSON)",
      downloadGuideTitle: "How to Save and Download to PC or Mobile Phone",
      pcGuide: "💻 On Computer: Click 'Print / PDF'. In the print dialog, change the 'Destination' or 'Printer' to 'Save as PDF' and save.",
      mobileGuide: "📱 On Mobile / Telemóvel: Click 'Print / PDF'. Tap 'Save as PDF' on Android (top dropdown), or pinch out the preview and tap 'Share' > 'Save to Files' on iPhone.",
    },
    pt: {
      editTip: "💡 Dica: Clique em qualquer cabeçalho, resumo ou campo para editar o texto livremente!",
      printBtn: "Imprimir / PDF",
      addExp: "Adicionar Cargo",
      addEdu: "Adicionar Formação",
      addSkill: "Adicionar Habilidade",
      addLang: "Adicionar Idioma",
      addCert: "Adicionar Certificação",
      rolePlaceholder: "Título do Cargo",
      companyPlaceholder: "Empresa",
      periodPlaceholder: "Período (Ex: Jan 2022 - Atual)",
      locPlaceholder: "Localidade",
      descPlaceholder: "Descreva conquistas, tarefas e métricas alcançadas...",
      degreePlaceholder: "Grau de Formação / Curso",
      schoolPlaceholder: "Instituição de Ensino",
      langNamePlaceholder: "Idioma",
      langLevelPlaceholder: "Nível (Ex: Fluente)",
      certPlaceholder: "Nome da Certificação",
      expHeader: "Experiência Profissional",
      eduHeader: "Formação Acadêmica",
      skillsHeader: "Competências e Habilidades",
      langHeader: "Idiomas",
      certHeader: "Certificações",
      notesHeader: "Notas do Otimizador IA:",
      styleLabel: "Modelo de Layout de Currículo",
      themeColorLabel: "Destaque de Cor",
      classicStyle: "Clássico Executivo (Serif)",
      modernStyle: "Elegante e Moderno (Balaço)",
      minimalStyle: "Tecnológico Minimalista (Limpo)",
      emailLabel: "E-mail",
      phoneLabel: "Telemóvel / Telefone",
      locLabel: "Localização",
      downloadBackup: "Baixar Cópia (JSON)",
      downloadGuideTitle: "Como Guardar e Baixar para PC ou Telemóvel",
      pcGuide: "💻 No Computador: Clique no botão 'Imprimir / PDF'. Na janela que se abre, altere o 'Destino' para 'Guardar como PDF' (ou Salvar como PDF) e clique em Guardar.",
      mobileGuide: "📱 No Telemóvel: Clique no botão 'Imprimir / PDF'. No Android escolha 'Salvar como PDF' no topo. No iPhone (iOS), faça pinça de zoom (afastar dois dedos) na pré-visualização para abrir o documento inteiro, clique em Partilhar e selecione 'Guardar em Ficheiros'.",
    },
  }[lang];

  // Colors dictionary
  const themeColors = {
    slate: { primary: "text-slate-800", bg: "bg-slate-900", border: "border-slate-300", badge: "bg-slate-100 text-slate-800", borderAccent: "border-slate-900" },
    indigo: { primary: "text-indigo-700", bg: "bg-indigo-700", border: "border-indigo-200", badge: "bg-indigo-50 text-indigo-700 border-indigo-100", borderAccent: "border-indigo-600" },
    emerald: { primary: "text-emerald-700", bg: "bg-emerald-700", border: "border-emerald-200", badge: "bg-emerald-50 text-emerald-700 border-emerald-100", borderAccent: "border-emerald-600" },
    amber: { primary: "text-amber-700", bg: "bg-amber-600", border: "border-amber-200", badge: "bg-amber-50 text-amber-800 border-amber-200", borderAccent: "border-amber-600" },
    rose: { primary: "text-rose-700", bg: "bg-rose-700", border: "border-rose-200", badge: "bg-rose-50 text-rose-700 border-rose-100", borderAccent: "border-rose-600" },
  };

  const currentTheme = themeColors[cv.colorTheme] || themeColors.slate;

  // Handle in-place simple string fields edits
  const triggerFieldEdit = (fieldKey: string, initialValue: string) => {
    setEditingField(fieldKey);
    setTempValue(initialValue);
  };

  const saveFieldEdit = (fieldKey: string, onSave: (val: string) => void) => {
    onSave(tempValue);
    setEditingField(null);
  };

  // List controllers
  const updateExperience = (index: number, updatedEntry: Partial<JobExperience>) => {
    const arr = [...cv.experience];
    arr[index] = { ...arr[index], ...updatedEntry };
    onChange({ ...cv, experience: arr });
  };

  const addExperience = () => {
    const entry: JobExperience = {
      role: lang === "pt" ? "Título do Cargo" : "Job Role",
      company: lang === "pt" ? "Empresa S.A." : "Company Inc.",
      location: "Portugal",
      period: lang === "pt" ? "2023 - Presente" : "2023 - Present",
      description: lang === "pt" ? "• Descrição da conquista principal liderando um projeto relevante.\n• Otimização de tempo e processos gerando aumento percentual nas métricas." : "• Description of primary achievement leading highly relevant project.\n• Optimizing time and processes generating a percentage increase in metrics.",
    };
    onChange({ ...cv, experience: [...cv.experience, entry] });
  };

  const deleteExperience = (index: number) => {
    onChange({ ...cv, experience: cv.experience.filter((_, i) => i !== index) });
  };

  const updateEducation = (index: number, updatedEntry: Partial<Education>) => {
    const arr = [...cv.education];
    arr[index] = { ...arr[index], ...updatedEntry };
    onChange({ ...cv, education: arr });
  };

  const addEducation = () => {
    const entry: Education = {
      degree: lang === "pt" ? "Licenciatura em Engenharia" : "Bachelor's Degree",
      school: lang === "pt" ? "Universidade Tecnológica" : "Tech University",
      location: "Portugal / Remote",
      period: "2018 - 2022",
    };
    onChange({ ...cv, education: [...cv.education, entry] });
  };

  const deleteEducation = (index: number) => {
    onChange({ ...cv, education: cv.education.filter((_, i) => i !== index) });
  };

  // Skills handlers
  const updateSkill = (index: number, val: string) => {
    const arr = [...cv.skills];
    arr[index] = val;
    onChange({ ...cv, skills: arr });
  };

  const addSkill = () => {
    onChange({ ...cv, skills: [...cv.skills, lang === "pt" ? "Nova Habilidade" : "New Skill"] });
  };

  const deleteSkill = (index: number) => {
    onChange({ ...cv, skills: cv.skills.filter((_, i) => i !== index) });
  };

  // Languages handlers
  const updateLanguage = (index: number, updated: Partial<Language>) => {
    const arr = [...cv.languages];
    arr[index] = { ...arr[index], ...updated };
    onChange({ ...cv, languages: arr });
  };

  const addLanguage = () => {
    onChange({ ...cv, languages: [...cv.languages, { name: lang === "pt" ? "Português" : "English", level: lang === "pt" ? "Nativo" : "Native" }] });
  };

  const deleteLanguage = (index: number) => {
    onChange({ ...cv, languages: cv.languages.filter((_, i) => i !== index) });
  };

  // Certifications handlers
  const updateCert = (index: number, val: string) => {
    const arr = [...cv.certifications];
    arr[index] = val;
    onChange({ ...cv, certifications: arr });
  };

  const addCert = () => {
    onChange({ ...cv, certifications: [...cv.certifications, lang === "pt" ? "Certificação Relevante" : "Relevant Certification"] });
  };

  const deleteCert = (index: number) => {
    onChange({ ...cv, certifications: cv.certifications.filter((_, i) => i !== index) });
  };

  // Print command
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6" id="resume-render-root">
      
      {/* TOOLBAR CONTROLS: Template, Colors, Actions (Completely professional layout, no widgets) */}
      <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl space-y-4 shadow-sm" id="toolbar-container">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          
          {/* Template select dropdown */}
          <div className="space-y-1">
            <span className="text-[10px] md:text-xs font-semibold text-slate-400 capitalize block">
              {t.styleLabel}
            </span>
            <div className="flex gap-1.5 bg-slate-950 p-1.5 rounded-lg border border-slate-850">
              {(["classic", "modern", "minimal"] as const).map((style) => (
                <button
                  id={`btn-template-select-${style}`}
                  key={style}
                  type="button"
                  onClick={() => onChange({ ...cv, templateStyle: style })}
                  className={`text-[10px] sm:text-xs font-bold px-3 py-1.5 rounded-md transition ${
                    cv.templateStyle === style
                      ? "bg-amber-500 text-slate-950 shadow-sm font-semibold"
                      : "text-slate-400 hover:text-white"
                  }`}
                >
                  {style === "classic"
                    ? t.classicStyle.split(" ")[0]
                    : style === "modern"
                    ? t.modernStyle.split(" ")[0]
                    : t.minimalStyle.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Color theme selectors */}
          <div className="space-y-1.5">
            <span className="text-[10px] md:text-xs font-semibold text-slate-400 block">
              {t.themeColorLabel}
            </span>
            <div className="flex items-center space-x-2">
              {(["slate", "indigo", "emerald", "amber", "rose"] as const).map((color) => {
                const colorConfig = {
                  slate: "bg-slate-500 ring-slate-400",
                  indigo: "bg-indigo-600 ring-indigo-400",
                  emerald: "bg-emerald-600 ring-emerald-400",
                  amber: "bg-amber-500 ring-amber-400",
                  rose: "bg-rose-600 ring-rose-400",
                }[color];
                return (
                  <button
                    id={`btn-color-pick-${color}`}
                    key={color}
                    type="button"
                    onClick={() => onChange({ ...cv, colorTheme: color })}
                    className={`w-6 h-6 rounded-full ${colorConfig} transition-all border-2 border-slate-950 ${
                      cv.colorTheme === color ? "ring-2 scale-110" : "opacity-75 hover:opacity-100"
                    }`}
                    title={color}
                  />
                );
              })}
            </div>
          </div>

          {/* Actions button */}
          <div className="flex items-center">
            <button
              id="btn-print-action-trigger"
              type="button"
              onClick={handlePrint}
              className="flex items-center text-xs bg-amber-500 text-slate-950 hover:bg-amber-400 font-extrabold px-4 py-2.5 rounded-xl transition shadow-md"
            >
              <Printer className="w-4 h-4 mr-2" />
              {t.printBtn}
            </button>
          </div>
        </div>

        <p className="text-[10px] text-slate-500 italic pl-1 flex items-center">
          <Sparkles className="w-3.5 h-3.5 text-amber-500 mr-2 shrink-0 animate-pulse" />
          {t.editTip}
        </p>
      </div>

      {/* RENDERED CV CANVAS (A4 Ratio & Styling) */}
      <div id="cv-print-area" className="bg-slate-900 border border-slate-800 p-4 md:p-8 rounded-2xl shadow-xl">
        <div
          id="resume-canvas-paper"
          className={`bg-white text-slate-900 p-6 md:p-10 rounded-lg shadow-sm border border-slate-200 aspect-[1/1.414] min-h-[950px] space-y-6 ${
            cv.templateStyle === "classic" ? "font-serif" : "font-sans"
          }`}
          style={{ wordBreak: "break-word" }}
        >
          {/* =======================================================
              TEMPLATE HEADER DESIGNS
             ======================================================= */}
          
          {/* TEMPLATE A: CLASSIC (Center Alignment, Traditional Academic Serif Style) */}
          {cv.templateStyle === "classic" && (
            <div className="text-center space-y-2 pb-5 border-b border-light border-slate-200">
              <div className="group inline-block cursor-pointer max-w-full">
                {editingField === "fullName" ? (
                  <div className="flex items-center space-x-1.5">
                    <input
                      id="input-inline-fullName"
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      onBlur={() => saveFieldEdit("fullName", (v) => onChange({ ...cv, fullName: v }))}
                      onKeyDown={(e) => e.key === "Enter" && saveFieldEdit("fullName", (v) => onChange({ ...cv, fullName: v }))}
                      className="border border-slate-400 px-2 py-1 text-center font-bold text-lg rounded text-slate-900 max-w-md focus:outline-none"
                      autoFocus
                    />
                  </div>
                ) : (
                  <h1
                    id="cv-display-fullName"
                    onClick={() => triggerFieldEdit("fullName", cv.fullName)}
                    className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900 hover:text-amber-500 transition"
                  >
                    {cv.fullName || "Nome Completo"}
                  </h1>
                )}
              </div>

              <div className="group cursor-pointer">
                {editingField === "headline" ? (
                  <input
                    id="input-inline-headline"
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    onBlur={() => saveFieldEdit("headline", (v) => onChange({ ...cv, headline: v }))}
                    onKeyDown={(e) => e.key === "Enter" && saveFieldEdit("headline", (v) => onChange({ ...cv, headline: v }))}
                    className="border border-slate-400 px-2 py-0.5 text-center text-xs rounded text-slate-800 w-full focus:outline-none"
                    autoFocus
                  />
                ) : (
                  <p
                    id="cv-display-headline"
                    onClick={() => triggerFieldEdit("headline", cv.headline)}
                    className={`text-sm tracking-wider font-semibold uppercase hover:text-amber-500 ${currentTheme.primary}`}
                  >
                    {cv.headline || "Profissão ou Cargo"}
                  </p>
                )}
              </div>

              {/* Contacts Line */}
              <div className="flex flex-wrap justify-center items-center text-[11px] text-slate-600 gap-x-4 gap-y-1 pt-1 font-sans">
                {/* Email */}
                <div onClick={() => triggerFieldEdit("email", cv.email)} className="cursor-pointer hover:text-amber-600 flex items-center">
                  <Mail className="w-3 h-3 mr-1" />
                  <span>{cv.email || "seuemail@provedor.com"}</span>
                </div>
                {/* Phone */}
                <div onClick={() => triggerFieldEdit("phone", cv.phone)} className="cursor-pointer hover:text-amber-600 flex items-center">
                  <Phone className="w-3 h-3 mr-1" />
                  <span>{cv.phone || "+351 900 000 000"}</span>
                </div>
                {/* Location */}
                <div onClick={() => triggerFieldEdit("location", cv.location)} className="cursor-pointer hover:text-amber-600 flex items-center">
                  <MapPin className="w-3 h-3 mr-1" />
                  <span>{cv.location || "Lisboa, Portugal"}</span>
                </div>
                {/* Linkedin */}
                <div onClick={() => triggerFieldEdit("linkedin", cv.linkedin || "")} className="cursor-pointer hover:text-amber-600 flex items-center">
                  <Linkedin className="w-3 h-3 mr-1" />
                  <span>{cv.linkedin || "linkedin.com/in/perfil"}</span>
                </div>
                {/* Website */}
                <div onClick={() => triggerFieldEdit("website", cv.website || "")} className="cursor-pointer hover:text-amber-600 flex items-center">
                  <Globe className="w-3 h-3 mr-1" />
                  <span>{cv.website || "oseusite.com"}</span>
                </div>
              </div>
            </div>
          )}

          {/* TEMPLATE B: MODERN (Colored Left Highlight Banner, Split Info) */}
          {cv.templateStyle === "modern" && (
            <div className="border-l-4 p-4 bg-slate-50/50 rounded-r-lg flex flex-col md:flex-row justify-between items-start gap-4" style={{ borderColor: `var(--color-${cv.colorTheme}-600)` }}>
              <div className="space-y-1.5 flex-1 select-text">
                <div onClick={() => triggerFieldEdit("fullName", cv.fullName)} className="cursor-pointer">
                  {editingField === "fullName" ? (
                    <input
                      id="input-inline-fullName"
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      onBlur={() => saveFieldEdit("fullName", (v) => onChange({ ...cv, fullName: v }))}
                      onKeyDown={(e) => e.key === "Enter" && saveFieldEdit("fullName", (v) => onChange({ ...cv, fullName: v }))}
                      className="border border-slate-400 p-1 text-base font-black rounded text-slate-900 w-full focus:outline-none"
                      autoFocus
                    />
                  ) : (
                    <h1 id="cv-display-fullName" className="text-3xl font-black text-slate-900 tracking-tight hover:text-amber-500">
                      {cv.fullName || "Nome Completo"}
                    </h1>
                  )}
                </div>

                <div onClick={() => triggerFieldEdit("headline", cv.headline)} className="cursor-pointer">
                  {editingField === "headline" ? (
                    <input
                      id="input-inline-headline"
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      onBlur={() => saveFieldEdit("headline", (v) => onChange({ ...cv, headline: v }))}
                      onKeyDown={(e) => e.key === "Enter" && saveFieldEdit("headline", (v) => onChange({ ...cv, headline: v }))}
                      className="border border-slate-400 p-1 text-xs rounded text-slate-800 w-full focus:outline-none"
                      autoFocus
                    />
                  ) : (
                    <h2 id="cv-display-headline" className={`text-sm md:text-base font-extrabold uppercase tracking-wide hover:underline ${currentTheme.primary}`}>
                      {cv.headline || "Profissão / Cargo Alvo"}
                    </h2>
                  )}
                </div>
              </div>

              {/* Grid Contacts Info Info */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-slate-600 bg-white/70 p-3 rounded-lg border border-slate-100 min-w-[240px]">
                <div onClick={() => triggerFieldEdit("email", cv.email)} className="cursor-pointer hover:text-amber-600 flex items-center space-x-1">
                  <Mail className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate max-w-[150px]">{cv.email}</span>
                </div>
                <div onClick={() => triggerFieldEdit("phone", cv.phone)} className="cursor-pointer hover:text-amber-600 flex items-center space-x-1">
                  <Phone className="w-3.5 h-3.5 text-slate-400" />
                  <span>{cv.phone}</span>
                </div>
                <div onClick={() => triggerFieldEdit("location", cv.location)} className="cursor-pointer hover:text-amber-600 flex items-center space-x-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  <span>{cv.location}</span>
                </div>
                <div onClick={() => triggerFieldEdit("linkedin", cv.linkedin || "")} className="cursor-pointer hover:text-amber-600 flex items-center space-x-1">
                  <Linkedin className="w-3.5 h-3.5 text-slate-400" />
                  <span className="truncate max-w-[150px]">{cv.linkedin || "linkedin.com"}</span>
                </div>
              </div>
            </div>
          )}

          {/* TEMPLATE C: MINIMAL (Ultra clean layout, left sidebar styled) */}
          {cv.templateStyle === "minimal" && (
            <div className="pb-4 border-b-2 border-slate-100 flex flex-col md:flex-row justify-between items-baseline gap-2">
              <div>
                <span onClick={() => triggerFieldEdit("fullName", cv.fullName)} className="cursor-pointer">
                  {editingField === "fullName" ? (
                    <input
                      id="input-inline-fullName"
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      onBlur={() => saveFieldEdit("fullName", (v) => onChange({ ...cv, fullName: v }))}
                      onKeyDown={(e) => e.key === "Enter" && saveFieldEdit("fullName", (v) => onChange({ ...cv, fullName: v }))}
                      className="border border-slate-400 p-1 text-base font-extrabold rounded text-slate-900 focus:outline-none"
                      autoFocus
                    />
                  ) : (
                    <h1 id="cv-display-fullName" className="text-2xl font-black text-slate-900 hover:text-amber-500">
                      {cv.fullName.toUpperCase()}
                    </h1>
                  )}
                </span>
                <span onClick={() => triggerFieldEdit("headline", cv.headline)} className="cursor-pointer ml-2">
                  {editingField === "headline" ? (
                    <input
                      id="input-inline-headline"
                      value={tempValue}
                      onChange={(e) => setTempValue(e.target.value)}
                      onBlur={() => saveFieldEdit("headline", (v) => onChange({ ...cv, headline: v }))}
                      onKeyDown={(e) => e.key === "Enter" && saveFieldEdit("headline", (v) => onChange({ ...cv, headline: v }))}
                      className="border border-slate-400 p-1 text-xs rounded text-slate-800 focus:outline-none"
                      autoFocus
                    />
                  ) : (
                    <span id="cv-display-headline" className="text-xs font-mono font-bold tracking-widest text-slate-500 block uppercase pt-0.5">
                      // {cv.headline}
                    </span>
                  )}
                </span>
              </div>
              
              <div className="text-[11px] font-mono text-slate-500 flex flex-wrap gap-x-3">
                <span onClick={() => triggerFieldEdit("email", cv.email)} className="cursor-pointer hover:underline">{cv.email}</span>
                <span>•</span>
                <span onClick={() => triggerFieldEdit("phone", cv.phone)} className="cursor-pointer hover:underline">{cv.phone}</span>
                <span>•</span>
                <span onClick={() => triggerFieldEdit("location", cv.location)} className="cursor-pointer hover:underline">{cv.location}</span>
              </div>
            </div>
          )}

          {/* =======================================================
              BIO / EXECUTIVE SUMMARY
             ======================================================= */}
          <div className="space-y-1.5" id="resume-summary-box">
            <div onClick={() => triggerFieldEdit("summary", cv.summary)} className="cursor-pointer group/summary relative p-2 rounded hover:bg-slate-50 transition">
              {editingField === "summary" ? (
                <div className="space-y-1">
                  <textarea
                    id="input-inline-summary"
                    rows={4}
                    value={tempValue}
                    onChange={(e) => setTempValue(e.target.value)}
                    className="w-full border border-slate-350 p-2 text-xs rounded text-slate-900 focus:outline-none focus:ring-1 focus:ring-amber-500"
                    autoFocus
                  />
                  <div className="flex justify-end">
                    <button
                      id="btn-save-summary-inline"
                      onClick={() => saveFieldEdit("summary", (v) => onChange({ ...cv, summary: v }))}
                      className="bg-green-600 text-white text-[10px] px-2.5 py-1 rounded flex items-center font-sans font-semibold"
                    >
                      <Check className="w-3.5 h-3.5 mr-1" /> OK
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-xs md:text-sm leading-relaxed text-slate-700 italic">
                    {cv.summary || "Insira um breve resumo de sua carreira profissional destacando habilidades importantes."}
                  </p>
                </>
              )}
            </div>
          </div>

          {/* =======================================================
              BODY ROW LAYOUT (EXPERIENCE CHRONICLE + EDUCATION/SKILLS)
             ======================================================= */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            
            {/* LEFT COLUMN: EXPERIENCE (2/3 Width) */}
            <div className="md:col-span-2 space-y-5">
              
              <div className="space-y-3">
                
                {/* Section header */}
                <div className="flex items-center justify-between pb-1 border-b-2 border-slate-100">
                  <h3 className="text-xs md:text-sm font-extrabold uppercase tracking-wide flex items-center text-slate-900">
                    <Briefcase className="w-4 h-4 mr-1.5 text-slate-500 shrink-0" />
                    {t.expHeader}
                  </h3>
                  <button
                    id="btn-add-experience-list"
                    type="button"
                    onClick={addExperience}
                    className="text-[10px] bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold px-2 py-1 rounded border border-slate-200 flex items-center"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    {t.addExp}
                  </button>
                </div>

                {/* Experiences List */}
                <div className="space-y-4" id="cv-experience-listing">
                  {cv.experience.map((exp, idx) => (
                    <div
                      key={idx}
                      className="group/item relative p-2.5 rounded hover:bg-slate-50/80 transition-all space-y-1 text-xs"
                    >
                      {/* Delete button */}
                      <button
                        id={`btn-delete-exp-${idx}`}
                        type="button"
                        onClick={() => deleteExperience(idx)}
                        className="absolute right-2 top-2 p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded opacity-0 group-hover/item:opacity-100 transition duration-150"
                        title="Delete Experience"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>

                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                        <input
                          id={`input-exp-role-${idx}`}
                          value={exp.role}
                          onChange={(e) => updateExperience(idx, { role: e.target.value })}
                          className={`font-black text-xs md:text-sm bg-transparent border-b border-transparent focus:border-slate-300 focus:bg-white outline-none w-full sm:w-auto font-sans`}
                          placeholder={t.rolePlaceholder}
                        />
                        <input
                          id={`input-exp-period-${idx}`}
                          value={exp.period}
                          onChange={(e) => updateExperience(idx, { period: e.target.value })}
                          className="text-[10px] md:text-xs text-slate-500 bg-transparent border-b border-transparent focus:border-slate-300 focus:bg-white outline-none w-32 text-left sm:text-right"
                          placeholder={t.periodPlaceholder}
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center text-[11px] text-slate-600 gap-1.5 font-sans font-medium">
                        <input
                          id={`input-exp-company-${idx}`}
                          value={exp.company}
                          onChange={(e) => updateExperience(idx, { company: e.target.value })}
                          className="bg-transparent border-b border-transparent focus:border-slate-300 focus:bg-white outline-none font-bold"
                          placeholder={t.companyPlaceholder}
                        />
                        <span className="hidden sm:inline text-slate-300">|</span>
                        <input
                          id={`input-exp-location-${idx}`}
                          value={exp.location}
                          onChange={(e) => updateExperience(idx, { location: e.target.value })}
                          className="bg-transparent border-b border-transparent focus:border-slate-300 focus:bg-white outline-none"
                          placeholder={t.locPlaceholder}
                        />
                      </div>

                      <textarea
                        id={`input-exp-desc-${idx}`}
                        value={exp.description}
                        onChange={(e) => updateExperience(idx, { description: e.target.value })}
                        rows={3}
                        className="w-full text-[11px] md:text-xs text-slate-600 bg-transparent border-b border-transparent focus:border-slate-300 focus:bg-white outline-none mt-1 resize-y leading-relaxed font-sans"
                        placeholder={t.descPlaceholder}
                      />
                    </div>
                  ))}

                  {cv.experience.length === 0 && (
                    <div className="text-center py-4 text-xs text-slate-400">
                      Não há registros de experiência adicionados. Clique em "+" para inserir.
                    </div>
                  )}
                </div>
              </div>

              {/* EDUCATION */}
              <div className="space-y-3">
                <div className="flex items-center justify-between pb-1 border-b-2 border-slate-100">
                  <h3 className="text-xs md:text-sm font-extrabold uppercase tracking-wide flex items-center text-slate-900">
                    <GraduationCap className="w-5 h-5 mr-1.5 text-slate-500 shrink-0" />
                    {t.eduHeader}
                  </h3>
                  <button
                    id="btn-add-education-list"
                    type="button"
                    onClick={addEducation}
                    className="text-[10px] bg-slate-50 hover:bg-slate-100 text-slate-700 font-bold px-2 py-1 rounded border border-slate-200 flex items-center"
                  >
                    <Plus className="w-3 h-3 mr-1" />
                    {t.addEdu}
                  </button>
                </div>

                <div className="space-y-3" id="cv-education-listing">
                  {cv.education.map((edu, idx) => (
                    <div
                      key={idx}
                      className="group/edu relative p-2.5 rounded hover:bg-slate-50/80 transition-all space-y-0.5 text-xs"
                    >
                      {/* Delete */}
                      <button
                        id={`btn-delete-edu-${idx}`}
                        type="button"
                        onClick={() => deleteEducation(idx)}
                        className="absolute right-2 top-2 p-1 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded opacity-0 group-hover/edu:opacity-100 transition duration-150"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>

                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between">
                        <input
                          id={`input-edu-degree-${idx}`}
                          value={edu.degree}
                          onChange={(e) => updateEducation(idx, { degree: e.target.value })}
                          className="font-black text-xs md:text-sm bg-transparent border-b border-transparent focus:border-slate-300 focus:bg-white outline-none w-full sm:w-auto"
                          placeholder={t.degreePlaceholder}
                        />
                        <input
                          id={`input-edu-period-${idx}`}
                          value={edu.period}
                          onChange={(e) => updateEducation(idx, { period: e.target.value })}
                          className="text-[10px] text-slate-500 bg-transparent border-b border-transparent focus:border-slate-300 focus:bg-white outline-none w-24 text-left sm:text-right"
                          placeholder="Ex: 2018 - 2022"
                        />
                      </div>

                      <div className="flex flex-col sm:flex-row sm:items-center text-[11px] text-slate-600 gap-2">
                        <input
                          id={`input-edu-school-${idx}`}
                          value={edu.school}
                          onChange={(e) => updateEducation(idx, { school: e.target.value })}
                          className="bg-transparent border-b border-transparent focus:border-slate-300 focus:bg-white outline-none font-bold"
                          placeholder={t.schoolPlaceholder}
                        />
                        <span className="hidden sm:inline">|</span>
                        <input
                          id={`input-edu-location-${idx}`}
                          value={edu.location}
                          onChange={(e) => updateEducation(idx, { location: e.target.value })}
                          className="bg-transparent border-b border-transparent focus:border-slate-300 focus:bg-white outline-none text-slate-550"
                          placeholder="Localidade"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* RIGHT COLUMN: SKILLS, CERTIFICATIONS & LANGUAGES (1/3 Width) */}
            <div className="space-y-6">
              
              {/* SKILLS CHIPS LIST */}
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-1 border-b-2 border-slate-100">
                  <h3 className="text-xs md:text-sm font-extrabold uppercase tracking-wide text-slate-900 flex items-center">
                    <Award className="w-4 h-4 mr-1.5 text-slate-500 shrink-0" />
                    {t.skillsHeader}
                  </h3>
                  <button
                    id="btn-add-skill"
                    type="button"
                    onClick={addSkill}
                    className="p-1 hover:bg-slate-100 rounded text-slate-500"
                    title={t.addSkill}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5" id="cv-skills-grid">
                  {cv.skills.map((skill, idx) => (
                    <div
                      key={idx}
                      className="group/skill relative flex items-center bg-slate-100 hover:bg-slate-200/90 rounded-md py-1 px-2.5 transition gap-1 text-[11px]"
                    >
                      <input
                        id={`input-skill-${idx}`}
                        value={skill}
                        onChange={(e) => updateSkill(idx, e.target.value)}
                        className="bg-transparent text-slate-800 font-semibold focus:outline-none w-20 md:w-24 text-center font-sans"
                        placeholder="Habilidade"
                      />
                      <button
                        id={`btn-del-skill-${idx}`}
                        type="button"
                        onClick={() => deleteSkill(idx)}
                        className="text-slate-400 hover:text-red-500 transition ml-0.5"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* LANGUAGES LIST */}
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-1 border-b-2 border-slate-100">
                  <h3 className="text-xs md:text-sm font-extrabold uppercase tracking-wide text-slate-900 flex items-center">
                    <Languages className="w-4 h-4 mr-1.5 text-slate-500 shrink-0" />
                    {t.langHeader}
                  </h3>
                  <button
                    id="btn-add-language"
                    type="button"
                    onClick={addLanguage}
                    className="p-1 hover:bg-slate-100 rounded text-slate-500"
                    title={t.addLang}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-1.5" id="cv-languages-list">
                  {cv.languages.map((item, idx) => (
                    <div
                      key={idx}
                      className="group/lang flex items-center justify-between text-xs p-1.5 rounded hover:bg-slate-50"
                    >
                      <div className="flex items-center space-x-1 flex-1">
                        <input
                          id={`input-lang-name-${idx}`}
                          value={item.name}
                          onChange={(e) => updateLanguage(idx, { name: e.target.value })}
                          className="bg-transparent text-slate-800 font-bold focus:outline-none w-20 placeholder-slate-500 font-sans"
                          placeholder={t.langNamePlaceholder}
                        />
                        <span className="text-slate-400 font-serif">:</span>
                        <input
                          id={`input-lang-level-${idx}`}
                          value={item.level}
                          onChange={(e) => updateLanguage(idx, { level: e.target.value })}
                          className="bg-transparent text-slate-500 focus:outline-none w-24 placeholder-slate-400 font-sans"
                          placeholder={t.langLevelPlaceholder}
                        />
                      </div>
                      <button
                        id={`btn-delete-lang-${idx}`}
                        type="button"
                        onClick={() => deleteLanguage(idx)}
                        className="text-slate-300 hover:text-red-500 opacity-0 group-hover/lang:opacity-100 transition text-[11px]"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* CERTIFICATIONS LIST */}
              <div className="space-y-2">
                <div className="flex items-center justify-between pb-1 border-b-2 border-slate-100">
                  <h3 className="text-xs md:text-sm font-extrabold uppercase tracking-wide text-slate-900 flex items-center">
                    <Award className="w-4.5 h-4.5 mr-1.5 text-slate-500 shrink-0" />
                    {t.certHeader}
                  </h3>
                  <button
                    id="btn-add-cert"
                    type="button"
                    onClick={addCert}
                    className="p-1 hover:bg-slate-100 rounded text-slate-500"
                    title={t.addCert}
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-1.5" id="cv-certifications-list">
                  {cv.certifications.map((cert, idx) => (
                    <div
                      key={idx}
                      className="group/cert flex items-center justify-between text-xs p-1 rounded hover:bg-slate-50"
                    >
                      <input
                        id={`input-cert-item-${idx}`}
                        value={cert}
                        onChange={(e) => updateCert(idx, e.target.value)}
                        className="bg-transparent text-slate-700 italic font-mono focus:outline-none flex-1 placeholder-slate-400 font-medium"
                        placeholder={t.certPlaceholder}
                      />
                      <button
                        id={`btn-delete-cert-${idx}`}
                        type="button"
                        onClick={() => deleteCert(idx)}
                        className="text-slate-300 hover:text-red-500 opacity-0 group-hover/cert:opacity-100 transition whitespace-nowrap ml-1 text-[11px]"
                      >
                        ×
                      </button>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* WATERMARK CRÉDITO RÍGIDO (Professional, subtle) */}
          <div className="pt-4 border-t border-slate-200 text-center text-[10px] text-slate-400 font-sans select-none" id="resume-signature">
            Currículo estruturado em conformidade com as exigências do mercado europeu e nacional.
          </div>

        </div>
      </div>
    </div>
  );
}
