import type { Language } from '../content';
import { articlesEn } from './en';
import { articlesPt } from './pt';
import { articlesEs } from './es';
import type { ArticleId, ArticleMeta } from './types';
export type { ArticleId } from './types';
export const articles: ArticleMeta[] = [
  { id: 'social-sizes', slugs: ['guide-instagram-whatsapp-image-sizes', 'guia-tamanhos-de-imagem-instagram-whatsapp', 'guia-tamanos-de-imagen-instagram-whatsapp'], tools: ['instagram', 'whatsapp', 'crop'] },
  { id: 'formats', slugs: ['guide-jpg-png-webp', 'guia-jpg-png-webp', 'guia-jpg-png-webp'], tools: ['convert', 'compress'] },
  { id: 'white-product', slugs: ['guide-white-background-product-photos', 'guia-fotos-de-produto-fundo-branco', 'guia-fotos-de-producto-fondo-blanco'], tools: ['remove-background', 'white-background', 'ecommerce'] },
  { id: 'reduce-size', slugs: ['guide-reduce-photo-file-size', 'guia-diminuir-tamanho-de-foto', 'guia-reducir-peso-de-foto'], tools: ['resize', 'compress', 'convert'] },
  { id: 'heic', slugs: ['guide-convert-heic-to-jpg', 'guia-converter-heic-para-jpg', 'guia-convertir-heic-a-jpg'], tools: ['convert', 'compress'] },
  { id: 'watermark', slugs: ['guide-photo-watermark', 'guia-marca-dagua-em-fotos', 'guia-marca-de-agua-en-fotos'], tools: ['watermark', 'text'] },
];
const bodies = { en: articlesEn, pt: articlesPt, es: articlesEs } as const;
export const articleBody = (lang: Language, id: ArticleId) => bodies[lang][id];
export const guidesLabel = { en: 'Practical guides', pt: 'Guias práticos', es: 'Guías prácticas' } as const;
export const guidesIntro = { en: 'Short, practical answers to common image questions, each connected to a free tool.', pt: 'Respostas curtas e práticas para dúvidas comuns sobre imagens, cada uma ligada a uma ferramenta gratuita.', es: 'Respuestas breves y prácticas a dudas comunes sobre imágenes, cada una vinculada a una herramienta gratuita.' } as const;
export const toolsUsedLabel = { en: 'Tools used in this guide', pt: 'Ferramentas usadas neste guia', es: 'Herramientas usadas en esta guía' } as const;
