import type { Metadata } from 'next';
import Link from 'next/link';
import publications from './publications.json';

export const metadata: Metadata = {
  title: 'Publications · Joshua Mutinda',
  description: 'Research and writing by Joshua Mutinda.',
};

const CSS = `
body{margin:0;background:#0B1120;color:#94A3B8;font-family:system-ui,-apple-system,Roboto,sans-serif;line-height:1.6}
.wrap{max-width:720px;margin:0 auto;padding:24px 20px 60px}
a{color:#D4AF37;text-decoration:none;font-weight:600}
h1,h2{color:#fff;line-height:1.3}
h1{margin:28px 0 4px;font-size:2rem}
h2{font-size:1.1rem;margin:6px 0}
article{border:1px solid #1e293b;background:#111827;border-radius:16px;padding:18px;margin-top:18px}
.meta{color:#D4AF37;font-size:.8rem;margin:0}
.by{font-size:.85rem;margin:0 0 8px}
article p:last-child{margin-bottom:0}
`;

export default function Publications() {
  return (
    <main className="wrap">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Link href="/">← Home</Link>
      <h1>Publications</h1>
      <p>Research, articles and other writing.</p>
      {publications.map((p) => (
        <article key={p.title}>
          <p className="meta">{p.type} · {p.date}</p>
          <h2>{p.title}</h2>
          <p className="by">{p.authors}</p>
          <p>{p.summary}</p>
          {p.link && <p><a href={p.link} target="_blank" rel="noopener noreferrer">Read more →</a></p>}
        </article>
      ))}
    </main>
  );
}
