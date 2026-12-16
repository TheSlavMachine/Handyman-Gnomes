import { GOOGLE_REVIEWS_URL } from '@/config/business';

// Only show reviews here that customers actually posted (e.g. copied from our
// Google Business Profile, with the reviewer's first name and permission).
// Do not add ratings or review counts that Google does not show.
const REVIEWS = [];

function TestimonialCard({ name, text, location }) {
  return (
    <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6">
      <blockquote className="text-gray-700 mb-4 leading-relaxed">"{text}"</blockquote>
      <p className="font-semibold text-gray-900">{name}</p>
      {location && <p className="text-sm text-gray-500">{location}</p>}
      <p className="text-xs text-gray-400 mt-1">Review posted on Google</p>
    </div>
  );
}

function Testimonials() {
  return (
    <section id="reviews" className="py-12 md:py-16 px-4 md:px-8 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Customer Reviews
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We're a growing local business, and every review comes from a real customer.
            See what people say about us on Google.
          </p>
        </div>

        {REVIEWS.length > 0 && (
          <div className="grid md:grid-cols-3 gap-8 mb-10">
            {REVIEWS.map((r) => (
              <TestimonialCard key={r.name + r.text.slice(0, 20)} {...r} />
            ))}
          </div>
        )}

        <div className="text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-amber-50 rounded-lg px-6 py-5 border border-amber-200">
            <p className="text-gray-700">Had us out for a repair? We'd appreciate your feedback.</p>
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-amber-500 text-slate-900 px-5 py-2 rounded-lg font-semibold shadow hover:bg-amber-400 transition"
            >
              Read or leave a review on Google
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
