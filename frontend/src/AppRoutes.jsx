// src/AppRoutes.jsx
import { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ROUTES, NOT_FOUND_ROUTE, findRoute } from './routes.jsx';
import { canonicalUrl } from './lib/seo.js';

// Keeps <title>, description and canonical right when navigating in the browser.
// The first load already has them from the prerendered HTML.
function RouteHead() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    const route = findRoute(pathname);
    document.title = route.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', route.description);
    document.querySelector('link[rel="canonical"]')?.setAttribute('href', canonicalUrl(route.path));
    if (!hash) window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

export default function AppRoutes() {
  return (
    <>
      <RouteHead />
      <Routes>
        {ROUTES.map((r) => <Route key={r.path} path={r.path} element={r.element} />)}
        <Route path={NOT_FOUND_ROUTE.path} element={NOT_FOUND_ROUTE.element} />
      </Routes>
    </>
  );
}
