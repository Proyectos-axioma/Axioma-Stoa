import { config, fields, collection, singleton } from '@keystatic/core';
import { GITHUB_REPO, SITE_PROPIETARIO } from './src/consts';
import { OPCIONES_ICONOS_PILARES } from './src/data/sobreNosotros';

const isProd = import.meta.env.PROD;

export default config({
	// Aqui cambiale dependiendo de tu usuario y la repo, si no, no te deja acceder, revisa consts.ts
	storage: isProd
		? {
				kind: 'github',
				repo: GITHUB_REPO,
			}
		: {
				kind: 'local',
			},
	singletons: {
		// --- CONFIGURACIÓN DE CONTACTO Y REDES SOCIALES ---
		contacto: singleton({
			label: 'Contacto y Redes Sociales',
			path: 'src/content/configuracion/contacto',
			format: { contentField: 'content' },
			schema: {
				direccion: fields.text({
					label: 'Redacción / Ubicación (Opcional)',
					description: 'Texto libre: ciudad, dirección, redacción digital u horarios. Si lo dejas vacío, no se mostrará.',
					multiline: true,
				}),
				telefonos: fields.array(
					fields.object({
						etiqueta: fields.text({
							label: 'Etiqueta (Opcional)',
							description: 'Ej. Principal, WhatsApp, Redacción, Oficina',
						}),
						numero: fields.text({
							label: 'Número de teléfono / WhatsApp (Obligatorio)',
							description: 'Escribe 10 dígitos locales (se añade +52 automáticamente) o incluye el código de país (ej. 525500000000).',
							validation: { isRequired: true, length: { min: 10 } },
						}),
						whatsapp: fields.checkbox({
							label: '¿Este número tiene WhatsApp?',
							defaultValue: true,
						}),
						principal: fields.checkbox({
							label: '¿Usar como WhatsApp principal (formulario de contacto)?',
							defaultValue: false,
						}),
					}),
					{
						label: 'Teléfonos / WhatsApp',
						description: 'Agrega uno o varios números. Marca uno como principal para el formulario de contacto.',
						itemLabel: (props) => {
							const etiqueta = props.fields.etiqueta.value;
							const numero = props.fields.numero.value || 'Sin número';
							const principal = props.fields.principal.value ? ' (Principal)' : '';
							return `${etiqueta ? `${etiqueta}: ` : ''}${numero}${principal}`;
						},
					}
				),
				correo: fields.text({
					label: 'Correo electrónico (Opcional)',
					description: 'Si lo dejas vacío, no se mostrará en la página de contacto.',
				}),
				redes: fields.object(
					{
						facebook: fields.text({
							label: 'Facebook',
							description: 'URL completa (déjalo vacío si no usas Facebook)',
						}),
						x: fields.text({
							label: 'X (Twitter)',
							description: 'URL completa (déjalo vacío si no usas X)',
						}),
						instagram: fields.text({
							label: 'Instagram',
							description: 'URL completa (déjalo vacío si no usas Instagram)',
						}),
						tiktok: fields.text({
							label: 'TikTok',
							description: 'URL completa (déjalo vacío si no usas TikTok)',
						}),
						youtube: fields.text({
							label: 'YouTube',
							description: 'URL completa (déjalo vacío si no usas YouTube)',
						}),
						threads: fields.text({
							label: 'Threads',
							description: 'URL completa (déjalo vacío si no usas Threads)',
						}),
						linkedin: fields.text({
							label: 'LinkedIn',
							description: 'URL completa (déjalo vacío si no usas LinkedIn)',
						}),
						telegram: fields.text({
							label: 'Telegram',
							description: 'URL completa (déjalo vacío si no usas Telegram)',
						}),
						github: fields.text({
							label: 'GitHub',
							description: 'URL completa de tu perfil o repositorio (déjalo vacío si prefieres ocultarlo)',
						}),
						googleMaps: fields.text({
							label: 'Google Maps / Ubicación',
							description: 'Enlace a tu ubicación en Google Maps (déjalo vacío si no aplica)',
						}),
					},
					{
						label: 'Redes Sociales',
						description: 'Solo se mostrarán en el pie de página las redes que tengan un enlace válido.',
					}
				),
				otrasRedes: fields.array(
					fields.object({
						nombre: fields.text({
							label: 'Nombre de la red o enlace',
							description: 'Ej. Substack, Medium, Newsletter, Mastodon',
							validation: { isRequired: true, length: { min: 1 } },
						}),
						url: fields.text({
							label: 'Enlace (URL)',
							validation: { isRequired: true, length: { min: 1 } },
						}),
					}),
					{
						label: 'Otras redes o enlaces adicionales (Opcional)',
						description: 'Úsalo si necesitas agregar una red extra o un enlace adicional.',
						itemLabel: (props) => props.fields.nombre.value || 'Enlace adicional',
					}
				),
				content: fields.emptyContent({ extension: 'mdx' }),
			},
		}),
		// --- CONFIGURACIÓN DE SOBRE NOSOTROS ---
		sobreNosotros: singleton({
			label: 'Sobre Nosotros',
			path: 'src/content/configuracion/sobre-nosotros',
			format: { contentField: 'content' },
			schema: {
				titulo: fields.text({
					label: 'Título de la página (Obligatorio)',
					validation: { isRequired: true, length: { min: 1 } },
				}),
				subtitulo: fields.text({
					label: 'Subtítulo (Opcional)',
					multiline: true,
				}),
				imagen: fields.image({
					label: 'Foto del autor, redacción o equipo editorial (Opcional)',
					directory: 'src/assets/sobre-nosotros',
					publicPath: '../../assets/sobre-nosotros/',
				}),
				textoAlternativoImagen: fields.text({
					label: 'Descripción de la foto (Opcional)',
					description: 'Describe brevemente la foto para accesibilidad y buscadores.',
				}),
				pilares: fields.array(
					fields.object({
						icono: fields.select({
							label: 'Ícono',
							options: OPCIONES_ICONOS_PILARES,
							defaultValue: 'book',
						}),
						titulo: fields.text({
							label: 'Título del pilar (Obligatorio)',
							validation: { isRequired: true, length: { min: 1 } },
						}),
						descripcion: fields.text({
							label: 'Descripción (Obligatorio)',
							multiline: true,
							validation: { isRequired: true, length: { min: 1 } },
						}),
					}),
					{
						label: 'Valores / Pilares editoriales (Opcional)',
						itemLabel: (props) => props.fields.titulo.value || 'Nuevo pilar',
					}
				),
				content: fields.mdx({
					label: 'Historia y línea editorial (texto principal)',
					options: {
						image: {
							directory: 'src/assets/sobre-nosotros',
							publicPath: '../../assets/sobre-nosotros/',
						},
					},
				}),
			},
		}),
		// --- CONFIGURACIÓN DE TÉRMINOS Y CONDICIONES ---
		terminos: singleton({
			label: 'Términos y Condiciones',
			path: 'src/content/configuracion/terminos',
			format: { contentField: 'content' },
			schema: {
				titulo: fields.text({
					label: 'Título de la página (Obligatorio)',
					validation: { isRequired: true, length: { min: 1 } },
				}),
				descripcionSeo: fields.text({
					label: 'Descripción corta para buscadores (Opcional)',
					multiline: true,
				}),
				ultimaActualizacion: fields.text({
					label: 'Última actualización (Opcional)',
					description: 'Ej. Noviembre 2026',
				}),
				content: fields.mdx({
					label: 'Contenido de Términos y Condiciones',
				}),
			},
		}),
	},
	collections: {
		// --- COLECCIÓN DEL BLOG ---
		blog: collection({
			label: 'Blog',
			slugField: 'title',
			path: 'src/content/blog/*',
			format: { contentField: 'content' },
			schema: {
				title: fields.slug({
					name: {
						label: 'Título del artículo *',
						validation: { isRequired: true, length: { min: 1 } },
					},
				}),
				seoTitle: fields.text({ label: 'Título SEO (Opcional - para Google)' }),
				description: fields.text({
					label: 'Resumen (Descripción para tarjetas) *',
					multiline: true,
					validation: { isRequired: true, length: { min: 1 } },
				}),
				pubDate: fields.date({
					label: 'Fecha de publicación *',
					defaultValue: { kind: 'today' },
					validation: { isRequired: true },
				}),

				updatedDate: fields.date({ label: 'Fecha de actualización (Opcional)' }),
				heroImage: fields.image({
					label: 'Imagen de Portada (Opcional)',
					directory: 'src/assets/blog',
					publicPath: '../../assets/blog/',
				}),

				author: fields.text({
					label: 'Autor',
					defaultValue: SITE_PROPIETARIO,
				}),
				categoria: fields.text({ label: 'Categoría (Opcional)' }),

				tags: fields.array(
					fields.text({
						label: 'Etiqueta',
						validation: { isRequired: true, length: { min: 1 } },
					}),
					{
						label: 'Etiquetas (Opcional)',
						itemLabel: (props) => props.value || 'Etiqueta sin nombre',
					}
				),

				draft: fields.checkbox({ label: 'Borrador (Ocultar al público)', defaultValue: false }),
				destacado: fields.checkbox({ label: '¿Fijar en portada del blog?', defaultValue: false }),
				tiempoLectura: fields.number({
					label: 'Tiempo estimado de lectura en minutos (Opcional)',
					validation: { min: 1 },
				}),

				content: fields.mdx({
					label: 'Contenido del artículo',
					options: {
						image: {
							directory: 'src/assets/blog',
							publicPath: '../../assets/blog/',
						},
					},
				}),
			},
		}),
	},
});