// Location.jsx
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { PHONE_DISPLAY, PHONE_HREF, SERVICE_CITIES } from '@/config/business';

// The map library and its data are large, so they load only when the visitor
// scrolls near this section. Search engines still get the city list as text.
const ServiceAreaMap = lazy(() => import('./ServiceAreaMap'));

function MapPlaceholder() {
  return (
    <div className="flex h-[400px] items-center justify-center bg-amber-50 text-amber-800 text-sm">
      Loading service area map…
    </div>
  );
}

function LazyMap() {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!('IntersectionObserver' in window)) { setVisible(true); return; }
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); observer.disconnect(); } },
      { rootMargin: '400px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref}>
      {visible ? (
        <Suspense fallback={<MapPlaceholder />}><ServiceAreaMap /></Suspense>
      ) : (
        <MapPlaceholder />
      )}
    </div>
  );
}

function Location() {
  return (
    <section id="location" className="py-8 md:py-12 px-4 md:px-8 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
            Our Service Area
          </h2>
          <p className="text-lg text-gray-600 max-w-xl mx-auto">
            Trusted appliance repair across the Phoenix Valley
          </p>
        </div>

        {/* Map and Cities Container */}
        <div className="flex flex-col lg:flex-row gap-6 mb-8">
          {/* Map container */}
          <div className="lg:w-2/3 relative z-0">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-200">
              <LazyMap />
            </div>
          </div>

          {/* Cities We Service */}
          <div className="lg:w-1/3">
            <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 h-full">
              <div className="text-center mb-4">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-amber-100 rounded-full mb-3">
                  <span className="text-xl">📍</span>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-1">Cities We Service</h3>
                <p className="text-sm text-gray-600">Professional repair in these areas</p>
              </div>
              
              <div className="grid grid-cols-1 gap-2">
                {SERVICE_CITIES.map((city, index) => (
                  <div key={city} className="flex items-center p-2 bg-gray-50 rounded-lg hover:bg-amber-50 transition-colors duration-200">
                    <div className="w-6 h-6 bg-amber-500 text-white rounded-full flex items-center justify-center text-xs font-semibold mr-3">
                      {index + 1}
                    </div>
                    <span className="text-gray-800 font-medium text-sm">{city}</span>
                    <div className="ml-auto">
                      <span className="text-green-600 text-xs">✓</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-amber-50 rounded-lg border border-amber-200">
                <p className="text-xs text-amber-800 text-center">
                  <strong>Same-day service available</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 max-w-lg mx-auto">
            <h3 className="text-lg font-bold text-gray-900 mb-2">Don't See Your City?</h3>
            <p className="text-sm text-gray-600 mb-4">
              Call us to check if we serve your area!
            </p>
            <a
              href={PHONE_HREF}
              className="inline-flex items-center bg-amber-500 text-slate-900 px-6 py-3 rounded-lg shadow-lg hover:bg-amber-400 transform hover:scale-105 transition-all duration-200 font-semibold"
            >
              <span className="mr-2">📞</span>
              Call {PHONE_DISPLAY}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Location;