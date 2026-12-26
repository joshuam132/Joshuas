'use client';

import { useEffect, useState } from 'react';
import { Download, Instagram, Linkedin, Mail, Moon, Sun } from 'lucide-react';
import LiveStatusWidget from '@/components/LiveStatusWidget';
import content from './content.json';

type Lang = keyof typeof content;
const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
const CV = `${base}/Joshua_Mutinda_Curriculum_Vitae.pdf`;
const EMAIL = 'joshuamutinda132@gmail.com';
const IDS = ['about', 'experience', 'skills', 'awards', 'education', 'contact'];

const card = 'rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827]/60';
const gold = 'text-[#B45309] dark:text-[#D4AF37]';
const ink = 'text-[#0F172A] dark:text-white';
const btn = `inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[#B45309]/40 dark:border-[#D4AF37]/40 ${ink} hover:bg-amber-500/10`;

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 grid gap-6 md:grid-cols-[12rem_1fr] border-t border-slate-200 dark:border-slate-800 pt-10">
      <h2 className={`text-xl font-bold ${ink}`}>{title}</h2>
      <div className="min-w-0 space-y-4">{children}</div>
    </section>
  );
}

export default function HomePage() {
  const [lang, setLang] = useState<Lang>('en');
  const [dark, setDark] = useState(true);
  const t = content[lang];

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    document.documentElement.lang = lang;
  }, [dark, lang]);

  const links = (
    <div className="flex flex-wrap gap-3">
      <a className={btn} href={`mailto:${EMAIL}`}><Mail className="w-4 h-4" />{t.email}</a>
      <a className={btn} href={CV} download><Download className="w-4 h-4" />{t.cv}</a>
      <a className={btn} href="https://www.linkedin.com/in/joshua-mutinda-215a92262/" target="_blank" rel="noopener noreferrer"><Linkedin className="w-4 h-4" />LinkedIn</a>
      <a className={btn} href="https://www.instagram.com/joshua_.mutinda/" target="_blank" rel="noopener noreferrer"><Instagram className="w-4 h-4" />Instagram</a>
    </div>
  );

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-[#F8FAFC]/90 dark:bg-[#0B1120]/90 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 py-3 flex items-center justify-between gap-3">
          <a href="#" className={`font-bold ${ink}`}>Joshua Mutinda</a>
          <div className="flex items-center gap-2">
            <select aria-label="Language" value={lang} onChange={(e) => setLang(e.target.value as Lang)} className={`${card} !rounded-lg text-xs px-2 py-2 dark:!bg-[#111827]`}>
              <option value="en">English</option>
              <option value="sw">Kiswahili</option>
              <option value="es">Español</option>
              <option value="de">Deutsch</option>
            </select>
            <button type="button" aria-label="Toggle theme" onClick={() => setDark(!dark)} className={`${card} !rounded-lg p-2 ${gold}`}>
              {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          </div>
        </div>
        <nav className="max-w-5xl mx-auto px-5 pb-2 flex gap-5 overflow-x-auto whitespace-nowrap text-xs">
          {t.nav.map((n, i) => <a key={n} href={`#${IDS[i]}`} className="hover:text-[#D4AF37]">{n}</a>)}
        </nav>
      </header>

      <main className="max-w-5xl mx-auto px-5 py-10 space-y-14">
        <section className="space-y-6">
          <LiveStatusWidget />
          <div className="flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-3 max-w-2xl">
              <p className={`font-semibold ${gold}`}>{t.role}</p>
              <h1 className={`text-3xl sm:text-5xl font-bold tracking-tight leading-tight ${ink}`}>{t.headline}</h1>
              <p className="leading-relaxed">{t.lead}</p>
            </div>
            <img src={`${base}/photo.jpg`} alt="Joshua Mutinda" className="w-36 h-36 sm:w-56 sm:h-56 rounded-3xl object-cover border-2 border-[#D4AF37]" />
          </div>
          {links}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {t.stats.map(([value, label]) => (
              <div key={label} className={`${card} p-4`}>
                <div className={`text-2xl font-bold ${gold}`}>{value}</div>
                <div className="text-xs mt-1">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <Section id="about" title={t.titles[0]}>
          <p className={`text-lg font-medium ${gold}`}>{t.tagline}</p>
          {t.bio.map((p) => <p key={p} className="leading-relaxed">{p}</p>)}
          <dl className={`${card} p-5 space-y-3 text-sm`}>
            {t.facts.map(([k, v]) => (
              <div key={k}><dt className={`font-semibold ${ink}`}>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
        </Section>

        <Section id="experience" title={t.titles[1]}>
          {t.groups.map((g) => (
            <div key={g.name} className="space-y-4">
              <h3 className={`font-semibold ${gold}`}>{g.name}</h3>
              <ol className="border-l border-[#D4AF37]/40 space-y-5">
                {g.items.map((x) => (
                  <li key={x.title + x.date} className="pl-4">
                    <p className="text-xs">{x.date}</p>
                    <h4 className={`font-semibold ${ink}`}>{x.title}</h4>
                    <p className="text-sm">{x.text}</p>
                    <details className="text-sm mt-1">
                      <summary className={`cursor-pointer ${gold}`}>{t.details}</summary>
                      <ul className="list-disc pl-5 mt-2 space-y-1">{x.points.map((p) => <li key={p}>{p}</li>)}</ul>
                    </details>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </Section>

        <Section id="skills" title={t.titles[2]}>
          <div className="grid gap-3 sm:grid-cols-3">
            {t.skills.map((s) => (
              <div key={s.title} className={`${card} p-4`}>
                <h3 className={`font-semibold text-sm ${ink}`}>{s.title}</h3>
                <p className="text-sm mt-1">{s.desc}</p>
              </div>
            ))}
          </div>
          <ul className="flex flex-wrap gap-2">
            {t.tags.map((x) => <li key={x} className="text-xs rounded-full bg-amber-500/10 px-3 py-1.5">{x}</li>)}
          </ul>
        </Section>

        {[{ id: 'awards', title: t.titles[3], list: t.awards }, { id: 'education', title: t.titles[4], list: t.education }].map((s) => (
          <Section key={s.id} id={s.id} title={s.title}>
            <div className="grid gap-3 sm:grid-cols-2">
              {s.list.map((x) => (
                <div key={x.title} className={`${card} p-4`}>
                  <p className={`text-xs ${gold}`}>{x.date}</p>
                  <h3 className={`font-semibold ${ink}`}>{x.title}</h3>
                  <p className="text-sm mt-1">{x.text}</p>
                </div>
              ))}
            </div>
          </Section>
        ))}

        <Section id="contact" title={t.titles[5]}>
          <p>{t.contactSub}</p>
          <p className={`font-semibold break-all ${ink}`}>{EMAIL}</p>
          {links}
        </Section>
      </main>
      <footer className="text-center text-xs py-8">© {new Date().getFullYear()} Joshua Mutinda · Nairobi, Kenya</footer>
    </div>
  );
}
