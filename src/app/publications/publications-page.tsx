'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import publications from './publications.json';
import stories from './stories.json';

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
.page{display:block;width:100%;margin-top:10px;border-radius:6px;pointer-events:none;-webkit-touch-callout:none}
.video,.tweet{display:block;width:100%;border:0;border-radius:12px}
.video{aspect-ratio:16/9}
.tweet{height:620px}
.clip{display:block;width:100%;max-height:70vh;background:#000;border-radius:12px}
.tabs{display:flex;gap:8px;margin:16px 0 4px}
.tabs button{flex:1;padding:11px 8px;border-radius:12px;border:1px solid #D4AF37;background:none;color:#D4AF37;font:inherit;font-weight:600;cursor:pointer}
.tabs button.on{background:#D4AF37;color:#0B1120}
button.btn{border:0;font:inherit;font-weight:600;cursor:pointer}
@media print{.page{display:none}}
.btn{display:inline-block;background:#D4AF37;color:#0B1120;padding:10px 16px;border-radius:12px;margin-top:8px}
`;

// Shows the watermarked page images from public/paper-<name>.json, right on this page
function Reader({ name }: { name: string }) {
  const [pages, setPages] = useState<string[] | null>(null);
  const [status, setStatus] = useState('');

  const toggle = async () => {
    if (pages) return setPages(null);
    setStatus('Loading paper…');
    try {
      const r = await fetch(`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/paper-${name}.json`);
      if (!r.ok) throw new Error();
      setPages(await r.json());
      setStatus('');
    } catch {
      setStatus(`Could not load paper-${name}.json. Check that it is in the public folder.`);
    }
  };

  return (
    <div onContextMenu={(e) => e.preventDefault()}>
      <p><button type="button" className="btn" onClick={toggle}>{pages ? 'Close Paper' : 'Read Full Paper'}</button></p>
      {status && <p>{status}</p>}
      {pages?.map((d, i) => (
        <img key={i} className="page" loading="lazy" draggable={false} alt={`Page ${i + 1}`} src={`data:image/jpeg;base64,${d}`} />
      ))}
      {pages && <p><button type="button" className="btn" onClick={() => setPages(null)}>Close Paper</button></p>}
    </div>
  );
}

const PLATFORMS: [RegExp, string][] = [
  [/youtu\.?be/, 'Watch on YouTube'],
  [/\/\/(www\.)?(x|twitter)\.com/, 'View on X'],
  [/instagram\.com/, 'View on Instagram'],
  [/tiktok\.com/, 'Watch on TikTok'],
  [/linkedin\.com/, 'View on LinkedIn'],
];
const linkLabel = (url: string) => PLATFORMS.find(([re]) => re.test(url))?.[1] ?? 'Open link';

// Plays YouTube videos and X posts inside the page; other links just get a button
function Embed({ url, title }: { url: string; title: string }) {
  const tweet = url.match(/(?:x|twitter)\.com\/[^/]+\/status\/(\d+)/)?.[1];
  const video = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/)?.[1];
  if (video) return <iframe className="video" src={`https://www.youtube-nocookie.com/embed/${video}`} title={title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />;
  if (tweet) return <iframe className="tweet" src={`https://platform.twitter.com/embed/Tweet.html?id=${tweet}&theme=dark&dnt=true`} title={title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen loading="lazy" />;
  return null;
}

export default function Publications() {
  const [tab, setTab] = useState<'research' | 'stories'>('research');
  useEffect(() => {
    if (window.location.hash === '#stories') setTab('stories');
  }, []);
  return (
    <main className="wrap">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Link href="/">← Home</Link>
      <h1>Publications</h1>
      <div className="tabs" role="tablist">
        {([['research', 'Articles & Research'], ['stories', 'Stories']] as const).map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? 'on' : ''} onClick={() => { setTab(id); window.history.replaceState(null, '', id === 'stories' ? '#stories' : window.location.pathname); }}>{label}</button>
        ))}
      </div>
      {tab === 'research' && publications.map((p) => (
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
          {p.link && <Reader name={p.link.includes('aena') ? 'aena' : p.link.includes('csr') ? 'csr' : p.link.split('p=')[1] || ''} />}
          </details>
        </article>
      ))}
      {tab === 'stories' && (
        <>
          <p>Personal stories, speeches, interviews and content.</p>
          {stories.map((x) => (
            <article key={x.title}>
              <p className="meta">{x.type} · {x.date}</p>
              <h2>{x.title}</h2>
              <p>{x.summary}</p>
              {'video' in x && x.video ? (
                <video className="clip" src={x.video} poster={x.poster} controls playsInline preload="metadata" />
              ) : null}
              {'link' in x && x.link ? <Embed url={x.link} title={x.title} /> : null}
              {'link' in x && x.link ? <p><a className="btn" href={x.link} target="_blank" rel="noopener noreferrer">{linkLabel(x.link)}</a></p> : null}
            </article>
          ))}
        </>
      )}
    </main>
  );
}
