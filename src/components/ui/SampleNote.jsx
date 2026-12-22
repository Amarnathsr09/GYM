import { Info } from 'lucide-react';
import { site } from '../../config/site.js';

/** Small "sample content" marker. Disappears when site.sampleMode is false. */
export default function SampleNote({ children = 'Sample content — replace before launch.', className = '' }) {
  if (!site.sampleMode) return null;
  return (
    <p className={`flex items-center gap-1.5 text-xs text-mute ${className}`}>
      <Info aria-hidden="true" className="size-3.5 shrink-0" />
      {children}
    </p>
  );
}
