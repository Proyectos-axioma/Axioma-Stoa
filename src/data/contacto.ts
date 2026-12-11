import { getEntry } from 'astro:content';
import {
	Facebook,
	GITHUB_REPO,
	Instagram,
	SITE_CONTACTO,
	SITE_CORREO,
	X,
} from '../consts';

export interface TelefonoContacto {
	etiqueta: string;
	numero: string;
	formateado: string;
	whatsapp: boolean;
	principal: boolean;
}

export interface RedSocialActiva {
	clave: string;
	nombre: string;
	url: string;
	icono: string;
}

export interface DatosContacto {
	direccion: string;
	telefonos: TelefonoContacto[];
	whatsappPrincipal: string;
	telefonoPrincipal: TelefonoContacto | null;
	correo: string;
	redesActivas: RedSocialActiva[];
	sameAs: string[];
}

const DEFINICION_REDES = [
	{ clave: 'facebook', nombre: 'Facebook', icono: 'tabler:brand-facebook' },
	{ clave: 'x', nombre: 'X', icono: 'tabler:brand-x' },
	{ clave: 'instagram', nombre: 'Instagram', icono: 'tabler:brand-instagram' },
	{ clave: 'tiktok', nombre: 'TikTok', icono: 'tabler:brand-tiktok' },
	{ clave: 'youtube', nombre: 'YouTube', icono: 'tabler:brand-youtube' },
	{ clave: 'threads', nombre: 'Threads', icono: 'tabler:brand-threads' },
	{ clave: 'linkedin', nombre: 'LinkedIn', icono: 'tabler:brand-linkedin' },
	{ clave: 'telegram', nombre: 'Telegram', icono: 'tabler:brand-telegram' },
	{ clave: 'github', nombre: 'GitHub', icono: 'tabler:brand-github' },
	{ clave: 'googleMaps', nombre: 'Google Maps', icono: 'tabler:brand-google-maps' },
] as const;

export function limpiarTelefono(numero: string | number): string {
	return String(numero ?? '').replace(/\D/g, '');
}

export function normalizarTelefonoInternacional(numero: string | number): string {
	const limpio = limpiarTelefono(numero);
	if (!limpio) return '';
	// 10 dígitos locales de México -> agrega prefijo internacional 52
	if (limpio.length === 10) {
		return `52${limpio}`;
	}
	// Formato antiguo móvil en México (521 + 10 dígitos) -> E.164 actual (52 + 10 dígitos)
	if (limpio.length === 13 && limpio.startsWith('521')) {
		return `52${limpio.slice(3)}`;
	}
	return limpio;
}

export function formatearTelefono(numero: string | number): string {
	const limpio = normalizarTelefonoInternacional(numero);
	if (!limpio) return '';
	if (limpio.length === 12) {
		return limpio.replace(/^(\d{2})(\d{2})(\d{4})(\d{4})$/, '+$1 ($2) $3-$4');
	}
	return `+${limpio}`;
}

export function normalizarUrlExterna(raw: string): string {
	const limpia = typeof raw === 'string' ? raw.trim() : '';
	if (!limpia) return '';
	if (/^(javascript|data|vbscript):/i.test(limpia)) return '';

	const tieneEsquemaHttp = /^https?:\/\//i.test(limpia);
	// Rechaza otros esquemas explícitos (ej. mailto:, tel:, ftp:, file:) sin bloquear dominio:puerto
	if (
		!tieneEsquemaHttp &&
		/^[a-z][a-z0-9+.-]*:/i.test(limpia) &&
		!/^[^/:?#]+\.[^/:?#]+:\d+(?:[/?#]|$)/.test(limpia)
	) {
		return '';
	}

	const candidata = tieneEsquemaHttp ? limpia : `https://${limpia}`;
	try {
		const parsed = new URL(candidata);
		if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return '';
		if (parsed.username || parsed.password) return '';
		if (!parsed.hostname.includes('.')) return '';
		return parsed.toString();
	} catch {
		return '';
	}
}

export async function obtenerDatosContacto(): Promise<DatosContacto> {
	const entrada = await getEntry('configuracion', 'contacto');
	const data = entrada?.data;

	const telefonosFuente = data
		? data.telefonos
		: SITE_CONTACTO
			? [{ etiqueta: 'Principal', numero: SITE_CONTACTO, whatsapp: true, principal: true }]
			: [];

	const telefonos: TelefonoContacto[] = telefonosFuente
		.map((item) => {
			const numero = normalizarTelefonoInternacional(item.numero);
			return {
				etiqueta: item.etiqueta.trim(),
				numero,
				formateado: formatearTelefono(numero),
				whatsapp: Boolean(item.whatsapp),
				principal: Boolean(item.principal),
			};
		})
		.filter((item) => item.numero.length >= 7);

	const telefonoPrincipal =
		telefonos.find((t) => t.principal && t.whatsapp) ??
		telefonos.find((t) => t.whatsapp) ??
		telefonos.find((t) => t.principal) ??
		telefonos[0] ??
		null;

	const whatsappPrincipal =
		(telefonos.find((t) => t.principal && t.whatsapp) ??
			telefonos.find((t) => t.whatsapp))?.numero ?? '';

	const direccion = (data?.direccion ?? '').trim();
	const correo = (data ? data.correo : SITE_CORREO).trim();

	const redesActivas: RedSocialActiva[] = [];
	const redesObj: Record<string, string> = data
		? data.redes
		: {
				facebook: Facebook,
				x: X,
				instagram: Instagram,
				github: GITHUB_REPO ? `https://github.com/${GITHUB_REPO}` : '',
			};

	for (const def of DEFINICION_REDES) {
		const url = normalizarUrlExterna(redesObj[def.clave] ?? '');
		if (url) {
			redesActivas.push({
				clave: def.clave,
				nombre: def.nombre,
				url,
				icono: def.icono,
			});
		}
	}

	for (const otra of data?.otrasRedes ?? []) {
		const url = normalizarUrlExterna(otra.url);
		const nombre = otra.nombre.trim();
		if (url && nombre) {
			redesActivas.push({
				clave: `otra-${nombre.toLowerCase()}`,
				nombre,
				url,
				icono: 'tabler:world',
			});
		}
	}

	const sameAs = redesActivas.map((r) => r.url);

	return {
		direccion,
		telefonos,
		whatsappPrincipal,
		telefonoPrincipal,
		correo,
		redesActivas,
		sameAs,
	};
}