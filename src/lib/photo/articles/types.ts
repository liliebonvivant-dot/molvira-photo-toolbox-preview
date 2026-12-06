import type { ToolId } from '../guides/types';
export type ArticleId = 'social-sizes' | 'formats' | 'white-product' | 'reduce-size' | 'heic' | 'watermark';
export type ArticleBody = { title: string; description: string; intro: string; sections: { heading: string; paragraphs: string[] }[] };
export type ArticleMeta = { id: ArticleId; slugs: readonly [string, string, string]; tools: ToolId[] };
