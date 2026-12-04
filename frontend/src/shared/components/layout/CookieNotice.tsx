'use client';

import React, { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import './CookieNotice.css';

/*
 * Cookie banner with Preferences / Decline / Accept. The site sets no cookies today, so the wording says so and the
 * choice only governs optional cookies we might add later: anything like that must check readCookieChoice() first
 * and run only when it returns 'accepted' (and the Privacy Policy must be updated with it).
 * A browser that sends Global Privacy Control counts as "declined" until the visitor chooses otherwise
 * (California, Colorado, Connecticut and other states require honouring it).
 */
const CHOICE_KEY = 'hcs_cookie_choice';
const CHOICE_EVENT = 'hcs:cookie-choice';
const OPEN_EVENT = 'hcs:cookie-settings';

type Choice = 'accepted' | 'declined';

function hasGpc(): boolean {
  return typeof navigator !== 'undefined' && (navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true;
}

export function readCookieChoice(): Choice | null {
  try {
    const value = localStorage.getItem(CHOICE_KEY);
    if (value === 'accepted' || value === 'declined') return value;
  } catch {
    // Storage unavailable (private mode, blocked): treat as no choice yet.
  }
  return hasGpc() ? 'declined' : null;
}

function subscribe(onChange: () => void) {
  window.addEventListener(CHOICE_EVENT, onChange);
  window.addEventListener('storage', onChange);
  return () => {
    window.removeEventListener(CHOICE_EVENT, onChange);
    window.removeEventListener('storage', onChange);
  };
}

/** "Cookie settings" link for the footer: reopens the banner with the preferences shown. */
export const CookieSettingsButton: React.FC<{ className?: string }> = ({ className }) => (
  <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>
    Cookie settings
  </button>
);

export const CookieNotice: React.FC = () => {
  // Hidden in the server render (a stand-in choice) and shown after load only to visitors who haven't chosen yet.
  // It floats over the page, so appearing late moves nothing.
  const saved = useSyncExternalStore(subscribe, readCookieChoice, (): Choice => 'declined');
  const [reopened, setReopened] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [optionalOn, setOptionalOn] = useState(false);
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const open = () => {
      setOptionalOn(readCookieChoice() === 'accepted');
      setShowPrefs(true);
      setReopened(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    // Keyboard and screen reader users land in the banner they just opened from the footer
    const focusBanner = () => requestAnimationFrame(() => bannerRef.current?.focus());
    window.addEventListener(OPEN_EVENT, focusBanner);
    return () => {
      window.removeEventListener(OPEN_EVENT, open);
      window.removeEventListener(OPEN_EVENT, focusBanner);
    };
  }, []);

  if (saved !== null && !reopened) return null;

  const save = (choice: Choice) => {
    try {
      localStorage.setItem(CHOICE_KEY, choice);
    } catch {}
    window.dispatchEvent(new Event(CHOICE_EVENT));
    setReopened(false);
    setShowPrefs(false);
  };

  return (
    <div ref={bannerRef} tabIndex={-1} className="cookie-banner" role="region" aria-label="Cookie preferences">
      <div className="cookie-inner">
        <p className="cookie-text">
          We don&rsquo;t use tracking or advertising cookies. If we ever add optional cookies, for example to understand
          how the site is used, they will only run with your consent. By clicking &ldquo;Accept,&rdquo; you allow
          optional cookies as described in our <Link href="/privacy#collected-automatically">Privacy Policy</Link>. You
          can change your choice at any time by clicking &ldquo;Preferences&rdquo; or &ldquo;Cookie settings&rdquo; at
          the bottom of any page.
        </p>

        {showPrefs && (
          <div className="cookie-prefs">
            <label className="cookie-pref">
              <input type="checkbox" checked disabled />
              <span>
                <strong>Necessary</strong>
                Always on. We don&rsquo;t use any today: the website works without them.
              </span>
            </label>
            <label className="cookie-pref">
              <input type="checkbox" checked={optionalOn} onChange={(e) => setOptionalOn(e.target.checked)} />
              <span>
                <strong>Analytics and marketing</strong>
                Off unless you allow them. We don&rsquo;t use any today.
              </span>
            </label>
            {hasGpc() && (
              <p className="cookie-gpc">
                Your browser sends a Global Privacy Control signal, so optional cookies are off unless you turn them on.
              </p>
            )}
          </div>
        )}

        <div className="cookie-actions">
          {showPrefs ? (
            <button type="button" className="cookie-btn cookie-btn--outline cookie-btn--prefs" onClick={() => save(optionalOn ? 'accepted' : 'declined')}>
              Save preferences
            </button>
          ) : (
            <button type="button" className="cookie-btn cookie-btn--outline cookie-btn--prefs" onClick={() => setShowPrefs(true)}>
              Preferences
            </button>
          )}
          <button type="button" className="cookie-btn cookie-btn--solid" onClick={() => save('declined')}>
            Decline
          </button>
          <button type="button" className="cookie-btn cookie-btn--solid" onClick={() => save('accepted')}>
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieNotice;
