import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ImageOff } from 'lucide-react';
import { asset } from '../../lib/utils.js';

/**
 * Lazy image that fades in once loaded, and shows a tidy placeholder
 * (instead of a broken-image icon) if the file is missing.
 */
export default function SmartImage({ src, alt = '', className = '', priority = false, width, height, ...rest }) {
  const ref = useRef(null);
  const [status, setStatus] = useState('loading');

  useEffect(() => {
    setStatus('loading');
    const img = ref.current;
    if (img?.complete) setStatus(img.naturalWidth > 0 ? 'loaded' : 'error');
  }, [src]);

  if (status === 'error') {
    return (
      <div role={alt ? 'img' : undefined} aria-label={alt || undefined} className={`${className} flex flex-col items-center justify-center gap-2 bg-coal text-mute`}>
        <ImageOff aria-hidden="true" className="size-6" />
        <span className="px-4 text-center text-xs">Image coming soon</span>
      </div>
    );
  }

  return (
    <motion.img
      ref={ref}
      src={asset(src)}
      alt={alt}
      width={width}
      height={height}
      loading={priority ? 'eager' : 'lazy'}
      decoding="async"
      onLoad={() => setStatus('loaded')}
      onError={() => setStatus('error')}
      initial={{ opacity: 0 }}
      animate={{ opacity: status === 'loaded' ? 1 : 0 }}
      transition={{ duration: 0.6 }}
      className={className}
      {...rest}
    />
  );
}
