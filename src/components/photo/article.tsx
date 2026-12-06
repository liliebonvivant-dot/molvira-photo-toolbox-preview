import { Link } from '@tanstack/react-router';
import { copy, institutional, langIndex, tools, type Language } from '@/lib/photo/content';
import { articleBody, articles, guidesIntro, guidesLabel, toolsUsedLabel, type ArticleId } from '@/lib/photo/articles';
import { Shell } from './shell';

export function Article({ lang, slug, id }: { lang: Language; slug: string; id: ArticleId }) {
  const body = articleBody(lang, id);
  const meta = articles.find(a => a.id === id);
  const used = (meta?.tools ?? []).map(t => tools.find(x => x.id === t)).filter(t => t !== undefined);
  const others = articles.filter(a => a.id !== id);
  return <Shell lang={lang} slug={slug}>
    <main id="main" className="institution-page article-page">
      <p className="article-kicker">{guidesLabel[lang]}</p>
      <h1>{body.title}</h1>
      <p className="institution-lead">{body.intro}</p>
      <div className="space-y-8">
        {body.sections.map((section, i) => <section key={section.heading} aria-labelledby={`article-section-${i}`}>
          <h2 id={`article-section-${i}`} className="text-lg font-semibold leading-relaxed text-foreground">{section.heading}</h2>
          {section.paragraphs.map(p => <p key={p} className="mt-3 text-[15px] leading-[1.9] text-muted-foreground max-sm:text-sm">{p}</p>)}
        </section>)}
      </div>
      <h2 className="mt-10 text-lg font-semibold">{toolsUsedLabel[lang]}</h2>
      <ul className="tool-guide-related mt-3">{used.map(t => <li key={t.id}><Link to="/$lang/$page" params={{ lang, page: t.slugs[langIndex(lang)] }}>{t.titles[langIndex(lang)]}</Link></li>)}</ul>
      <h2 className="mt-10 text-lg font-semibold">{guidesLabel[lang]}</h2>
      <ul className="article-list mt-3">{others.map(a => <li key={a.id}><Link to="/$lang/$page" params={{ lang, page: a.slugs[langIndex(lang)] }}>{articleBody(lang, a.id).title}</Link></li>)}</ul>
      <p className="mt-8 text-sm"><Link className="text-primary underline underline-offset-4" to="/$lang/$page" params={{ lang, page: institutional.faq[langIndex(lang)] }}>{copy[lang].faq}</Link></p>
    </main>
  </Shell>;
}

export function GuidesBlock({ lang }: { lang: Language }) {
  return <section className="guides-block" aria-labelledby="guides-heading">
    <h2 id="guides-heading">{guidesLabel[lang]}</h2>
    <p>{guidesIntro[lang]}</p>
    <ul className="guides-grid">{articles.map(a => { const b = articleBody(lang, a.id); return <li key={a.id}><Link to="/$lang/$page" params={{ lang, page: a.slugs[langIndex(lang)] }}><strong>{b.title}</strong><span>{b.description}</span></Link></li>; })}</ul>
    <p className="guides-faq"><Link to="/$lang/$page" params={{ lang, page: institutional.faq[langIndex(lang)] }}>{copy[lang].faq} →</Link></p>
  </section>;
}
