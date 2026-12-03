'use client';

import React, { useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import './CookieNotice.css';

// The site sets no cookies, so this is a notice, not a consent form: it says so plainly and is closed with "Got it".
// If tracking tools are ever added, this becomes an Accept/Decline banner and the Privacy Policy is updated with it.
const SEEN_KEY = 'hcs_cookie_notice_seen';

function wasSeen() {
  try {
    return Boolean(localStorage.getItem(SEEN_KEY));
  } catch {
    return false; // Storage unavailable (private mode, blocked): show the notice.
  }
}

const subscribeToNothing = () => () => {};

export const CookieNotice: React.FC = () => {
  // Hidden in the server render (snapshot true) and shown after load only to visitors who haven't closed it.
  // It floats over the page, so appearing late moves nothing.
  const seenEarlier = useSyncExternalStore(subscribeToNothing, wasSeen, () => true);
  const [closedNow, setClosedNow] = useState(false);

  if (seenEarlier || closedNow) return null;

  const close = () => {
    setClosedNow(true);
    try {
      localStorage.setItem(SEEN_KEY, '1');
    } catch {}
  };

  return (
    <div className="cookie-notice" role="region" aria-label="Cookie notice">
      <p>
        <strong>We don&rsquo;t use cookies to track you.</strong> We only count visits anonymously, and we don&rsquo;t
        run ads or share your data. Read our <Link href="/privacy">Privacy Policy</Link>.
      </p>
      <button type="button" className="cookie-notice-btn" onClick={close}>
        Got it
      </button>
    </div>
  );
};

export default CookieNotice;
