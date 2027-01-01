/**
 * RSS feed for the writing collection (Step 11 of the setup guide).
 *
 * Differences from the guide's version:
 * - Published posts only, even in `npm run dev`. The writing routes show
 *   drafts in dev, but a feed reader polling a dev server must never see one.
 * - The title comes from SITE_AUTHOR_NAME, and the description reuses the
 *   Writing page's, so both stay in step with the rest of the site.
 * - Tags become <category> elements, and the channel declares its language.
 *
 * publishDate is stored as UTC midnight, and @astrojs/rss writes pubDate
 * with toUTCString(), so the feed shows the intended day in any time zone.
 */
import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config';
import { pagesConfig } from '../pages.config';

export async function GET(context) {
  const posts = (await getCollection('writing', ({ data }) => data.draft === false))
    .sort((a, b) => b.data.publishDate.valueOf() - a.data.publishDate.valueOf());

  return rss({
    title: siteConfig.author.name,
    description: pagesConfig.writing.description,
    site: context.site,
    customData: `<language>${siteConfig.language}</language>`,
    items: posts.map((post) => ({
      title: post.data.title,
      pubDate: post.data.publishDate,
      description: post.data.description,
      link: `/writing/${post.id}/`,
      categories: post.data.tags ?? [],
    })),
  });
}
