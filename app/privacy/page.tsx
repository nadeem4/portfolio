import type { Metadata } from 'next';
import { siteConfig } from '@/config/site';

export const metadata: Metadata = {
  title: 'Privacy',
  description: 'What the Channels Analytics app reads from YouTube, where it keeps it, and how to revoke access.',
};

const linkClasses = 'link-underline text-foreground hover:text-accent';

export default function PrivacyPage() {
  return (
    <main className="max-w-page mx-auto px-6 sm:px-10 pb-28 pt-16 sm:pt-20">
      <h1 className="text-5xl font-semibold tracking-tight">Privacy</h1>
      <div className="mt-8 max-w-[62ch] space-y-5 text-lg text-foreground-soft">
        <p>
          Channels Analytics is a private tool I use to read the numbers of my own YouTube channels. It is not offered
          to anyone else.
        </p>
        <p>
          With read-only permission, it reads YouTube Analytics for those channels: views, likes, average percent
          watched, subscribers gained and audience retention for each video.
        </p>
        <p>
          The sign-in token and the numbers are stored only on my own computer. They are never shared, sold or sent to
          any other service, and the app never posts, uploads or changes anything on a channel.
        </p>
        <p>
          Access can be revoked at any time from{' '}
          <a href="https://myaccount.google.com/permissions" className={linkClasses}>
            Google account permissions
          </a>
          . Questions:{' '}
          <a href={`mailto:${siteConfig.email}`} className={linkClasses}>
            {siteConfig.email}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
