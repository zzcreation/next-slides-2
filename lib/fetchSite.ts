import fetch from 'node-fetch';
import { load } from 'cheerio';
import { writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';
import { remark } from 'remark';
import remarkHtml from 'remark-html';

async function pageToMarkdown(url: string, locale: 'zh' | 'en'): Promise<string> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch ${url}`);
  const html = await res.text();

  const $ = load(html);

  // target basic prose area or main article
  const content = $('main, article, .prose, #__next')
    .first()
    .clone()
    .children()
    .remove('script, style, nav, footer, header')
    .end()
    .html() ?? '';

  const markdown = await remark()
    .use(remarkHtml)
    .process(content);

  return markdown.toString();
}

export async function crawlSite(base: string, locale: 'zh' | 'en') {
  const visited = new Set<string>();
  const slides: Array<{
    slug: string;
    title: string;
    md: string;
    locale: 'zh' | 'en';
  }> = [];

  async function crawl(url: string) {
    if (visited.has(url)) return;
    visited.add(url);

    try {
        const md = await pageToMarkdown(url, locale);
        const $ = load(md);
        const title = $('h1').first().text().trim() || 'Untitled';
        const slug = new URL(url).pathname.replace(/\/$/, '').replace(/^\/+/, '') || 'home';
        slides.push({ slug, title, md, locale });

        const res = await fetch(url);
        const html = await res.text();
        const $$ = load(html);
        const links = $$('a[href]')
          .map((_, el) => $$(el).attr('href')!)
          .get()
          .filter(href => {
            if (!href.startsWith('/') && !href.startsWith(base)) return false;
            const full = href.startsWith('http') ? href : new URL(href, base).href;
            return full.startsWith(base);
          });

        for (const link of links) {
          const full = link.startsWith('http') ? link : new URL(link, base).href;
          await crawl(full);
        }
    } catch(e) {
        console.error("Error fetching", url, e);
    }
  }

  await crawl(`${base}/${locale}`);

  const outDir = join(process.cwd(), 'slides-data');
  mkdirSync(outDir, { recursive: true });
  writeFileSync(
    join(outDir, `slides-${locale}.json`),
    JSON.stringify(slides, null, 2),
    'utf-8'
  );
}

// Exec if run directly
if (require.main === module) {
  (async () => {
    const base = 'https://claude-code-analysis-gfsavstll-yzs-projects-7cceb0ce.vercel.app';
    await crawlSite(base, 'zh');
    await crawlSite(base, 'en');
  })();
}
