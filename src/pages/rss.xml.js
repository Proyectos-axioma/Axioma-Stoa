import { getCollection } from 'astro:content';
import rss from '@astrojs/rss';
import { SITE_DESCRIPTION, SITE_TITLE, SITE_URL } from '../consts';

const escaparXml = (texto) =>
	texto
		.replace(/&/g, '&amp;')
		.replace(/</g, '&lt;')
		.replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;')
		.replace(/'/g, '&apos;');

export async function GET(context) {
	const posts = (await getCollection('blog'))
		.filter((post) => !post.data.draft)
		.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());

	return rss({
		title: SITE_TITLE,
		description: SITE_DESCRIPTION,
		site: context.site ?? SITE_URL,
		xmlns: {
			dc: 'http://purl.org/dc/elements/1.1/',
		},
		items: posts.map((post) => {
			const categorias = Array.from(
				new Set([
					...(post.data.categoria ? [post.data.categoria] : []),
					...(post.data.categories ?? []),
				])
			);
			return {
				title: post.data.title,
				description: post.data.description,
				pubDate: post.data.pubDate,
				link: `/blog/${post.id}/`,
				...(categorias.length > 0 ? { categories: categorias } : {}),
				...(post.data.author
					? { customData: `<dc:creator>${escaparXml(post.data.author)}</dc:creator>` }
					: {}),
			};
		}),
	});
}