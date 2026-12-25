'use client';

import React, { useState, useEffect } from 'react';
import {
  ArrowUpRight,
  Award,
  BarChart3,
  Briefcase,
  ChevronDown,
  Download,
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

// Make sure your PDF inside the public/ folder has this exact filename:
const CV_FILE_PATH = '/Joshua_Mutinda_Curriculum_Vitae.pdf';

const COPY: Record<
  Lang,
  {
    role: string;
    badge: string;
    headline: string;
    subheadline: string;
    ctaPrimary: string;
    ctaCv: string;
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
    ctaCv: 'Download CV',
    ctaSecondary: 'LinkedIn',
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
    ctaCv: 'Pakua CV',
    ctaSecondary: 'LinkedIn',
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
    ctaCv: 'Descargar CV',
    ctaSecondary: 'LinkedIn',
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
    ctaCv: 'Lebenslauf (PDF)',
    ctaSecondary: 'LinkedIn',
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
      <header className="sticky top-0 z-40 border-b border-slate-200/80 dark:border-slate-800/80 bg-[#F8FAFC]/80 dark:bg-[#0B1120]/80 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 h-16 flex items-center justify-between gap-4">
          <a href="#" className="flex items-center gap-3 group">
            <span className="w-9 h-9 rounded-lg bg-[#0F172A] dark:bg-[#1E293B] border border-slate-700/60 flex items-center justify-center font-bold text-sm tracking-tight text-[#D4AF37]">
              JM
            </span>
            <span className="font-semibold text-[#0F172A] dark:text-white tracking-tight">
              Joshua Mutinda
            </span>
          </a>

          <div className="flex items-center gap-2.5">
            <div className="relative">
              <button
                type="button"
                onClick={() => setLangOpen(!langOpen)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-xs font-medium text-[#0F172A] dark:text-slate-200 hover:border-[#B45309] dark:hover:border-[#D4AF37] transition-colors uppercase"
                aria-label="Select Language"
              >
                <Globe className="w-3.5 h-3.5 text-[#B45309] dark:text-[#D4AF37]" />
                {lang}
                <ChevronDown className="w-3 h-3 opacity-70" />
              </button>

              {langOpen && (
                <div className="absolute right-0 mt-1.5 w-36 py-1 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] shadow-xl z-50">
                  {(
                    [
                      { code: 'en', label: 'English' },
                      { code: 'sw', label: 'Kiswahili' },
                      { code: 'es', label: 'Español' },
                      { code: 'de', label: 'Deutsch' },
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => {
                        setLang(item.code);
                        setLangOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-xs transition-colors ${
                        lang === item.code
                          ? 'text-[#B45309] dark:text-[#D4AF37] font-semibold bg-amber-500/5'
                          : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-lg border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-[#0F172A] dark:text-slate-200 hover:border-[#B45309] dark:hover:border-[#D4AF37] transition-colors"
              aria-label="Toggle color theme"
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-[#D4AF37]" />
              ) : (
                <Moon className="w-4 h-4 text-[#0F172A]" />
              )}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-5xl mx-auto px-5 py-12 sm:py-20 space-y-20">
        <section className="space-y-6">
          <div>
            <LiveStatusWidget />
          </div>

          <div className="space-y-4 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-[#B45309] dark:text-[#D4AF37] text-xs font-semibold tracking-wide">
              <Award className="w-3.5 h-3.5" />
              {t.badge}
            </div>

            <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-[#0F172A] dark:text-white leading-[1.15]">
              {t.headline}
            </h1>

            <p className="text-base sm:text-lg text-[#334155] dark:text-[#94A3B8] leading-relaxed">
              {t.subheadline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="mailto:joshuamutinda132@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0F172A] dark:bg-[#D4AF37] text-white dark:text-[#0B1120] text-sm font-semibold hover:opacity-90 transition-opacity shadow-sm"
            >
              <Mail className="w-4 h-4" />
              {t.ctaPrimary}
            </a>

            <a
              href={CV_FILE_PATH}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-[#B45309]/40 dark:border-[#D4AF37]/40 bg-amber-500/5 text-[#0F172A] dark:text-white text-sm font-semibold hover:border-[#B45309] dark:hover:border-[#D4AF37] transition-colors"
            >
              <Download className="w-4 h-4 text-[#B45309] dark:text-[#D4AF37]" />
              {t.ctaCv}
            </a>

            <a
              href="https://ke.linkedin.com/in/joshua-mutinda-215a92262"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] text-[#0F172A] dark:text-white text-sm font-semibold hover:border-[#B45309] dark:hover:border-[#D4AF37] transition-colors"
            >
              <Linkedin className="w-4 h-4 text-[#B45309] dark:text-[#D4AF37]" />
              {t.ctaSecondary}
              <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6">
            {t.stats.map((stat) => (
              <div
                key={stat.label}
                className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/70"
              >
                <div className="text-2xl sm:text-3xl font-bold text-[#B45309] dark:text-[#D4AF37] tracking-tight">
                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-[#334155] dark:text-[#94A3B8] mt-1 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/60 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#B45309] dark:text-[#D4AF37]">
            <Briefcase className="w-4 h-4" />
            <span>{t.role}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">
            {t.aboutTitle}
          </h2>
          <p className="text-sm sm:text-base text-[#334155] dark:text-[#94A3B8] leading-relaxed">
            {t.aboutBody}
          </p>
        </section>

        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">
            {t.skillsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {t.skills.map((skill, idx) => {
              const Icons = [TrendingUp, FileSpreadsheet, BarChart3];
              const IconComponent = Icons[idx % Icons.length];
              return (
                <div
                  key={skill.title}
                  className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/60 hover:border-[#B45309]/50 dark:hover:border-[#D4AF37]/50 transition-colors space-y-3"
                >
                  <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-[#B45309] dark:text-[#D4AF37]">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-base text-[#0F172A] dark:text-white">
                    {skill.title}
                  </h3>
                  <p className="text-sm text-[#334155] dark:text-[#94A3B8] leading-relaxed">
                    {skill.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="space-y-6">
          <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A] dark:text-white">
            {t.educationTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {t.education.map((edu) => (
              <div
                key={edu.degree}
                className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/60 space-y-2"
              >
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#B45309] dark:text-[#D4AF37]">
                  <GraduationCap className="w-4 h-4" />
                  {edu.org}
                </div>
                <h3 className="font-bold text-base text-[#0F172A] dark:text-white">
                  {edu.degree}
                </h3>
                <p className="text-sm text-[#334155] dark:text-[#94A3B8]">
                  {edu.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section className="p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#0F172A] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h2 className="text-xl font-bold">{t.contactTitle}</h2>
            <p className="text-sm text-slate-300">{t.contactSub}</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={CV_FILE_PATH}
              target="_blank"
              rel="noopener noreferrer"
              download
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-slate-700 bg-[#1E293B] text-white text-sm font-semibold hover:border-[#D4AF37] transition-colors"
            >
              <Download className="w-4 h-4 text-[#D4AF37]" />
              {t.ctaCv}
            </a>
            <a
              href="mailto:joshuamutinda132@gmail.com"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D4AF37] text-[#0B1120] text-sm font-bold hover:opacity-90 transition-opacity"
            >
              <Mail className="w-4 h-4" />
              joshuamutinda132@gmail.com
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200/80 dark:border-slate-800/80 py-8">
        <div className="max-w-5xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} Joshua Mutinda · Nairobi, Kenya</span>
          <div className="flex items-center gap-4">
            <a
              href={CV_FILE_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B45309] dark:hover:text-[#D4AF37] transition-colors"
            >
              CV
            </a>
            <a
              href="https://ke.linkedin.com/in/joshua-mutinda-215a92262"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#B45309] dark:hover:text-[#D4AF37] transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:joshuamutinda132@gmail.com"
              className="hover:text-[#B45309] dark:hover:text-[#D4AF37] transition-colors"
            >
              Email
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
