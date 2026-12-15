// src/pages/ServicePage.jsx
import { Link } from 'react-router-dom';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import {
  BRANDS, PHONE_DISPLAY, PHONE_HREF, SERVICE_CITIES, SERVICE_FEE_AMOUNT,
} from '@/config/business';
import { SERVICES } from '@/data/services';

export default function ServicePage({ service }) {
  const others = SERVICES.filter((s) => s.slug !== service.slug);

  return (
    <div className="font-sans">
      <Navbar />
      <main>
        <section className="bg-slate-900 text-white px-4 md:px-8 py-14 md:py-20">
          <div className="max-w-4xl mx-auto">
            <p className="text-amber-300 font-semibold mb-2">Sun State Appliance Repair</p>
            <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">{service.title}</h1>
            <p className="text-lg text-white/90 max-w-2xl">{service.intro}</p>
            <div className="flex flex-col sm:flex-row gap-3 mt-8">
              <Link
                to="/schedule"
                className="text-center font-bold bg-amber-500 text-slate-900 px-6 py-3 rounded-lg shadow hover:bg-amber-400 transition"
              >
                Schedule a Repair
              </Link>
              <a
                href={PHONE_HREF}
                className="text-center font-semibold border border-white/70 px-6 py-3 rounded-lg hover:bg-white hover:text-slate-900 transition"
              >
                Call {PHONE_DISPLAY}
              </a>
            </div>
          </div>
        </section>

        <section className="px-4 md:px-8 py-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">Common problems we fix</h2>
            <ul className="grid gap-4 md:grid-cols-3">
              {service.problems.map((p) => (
                <li key={p.name} className="rounded-xl border border-gray-200 p-5 shadow-sm">
                  <h3 className="font-semibold text-lg text-gray-900 mb-1">{p.name}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{p.detail}</p>
                </li>
              ))}
            </ul>
            <p className="text-gray-600 mt-6">
              Something else wrong with your {service.appliance}? Describe it when you book and the
              technician will diagnose it on site.
            </p>
          </div>
        </section>

        <section className="px-4 md:px-8 py-12 bg-gray-50">
          <div className="max-w-4xl mx-auto grid gap-10 md:grid-cols-2">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">How a visit works</h2>
              <ol className="space-y-3 text-gray-700 list-decimal list-inside">
                <li>Book online or call us, and pick a morning or afternoon window.</li>
                <li>We confirm your exact arrival time by email.</li>
                <li>
                  A licensed, insured technician diagnoses the problem
                  {SERVICE_FEE_AMOUNT != null ? ` (trip & diagnostic fee: $${SERVICE_FEE_AMOUNT})` : ''} and
                  explains the repair and its price before any work starts.
                </li>
              </ol>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Brands we service</h2>
              <p className="text-gray-700">{BRANDS.join(', ')} and more.</p>
              <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Where we work</h2>
              <p className="text-gray-700">{SERVICE_CITIES.join(', ')} and nearby Phoenix Valley communities.</p>
            </div>
          </div>
        </section>

        <section className="px-4 md:px-8 py-12 bg-white">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Other appliances we repair</h2>
            <ul className="flex flex-wrap gap-3">
              {others.map((s) => (
                <li key={s.slug}>
                  <Link to={`/${s.slug}`} className="inline-block rounded-full border border-amber-300 bg-amber-50 px-4 py-2 text-amber-800 hover:bg-amber-100">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
