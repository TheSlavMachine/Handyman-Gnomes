// src/pages/NotFoundPage.jsx
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { PHONE_DISPLAY, PHONE_HREF } from '@/config/business';

export default function NotFoundPage() {
  return (
    <div className="font-sans min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center px-4 py-20 text-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">Page not found</h1>
          <p className="text-gray-600 mb-6">
            That page doesn't exist. Head back home, or call us at{' '}
            <a href={PHONE_HREF} className="text-amber-700 underline">{PHONE_DISPLAY}</a>.
          </p>
          <Link to="/" className="inline-block bg-amber-500 text-slate-900 font-semibold px-6 py-3 rounded-lg hover:bg-amber-400">
            Go to the home page
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
