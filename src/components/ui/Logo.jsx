import { site } from '../../config/site.js';
import { asset } from '../../lib/utils.js';

/** Gym logo. To change it, replace public/images/brand/logo.webp (transparent background). */
export default function Logo({ className = 'h-11' }) {
  return <img src={asset(site.brand.logo)} alt={site.brand.fullName} width="320" height="106" className={`w-auto ${className}`} />;
}
