import { describe, it, expect } from 'vitest';

import { buildPortfolioMetadata, PORTFOLIO_DESCRIPTION } from './portfolioMeta';

describe('buildPortfolioMetadata', () => {
  it('returns base metadata when no track param', () => {
    const m = buildPortfolioMetadata(undefined);
    expect(m.title).toBe('Startup Portfolio');
    expect(m.description).toBe(PORTFOLIO_DESCRIPTION);
    expect(m.alternates?.canonical).toBe('/portfolio');
    expect(m.robots).toBeUndefined();
  });

  it('uses the page screenshot as the link-preview image', () => {
    const og = buildPortfolioMetadata(undefined).openGraph as { images: { url: string }[] };
    expect(og.images[0].url).toMatch(/\/og\/portfolio\.jpg$/);
  });

  it('returns AI track metadata', () => {
    const m = buildPortfolioMetadata('ai');
    expect(m.title).toBe('AI Track');
    expect(m.alternates?.canonical).toBe('/portfolio?track=ai');
    expect(m.robots).toBeUndefined();
  });

  it('returns Consumer track metadata', () => {
    const m = buildPortfolioMetadata('consumer');
    expect(m.title).toBe('Consumer Track');
    expect(m.alternates?.canonical).toBe('/portfolio?track=consumer');
  });

  it('returns Services track metadata', () => {
    const m = buildPortfolioMetadata('services');
    expect(m.title).toBe('Services Track');
    expect(m.alternates?.canonical).toBe('/portfolio?track=services');
  });

  it('points old d2c/services links at the new canonical URLs', () => {
    expect(buildPortfolioMetadata('d2c').alternates?.canonical).toBe('/portfolio?track=consumer');
    expect(buildPortfolioMetadata('services').alternates?.canonical).toBe(
      '/portfolio?track=services',
    );
  });

  it('treats an unknown track as base + noindex', () => {
    const m = buildPortfolioMetadata('foo');
    expect(m.title).toBe('Startup Portfolio');
    expect(m.alternates?.canonical).toBe('/portfolio');
    expect(m.robots).toEqual({ index: false, follow: true });
  });

  it('treats empty string as no param (base, no noindex)', () => {
    const m = buildPortfolioMetadata('');
    expect(m.robots).toBeUndefined();
    expect(m.alternates?.canonical).toBe('/portfolio');
  });
});
