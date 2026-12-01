import { defineRouteMiddleware } from '@astrojs/starlight/route-data';

// Pages are built as /docs/page.html (build.format 'file') so the old Jekyll URLs keep working, and
// Cloudflare serves them at /docs/page. Point canonical and og:url at that clean URL, not the
// .html one Cloudflare redirects away from.
const stripHtml = (url: string) => url.replace(/\/index\.html$/, '/').replace(/\.html$/, '');

export const onRequest = defineRouteMiddleware((context) => {
	for (const entry of context.locals.starlightRoute.head) {
		const attrs = entry.attrs;
		if (!attrs) continue;
		if (entry.tag === 'link' && attrs.rel === 'canonical' && typeof attrs.href === 'string') {
			attrs.href = stripHtml(attrs.href);
		}
		if (entry.tag === 'meta' && attrs.property === 'og:url' && typeof attrs.content === 'string') {
			attrs.content = stripHtml(attrs.content);
		}
	}
});
