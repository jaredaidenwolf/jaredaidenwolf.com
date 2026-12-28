/**
 * rehype plugin: open external links in a new tab (jaredaidenwolf.com addition)
 *
 * Every <a> in Markdown and MDX content whose href is an absolute http(s) URL
 * on another host gets target="_blank" and rel="noopener noreferrer".
 * Internal links, anchors, and mailto: are left alone. Links written in
 * .astro templates set these attributes themselves.
 *
 * Written in-house rather than adding the rehype-external-links package:
 * it's a short tree walk with no dependencies.
 *
 * @param {{ siteUrl?: string }} options
 */
export default function rehypeExternalLinks({ siteUrl } = {}) {
  const siteHost = siteUrl ? new URL(siteUrl).host : undefined;

  const isExternal = (href) => {
    if (typeof href !== 'string' || !/^https?:\/\//i.test(href)) return false;
    try {
      return new URL(href).host !== siteHost;
    } catch {
      return false;
    }
  };

  const walk = (node) => {
    if (node.type === 'element' && node.tagName === 'a' && isExternal(node.properties?.href)) {
      node.properties.target = '_blank';
      const rel = new Set([].concat(node.properties.rel ?? []));
      rel.add('noopener');
      rel.add('noreferrer');
      node.properties.rel = [...rel];
    }
    node.children?.forEach(walk);
  };

  return (tree) => walk(tree);
}
