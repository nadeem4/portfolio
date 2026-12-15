import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import PrivacyPage from './page';
import sitemap from '../sitemap';

describe('PrivacyPage', () => {
  it('says what the analytics app reads, where it keeps it, and how to revoke it', () => {
    render(<PrivacyPage />);
    expect(screen.getByRole('heading', { level: 1, name: /privacy/i })).toBeInTheDocument();
    expect(screen.getByText(/YouTube Analytics/)).toBeInTheDocument();
    expect(screen.getByText(/never shared|not shared/i)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /myaccount\.google\.com\/permissions|Google account permissions/i })).toHaveAttribute(
      'href',
      'https://myaccount.google.com/permissions',
    );
  });

  it('is listed in the sitemap, so the consent screen link is crawlable', () => {
    expect(sitemap().some((e) => e.url.endsWith('/privacy'))).toBe(true);
  });
});
