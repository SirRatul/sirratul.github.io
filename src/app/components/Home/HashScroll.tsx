'use client';

import { useEffect } from 'react';

export default function HashScroll() {
  useEffect(() => {
    const scrollToHash = () => {
      // Look up by id, not querySelector: hashes like "#123" or "#_=_" are invalid selectors and throw
      const id = window.location.hash.slice(1);
      if (!id) return;

      document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    };

    scrollToHash();
    window.addEventListener('hashchange', scrollToHash);

    return () => {
      window.removeEventListener('hashchange', scrollToHash);
    };
  }, []);

  return null;
}
