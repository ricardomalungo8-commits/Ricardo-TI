import { ProfessionalCV } from "./types";

export const SAMPLE_REsumes: ProfessionalCV[] = [
  {
    id: "tech-sample",
    title: "Exemplo: Eng. Software (PT)",
    fullName: "Ricardo Malungo",
    headline: "Engenheiro de Software Full Stack Sénior | Cloud Architect",
    email: "ricardo.malungo@email.com",
    phone: "+351 912 345 678",
    location: "Lisboa, Portugal",
    linkedin: "linkedin.com/in/ricardomalungo",
    website: "malungo.dev",
    summary: "Profissional extremamente focado com mais de 6 anos de experiência no desenvolvimento de sistemas web de alta performance e escalabilidade. Especializado em ecossistema Node.js, React, TypeScript e arquiteturas nativas em nuvem (AWS/GCP). Apaixonado por traduzir requisitos complexos de negócios em soluções limpas, eficientes, fáceis de manter e focadas totalmente nas métricas de satisfação do utilizador.",
    targetVacancy: "",
    experience: [
      {
        role: "Engenheiro de Software Sénior",
        company: "Inovação Digital S.A.",
        location: "Porto, Portugal (Híbrido)",
        period: "Jan 2022 - Presente",
        description: "• Liderei uma equipa modular de 4 programadores na migração de monólito legado para microserviços baseados em Serverless, resultando numa redução de 35% de custos de infraestrutura cloud e tempos de resposta 3x mais rápidos.\n• Otimizei queries SQL complexas e adotei estratégias inteligentes de cache com Redis, que melhoraram o carregamento do dashboard principal para menos de 1.2 segundos.\n• Implementei pipelines rigorosos de CI/CD via GitHub Actions reduzindo o tempo de deployment de 40 para 10 minutos."
      },
      {
        role: "Desenvolvedor Backend Pleno",
        company: "Soluções Conectadas Lda.",
        location: "Lisboa, Portugal",
        period: "Mar 2019 - Dez 2021",
        description: "• Desenvolvi e mantive APIs corporativas RESTful utilizando Express, Fastify e PostgreSQL, lidando com mais de 500 mil requisições diárias de forma robusta.\n• Implementei módulos de pagamentos online integrados com Stripe, automatizando faturas e reduzindo o índice de erro manual a quase zero por cento.\n• Trabalhei cooperativamente em metodologia ágil Scrum para entregas incrementais bissemanais."
      }
    ],
    education: [
      {
        degree: "Mestrado em Engenharia Informática e Computadores",
        school: "Instituto Superior Técnico",
        location: "Lisboa, Portugal",
        period: "2016 - 2018"
      },
      {
        degree: "Licenciatura em Ciências de Computação",
        school: "Universidade de Coimbra",
        location: "Coimbra, Portugal",
        period: "2013 - 2016"
      }
    ],
    skills: [
      "TypeScript", "React & Next.js", "Node.js (Nest/Express)", "PostgreSQL & MongoDB",
      "Arquitetura Cloud AWS", "Docker & Kubernetes", "CI/CD & Devops", "Metodologias Ágeis (Scrum)",
      "Testes Unitários (Jest)"
    ],
    languages: [
      { name: "Português", level: "Nativo" },
      { name: "Inglês", level: "Fluente (C1)" },
      { name: "Espanhol", level: "Intermediário" }
    ],
    certifications: [
      "AWS Certified Solutions Architect",
      "Scrum Alliance - Certified ScrumMaster (CSM)"
    ],
    templateStyle: "modern",
    colorTheme: "indigo",
    createdAt: "2026-05-29"
  },
  {
    id: "marketing-sample",
    title: "Example: Creative Marketing (EN)",
    fullName: "Ana Silva",
    headline: "Growth Marketing Specialist | Digital Strategy & SEO",
    email: "ana.silva@creativeagency.pt",
    phone: "+351 923 888 111",
    location: "Porto, Portugal",
    linkedin: "linkedin.com/in/anasilvamedias",
    summary: "Resourceful and result-driven Digital Marketing Lead with 5+ years of experience in scale-up companies. Expert in pay-per-click acquisition, content strategy creation, and advanced analytics conversion optimization. Successfully managed monthly budgets over €20,000, consistently reducing Customer Acquisition Cost (CAC) while raising average Customer Lifetime Value (LTV) across major SaaS platforms.",
    targetVacancy: "",
    experience: [
      {
        role: "Lead Growth Marketing Specialist",
        company: "Apex Tech Scaleup",
        location: "Lisboa (Remote)",
        period: "Feb 2022 - Present",
        description: "• Managed and scaled performance marketing campaigns across Meta & Google Ads, achieving a record average 4.2x ROAS and acquiring 12,000+ custom sign-ups.\n• Deployed comprehensive technical SEO audit of high-intent keywords that propelled search traffic content by 150% in under 9 months.\n• Orchestrated complex A/B split-testing framework of landing pages maximizing landing conversions from 2.1% directly to 4.8%."
      }
    ],
    education: [
      {
        degree: "Bachelor of Business Administration (BBA) - Digital Marketing",
        school: "Porto Business School",
        location: "Porto, Portugal",
        period: "2015 - 2018"
      }
    ],
    skills: [
      "Growth Hacking", "Google Ads & Meta Business", "SEO & Semrush Audit", "Google Analytics (GA4)",
      "A/B Testing & Optimizely", "Copywriting", "Email Marketing & Hubspot"
    ],
    languages: [
      { name: "Portuguese", level: "Native" },
      { name: "English", level: "Full Professional Working" }
    ],
    certifications: [
      "Google Ads Premium Certification",
      "HubSpot Inbound Marketing Expert"
    ],
    templateStyle: "minimal",
    colorTheme: "emerald",
    createdAt: "2026-05-29"
  }
];
