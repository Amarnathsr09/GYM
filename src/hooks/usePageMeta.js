import { useEffect } from 'react';
import { site } from '../config/site.js';

/** Sets the browser tab title and meta description for each page. */
export default function usePageMeta(title, description) {
  useEffect(() => {
    document.title = title ? `${title} | ${site.brand.fullName}` : `${site.brand.fullName} — ${site.brand.tagline}`;
    if (description) document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [title, description]);
}
