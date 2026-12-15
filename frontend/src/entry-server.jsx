// src/entry-server.jsx
/* eslint-disable react-refresh/only-export-components -- build-time entry, never hot-reloaded */
// Used only at build time by scripts/prerender.mjs to turn each route into HTML.
import { StrictMode } from 'react';
import { prerenderToNodeStream } from 'react-dom/static';
import { StaticRouter } from 'react-router-dom/server';
import AppRoutes from './AppRoutes.jsx';

export { ROUTES, NOT_FOUND_ROUTE } from './routes.jsx';
export { headTags } from './lib/seo.js';
export { SERVICES } from './data/services.js';
export { SITE_URL } from './config/business.js';

// Waits for lazy-loaded pages so their full HTML is included.
export async function render(url) {
  const { prelude } = await prerenderToNodeStream(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>
  );
  let html = '';
  for await (const chunk of prelude) html += chunk;
  return html;
}
