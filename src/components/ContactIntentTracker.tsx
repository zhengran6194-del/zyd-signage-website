'use client';

import { useEffect } from 'react';
import { pushContactIntent } from '@/lib/contact-intent';

export default function ContactIntentTracker() {
  useEffect(() => {
    const trackContactLink = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest('a[href]');
      if (!(link instanceof HTMLAnchorElement)) return;

      const href = link.getAttribute('href') ?? '';
      if (/^mailto:/i.test(href)) {
        pushContactIntent('email');
        return;
      }

      let destination: URL;
      try {
        destination = new URL(href, window.location.href);
      } catch {
        return;
      }

      if (destination.hostname === 'wa.me' || destination.hostname === 'api.whatsapp.com') {
        pushContactIntent('whatsapp');
        return;
      }

      if (/^\/(?:ja\/)?contact\/?$/.test(destination.pathname)) {
        pushContactIntent('contact_form', destination.searchParams.get('product') ?? undefined);
      }
    };

    document.addEventListener('click', trackContactLink, true);
    return () => document.removeEventListener('click', trackContactLink, true);
  }, []);

  return null;
}
