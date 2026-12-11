import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { SITE_PROPIETARIO } from './consts';
import { CLAVES_ICONOS_PILARES } from './data/sobreNosotros';

// Helpers a prueba de fallos cuando Keystatic o edición manual guardan strings vacíos, null o valores inválidos
const emptyStringToUndefined = (val: unknown) =>
	typeof val === 'string' && val.trim() === '' ? undefined : val;

const optionalString = z.preprocess(emptyStringToUndefined, z.string().trim().optional());

const optionalSafeUrl = z.preprocess((val) => {
	if (typeof val !== 'string') return undefined;
	const trimmed = val.trim();
	if (!trimmed || /^(javascript|data|vbscript):/i.test(trimmed)) return undefined;
	try {
		const parsed = new URL(trimmed);
		if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined;
		return parsed.toString();
	} catch {
		return undefined;
	}
}, z.string().optional());

const optionalDate = z.preprocess((val) => {
	if (val === '' || val === null || val === undefined) return undefined;
	const fecha = val instanceof Date ? val : new Date(String(val));
	return Number.isNaN(fecha.getTime()) ? undefined : fecha;
}, z.date().optional());

const safeRequiredDate = z.preprocess((val) => {
	if (val === '' || val === null || val === undefined) return new Date();
	const fecha = val instanceof Date ? val : new Date(String(val));
	return Number.isNaN(fecha.getTime()) ? new Date() : fecha;
}, z.date());

const cleanStringArray = z.preprocess(
	(val) =>
		Array.isArray(val)
			? Array.from(
					new Set(
						val
							.filter((item): item is string => typeof item === 'string')
							.map((item) => item.trim())
							.filter((item) => item.length > 0)
					)
				)
			: [],
	z.array(z.string()).default([])
);

const textoOpcionalLimpio = z.preprocess(
	(val) => (typeof val === 'string' ? val.trim() : ''),
	z.string().default('')
);

const safeBoolean = (defaultValue: boolean) =>
	z.preprocess((val) => {
		if (val === undefined || val === null || val === '') return defaultValue;
		if (typeof val === 'boolean') return val;
		if (typeof val === 'string') {
			const limpio = val.trim().toLowerCase();
			if (limpio === 'true' || limpio === '1' || limpio === 'yes' || limpio === 'si' || limpio === 'sí') {
				return true;
			}
			if (limpio === 'false' || limpio === '0' || limpio === 'no') {
				return false;
			}
			return defaultValue;
		}
		if (typeof val === 'number') return val !== 0;
		return Boolean(val);
	}, z.boolean().default(defaultValue));

const blog = defineCollection({
	loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			// LO OBLIGATORIO (Con respaldo a prueba de errores por si se edita manualmente o queda vacío)
			title: z.string().trim().min(1, 'El título es obligatorio').catch('Artículo sin título'),
			description: z.string().trim().min(1, 'La descripción es obligatoria').catch('Sin descripción disponible.'),
			pubDate: safeRequiredDate,

			// LO OPCIONAL (Soporta null, undefined o string vacío desde Keystatic sin romper el build)
			// Fechas y Estado
			updatedDate: optionalDate,
			draft: safeBoolean(false), // Ocultar borradores al público
			destacado: safeBoolean(false), // Fijar en portada del blog
			tiempoLectura: z.preprocess(
				(val) => {
					if (val === '' || val === null || val === undefined) return undefined;
					const num = typeof val === 'number' ? val : Number(val);
					return Number.isFinite(num) && num >= 1 ? Math.round(num) : undefined;
				},
				z.number().int().min(1).optional()
			),

			// Multimedia
			heroImage: z.preprocess(emptyStringToUndefined, image().nullable().optional()).transform((val) => val ?? undefined),
			thumbnail: z.preprocess(emptyStringToUndefined, image().nullable().optional()).transform((val) => val ?? undefined),
			videoUrl: optionalSafeUrl,

			// Taxonomía (Filtros)
			categoria: optionalString,
			categories: cleanStringArray,
			tags: cleanStringArray,

			// Autoría
			author: z
				.string()
				.nullable()
				.optional()
				.transform((val) => (val && val.trim() !== '' ? val.trim() : SITE_PROPIETARIO)),
			authorRole: optionalString,
			authorImage: z.preprocess(emptyStringToUndefined, image().nullable().optional()).transform((val) => val ?? undefined),

			// SEO
			seoTitle: optionalString,
			metaTitle: z.preprocess(emptyStringToUndefined, z.string().trim().max(70).optional()),
			metaDescription: z.preprocess(emptyStringToUndefined, z.string().trim().max(160).optional()),
			canonicalURL: optionalSafeUrl,

			// Control de Interfaz
			showToc: safeBoolean(true),
			relatedPosts: cleanStringArray,
		}),
});

// Configuración editable desde Keystatic (contacto y redes sociales)
const configuracion = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'contacto.{md,mdx}' }),
	schema: z.object({
		direccion: textoOpcionalLimpio,
		telefonos: z.preprocess(
			(val) => (Array.isArray(val) ? val : []),
			z
				.array(
					z.object({
						etiqueta: textoOpcionalLimpio,
						numero: z.preprocess(
							(v) =>
								typeof v === 'string'
									? v.trim()
									: typeof v === 'number' && Number.isFinite(v)
										? String(v)
										: '',
							z.string().default('')
						),
						whatsapp: safeBoolean(true),
						principal: safeBoolean(false),
					})
				)
				.default([])
		),
		correo: textoOpcionalLimpio,
		redes: z.preprocess(
			(val) => (val && typeof val === 'object' ? val : {}),
			z
				.object({
					facebook: textoOpcionalLimpio,
					x: textoOpcionalLimpio,
					instagram: textoOpcionalLimpio,
					tiktok: textoOpcionalLimpio,
					youtube: textoOpcionalLimpio,
					threads: textoOpcionalLimpio,
					linkedin: textoOpcionalLimpio,
					telegram: textoOpcionalLimpio,
					github: textoOpcionalLimpio,
					googleMaps: textoOpcionalLimpio,
				})
				.default({
					facebook: '',
					x: '',
					instagram: '',
					tiktok: '',
					youtube: '',
					threads: '',
					linkedin: '',
					telegram: '',
					github: '',
					googleMaps: '',
				})
		),
		otrasRedes: z.preprocess(
			(val) => (Array.isArray(val) ? val : []),
			z
				.array(
					z.object({
						nombre: textoOpcionalLimpio,
						url: textoOpcionalLimpio,
					})
				)
				.default([])
		),
	}),
});

// Página Sobre Nosotros editable desde Keystatic
const sobreNosotros = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'sobre-nosotros.{md,mdx}' }),
	schema: ({ image }) =>
		z.object({
			titulo: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : 'Nuestra Historia'),
				z.string()
			),
			subtitulo: textoOpcionalLimpio,
			imagen: z.preprocess(
				(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : undefined),
				image().optional()
			),
			textoAlternativoImagen: textoOpcionalLimpio,
			pilares: z.preprocess(
				(val) => (Array.isArray(val) ? val : []),
				z
					.array(
						z.object({
							icono: z.preprocess(
								(v) =>
									typeof v === 'string' && (CLAVES_ICONOS_PILARES as readonly string[]).includes(v)
										? v
										: 'book',
								z.enum(CLAVES_ICONOS_PILARES).default('book')
							),
							titulo: textoOpcionalLimpio,
							descripcion: textoOpcionalLimpio,
						})
					)
					.default([])
			),
		}),
});

// Página Términos y Condiciones editable desde Keystatic
const terminos = defineCollection({
	loader: glob({ base: './src/content/configuracion', pattern: 'terminos.{md,mdx}' }),
	schema: z.object({
		titulo: z.preprocess(
			(val) => (typeof val === 'string' && val.trim() !== '' ? val.trim() : 'Términos y Condiciones'),
			z.string()
		),
		descripcionSeo: textoOpcionalLimpio,
		ultimaActualizacion: textoOpcionalLimpio,
	}),
});

export const collections = {
	blog,
	configuracion,
	sobreNosotros,
	terminos,
};