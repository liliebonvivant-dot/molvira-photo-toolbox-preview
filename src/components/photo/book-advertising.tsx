import { useEffect, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { bookAdCopy, bookDescription, books, booksFor } from '@/lib/photo/book-ads';
import type { Language } from '@/lib/photo/content';

const ROTATION_MS = 20_000;

function AmazonLink({ book, lang }: { book: (typeof books)[number]; lang: Language }) {
  return <a className="book-amazon-link" href={book.url} target="_blank" rel="noopener noreferrer sponsored">
    {bookAdCopy[lang].view}<ArrowUpRight size={14} aria-hidden="true" />
  </a>;
}

export function FeaturedBookAd({ lang }: { lang: Language }) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const c = bookAdCopy[lang];
  const list = booksFor(lang);
  const book = list[active] ?? list[0] ?? books[0];
  const rotates = list.length > 1;

  useEffect(() => {
    if (paused || !rotates) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    const stop = () => { if (timer !== undefined) clearInterval(timer); timer = undefined; };
    const start = () => {
      stop();
      if (!document.hidden) timer = setInterval(() => setActive(current => (current + 1) % list.length), ROTATION_MS);
    };
    const onVisibilityChange = () => { if (document.hidden) stop(); else start(); };
    start();
    document.addEventListener('visibilitychange', onVisibilityChange);
    return () => { stop(); document.removeEventListener('visibilitychange', onVisibilityChange); };
  }, [paused, rotates, list.length]);

  return <aside className="book-advertising book-advertising-featured" aria-label={c.label} data-advertising-mode="HOUSE_ADS">
    <div className="book-ad-header">
      <span className="book-ad-label">{c.label}</span>
      {rotates && <button type="button" className="book-ad-pause" aria-label={paused ? c.resume : c.pause} aria-pressed={paused} onClick={() => setPaused(value => !value)}>
        {paused ? <Play size={13} aria-hidden="true" /> : <Pause size={13} aria-hidden="true" />}{paused ? c.resume : c.pause}
      </button>}
    </div>
    <article className="book-featured-card" data-book-id={book.id}>
      <img src={book.cover} alt={`${c.cover} ${book.title}`} width="300" height="450" fetchPriority="low" />
      <div className="book-featured-copy">
        <h2>{book.title}</h2>
        <p className="book-author">{book.author}</p>
        <p className="book-description">{bookDescription(book, lang)}</p>
        <AmazonLink book={book} lang={lang} />
      </div>
    </article>
  </aside>;
}

export function BookAdStrip({ lang, limit }: { lang: Language; limit?: number }) {
  const c = bookAdCopy[lang];
  return <aside className="book-advertising book-advertising-strip" aria-label={c.label} data-advertising-mode="HOUSE_ADS">
    <div className="book-ad-header"><span className="book-ad-label">{c.label}</span></div>
    <div className="book-strip">
      {booksFor(lang).slice(0, limit ?? books.length).map(book => <article className="book-strip-card" key={book.id} data-book-id={book.id}>
        <img src={book.cover} alt={`${c.cover} ${book.title}`} width="300" height="450" loading="lazy" />
        <div className="book-strip-copy">
          <h3>{book.title}</h3>
          <p className="book-author">{book.author}</p>
          <p className="book-description">{bookDescription(book, lang)}</p>
        </div>
        <AmazonLink book={book} lang={lang} />
      </article>)}
    </div>
  </aside>;
}
