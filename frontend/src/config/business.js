// src/config/business.js
// Single place for business facts shown across the site.

export const PHONE_DISPLAY = '(480) 457-9660';
export const PHONE_HREF = 'tel:+14804579660';

// Trip & diagnostic fee in dollars. Set to null to hide the amount: the
// booking form then tells customers to call for the amount instead.
export const SERVICE_FEE_AMOUNT = 85;

// Link to the business's Google reviews. Replace with the "Read reviews" /
// "Write a review" link from Google Business Profile when available.
export const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/search/?api=1&query=Sun+State+Appliance+Repair';

// All scheduling is done in Arizona time (no daylight saving), whatever
// time zone the customer's browser is in.
export const BUSINESS_TIMEZONE = 'America/Phoenix';

// Days we do not take appointments, as 'MM-DD' (every year) or 'YYYY-MM-DD'
// (one specific date). Keep in sync with CLOSED_DATES in backend/app.py.
export const CLOSED_DATES = ['12-25'];

// Time windows offered each day. startHour/endHour are 24h, Arizona time.
// A window can no longer be booked once it has started.
export const TIME_SLOTS = [
  { id: 'Morning', label: 'Morning', time: '8am - 12pm', startHour: 8, endHour: 12 },
  { id: 'Afternoon', label: 'Afternoon', time: '12pm - 5pm', startHour: 12, endHour: 17 },
];

export const BUSINESS_NAME = 'Sun State Appliance Repair';

// Production address of the site, used for canonical URLs and the sitemap.
export const SITE_URL = 'https://sunstatear.com';

export const SERVICE_CITIES = ['Phoenix', 'Scottsdale', 'Tempe', 'Mesa', 'Chandler', 'Gilbert'];

export const BRANDS = [
  'Samsung', 'LG', 'Whirlpool', 'GE', 'Bosch', 'Thermador', 'KitchenAid',
  'Maytag', 'Viking', 'Sub-Zero', 'Kenmore', 'Miele',
];
