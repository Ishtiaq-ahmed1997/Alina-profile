// Single source of truth for identity facts used in copy, meta tags, JSON-LD and llms.txt.
// Change SITE_URL here (and in astro.config.mjs + public/robots.txt) when the real domain is live.
export const SITE_URL = 'https://alinafatima.netlify.app';

export const person = {
  name: 'Alina F.',
  role: 'Wix, Shopify and WordPress Website Designer',
  shortRole: 'Wix Expert and Shopify, WordPress Designer',
  upwork: 'https://www.upwork.com/freelancers/~01134f35dbee35cf94',
  email: 'alinafatima1504@gmail.com',
  rating: '5.0',
  reviewCount: 5,
  jobSuccess: '100%',
  badge: 'Top Rated',
  hours: '316+',
  availability: '30+ hours a week',
  response: 'Replies within a few hours',
  education: 'Bachelor of Computer Science',
  certifications: [
    'Wix Studio Certification (Wix)',
    'SEO Essentials (Semrush Academy)',
    'Shopify Storefront & Theme Training (Shopify)',
  ],
  knowsAbout: [
    'Wix website design', 'Wix Studio', 'Wix SEO', 'Wix Bookings', 'Wix Stores',
    'Shopify store design', 'Shopify theme customization', 'Klaviyo',
    'WordPress development', 'Elementor', 'WooCommerce',
    'Payment gateway integration', 'Stripe', 'SumUp', 'PayPal', 'Calendly',
    'Third party integrations', 'On page SEO', 'Figma', 'UI/UX design',
  ],
};

// One sentence that defines the entity. Used verbatim in About, meta, schema and llms.txt
// so search engines and AI answer engines see a consistent description.
export const entitySentence =
  'Alina F. is a Top Rated web designer on Upwork who designs, redesigns and fixes Wix, Shopify and WordPress websites and integrates payment gateways, booking tools and third party apps, with a 100% Job Success score and a 5.0 client rating.';
