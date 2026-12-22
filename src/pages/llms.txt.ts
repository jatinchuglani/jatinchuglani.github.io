import type { APIRoute } from 'astro';
import { site, builds, stack, pipeline, testing } from '../data/site';

// Plain-text summary for AI answer engines (llmstxt.org format). Built from site.ts so it never drifts.
export const GET: APIRoute = () => {
  const docs = stack.filter((s) => s.docs).map((s) => `- [${s.docs!.label}](${s.docs!.href}): ${s.docs!.summary}`);
  const { github, linkedin } = site.links;

  const body = [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    `${site.name} is a ${site.jobTitle} at ${site.employer.name}. Topics: ${site.topics.join(', ')}.`,
    '',
    '## How I test agents',
    '',
    ...pipeline.map((p, i) => `${i + 1}. ${p.step}: ${p.line ?? p.lanes!.map((l) => `${l.name} (${l.line})`).join('; ')}`),
    '',
    ...testing.map((t) => `- ${t.name}: ${t.line}${t.tags ? ` Covers: ${t.tags.join(', ')}.` : ''}`),
    '',
    '## Builds',
    '',
    ...builds.map((b) => `- [${b.name}](${b.href}): ${b.what} (${b.meta})`),
    '',
    ...(docs.length ? ['## Documentation', '', ...docs, ''] : []),
    '## Links',
    '',
    `- [Website](${site.url})`,
    ...(github ? [`- [GitHub](${github})`] : []),
    ...(linkedin ? [`- [LinkedIn](${linkedin})`] : []),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
