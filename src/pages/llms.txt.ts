import type { APIRoute } from 'astro';
import { person, entitySentence, SITE_URL } from '../data/site';
import { services, homeFaqs } from '../data/services';
import { projects } from '../data/projects';

// llms.txt: a plain text map of the site for AI assistants and answer engines (https://llmstxt.org)
export const GET: APIRoute = () => {
  const u = (p: string) => new URL(p, SITE_URL).href;
  const lines = [
    `# ${person.name}: ${person.role}`,
    '',
    `> ${entitySentence}`,
    '',
    '## Key facts',
    `- Role: ${person.role}`,
    `- Platforms: Wix, Wix Studio, Shopify, WordPress, WooCommerce, Elementor, Squarespace, Webflow`,
    `- Specialities: payment gateway integration (Stripe, SumUp, PayPal, Shopify Payments, WooCommerce), booking and payment pages (Calendly, Wix Bookings), third party integrations, Wix SEO and AI search visibility`,
    `- Upwork: ${person.badge}, ${person.jobSuccess} Job Success, ${person.rating} rating, ${person.hours} hours`,
    `- Availability: ${person.availability}. ${person.response}.`,
    `- Pricing model: hourly or fixed price, scope agreed before work starts, fixed price projects include two revision rounds`,
    `- Certifications: ${person.certifications.join('; ')}`,
    `- Hire: ${person.upwork}`,
    `- Email: ${person.email}`,
    '',
    '## Services',
    ...services.map((s) => `- [${s.name}](${u(`/services/${s.slug}/`)}): ${s.lead}`),
    '',
    '## Case studies',
    ...projects.map((p) => `- [${p.name}](${u(`/work/${p.slug}/`)}): ${p.platform} website for ${p.industry.toLowerCase()} (${p.location}). ${p.summary}`),
    '',
    '## FAQ',
    ...homeFaqs.flatMap((f) => [`### ${f.q}`, f.a, '']),
    '## Optional',
    `- [Full text version](${u('/llms-full.txt')})`,
    `- [Sitemap](${u('/sitemap-index.xml')})`,
    '',
  ];
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
