import type { Language } from '../content';
import * as en from './en';
import * as pt from './pt';
import * as es from './es';
import type { ToolId } from './types';
export type { Guide, ToolId } from './types';
const sets = { en, pt, es } as const;
export function toolGuide(lang: Language, id: ToolId) { const set = sets[lang]; return { labels: set.labels, guide: set.guides[id] }; }
