import { ToolGuide, useCurrentTool } from './tool-guide';
import { ecosystemCopy, ecosystemSlugs } from '@/lib/photo/ecosystem';
import { siteConfig } from '@/lib/site-config';
import { BookAdStrip, FeaturedBookAd } from './book-advertising';
import { CookieConsent } from './cookie-consent';
import { AnalyticsObserver } from './analytics-observer';
import { isToolAvailable } from '@/lib/photo/availability';
import { sourceCode } from '@/lib/photo/source-code';
import { useEffect, useState, type ReactNode } from 'react';
import { Link, useNavigate } from '@tanstack/react-router';
import { Grid2X2, Menu, X, ChevronDown, Globe2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Brand } from './brand';
import { copy, equivalentSlug, institutional, isLanguage, languageLabels, langIndex, languages, tools, type Language, type Institutional } from '@/lib/photo/content';
export function Shell({lang,slug,children}:{lang:Language,slug?:string,children:ReactNode}) {
 const c=copy[lang];const [open,setOpen]=useState(false);const navigate=useNavigate();
 useEffect(()=>{document.documentElement.lang=lang==='pt'?'pt-BR':lang;if(window.location.pathname!=='/'){try{localStorage.setItem('molvira-photo-language',lang);}catch{}}},[lang]);
 function change(value:string) {if(!isLanguage(value))return;const page=slug?equivalentSlug(lang,slug,value):undefined;setOpen(false);if(page)navigate({to:'/$lang/$page',params:{lang:value,page}});else navigate({to:'/$lang',params:{lang:value}});}
 function institutionLink(key:Institutional) {return <Link to="/$lang/$page" params={{lang,page:institutional[key][langIndex(lang)]}}>{c[key]}</Link>;}
 const src=sourceCode(lang);return <><AnalyticsObserver lang={lang} slug={slug}/><a className="skip-link" href="#main">{lang==='pt'?'Ir para o conteúdo':lang==='es'?'Ir al contenido':'Skip to content'}</a><header className="site-header"><div className="header-inner"><Link to="/$lang" params={{lang}} aria-label="MOLVIRA PHOTO"><Brand/></Link><nav className="desktop-nav" aria-label={c.tools}><Link to="/$lang" params={{lang}}><Grid2X2 size={16}/>{c.tools}</Link>{institutionLink('about')}</nav><div className="header-actions"><label className="language-select"><Globe2 size={15}/><select aria-label={lang==='pt'?'Idioma':lang==='es'?'Idioma':'Language'} value={lang} onChange={e=>change(e.target.value)}>{languages.map(l=><option key={l} value={l}>{languageLabels[l]}</option>)}</select><ChevronDown size={13}/></label><Button className="mobile-menu" variant="ghost" size="icon" aria-label={lang==='pt'?(open?'Fechar menu':'Abrir menu'):lang==='es'?(open?'Cerrar menú':'Abrir menú'):(open?'Close menu':'Open menu')} aria-expanded={open} onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</Button></div></div>{open&&<nav className="mobile-nav"><Link to="/$lang" params={{lang}} onClick={()=>setOpen(false)}>{c.tools}</Link>{institutionLink('about')}{institutionLink('faq')}{institutionLink('contact')}</nav>}</header>{children}<footer className="site-footer"><div className="footer-inner"><div className="footer-brand"><Brand/><p>{c.footer}</p><p className="footer-philosophy">Easy · Free · Private.</p><span>{c.ecosystem}</span><section className="footer-ecosystem"><h3>{ecosystemCopy[lang].title}</h3><Link to="/$lang/$page" params={{lang,page:ecosystemSlugs[lang]}}>{ecosystemCopy[lang].link}</Link></section></div><div className="footer-links"><h3>{c.tools}</h3>{tools.slice(0,6).filter(t=>isToolAvailable(t.id)).map(t=><Link key={t.id} to="/$lang/$page" params={{lang,page:t.slugs[langIndex(lang)]}}>{t.titles[langIndex(lang)]}</Link>)}</div><div className="footer-links"><h3>{c.company}</h3>{institutionLink('about')}{institutionLink('faq')}{institutionLink('contact')}<h3 className="footer-legal-title">{c.legal}</h3>{institutionLink('privacy')}{institutionLink('terms')}{institutionLink('cookies')}<CookieConsent lang={lang}/>{src&&<a href={src.url} target="_blank" rel="noopener">{src.link}</a>}</div></div><div className="footer-bottom"><span>© 2026 MOLVIRA PHOTO. {c.rights}</span></div></footer></>;
}
export function ReservedSpace({lang,placement='strip'}:{lang:Language;placement?:'featured'|'strip'}) {
 const tool=useCurrentTool();
 if(tool&&placement==='strip')return <><ToolGuide lang={lang} id={tool}/>{siteConfig.advertisingMode==='HOUSE_ADS'&&<BookAdStrip lang={lang} limit={1}/>}</>;
 if(siteConfig.advertisingMode==='HOUSE_ADS')return placement==='featured'?<FeaturedBookAd lang={lang}/>:<BookAdStrip lang={lang}/>;
 return <aside className="reserved-space" aria-label={copy[lang].reserved} data-advertising-mode={siteConfig.advertisingMode}><span>{copy[lang].reserved}</span></aside>;
}
