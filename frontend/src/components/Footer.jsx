import { Link } from 'react-router-dom';
import { BUSINESS_NAME, PHONE_DISPLAY, PHONE_HREF, SERVICE_CITIES } from '@/config/business';
import { SERVICES } from '@/data/services';

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 px-4 md:px-8 pt-10 pb-6">
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        <div>
          <p className="text-white font-bold text-lg mb-2">{BUSINESS_NAME}</p>
          <p className="text-sm">Licensed &amp; insured appliance repair in the Phoenix Valley.</p>
          <a href={PHONE_HREF} className="inline-block mt-3 text-amber-400 font-semibold hover:text-amber-300">
            {PHONE_DISPLAY}
          </a>
        </div>
        <nav aria-label="Services">
          <p className="text-white font-semibold mb-2">Services</p>
          <ul className="space-y-1 text-sm">
            {SERVICES.map((s) => (
              <li key={s.slug}><Link to={`/${s.slug}`} className="hover:text-amber-300">{s.name}</Link></li>
            ))}
            <li><Link to="/schedule" className="hover:text-amber-300">Book a repair online</Link></li>
          </ul>
        </nav>
        <div>
          <p className="text-white font-semibold mb-2">Service area</p>
          <p className="text-sm">{SERVICE_CITIES.join(' · ')}</p>
        </div>
      </div>
      <p className="max-w-6xl mx-auto border-t border-white/10 mt-8 pt-4 text-xs text-slate-400 text-center" suppressHydrationWarning>
        &copy; {new Date().getFullYear()} {BUSINESS_NAME}. All rights reserved.
      </p>
    </footer>
  );
}

export default Footer;
