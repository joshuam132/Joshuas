import type { Metadata } from 'next';
import Link from 'next/link';
import publications from './publications.json';

export const metadata: Metadata = {
  title: 'Publications · Joshua Mutinda',
  description: 'Research and writing by Joshua Mutinda.',
};

const slug = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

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
h3{color:#fff;font-size:.95rem;margin:16px 0 0}
article{scroll-margin-top:16px}
article:target{border-color:#D4AF37}
summary{cursor:pointer;color:#D4AF37;font-weight:600}
.btn{display:inline-block;background:#D4AF37;color:#0B1120;padding:10px 16px;border-radius:12px;margin-top:8px}
`;

export default function Publications() {
  return (
    <main className="wrap">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Link href="/">← Home</Link>
      <h1>Publications</h1>
      <p>Research, articles and other writing.</p>
      {publications.map((p) => (
        <article key={p.title} id={slug(p.title)}>
          <p className="meta">{p.type} · {p.date}</p>
          <h2>{p.title}</h2>
          <p className="by">{p.authors}</p>
          <p>{p.summary}</p>
          <details>
            <summary>Read preview</summary>
          {p.abstract && (
            <>
              <h3>Abstract</h3>
              <p>{p.abstract}</p>
            </>
          )}
          {p.preview && (
            <details>
              <summary>Continue reading</summary>
              {p.preview.map(([heading, text]) => (
                <div key={heading}>
                  <h3>{heading}</h3>
                  <p>{text}</p>
                </div>
              ))}
            </details>
          )}
          {p.link && <p><a className="btn" href={p.link} download>Download Full Paper (PDF)</a></p>}
          </details>
        </article>
      ))}
    </main>
  );
}
