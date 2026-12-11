export const ICONOS_PILARES = [
	{ valor: 'book', etiqueta: 'Lectura / Editorial', icono: 'tabler:book' },
	{ valor: 'users', etiqueta: 'Comunidad / Equipo', icono: 'tabler:users' },
	{ valor: 'bulb', etiqueta: 'Ideas / Divulgación', icono: 'tabler:bulb' },
	{ valor: 'award', etiqueta: 'Calidad / Premio', icono: 'tabler:award' },
	{ valor: 'shield-check', etiqueta: 'Rigor / Confianza', icono: 'tabler:shield-check' },
	{ valor: 'pencil', etiqueta: 'Redacción / Escritura', icono: 'tabler:pencil' },
	{ valor: 'compass', etiqueta: 'Guía / Enfoque', icono: 'tabler:compass' },
	{ valor: 'sparkles', etiqueta: 'Creatividad / Valor', icono: 'tabler:sparkles' },
	{ valor: 'rocket', etiqueta: 'Innovación / Crecimiento', icono: 'tabler:rocket' },
	{ valor: 'star', etiqueta: 'Excelencia', icono: 'tabler:star' },
	{ valor: 'heart-handshake', etiqueta: 'Cercanía / Honestidad', icono: 'tabler:heart-handshake' },
	{ valor: 'certificate', etiqueta: 'Experiencia', icono: 'tabler:certificate' },
] as const;

export type ClaveIconoPilar = (typeof ICONOS_PILARES)[number]['valor'];

export const CLAVES_ICONOS_PILARES = ICONOS_PILARES.map((i) => i.valor) as [
	ClaveIconoPilar,
	...ClaveIconoPilar[],
];

export const OPCIONES_ICONOS_PILARES = ICONOS_PILARES.map((i) => ({
	label: i.etiqueta,
	value: i.valor,
}));

export const MAPA_ICONOS_PILARES: Record<ClaveIconoPilar, string> = Object.fromEntries(
	ICONOS_PILARES.map((i) => [i.valor, i.icono])
) as Record<ClaveIconoPilar, string>;