import { describe, it, expect } from 'vitest';

import { TRACKS, trackBySlug, trackShortLabel } from './track';

describe('trackBySlug', () => {
  it('resolves the ai slug to the API value', () => {
    expect(trackBySlug('ai')?.apiValue).toBe('AI Track');
  });

  it('resolves the consumer slug to the renamed label but old API value', () => {
    expect(trackBySlug('consumer')?.label).toBe('Consumer Track');
    expect(trackBySlug('consumer')?.apiValue).toBe('D2C Track');
  });

  it('resolves the consumer-services slug', () => {
    expect(trackBySlug('consumer-services')?.apiValue).toBe('Services Track');
  });

  it('keeps the old d2c and services slugs working', () => {
    expect(trackBySlug('d2c')?.slug).toBe('consumer');
    expect(trackBySlug('consumer-services')?.slug).toBe('services');
  });

  it('maps API track values to short display labels', () => {
    expect(trackShortLabel('D2C Track')).toBe('Consumer');
    expect(trackShortLabel('Services Track')).toBe('Services');
    expect(trackShortLabel('AI Track')).toBe('AI');
    expect(trackShortLabel(null)).toBeNull();
  });

  it('returns null for an unknown slug', () => {
    expect(trackBySlug('foo')).toBeNull();
  });

  it('returns null when given an apiValue instead of a slug', () => {
    expect(trackBySlug('AI Track')).toBeNull();
  });

  it('returns null for empty/nullish input', () => {
    expect(trackBySlug('')).toBeNull();
    expect(trackBySlug(null)).toBeNull();
    expect(trackBySlug(undefined)).toBeNull();
  });

  it('exposes exactly 3 tracks, each with a non-empty description', () => {
    expect(TRACKS).toHaveLength(3);
    for (const t of TRACKS) {
      expect(t.description.length).toBeGreaterThan(0);
    }
  });
});
