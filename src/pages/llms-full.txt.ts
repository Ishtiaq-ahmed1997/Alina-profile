import type { APIRoute } from 'astro';
import { person, entitySentence, SITE_URL } from '../data/site';
import { services } from '../data/services';
import { projects } from '../data/projects';

// Full text of services and case studies for AI assistants that want more context than llms.txt.
export const GET: APIRoute = () => {
  const u = (p: string) => new URL(p, SITE_URL).href;
  const out: string[] = [`# ${person.name}: ${person.role}`, '', entitySentence, '', `Hire on Upwork: ${person.upwork}`, ''];

  for (const s of services) {
    out.push(`## ${s.h1}`, `URL: ${u(`/services/${s.slug}/`)}`, '', s.lead, '', `Included: ${s.includes.join(', ')}.`, '');
    for (const sec of s.sections) {
      out.push(`### ${sec.h2}`, ...sec.p);
      if (sec.list) out.push(...sec.list.map((l) => `- ${l}`));
      out.push('');
    }
    out.push('### FAQ');
    for (const f of s.faqs) out.push(`Q: ${f.q}`, `A: ${f.a}`, '');
  }

  out.push('## Case studies', '');
  for (const p of projects) {
    out.push(
      `### ${p.name} (${p.platform}, ${p.industry}, ${p.location})`,
      `Case study: ${u(`/work/${p.slug}/`)}`,
      `Live site: ${p.url}`,
      p.summary,
      `Challenge: ${p.challenge}`,
      'What was done:',
      ...p.approach.map((a) => `- ${a}`),
      `Stack: ${p.stack.join(', ')}`,
      '',
    );
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
