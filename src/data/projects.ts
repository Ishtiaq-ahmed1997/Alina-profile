import type { ImageMetadata } from 'astro';

const imgs = import.meta.glob<{ default: ImageMetadata }>('../assets/work/*.jpg', { eager: true });
const img = (name: string) => imgs[`../assets/work/${name}.jpg`]?.default;

export type Platform = 'Shopify' | 'Wix' | 'WordPress' | 'Squarespace' | 'Webflow';

export interface Project {
  slug: string;
  name: string;
  url: string;
  platform: Platform;
  industry: string;
  location: string;
  summary: string;
  challenge: string;
  approach: string[];
  stack: string[];
  cover: ImageMetadata;
  detail?: ImageMetadata;
  featured?: boolean;
  tone: string; // hex used for hover glow / case study accent
}

const p = (o: Omit<Project, 'cover' | 'detail'> & { image: string; second?: boolean }): Project => ({
  ...o,
  cover: img(o.image)!,
  detail: o.second === false ? undefined : img(`${o.image}-2`),
});

const allProjects: Project[] = [
  p({
    slug: 'pashmire', image: 'pashmire', name: 'Pashmire', url: 'https://pashmire.com',
    platform: 'Shopify', industry: 'Luxury Fashion', location: 'Pakistan', featured: true, tone: '#B88A6A',
    summary: 'A luxury eastern wear storefront built to sell seasonal drops and sale campaigns without losing its boutique feel.',
    challenge: 'Large seasonal catalogues, frequent sale events and a mostly mobile audience, so the store needed to stay elegant while moving a lot of product.',
    approach: [
      'Custom Shopify theme sections for campaign banners, collections and “colours on sale” merchandising',
      'Mega menu navigation for new arrivals, collections, girls and women ranges',
      'Product pages with size guides, sale pricing and WhatsApp support',
      'Local payment gateways and cash on delivery checkout configured for nationwide delivery',
    ],
    stack: ['Shopify', 'Liquid', 'Payment gateways', 'WhatsApp chat'],
  }),
  p({
    slug: 'florica', image: 'florica', name: 'Florica', url: 'https://florica.sg',
    platform: 'Shopify', industry: 'Skincare & Hygiene', location: 'Singapore', featured: true, tone: '#C9A27A',
    summary: 'A botanical hand care brand from Singapore, sold through a calm, conversion first Shopify store with a free trial offer.',
    challenge: 'The brand needed to explain “clean” ingredients quickly and push first time buyers into a $0 trial without the page feeling salesy.',
    approach: [
      'Hero built around the trial offer with a single, clear call to action',
      'Ingredient “free from” icon strip and benefit blocks for fast scanning',
      'Subscription and trial product logic set up in checkout',
      'Mobile first layout tuned for speed on image heavy sections',
    ],
    stack: ['Shopify', 'Trial offer setup', 'Checkout'],
  }),
  p({
    slug: 'sonja-van-duelmen', image: 'sonjavanduelmen', name: 'Sonja van Dülmen', url: 'https://sonjavanduelmen.com',
    platform: 'Wix', industry: 'Creative Studio', location: 'Ibiza · Berlin', featured: true, tone: '#E2643C',
    summary: 'An art direction studio portfolio where typography and colour carry the brand, designed and built in Wix.',
    challenge: 'A multi disciplinary studio (branding, art direction, 3D) needed one site that feels like an editorial magazine, not a template.',
    approach: [
      'Editorial layout with oversized serif type layered over full bleed artwork',
      'Numbered service index with scroll triggered reveals',
      'Custom gallery strips for projects across branding, interiors and visual art',
      'Wix SEO setup: titles, meta descriptions, structured headings and alt text',
    ],
    stack: ['Wix', 'Wix animations', 'Wix SEO'],
  }),
  p({
    slug: 'kinn-studio', image: 'kinnstudio', name: 'Kinn Studio', url: 'https://kinnstudio.com',
    platform: 'Shopify', industry: 'Fine Jewellery', location: 'Los Angeles', featured: true, tone: '#B9965B',
    summary: 'Fine jewellery ecommerce with a quiet, high end visual language and gifting promotions built into the theme.',
    challenge: 'Jewellery photography is detailed and heavy. The store had to show it big while staying fast and easy to shop on a phone.',
    approach: [
      'Split screen campaign hero and editorial collection blocks',
      'Promotional logic for gift with purchase and holiday offers',
      'Optimised responsive images and lazy loaded media',
      'Clean product pages with material, sizing and care tabs',
    ],
    stack: ['Shopify', 'Liquid', 'Gift with purchase offers'],
  }),
  p({
    slug: 'monarch-custom-homes', image: 'monarch', name: 'Monarch Custom Homes', url: 'https://monarch.us',
    platform: 'WordPress', industry: 'Construction', location: 'Northern Virginia', featured: true, tone: '#B8963E',
    summary: 'A luxury home builder’s WordPress site with animated project showcases and 360° virtual tours.',
    challenge: 'High value leads judge a builder by the website. The site needed to feel as premium as the homes and make portfolio browsing effortless.',
    approach: [
      'Animated hero and project carousels built with Elementor and custom CSS',
      'Project pages with bedroom/bath specs and gallery lightboxes',
      'Embedded 360° virtual tours and interior showcases',
      'Lead capture contact forms on every key page',
    ],
    stack: ['WordPress', 'Elementor', 'Custom CSS/JS', 'Lead forms'],
  }),
  p({
    slug: 'soft-touch-mastectomy', image: 'softtouchmastectomy', name: 'Soft Touch Mastectomy', url: 'https://softtouchmastectomy.com',
    platform: 'WordPress', industry: 'Healthcare', location: 'United States', featured: true, tone: '#E06A4A',
    summary: 'A warm, respectful healthcare site with online appointment booking for post mastectomy and lymphedema care.',
    challenge: 'Patients arrive anxious. The site had to feel calm and human, and booking an in clinic fitting had to take seconds.',
    approach: [
      'Soft, animated interface with large type and clear service paths',
      'Appointment booking integrated directly into the header and hero',
      'Boutique, compression garments and insurance coverage sections',
      'Accessible colour contrast and readable, mobile first typography',
    ],
    stack: ['WordPress', 'Booking integration', 'Custom animations', 'On page SEO'],
  }),
  p({
    slug: 'eden-garden-jewelry', image: 'edengardenjewelry', name: 'Eden Garden Jewelry', url: 'https://edengardenjewelry.com',
    platform: 'Shopify', industry: 'Bridal Jewellery', location: 'Europe', featured: true, tone: '#4F6B3A',
    summary: 'Nature inspired engagement rings sold through a storytelling Shopify store with multi currency checkout.',
    challenge: 'Each ring has a story. The brand wanted visitors to feel it, then move confidently into a custom ring enquiry or purchase.',
    approach: [
      'Cinematic video hero and botanical storytelling sections',
      '“Create a ring” flow and book a zoom call consultation',
      'Multi currency and international shipping setup',
      'Collection architecture for rings, bands, bridal sets and gemstones',
    ],
    stack: ['Shopify', 'Multi currency', 'Consultation booking', 'Custom sections'],
  }),
  p({
    slug: 'rutherglen-yoga-massage', image: 'rutherglenyogamassage', name: 'Rutherglen Yoga & Massage', url: 'https://www.rutherglenyogamassage.com.au',
    platform: 'Wix', industry: 'Wellness Studio', location: 'Victoria, Australia', tone: '#C9A27A',
    summary: 'A yoga and massage studio on Wix with online bookings, gift vouchers and a resource hub.',
    challenge: 'Most clients book on their phone. The old flow lost people between the service page and the booking calendar.',
    approach: [
      'Wix Bookings for massage, craniosacral therapy and yoga classes',
      'Gift voucher sales with online payment',
      'Shortened, mobile friendly “Book Now” path from every page',
      'Local SEO for the studio’s town and services',
    ],
    stack: ['Wix', 'Wix Bookings', 'Wix Payments', 'Wix SEO'],
  }),
  p({
    slug: 'nordiska-tunnan', image: 'nordiskatunnan', name: 'Nordiska Tunnan', url: 'https://nordiskatunnan.se',
    platform: 'Shopify', industry: 'Hot Tubs', location: 'Sweden', tone: '#3E6A57',
    summary: 'A Swedish wood fired hot tub brand selling high ticket products online with instalment payments.',
    challenge: 'Customers spending thousands need trust and financing options before they commit online.',
    approach: [
      'Product comparison cards with features, pricing and delivery times',
      'Instalment / part payment integration shown on product pages',
      'Trustpilot reviews and trust badges in key decision points',
      'Swedish localisation and SEK pricing',
    ],
    stack: ['Shopify', 'Part payment financing', 'Trustpilot', 'SEK pricing'],
  }),
  p({
    slug: 'the-grilled-cheese-factory', image: 'thegrilledcheesefactory', name: 'The Grilled Cheese Factory', url: 'https://thegrilledcheesefactory.fr',
    platform: 'Wix', industry: 'Restaurant', location: 'Paris', tone: '#C8492B',
    summary: 'A loud, playful Wix site for a Paris comfort food spot with menu, locations and catering in one place.',
    challenge: 'The brand voice is bold and funny. The website had to match it while still making menu, addresses and catering easy to find.',
    approach: [
      'Oversized typographic hero with the brand’s own voice',
      'Photo led menu and gallery sections',
      'Catering enquiry form and multi location address pages',
      'French language SEO setup',
    ],
    stack: ['Wix', 'Wix Forms', 'Wix SEO', 'Instagram feed'],
  }),
  p({
    slug: 'artza-co', image: 'artza', name: 'Artza & Co.', url: 'https://www.artza.ca',
    platform: 'Wix', industry: 'Wallpaper Ecommerce', location: 'Canada', tone: '#7A5A3C',
    summary: 'A Canadian removable wallpaper store on Wix Stores with designer collections and bilingual shopping.',
    challenge: 'Hundreds of patterns, colourways and room inspirations, so shoppers needed to browse visually and buy samples easily.',
    approach: [
      'Wix Stores catalogue with colour swatches per pattern',
      'Designer and inspiration collections with room photography',
      'Trade / professional access area and order tracking',
      'Canada + US shipping and CAD/USD checkout',
    ],
    stack: ['Wix', 'Wix Stores', 'Wix Payments', 'Multilingual'],
  }),
  p({
    slug: 'rizkallah-countertops', image: 'rizkallahcountertops', name: 'Rizkallah Countertops', url: 'https://rizkallahcountertops.com',
    platform: 'WordPress', industry: 'Kitchen & Stone', location: 'United States', tone: '#B08A5B',
    summary: 'A premium WordPress site for a countertop fabricator, designed to turn browsers into consultation requests.',
    challenge: 'Stone and wood textures sell the product, so the site needed rich imagery while keeping the consultation form one click away.',
    approach: [
      'Dark, material focused design with serif headlines',
      'Spaces and collections pages for kitchens, baths and outdoor',
      'Consultation request funnel with form integration',
      'Speed optimisation for large photography',
    ],
    stack: ['WordPress', 'Elementor', 'Form integration', 'Image optimisation'],
  }),
  p({
    slug: 'mars-campers', image: 'marscampers', name: 'MARS Campers', url: 'https://marscampers.com.au',
    platform: 'WordPress', industry: 'Caravans & Camping', location: 'Australia', tone: '#D8322B',
    summary: 'A caravan manufacturer’s WordPress site with model ranges, showrooms, finance pre approval and parts store.',
    challenge: 'Many audiences in one site: buyers, owners needing parts, finance applicants and showroom visitors.',
    approach: [
      'Video hero and model range filters',
      'Showroom locator for each Australian state',
      'Finance pre approval and warranty forms',
      'WooCommerce spare parts store with order tracking',
    ],
    stack: ['WordPress', 'WooCommerce', 'Finance integration', 'Custom filters'],
  }),
  p({
    slug: 'the-innocent-hound', image: 'theinnocenthound', name: 'The Innocent Hound', url: 'https://theinnocenthound.co.uk',
    platform: 'Shopify', industry: 'Pet Food', location: 'United Kingdom', tone: '#7DA0C9',
    summary: 'Air dried dog food and treats sold through a bright, friendly Shopify store and a clear feeding guide.',
    challenge: 'A crowded pet food market where the brand needed to explain “air dried” fast and make ordering effortless.',
    approach: [
      'Category tiles for food, treats, cats and gifting',
      'Shop by category navigation for every product line',
      'Trustpilot widget and feeding guide pages',
      'Free delivery threshold messaging in the header',
    ],
    stack: ['Shopify', 'Trustpilot', 'Collections'],
  }),
  p({
    slug: 'katarina-grey', image: 'katarinagrey', name: 'Katarina Grey', url: 'https://www.katarinagrey.com',
    platform: 'Squarespace', industry: 'Bridal Couture', location: 'Los Angeles', second: false, tone: '#8C6A52',
    summary: 'A bridal designer’s Squarespace site with collections, a cookbook shop and custom commission enquiries.',
    challenge: 'Couture is personal. The site had to feel romantic and guide brides toward booking a custom commission.',
    approach: [
      'Full bleed photography hero with collection navigation',
      'Collection storytelling pages',
      'Commission enquiry form and store setup',
    ],
    stack: ['Squarespace', 'Squarespace Commerce', 'Forms'],
  }),
  p({
    slug: 'robert-larkin', image: 'robertlarkin', name: 'Robert Larkin', url: 'https://robertlarkin.com',
    platform: 'Wix', industry: 'Photography', location: 'United States', second: false, tone: '#222222',
    summary: 'A minimal, image first photography portfolio on Wix with nothing between the viewer and the work.',
    challenge: 'Photographers need their work to load fast and look perfect on every screen.',
    approach: [
      'Monochrome, gallery first layout',
      'Responsive image galleries with lightbox',
      'Simple about and contact pages',
    ],
    stack: ['Wix', 'Wix Pro Gallery', 'Wix SEO'],
  }),
  p({
    slug: 'emma-rose-photography', image: 'emma-rose', name: 'Emma Rose Photography', url: 'https://www.emma-rose.co',
    platform: 'Squarespace', industry: 'Wedding Photography', location: 'Colorado', tone: '#A58B6A',
    summary: 'A film inspired wedding photography site with a scrapbook style layout and enquiry funnel.',
    challenge: 'Standing out in a saturated wedding market with a site that feels like a keepsake.',
    approach: [
      'Collage hero with layered photographs and handwritten accents',
      'Story driven about section',
      'Inquiry form with package details',
    ],
    stack: ['Squarespace', 'Custom CSS', 'Forms'],
  }),
  p({
    slug: 'angel-oak-smokehouse', image: 'angeloaksmokehouse', name: 'Angel Oak Smokehouse', url: 'https://www.angeloaksmokehouse.com',
    platform: 'Webflow', industry: 'Food & Beverage', location: 'United States', tone: '#1F3A5A',
    summary: 'A family smokehouse brand with an ecommerce shop, recipes and wholesale enquiries.',
    challenge: 'Combine heritage storytelling with online ordering and a wholesale channel.',
    approach: [
      'Vintage inspired brand system and product cards',
      'Online ordering with variant selection',
      'Recipe and story pages',
      'Wholesale enquiry flow',
    ],
    stack: ['Webflow', 'Webflow Ecommerce'],
  }),
  p({
    slug: 'the-bruin-group', image: 'thebruingroupconsulting', name: 'The Bruin Group', url: 'https://thebruingroupconsulting.com',
    platform: 'Wix', industry: 'Consulting', location: 'Los Angeles', tone: '#2C4BA0',
    summary: 'UCLA’s student run consultancy site, built in Wix for clients, recruits and members.',
    challenge: 'Three audiences (startups, students and alumni) each needed a clear path.',
    approach: [
      'Audience based navigation: clients, recruitment, members',
      'Placements logo wall and testimonials',
      'Application and contact forms for each audience',
    ],
    stack: ['Wix', 'Wix Forms', 'Wix Blog'],
  }),
];

// Display order: Wix first, then Shopify, then WordPress, then the rest.
const ORDER = [
  'sonja-van-duelmen', 'artza-co', 'rutherglen-yoga-massage', 'the-grilled-cheese-factory', 'robert-larkin', 'the-bruin-group',
  'pashmire', 'florica', 'kinn-studio', 'eden-garden-jewelry', 'nordiska-tunnan', 'the-innocent-hound',
  'monarch-custom-homes', 'soft-touch-mastectomy', 'rizkallah-countertops', 'mars-campers',
  'katarina-grey', 'emma-rose-photography', 'angel-oak-smokehouse',
];
const FEATURED = new Set([
  'sonja-van-duelmen', 'artza-co', 'rutherglen-yoga-massage',
  'pashmire', 'florica', 'kinn-studio',
  'monarch-custom-homes', 'soft-touch-mastectomy',
]);
const rank = (slug: string) => { const i = ORDER.indexOf(slug); return i === -1 ? 999 : i; };

export const projects: Project[] = [...allProjects]
  .sort((a, b) => rank(a.slug) - rank(b.slug))
  .map((p) => ({ ...p, featured: FEATURED.has(p.slug) }));

export const featured = projects.filter((x) => x.featured);
export const platforms: Platform[] = ['Wix', 'Shopify', 'WordPress', 'Squarespace', 'Webflow'];
