import { describe, expect, it } from 'vitest';
import { languages, tools } from '@/lib/photo/content';
import { toolGuide } from '@/lib/photo/guides';

describe('Tool guides', () => {
  it('every tool has a complete guide in English, Portuguese and Spanish', () => {
    for (const lang of languages) for (const tool of tools) {
      const { guide } = toolGuide(lang, tool.id);
      expect(guide.steps.length).toBeGreaterThanOrEqual(3);
      expect(guide.faq.length).toBeGreaterThanOrEqual(3);
      expect(guide.related.every(id => tools.some(t => t.id === id))).toBe(true);
    }
  });
});
