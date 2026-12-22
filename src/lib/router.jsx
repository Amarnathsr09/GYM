/**
 * A tiny client-side router (no extra dependency).
 * - "history" mode (default): real URLs like /about and /blog/my-post.
 *   Your host must serve index.html for unknown paths — see public/_redirects,
 *   public/.htaccess and vercel.json.
 * - "memory" mode: keeps the route in state only (used for embedded previews).
 */
import { createContext, forwardRef, useCallback, useContext, useEffect, useMemo, useState } from 'react';

const MODE = import.meta.env.VITE_ROUTER_MODE === 'memory' ? 'memory' : 'history';
const RouterContext = createContext(null);
let navId = 0;

function parse(url) {
  const u = new URL(url, 'http://localhost');
  return { pathname: u.pathname.replace(/\/+$/, '') || '/', search: u.search, hash: u.hash, id: ++navId };
}

const currentUrl = () => window.location.pathname + window.location.search + window.location.hash;

export function RouterProvider({ children }) {
  const [location, setLocation] = useState(() => parse(MODE === 'history' ? currentUrl() : '/'));

  useEffect(() => {
    if (MODE !== 'history') return undefined;
    const onPop = () => setLocation(parse(currentUrl()));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const navigate = useCallback((to, { replace = false } = {}) => {
    const next = parse(to);
    if (MODE === 'history') {
      window.history[replace ? 'replaceState' : 'pushState'](null, '', next.pathname + next.search + next.hash);
    }
    setLocation(next);
  }, []);

  const value = useMemo(
    () => ({ ...location, query: new URLSearchParams(location.search), navigate }),
    [location, navigate],
  );

  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>;
}

export const useRouter = () => useContext(RouterContext);

/** Drop-in replacement for <a> that navigates without a page reload. */
export const Link = forwardRef(function Link({ to, onClick, children, ...props }, ref) {
  const { navigate } = useRouter();
  const handleClick = (event) => {
    onClick?.(event);
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    navigate(to);
  };
  return (
    <a ref={ref} href={to} onClick={handleClick} {...props}>
      {children}
    </a>
  );
});

/** Matches "/blog/:slug" style patterns. Returns params or null. */
export function matchPath(pattern, pathname) {
  const p = pattern.split('/').filter(Boolean);
  const s = pathname.split('/').filter(Boolean);
  if (p.length !== s.length) return null;
  const params = {};
  for (let i = 0; i < p.length; i += 1) {
    if (p[i].startsWith(':')) params[p[i].slice(1)] = decodeURIComponent(s[i]);
    else if (p[i] !== s[i]) return null;
  }
  return params;
}

export const isActivePath = (to, pathname) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`));
