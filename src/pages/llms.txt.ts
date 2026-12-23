import type { APIRoute } from 'astro';
import { site, builds, hobbies, stack, pipeline, testing, idea } from '../data/site';

// Plain-text summary for AI answer engines (llmstxt.org format). Built from site.ts so it never drifts.
export const GET: APIRoute = () => {
  const docs = stack.filter((s) => s.docs).map((s) => `- [${s.docs!.label}](${s.docs!.href}): ${s.docs!.summary}`);
  const { github, linkedin, medium } = site.links;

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
    `## ${idea.title}`,
    '',
    idea.premise,
    '',
    ...idea.steps.map((p, i) => `${i + 1}. ${p.step}: ${p.line}`),
    '',
    `${idea.result} Docs: ${stack[0].docs!.href}`,
    '',
    '## Builds',
    '',
    ...builds.map((b) => `- [${b.name}](${b.href}): ${b.what} (${b.meta})`),
    '',
    '## Other fun stuff',
    '',
    ...hobbies.map((b) => `- [${b.name}](${b.href}): ${b.what} (${b.meta})`),
    '',
    ...(docs.length ? ['## Documentation', '', ...docs, ''] : []),
    '## Links',
    '',
    `- [Website](${site.url})`,
    ...(github ? [`- [GitHub](${github})`] : []),
    ...(linkedin ? [`- [LinkedIn](${linkedin})`] : []),
    ...(medium ? [`- [Medium](${medium}): Writing from before my AI work`] : []),
    '',
  ].join('\n');

  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
