import { describe, it, expect } from 'vitest';

import { normalizeWebsite } from './startupWebsites';

describe('normalizeWebsite', () => {
  it('keeps full URLs as they are', () => {
    expect(normalizeWebsite('https://www.blocinsects.com')).toBe('https://www.blocinsects.com');
    expect(normalizeWebsite('http://mumbaipav.co')).toBe('http://mumbaipav.co');
  });

  it('adds https:// when the CRM value has no protocol', () => {
    expect(normalizeWebsite('Saraschesnacks.com')).toBe('https://Saraschesnacks.com');
    expect(normalizeWebsite('  Swasta.co.in ')).toBe('https://Swasta.co.in');
  });

  it('treats placeholders and blanks as no website', () => {
    expect(normalizeWebsite('https://example.com')).toBeNull();
    expect(normalizeWebsite('')).toBeNull();
    expect(normalizeWebsite(null)).toBeNull();
    expect(normalizeWebsite('n/a')).toBeNull();
  });
});
