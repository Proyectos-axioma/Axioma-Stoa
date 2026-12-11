import type { APIRoute } from 'astro';
import { SITE_URL } from '../consts';

export const GET: APIRoute = ({ site }) => {
	const sitemapUrl = new URL('sitemap-index.xml', site ?? SITE_URL).toString();
	const contenido = [
		'User-agent: *',
		'Allow: /',
		'Disallow: /keystatic',
		'',
		`Sitemap: ${sitemapUrl}`,
		'',
	].join('\n');

	return new Response(contenido, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
		},
	});
};