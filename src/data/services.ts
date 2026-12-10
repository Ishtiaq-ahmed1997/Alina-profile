import type { Platform } from './projects';

export interface ServiceSection { h2: string; p: string[]; list?: string[] }
export interface Faq { q: string; a: string }
export interface Service {
  slug: string;
  name: string;          // short name used in nav, cards, breadcrumbs
  title: string;         // <title>, max ~60 chars
  description: string;   // meta description, 140 to 160 chars
  h1: string;
  lead: string;          // answer first paragraph (AEO)
  card: string;          // short text for home page cards
  serviceType: string;   // schema.org serviceType
  keywords: string[];
  includes: string[];
  sections: ServiceSection[];
  faqs: Faq[];
  platforms: Platform[]; // related projects
  related: string[];     // related service slugs
}

export const services: Service[] = [
  {
    slug: 'wix-website-design',
    name: 'Wix Website Design',
    title: 'Wix Website Designer & Wix Studio Expert | Alina F.',
    description: 'Hire a Top Rated Wix website designer for new Wix and Wix Studio sites, redesigns, mobile fixes, Wix Bookings, Wix Stores and Wix SEO. 100% Job Success.',
    h1: 'Wix website design and redesign',
    lead: 'I design new websites in Wix Editor and Wix Studio, redesign existing Wix sites and fix the problems that cost you customers, like broken mobile layouts, confusing booking steps and forms that never reach your inbox. Every build is made in a draft so you can review desktop and mobile before anything goes live.',
    card: 'New sites in Wix Editor or Wix Studio, redesigns, mobile fixes, Wix Bookings and Wix Stores.',
    serviceType: 'Wix website design',
    keywords: ['Wix website designer', 'Wix expert', 'Wix Studio designer', 'Wix redesign', 'hire Wix developer'],
    includes: ['New Wix or Wix Studio website', 'Homepage and landing page redesign', 'Mobile layout fixes', 'Wix Bookings and Calendly setup', 'Wix Stores products and checkout', 'Wix Forms, Wix Blog and handover'],
    sections: [
      {
        h2: 'When a Wix redesign makes sense',
        p: [
          'Most Wix sites I am asked to look at are not ugly. They look fine on a laptop, then fall apart on a phone, or they make visitors hunt for the one button that matters. A redesign fixes the structure, not just the colours: what a visitor sees first, how fast they understand what you offer, and how few steps it takes to book, buy or send an enquiry.',
          'If your site is still on the classic Wix Editor and you want more layout control, I can rebuild it in Wix Studio. If the Editor already does what you need, I improve what you have and keep your URLs and SEO settings in place.',
        ],
      },
      {
        h2: 'What I build on Wix',
        p: ['Every project is scoped before I start, so you know exactly what you are getting.'],
        list: [
          'Service business websites with clear service pages and a booking or enquiry path on every page',
          'Wix Bookings for appointments, classes and consultations, or Calendly links where you already use it',
          'Wix Stores with products, collections, shipping rules and a clean checkout',
          'Portfolio and photography sites with fast, responsive galleries',
          'Landing pages for campaigns, launches and paid traffic',
          'Wix Blog setup with categories, authors and SEO friendly post templates',
        ],
      },
      {
        h2: 'Mobile fixes and broken layouts',
        p: [
          'Wix keeps a separate mobile layout, which is why so many Wix sites look perfect on desktop and messy on a phone. I go through every page on mobile, fix overlapping elements, oversized text, hidden buttons and slow image sections, and make sure forms, links and booking buttons work as expected.',
        ],
      },
      {
        h2: 'Handover so you can edit it yourself',
        p: [
          'You keep full ownership of your Wix account, site and domain. At the end I walk you through how to change text, images and pages yourself, so you are not dependent on a designer for every small update. Ongoing updates and maintenance are available if you prefer to hand that off.',
        ],
      },
    ],
    faqs: [
      { q: 'Can you redesign my existing Wix website without losing my SEO?', a: 'Yes. During a Wix redesign I keep your existing page URLs and SEO settings wherever possible, and set up redirects for any page that has to change. Page titles, meta descriptions and image alt text are reviewed as part of the work.' },
      { q: 'Do you work in Wix Studio or the classic Wix Editor?', a: 'Both. I build new sites in Wix Studio when you need more layout control and responsive design, and I also redesign and fix sites built in the classic Wix Editor. I recommend the one that suits your site and team.' },
      { q: 'Can you fix my Wix site on mobile?', a: 'Yes. Mobile layout fixes are one of the most common jobs I do on Wix: overlapping sections, text that is too large, buttons that disappear and forms that do not work on phones.' },
      { q: 'Will I own my Wix website?', a: 'Yes. The site, the Wix account and the domain stay in your name. I work as a collaborator on your account and give you a short handover so you can edit it yourself.' },
    ],
    platforms: ['Wix'],
    related: ['wix-seo', 'third-party-integrations', 'payment-gateway-integration'],
  },
  {
    slug: 'shopify-store-design',
    name: 'Shopify Store Design',
    title: 'Shopify Store Designer & Shopify Expert | Alina F.',
    description: 'Shopify store setup, theme customization, product and collection pages, checkout settings, Klaviyo email and speed fixes by a Top Rated Shopify designer.',
    h1: 'Shopify store design and setup',
    lead: 'I set up new Shopify stores, customise Shopify themes and improve the pages that decide whether a visitor buys: the homepage, collections, product pages and checkout. The goal is a store that looks premium and is easy to shop on a phone.',
    card: 'Store setup, theme customization, product pages, checkout settings, Klaviyo and speed work.',
    serviceType: 'Shopify store design',
    keywords: ['Shopify store designer', 'Shopify expert', 'Shopify theme customization', 'Shopify store setup', 'hire Shopify developer'],
    includes: ['New Shopify store setup', 'Theme design and customization', 'Product and collection pages', 'Checkout and payment settings', 'Klaviyo email setup', 'Store fixes and speed work'],
    sections: [
      {
        h2: 'Shopify stores built to sell',
        p: [
          'A good Shopify store is mostly about clarity: what the product is, why it is worth the price and how to buy it in as few taps as possible. I design around that, using Online Store 2.0 sections so you can rearrange and update pages yourself after launch.',
          'My Shopify work covers fashion and jewellery brands, skincare and wellness products, pet food, homeware and high ticket items that need financing and trust signals before customers commit.',
        ],
      },
      {
        h2: 'What a Shopify project can include',
        p: ['Pick what you need. A full store build or a focused fix on the pages that are underperforming.'],
        list: [
          'Store setup: theme, navigation, collections, policies, shipping and taxes',
          'Custom theme sections for campaigns, sale events and seasonal drops',
          'Product pages with size guides, ingredient or material details and reviews',
          'Checkout settings, Shopify Payments and local payment gateways',
          'Klaviyo email setup for welcome, abandoned cart and post purchase flows',
          'Speed improvements: image optimisation, app cleanup and theme fixes',
        ],
      },
      {
        h2: 'Fixing an existing Shopify store',
        p: [
          'Not every store needs a rebuild. Many of my Shopify jobs are adjustments to a live store: layout changes, broken sections after an app update, slow pages or product templates that need reorganising. I work on a duplicate theme first, so your live store is never broken while changes are in progress.',
        ],
      },
    ],
    faqs: [
      { q: 'Can you set up a Shopify store from scratch?', a: 'Yes. I can set up the full store: theme, navigation, collections, product templates, policies, shipping, taxes and payments, then hand it over ready for you to add or update products.' },
      { q: 'Will editing my Shopify theme break my live store?', a: 'No. I make changes on a duplicate copy of your theme and only publish it after you have reviewed it on desktop and mobile.' },
      { q: 'Do you set up Klaviyo for Shopify?', a: 'Yes. I connect Klaviyo to Shopify and set up the core flows such as welcome, abandoned cart and post purchase emails, plus signup forms on the store.' },
      { q: 'Can you make my Shopify store faster?', a: 'Yes. Speed work usually means compressing and resizing images, removing unused apps and scripts, and fixing theme sections that load more than they need to.' },
    ],
    platforms: ['Shopify'],
    related: ['payment-gateway-integration', 'third-party-integrations', 'wix-seo'],
  },
  {
    slug: 'wordpress-woocommerce-development',
    name: 'WordPress & WooCommerce',
    title: 'WordPress & WooCommerce Developer | Elementor | Alina F.',
    description: 'WordPress design and redesign with Elementor, custom theme and plugin work, WooCommerce stores, payment gateways, speed and on page SEO fixes.',
    h1: 'WordPress and WooCommerce development',
    lead: 'I design and redesign WordPress websites with Elementor, build WooCommerce stores, connect payment gateways and fix the speed and plugin problems that older WordPress sites collect over time.',
    card: 'Elementor builds, custom theme and plugin work, WooCommerce stores and WordPress fixes.',
    serviceType: 'WordPress and WooCommerce development',
    keywords: ['WordPress developer', 'WooCommerce developer', 'Elementor designer', 'WordPress redesign', 'WordPress speed optimization'],
    includes: ['Elementor design and redesign', 'Custom theme and plugin work', 'WooCommerce store setup', 'Payment gateways and checkout', 'Speed and on page SEO', 'Fixes and maintenance'],
    sections: [
      {
        h2: 'WordPress websites with Elementor',
        p: [
          'Elementor gives you a site you can edit visually without touching code. I use it to build clean, consistent page templates for service businesses, builders, healthcare providers and professional firms, with custom CSS where the design needs to go beyond the defaults.',
        ],
      },
      {
        h2: 'WooCommerce stores',
        p: ['WooCommerce suits businesses that want full control over their store and already run on WordPress.'],
        list: [
          'Store setup with products, variations, categories and shipping zones',
          'Product pages and filters that make large catalogues easy to browse',
          'Checkout customisation and payment gateways such as Stripe and PayPal',
          'Order tracking, spare parts stores and B2B style catalogues',
        ],
      },
      {
        h2: 'Fixes, speed and maintenance',
        p: [
          'Older WordPress sites slow down as plugins pile up. I audit plugins, remove what is not needed, compress images, fix layout breaks after updates and tidy up on page SEO such as titles, headings and meta descriptions. Ongoing maintenance is available after launch.',
        ],
      },
    ],
    faqs: [
      { q: 'Do you build WordPress sites with Elementor?', a: 'Yes. Most of my WordPress builds use Elementor so you can edit pages visually after launch, with custom CSS or theme code where the design needs it.' },
      { q: 'Can you set up a WooCommerce store?', a: 'Yes. I set up WooCommerce products, variations, shipping, taxes, checkout and payment gateways, and can customise product pages and filters for larger catalogues.' },
      { q: 'Can you fix a slow WordPress website?', a: 'Yes. I review plugins, images, theme code and hosting setup, then remove or replace what slows the site down and fix any layout issues along the way.' },
    ],
    platforms: ['WordPress'],
    related: ['payment-gateway-integration', 'third-party-integrations', 'wix-seo'],
  },
  {
    slug: 'payment-gateway-integration',
    name: 'Payment Gateway Integration',
    title: 'Payment Gateway Integration: Stripe, SumUp, PayPal | Alina F.',
    description: 'Payment gateway integration for Wix, Shopify and WordPress: Stripe, SumUp, PayPal, Shopify Payments and WooCommerce checkout, plus booking and payment pages.',
    h1: 'Payment gateway integration for Wix, Shopify and WordPress',
    lead: 'I connect payment gateways such as Stripe, SumUp, PayPal and Shopify Payments to Wix, Shopify and WordPress websites, and build booking and payment pages so customers can choose a time, pay and get a confirmation in one flow.',
    card: 'Stripe, SumUp, PayPal and Shopify Payments, plus booking and payment pages that work end to end.',
    serviceType: 'Payment gateway integration',
    keywords: ['payment gateway integration', 'Stripe integration', 'SumUp integration', 'Wix payment setup', 'WooCommerce payment gateway', 'booking and payment page'],
    includes: ['Stripe, SumUp and PayPal setup', 'Shopify Payments and checkout', 'WooCommerce payment gateways', 'Wix Payments and Wix Stores', 'Booking plus payment pages', 'Test transactions and receipts'],
    sections: [
      {
        h2: 'Payments that work on the first try',
        p: [
          'A payment setup is only finished when a real customer can pay without friction and you receive the money, the order details and the confirmation email. I set up the gateway, connect it to the right products or services, run test transactions and check every email and notification in the flow.',
        ],
      },
      {
        h2: 'Supported platforms and gateways',
        p: ['I choose the gateway based on your country, your platform and how your customers prefer to pay.'],
        list: [
          'Wix: Wix Payments, Stripe and PayPal for Wix Stores and Wix Bookings',
          'Shopify: Shopify Payments, PayPal, local gateways and cash on delivery',
          'WordPress: WooCommerce with Stripe, PayPal and other WooCommerce gateways',
          'SumUp payment links and online checkout for service businesses',
          'Deposits, full prepayment and gift voucher sales',
        ],
      },
      {
        h2: 'Booking and payment pages',
        p: [
          'For clinics, studios, coaches and consultants, the most useful page is often the one where a client books a time and pays in one go. A recent example is a booking and payment page for a health and wellness site built with Calendly and SumUp, which the client described as a perfect solution on every request.',
        ],
      },
    ],
    faqs: [
      { q: 'Which payment gateways can you integrate?', a: 'I regularly set up Stripe, SumUp, PayPal, Wix Payments, Shopify Payments and WooCommerce payment gateways. The right choice depends on your country, platform and fees, and I recommend one before we start.' },
      { q: 'Can customers book and pay at the same time?', a: 'Yes. I build booking and payment pages with Wix Bookings or Calendly connected to Stripe, SumUp or PayPal, so a client picks a time, pays and receives a confirmation in one flow.' },
      { q: 'Do you test the payment setup?', a: 'Yes. Every setup is checked with test transactions, including the customer receipt, your order notification and any booking confirmation emails.' },
      { q: 'Can you add payments to an existing website?', a: 'Yes. Most payment work is added to a live Wix, Shopify or WordPress site without rebuilding it.' },
    ],
    platforms: ['Shopify', 'Wix', 'WordPress'],
    related: ['third-party-integrations', 'wix-website-design', 'shopify-store-design'],
  },
  {
    slug: 'third-party-integrations',
    name: 'Third Party Integrations',
    title: 'Third Party Integrations for Wix, Shopify, WordPress | Alina F.',
    description: 'Connect Calendly, Wix Bookings, Klaviyo, Mailchimp, Google Analytics, Meta Pixel, WhatsApp, Trustpilot and forms to your Wix, Shopify or WordPress website.',
    h1: 'Third party integrations for your website',
    lead: 'I connect the tools your business already uses to your website: booking tools like Calendly and Wix Bookings, email platforms like Klaviyo and Mailchimp, analytics and pixels, chat, reviews and forms, and I test each one end to end.',
    card: 'Calendly, Wix Bookings, Klaviyo, Mailchimp, GA4, Meta Pixel, WhatsApp, Trustpilot and forms.',
    serviceType: 'Third party website integration',
    keywords: ['third party integration', 'Calendly integration', 'Klaviyo integration', 'Google Analytics setup', 'Meta Pixel setup', 'website integrations'],
    includes: ['Calendly and Wix Bookings', 'Klaviyo and Mailchimp', 'Google Analytics 4 and Search Console', 'Meta Pixel', 'WhatsApp chat and Trustpilot', 'Forms to inbox and CRM'],
    sections: [
      {
        h2: 'Why integrations break and how I fix them',
        p: [
          'Most integration problems are small: a form that sends to the wrong inbox, a pixel that fires twice, a booking tool that does not match your time zone or an email signup that never reaches your list. Each one quietly loses leads. I set up the connection, test the full path a visitor takes and document what is connected where.',
        ],
      },
      {
        h2: 'Tools I connect',
        p: ['These are the integrations I set up most often on Wix, Shopify and WordPress sites.'],
        list: [
          'Bookings: Calendly, Wix Bookings and consultation scheduling',
          'Email marketing: Klaviyo for Shopify, Mailchimp for Wix and WordPress',
          'Analytics: Google Analytics 4, Google Search Console and Meta Pixel',
          'Chat and trust: WhatsApp chat, Trustpilot and review widgets',
          'Forms: Wix Forms, Elementor forms and contact forms routed to the right inbox',
          'Design handoff: Figma layouts built as working pages',
        ],
      },
    ],
    faqs: [
      { q: 'Can you connect Calendly to my Wix or WordPress site?', a: 'Yes. I embed Calendly or set up Wix Bookings, match the time zone and availability, and can connect payments so clients pay when they book.' },
      { q: 'Do you set up Google Analytics 4 and Search Console?', a: 'Yes. I install Google Analytics 4, verify Google Search Console, submit your sitemap and check that key events such as form submissions and purchases are tracked.' },
      { q: 'Can you connect my website forms to my email or CRM?', a: 'Yes. I route Wix, Elementor and other website forms to the right inbox or tool and test them so no enquiry is lost.' },
    ],
    platforms: ['Wix', 'Shopify', 'WordPress', 'Webflow', 'Squarespace'],
    related: ['payment-gateway-integration', 'wix-website-design', 'shopify-store-design'],
  },
  {
    slug: 'wix-seo',
    name: 'Wix SEO & AI Search',
    title: 'Wix SEO Expert & AI Search Visibility | Alina F.',
    description: 'Wix SEO and on page SEO for Wix, Shopify and WordPress: titles, meta descriptions, headings, URLs, alt text, structured data and AI search visibility.',
    h1: 'Wix SEO and AI search visibility',
    lead: 'I optimise Wix, Shopify and WordPress websites so search engines and AI assistants can understand them: page titles, meta descriptions, headings, URLs, image alt text, structured data and clear answers to the questions your customers search for.',
    card: 'Titles, meta descriptions, headings, URLs, alt text, structured data and AI search visibility.',
    serviceType: 'Search engine optimization',
    keywords: ['Wix SEO expert', 'Wix SEO services', 'on page SEO', 'AI search visibility', 'SEO for Shopify', 'WordPress SEO'],
    includes: ['SEO audit of every page', 'Titles and meta descriptions', 'Heading structure and URLs', 'Image alt text', 'Structured data', 'AI search visibility content'],
    sections: [
      {
        h2: 'On page SEO done properly',
        p: [
          'On page SEO is the part of SEO you fully control. I review every page and fix the basics that are often missing: unique page titles, meta descriptions that earn the click, one clear H1 per page, logical headings, clean URLs, descriptive image alt text and internal links between related pages.',
        ],
      },
      {
        h2: 'Visibility in AI search',
        p: [
          'AI assistants and answer engines pull from pages that state facts clearly. I add short, direct answers to the questions your customers ask, consistent business details across the site and structured data that describes your services, so your site is easier to cite in AI generated answers as well as in classic search results.',
          'A recent Wix SEO and AI search visibility project for Medi Vit ended with the client noting the work was done professionally and with great attention to detail.',
        ],
      },
      {
        h2: 'What you receive',
        p: [],
        list: [
          'A page by page list of what was changed',
          'Google Search Console verified and sitemap submitted',
          'Structured data for your business, services and FAQs',
          'Guidance on how to keep new pages and blog posts optimised',
        ],
      },
    ],
    faqs: [
      { q: 'Is Wix good for SEO?', a: 'Yes. Wix gives you control over page titles, meta descriptions, URLs, alt text, structured data and sitemaps. Most Wix SEO problems come from these settings being left empty or duplicated, which is what I fix.' },
      { q: 'What is AI search visibility?', a: 'It means making your website easy for AI assistants such as ChatGPT, Google AI Overviews and Perplexity to understand and quote, using clear factual answers, consistent business details and structured data.' },
      { q: 'Do you do SEO for Shopify and WordPress too?', a: 'Yes. The same on page SEO work applies to Shopify and WordPress, including product and collection pages, blog posts and structured data.' },
    ],
    platforms: ['Wix', 'Shopify', 'WordPress'],
    related: ['wix-website-design', 'shopify-store-design', 'wordpress-woocommerce-development'],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug)!;
export const serviceForPlatform: Record<Platform, string> = {
  Wix: 'wix-website-design',
  Shopify: 'shopify-store-design',
  WordPress: 'wordpress-woocommerce-development',
  Squarespace: 'third-party-integrations',
  Webflow: 'third-party-integrations',
};

export const homeFaqs: Faq[] = [
  { q: 'What does Alina F. do?', a: 'Alina F. designs, redesigns and fixes Wix, Shopify and WordPress websites, and integrates payment gateways, booking tools and third party apps such as Stripe, SumUp, Calendly and Klaviyo.' },
  { q: 'How do I hire Alina for a website project?', a: 'Send a message on Upwork, or email alinafatima1504@gmail.com, with your website link and what you need. You get a reply within a few hours, a recommendation on what to change first, and a fixed price or hourly plan before any work starts.' },
  { q: 'Which platforms do you work with?', a: 'Wix and Wix Studio, Shopify, WordPress with Elementor and WooCommerce. I have also delivered websites on Squarespace and Webflow.' },
  { q: 'Can you integrate payments and bookings into my website?', a: 'Yes. I set up Stripe, SumUp, PayPal, Wix Payments, Shopify Payments and WooCommerce gateways, and build booking and payment pages with Wix Bookings or Calendly.' },
  { q: 'Do you charge hourly or a fixed price?', a: 'Both are available. The scope is agreed before I start, and fixed price projects include two revision rounds.' },
  { q: 'Will I be able to update the website myself?', a: 'Yes. You keep ownership of your site and domain, and every project ends with a short handover so you can edit text, images and pages yourself.' },
  { q: 'Will a redesign affect my Google rankings?', a: 'During a redesign I keep your URLs and SEO settings where possible and add redirects where pages change, so existing rankings are protected.' },
  { q: 'Do you offer website maintenance after launch?', a: 'Yes. Ongoing updates, fixes and maintenance are available after launch, with availability of 30+ hours a week.' },
];
