'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  ChevronDown,
  FileSpreadsheet,
  Globe,
  GraduationCap,
  Linkedin,
  Mail,
  Moon,
  Sun,
  TrendingUp,
} from 'lucide-react';
import LiveStatusWidget from '@/components/LiveStatusWidget';

type Lang = 'en' | 'sw' | 'es' | 'de';

const COPY: Record<
  Lang,
  {
    role: string;
    badge: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaSecondary: string;
    stats: { value: string; label: string }[];
    aboutTitle: string;
    aboutBody: string;
    skillsTitle: string;
    skills: { title: string; desc: string }[];
    educationTitle: string;
    education: { degree: string; org: string; detail: string }[];
    contactTitle: string;
    contactSub: string;
  }
> = {
  en: {
    role: 'Financial & Business Analyst',
    badge: 'CPA Candidate · B.Com (Accounting)',
    headline: 'Turning complex financial data into clear strategic decisions.',
    subheadline:
      'Finance and accounting graduate specializing in financial modeling, corporate reporting, variance analysis, and data-driven business strategy.',
    ctaPrimary: 'Get in Touch',
    ctaSecondary: 'Connect on LinkedIn',
    stats: [
      { value: '20+', label: 'Financial Models & Reports' },
      { value: '7+', label: 'Analytical & ERP Tools' },
      { value: 'CPA', label: 'Advanced Level Candidate' },
    ],
    aboutTitle: 'Executive Profile',
    aboutBody:
      'Disciplined Bachelor of Commerce (Accounting Major) graduate and Certified Public Accountant (CPA) candidate with strong analytical rigor. Experienced in financial statement analysis, budgeting, forecasting, and translating quantitative insights into actionable executive recommendations.',
    skillsTitle: 'Core Competencies',
    skills: [
      {
        title: 'Financial Modeling & Valuation',
        desc: '3-statement modeling, DCF valuation, sensitivity analysis, and capital budgeting in Excel.',
      },
      {
        title: 'Corporate Accounting & Audit',
        desc: 'IFRS compliance, general ledger reconciliation, internal controls, and statutory reporting.',
      },
      {
        title: 'Business Intelligence & Data',
        desc: 'KPI dashboards, variance reporting, SQL querying, and executive performance tracking.',
      },
    ],
    educationTitle: 'Credentials & Education',
    education: [
      {
        degree: 'Bachelor of Commerce (Accounting Major)',
        org: 'University of Nairobi',
        detail:
          'Focus on Corporate Finance, Auditing, Taxation, and Financial Management.',
      },
      {
        degree: 'Certified Public Accountant (CPA)',
        org: 'KASNEB · Advanced Level Candidate',
        detail:
          'Strategic Financial Management, Advanced Auditing, and Governance.',
      },
    ],
    contactTitle: 'Available for Advisory & Analyst Roles',
    contactSub:
      'Open to opportunities in corporate finance, financial analysis, audit, and business strategy.',
  },
  sw: {
    role: 'Mchambuzi wa Fedha na Biashara',
    badge: 'Mtahiniwa wa CPA · B.Com (Uhasibu)',
    headline:
      'Kubadilisha takwimu za kifedha kuwa maamuzi thabiti ya kimkakati.',
    subheadline:
      'Mhitimu wa fedha na uhasibu mwenye ujuzi katika uchambuzi wa kifedha, ripoti za mashirika, bajeti, na mikakati ya biashara.',
    ctaPrimary: 'Wasiliana Nami',
    ctaSecondary: 'Ungana kwenye LinkedIn',
    stats: [
      { value: '20+', label: 'Ripoti na Mifumo ya Fedha' },
      { value: '7+', label: 'Zana za Uchambuzi' },
      { value: 'CPA', label: 'Ngazi ya Juu (KASNEB)' },
    ],
    aboutTitle: 'Wasifu wa Kitaalamu',
    aboutBody:
      'Mhitimu wa Shahada ya Biashara (Uhasibu) na mtahiniwa wa CPA mwenye umahiri katika uchambuzi wa taarifa za fedha, upangaji wa bajeti, na ushauri wa kimkakati.',
    skillsTitle: 'Ujuzi Mkuu',
    skills: [
      {
        title: 'Uundaji wa Mifumo ya Fedha',
        desc: 'Uchambuzi wa mtiririko wa fedha (DCF), bajeti, na tathmini ya uwekezaji.',
      },
      {
        title: 'Uhasibu na Ukaguzi',
        desc: 'Viwango vya IFRS, usuluhishi wa leja, na udhibiti wa ndani wa kifedha.',
      },
      {
        title: 'Uchambuzi wa Data za Biashara',
        desc: 'Dashibodi za KPI, uchambuzi wa utendaji, na ripoti za uongozi.',
      },
    ],
    educationTitle: 'Elimu na Vyeti',
    education: [
      {
        degree: 'Shahada ya Biashara (Uhasibu)',
        org: 'Chuo Kikuu cha Nairobi',
        detail:
          'Fedha za Mashirika, Ukaguzi wa Hesabu, na Usimamizi wa Fedha.',
      },
      {
        degree: 'Certified Public Accountant (CPA)',
        org: 'KASNEB · Ngazi ya Juu',
        detail: 'Usimamizi wa Kimkakati wa Fedha na Utawala Bora.',
      },
    ],
    contactTitle: 'Tayari kwa Nafasi za Uchambuzi wa Fedha',
    contactSub:
      'Ninakaribisha fursa katika fedha za mashirika, uchambuzi wa biashara, na ukaguzi.',
  },
  es: {
    role: 'Analista Financiero y de Negocios',
    badge: 'Candidato CPA · Grado en Comercio (Contabilidad)',
    headline:
      'Transformando datos financieros complejos en decisiones estratégicas.',
    subheadline:
      'Graduado en finanzas y contabilidad especializado en modelado financiero, informes corporativos, presupuestos y estrategia empresarial.',
    ctaPrimary: 'Contactar',
    ctaSecondary: 'Conectar en LinkedIn',
    stats: [
      { value: '20+', label: 'Modelos e Informes Financieros' },
      { value: '7+', label: 'Herramientas Analíticas' },
      { value: 'CPA', label: 'Candidato Nivel Avanzado' },
    ],
    aboutTitle: 'Perfil Ejecutivo',
    aboutBody:
      'Graduado en Comercio (Especialidad en Contabilidad) y candidato a Contador Público Certificado (CPA) con sólido rigor analítico en estados financieros, presupuestos y proyecciones.',
    skillsTitle: 'Competencias Clave',
    skills: [
      {
        title: 'Modelado Financiero y Valoración',
        desc: 'Modelos de tres estados, valoración DCF, análisis de sensibilidad y presupuestos de capital.',
      },
      {
        title: 'Contabilidad Corporativa y Auditoría',
        desc: 'Normativa NIIF (IFRS), conciliación contable y control interno.',
      },
      {
        title: 'Inteligencia de Negocios',
        desc: 'Paneles de KPI, análisis de variaciones y seguimiento ejecutivo.',
      },
    ],
    educationTitle: 'Educación y Credenciales',
    education: [
      {
        degree: 'Grado en Comercio (Contabilidad)',
        org: 'Universidad de Nairobi',
        detail:
          'Finanzas Corporativas, Auditoría, Fiscalidad y Gestión Financiera.',
      },
      {
        degree: 'Contador Público Certificado (CPA)',
        org: 'KASNEB · Nivel Avanzado',
        detail: 'Gestión Financiera Estratégica y Auditoría Avanzada.',
      },
    ],
    contactTitle: 'Disponible para Roles de Análisis y Consultoría',
    contactSub:
      'Abierto a oportunidades en finanzas corporativas, análisis financiero y estrategia.',
  },
  de: {
    role: 'Finanz- & Business-Analyst',
    badge: 'CPA-Kandidat · B.Com (Rechnungswesen)',
    headline:
      'Komplexe Finanzdaten in klare strategische Entscheidungen verwandeln.',
    subheadline:
      'Absolvent im Bereich Finanzen und Rechnungswesen mit Schwerpunkt auf Finanzmodellierung, Unternehmensberichterstattung und datengestützter Strategie.',
    ctaPrimary: 'Kontakt aufnehmen',
    ctaSecondary: 'Auf LinkedIn vernetzen',
    stats: [
      { value: '20+', label: 'Finanzmodelle & Berichte' },
      { value: '7+', label: 'Analyse- & ERP-Tools' },
      { value: 'CPA', label: 'Fortgeschrittener Kandidat' },
    ],
    aboutTitle: 'Profil',
    aboutBody:
      'Absolvent des Bachelor of Commerce (Schwerpunkt Rechnungswesen) und Certified Public Accountant (CPA)-Kandidat mit ausgeprägter analytischer Stärke in Bilanzanalyse, Budgetierung und Prognosen.',
    skillsTitle: 'Kernkompetenzen',
    skills: [
      {
        title: 'Finanzmodellierung & Bewertung',
        desc: 'Integrierte Finanzplanung, DCF-Bewertung, Sensitivitätsanalysen und Investitionsrechnung.',
      },
      {
        title: 'Rechnungswesen & Wirtschaftsprüfung',
        desc: 'IFRS-Rechnungslegung, Hauptbuchabstimmung und interne Kontrollsysteme.',
      },
      {
        title: 'Business Intelligence & Daten',
        desc: 'KPI-Dashboards, Abweichungsanalysen und Performance-Reporting.',
      },
    ],
    educationTitle: 'Ausbildung & Qualifikationen',
    education: [
      {
        degree: 'Bachelor of Commerce (Rechnungswesen)',
        org: 'University of Nairobi',
        detail:
          'Corporate Finance, Wirtschaftsprüfung, Steuerwesen und Finanzmanagement.',
      },
      {
        degree: 'Certified Public Accountant (CPA)',
        org: 'KASNEB · Fortgeschrittene Stufe',
        detail: 'Strategisches Finanzmanagement und Corporate Governance.',
      },
    ],
    contactTitle: 'Offen für Analysten- & Beratungspositionen',
    contactSub:
      'Verfügbar für Aufgaben in Corporate Finance, Finanzanalyse und Unternehmensstrategie.',
  },
};

export default function HomePage() {
  const [lang, setLang] = useState<Lang>('en');
  const [darkMode, setDarkMode] = useState(true);
  const [langOpen, setLangOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const t = COPY[lang];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Sticky Glassmorphic Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC]/80 dark:bg-[#0B1120]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          {/* Monogram Logo */}
          <a href="#" className="flex items-center gap-3 group">
