export type ToolId = 'remove-background'|'instagram'|'whatsapp'|'product-ad'|'white-background'|'text'|'resize'|'compress'|'convert'|'collage'|'watermark'|'crop'|'ecommerce';
export type Guide = { intro: string; steps: string[]; uses: string[]; tip: string; faq: [string, string][]; related: ToolId[] };
export type GuideSet = Record<ToolId, Guide>;
export type GuideLabels = { heading: string; steps: string; uses: string; tip: string; faq: string; related: string };
