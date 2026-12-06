import { createContext, useContext } from 'react';
import { Link } from '@tanstack/react-router';
import { langIndex, tools, type Language } from '@/lib/photo/content';
import { toolGuide, type ToolId } from '@/lib/photo/guides';

export const ToolContext = createContext<ToolId | undefined>(undefined);
export const useCurrentTool = () => useContext(ToolContext);

export function ToolGuide({ lang, id }: { lang: Language; id: ToolId }) {
  const { labels, guide } = toolGuide(lang, id);
  const related = guide.related.map(r => tools.find(t => t.id === r)).filter(t => t !== undefined);
  return <section className="tool-guide" aria-labelledby="tool-guide-heading">
    <h2 id="tool-guide-heading">{labels.heading}</h2>
    <p className="tool-guide-intro">{guide.intro}</p>
    <div className="tool-guide-grid">
      <div><h3>{labels.steps}</h3><ol>{guide.steps.map(s => <li key={s}>{s}</li>)}</ol></div>
      <div><h3>{labels.uses}</h3><ul>{guide.uses.map(s => <li key={s}>{s}</li>)}</ul></div>
    </div>
    <div className="tool-guide-tip"><h3>{labels.tip}</h3><p>{guide.tip}</p></div>
    <h3>{labels.faq}</h3>
    <div className="tool-guide-faq">{guide.faq.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
    <h3>{labels.related}</h3>
    <ul className="tool-guide-related">{related.map(t => <li key={t.id}><Link to="/$lang/$page" params={{ lang, page: t.slugs[langIndex(lang)] }}>{t.titles[langIndex(lang)]}</Link></li>)}</ul>
  </section>;
}
