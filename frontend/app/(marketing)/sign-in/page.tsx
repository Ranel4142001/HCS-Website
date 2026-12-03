import Link from 'next/link';
import { HeaderGuilloche } from '@/shared/components/ui/Guilloche';
import Icon from '@/shared/components/ui/Icon';
import { buildMetadata } from '@/shared/lib/seo';
import './sign-in.css';

// Holding page until the client portal is live. Once NEXT_PUBLIC_PORTAL_URL is set, every
// "Sign in" link goes straight to the portal and this page is no longer linked.
export const metadata = buildMetadata({
  title: 'Client sign in',
  description: 'Sign in to the HealthCredSTAT client portal.',
  path: '/sign-in',
  noindex: true,
});

export default function SignInPage() {
  return (
    <main>
      <section className="sol-hero signin">
        <HeaderGuilloche />
        <div className="container signin-wrap">
          <div className="signin-card">
            <span className="signin-icon" aria-hidden="true"><Icon name="lock" /></span>
            <span className="signin-pill">
              <span className="signin-dot" aria-hidden="true" />
              Portal opening soon
            </span>
            <h1 className="signin-title">Client sign in</h1>
            <p className="signin-text">
              The HealthCredSTAT client portal is opening soon. When your account is ready, we will email you a link to
              sign in. Until then, your credentialing specialist sends status updates by email.
            </p>
            <div className="signin-actions">
              <Link href="/contact" className="btn-sol-primary">Contact your specialist</Link>
              <Link href="/" className="btn-sol-ghost">Go to the homepage</Link>
            </div>
            <p className="signin-help">
              <Icon name="mail" aria-hidden="true" />
              <span>Need a hand? Email <a href="mailto:info@healthcredstat.com">info@healthcredstat.com</a></span>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
