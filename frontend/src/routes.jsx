// src/routes.jsx
// Every public page, with the title and description used in its <head>.
// The prerender script, the sitemap and the client all read this list.

// The booking form and its date picker are only needed on /schedule.
const SchedulePage = lazy(() => import('./pages/SchedulePage.jsx'));
import App from './App.jsx';
import { lazy, Suspense } from 'react';
import ServicePage from './pages/ServicePage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import { SERVICES } from './data/services.js';

export const ROUTES = [
  {
    path: '/',
    element: <App />,
    title: 'Appliance Repair in Phoenix, Tempe & Scottsdale | Sun State Appliance Repair',
    description:
      'Licensed, insured appliance repair across the Phoenix Valley: refrigerators, washers, dryers, dishwashers and ovens, all major brands. Same-day appointments available. Call (480) 457-9660.',
  },
  {
    path: '/schedule',
    element: <Suspense fallback={null}><SchedulePage /></Suspense>,
    title: 'Book an Appliance Repair | Sun State Appliance Repair',
    description:
      'Schedule an appliance repair visit online in a few minutes. Serving Phoenix, Scottsdale, Tempe, Mesa, Chandler and Gilbert.',
  },
  ...SERVICES.map((service) => ({
    path: `/${service.slug}`,
    element: <ServicePage service={service} />,
    title: `${service.title} | Sun State Appliance Repair`,
    description: service.description,
  })),
];

export const NOT_FOUND_ROUTE = {
  path: '*',
  element: <NotFoundPage />,
  title: 'Page Not Found | Sun State Appliance Repair',
  description: 'This page does not exist.',
  noindex: true,
};

export function findRoute(pathname) {
  const clean = pathname !== '/' ? pathname.replace(/\/+$/, '') : pathname;
  return ROUTES.find((r) => r.path === clean) || NOT_FOUND_ROUTE;
}
