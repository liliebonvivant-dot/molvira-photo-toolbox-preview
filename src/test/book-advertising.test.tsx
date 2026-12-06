import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { BookAdStrip, FeaturedBookAd } from '@/components/photo/book-advertising';
import { bookAdCopy, booksFor } from '@/lib/photo/book-ads';
import { languages } from '@/lib/photo/content';
import { siteConfig } from '@/lib/site-config';

describe('Temporary house book advertising', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  it('uses the centralized HOUSE_ADS mode without enabling AdSense scripts', () => {
    expect(siteConfig.advertisingMode).toBe('HOUSE_ADS');
    expect(document.querySelector('script[src*="adsbygoogle"]')).toBeNull();
  });

  it('shows books in the page language with localized descriptions and sponsored Amazon links', () => {
    for (const lang of languages) {
      const { container, unmount } = render(<BookAdStrip lang={lang} />);
      const articles = container.querySelectorAll('.book-strip-card');
      expect(articles).toHaveLength(booksFor(lang).length);
      booksFor(lang).forEach((book, index) => {
        const article = articles[index];
        expect(article).toBeDefined();
        if (!article) return;
        expect(within(article as HTMLElement).getByText(book.title)).toBeInTheDocument();
        expect(within(article as HTMLElement).getByText(book.descriptions[lang])).toBeInTheDocument();
        const image = within(article as HTMLElement).getByRole('img');
        expect(image).toHaveAttribute('src', book.cover);
        const link = within(article as HTMLElement).getByRole('link', { name: bookAdCopy[lang].view });
        expect(link).toHaveAttribute('href', book.url);
        expect(link).toHaveAttribute('target', '_blank');
        expect(link).toHaveAttribute('rel', 'noopener noreferrer sponsored');
      });
      unmount();
    }
  });

  it('rotates the featured book every 20 seconds and pauses or resumes on request', () => {
    render(<FeaturedBookAd lang="pt" />);
    expect(document.querySelector('[data-book-id="mente-milionaria"]')).toBeInTheDocument();
    act(() => { vi.advanceTimersByTime(20_000); });
    expect(document.querySelector('[data-book-id="les-potins"]')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Pausar publicidade' }));
    act(() => { vi.advanceTimersByTime(40_000); });
    expect(document.querySelector('[data-book-id="les-potins"]')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Retomar publicidade' }));
    act(() => { vi.advanceTimersByTime(20_000); });
    expect(document.querySelector('[data-book-id="as-rosas-que-guardamos"]')).toBeInTheDocument();
  });

  it('does not rotate while the browser tab is hidden', () => {
    const hidden = vi.spyOn(document, 'hidden', 'get').mockReturnValue(true);
    render(<FeaturedBookAd lang="pt" />);
    act(() => { vi.advanceTimersByTime(60_000); });
    expect(document.querySelector('[data-book-id="mente-milionaria"]')).toBeInTheDocument();
    hidden.mockRestore();
  });

  it('shows a single book in the page language on tool pages, never a Portuguese title on English pages', () => {
    const { container } = render(<BookAdStrip lang="en" limit={1} />);
    const cards = container.querySelectorAll('.book-strip-card');
    expect(cards).toHaveLength(1);
    expect(cards[0]?.getAttribute('data-book-id')).toBe('the-roses-we-keep');
  });
});
