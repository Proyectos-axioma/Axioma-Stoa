# 🏛️ Axioma Stoa — Plantilla Web & Blog para Astro

**Axioma Stoa** es una plantilla moderna, rápida, segura y accesible con **Blog integrado**, contacto directo vía **WhatsApp** y administración completa de contenido mediante **Keystatic CMS (MDX)**, construida con **Astro**, **Tailwind CSS v4** y **DaisyUI v5**.

Desarrollada por **[Proyectos Axioma](https://github.com/Proyectos-axioma/Axioma-Stoa)** bajo licencia **MIT**.

---

## ✨ Características Principales

- 📝 **Blog Completo con SEO y RSS:** Carrusel Hero de artículos destacados (`HeroDestacados`), exploración táctil/teclado y filtrado dinámico por categorías y etiquetas (`CarruselCategorias`), carrusel de publicaciones recientes (`ArticulosRecientes`), borradores (`draft`), tiempo de lectura, imágenes Open Graph optimizadas (1200×630), datos estructurados JSON-LD (`WebSite` y `BlogPosting`), Sitemap, `robots.txt` dinámico, página `404` personalizada y canal RSS (`/rss.xml`).
- 🖥️ **Autogestión Total con Keystatic CMS (MDX):** Administra desde `/keystatic` no solo los artículos del **Blog**, sino también los singletons institucionales: **Contacto y Redes Sociales**, **Sobre Nosotros** y **Términos y Condiciones** en formato `.mdx`.
- 💬 **Contacto Directo y Seguro por WhatsApp:** Formulario con límites de longitud, validación de campos vacíos, aceptación obligatoria de Términos y Condiciones, múltiples teléfonos opcionales con enlaces `tel:` y botones directos a WhatsApp.
- 🌗 **Modo Claro / Oscuro sin Parpadeos:** Temas `lofi` y `black` de DaisyUI v5 centralizados en `src/consts.ts` (`TEMA_CLARO` y `TEMA_OSCURO`), con sincronización de la clase `.dark` para Tailwind CSS v4 y lectura resiliente de `localStorage`.
- ♿ **Accesibilidad (WCAG):** Enlace para saltar al contenido principal, drawer cerrable con `Escape`/botón `X`/clic en enlace, `aria-current="page"`, landmarks y botones etiquetados, carruseles navegables con teclado (`ArrowLeft`/`ArrowRight`) y soporte para `prefers-reduced-motion`.
- 🛡️ **Seguridad por Defecto:** Sanitización estricta de URLs externas (bloquea `javascript:`, `data:`, `vbscript:`), `rel="noopener noreferrer"` en enlaces externos, escape XSS en JSON-LD (`\u003c`) y validación defensiva con Zod en Content Collections.

---

## 🚀 Comandos del Proyecto

> **Requisitos previos:** Node.js `>=22.23.4` (ver [`.nvmrc`](./.nvmrc))

Ejecuta los siguientes comandos desde la raíz del proyecto:

| Comando | Acción |
| :--- | :--- |
| `npm install` | Instala las dependencias del proyecto |
| `npm run dev` | Inicia el servidor de desarrollo en `http://localhost:4321` (con Keystatic activo en `/keystatic`) |
| `npm run check` | Ejecuta validación de tipos y plantillas con `astro check` |
| `npm run build` | Compila el sitio para producción en `./dist/` |
| `npm run preview` | Previsualiza localmente la versión compilada |

---

## 🎨 Guía de Personalización

### 1. Datos Generales del Sitio (`src/consts.ts`)
Edita el archivo [`src/consts.ts`](./src/consts.ts) para definir la identidad técnica base de tu sitio:

```ts
export const SITE_TITLE = 'Axioma Stoa';
export const SITE_DESCRIPTION = 'Descripción de tu sitio web para buscadores (SEO)';
export const SITE_PROPIETARIO = 'Proyectos Axioma'; // Autor por defecto y publisher JSON-LD
export const GITHUB_REPO = 'Proyectos-axioma/Axioma-Stoa'; // usuario/repositorio para Keystatic
export const SITE_URL = 'https://tusitio.com'; // Dominio final de producción
export const TEMA_CLARO = 'lofi';
export const TEMA_OSCURO = 'black';
```

### 2. Gestión Visual de Contenido e Institucionales (`/keystatic`)
Inicia `npm run dev` y entra a `http://localhost:4321/keystatic` para administrar visualmente todo el contenido en formato `.mdx`:

- **Blog (`src/content/blog/*.mdx`):** Artículos, portada, categorías, etiquetas, borradores, destacados y SEO.
- **Contacto y Redes Sociales (`src/content/configuracion/contacto.mdx`):** Redacción/ubicación, uno o varios teléfonos/WhatsApp (con indicador de principal), correo y redes sociales (solo se muestran en el footer las que tengan un enlace válido).
- **Sobre Nosotros (`src/content/configuracion/sobre-nosotros.mdx`):** Título, subtítulo, fotografía opcional con texto alternativo, historia en MDX y valores/pilares editoriales con selector de íconos.
- **Términos y Condiciones (`src/content/configuracion/terminos.mdx`):** Título, descripción SEO, fecha de actualización y políticas editoriales/legales en MDX.

### 3. Estructura Principal
- `src/data/contacto.ts`: Lectura segura del singleton de contacto, normalización internacional de teléfonos y sanitización de URLs externas.
- `src/data/sobreNosotros.ts`: Catálogo de íconos Tabler disponibles para los pilares editoriales de *Sobre Nosotros*.
- `src/pages/404.astro`: Página de error 404 personalizada con `noindex`.
- `src/pages/robots.txt.ts`: Genera automáticamente `robots.txt` bloqueando `/keystatic` y apuntando al sitemap de `SITE_URL`.
- `keystatic.config.ts` y `src/content.config.ts`: Esquemas sincronizados para los singletons (`contacto`, `sobreNosotros`, `terminos`) y la colección `blog`.

---

## ⚠️ Puntos de Cuidado Importantes

Antes de modificar la estructura interna de la plantilla, ten en cuenta estos puntos:

### 1. Cambiar los Temas de DaisyUI (Claro / Oscuro)
Si deseas cambiar los temas `lofi` (claro) y `black` (oscuro) por otros temas de DaisyUI, actualiza únicamente **2 archivos**:
1. [`src/styles/global.css`](./src/styles/global.css) (en el bloque `@plugin "daisyui"`).
2. [`src/consts.ts`](./src/consts.ts) (constantes `TEMA_CLARO` y `TEMA_OSCURO`).

> **Nota:** `BaseHead.astro` y `Header.astro` leen automáticamente `TEMA_CLARO` y `TEMA_OSCURO` desde `src/consts.ts` y sincronizan la clase `.dark` en `<html>`.

### 2. Formato de Números de Teléfono / WhatsApp
Desde Keystatic (*Contacto y Redes Sociales*), puedes ingresar números locales de 10 dígitos (se añade `+52` automáticamente) o números con código de país (por ejemplo `525512345678`). La utilidad [`src/data/contacto.ts`](./src/data/contacto.ts) limpia cualquier carácter no numérico antes de generar los enlaces `tel:` y `https://wa.me/...`.

### 3. Sincronización entre Keystatic y Astro Content Collections
Si agregas, renombras o eliminas algún campo del blog o de los singletons:
- Refleja el cambio tanto en [`keystatic.config.ts`](./keystatic.config.ts) (panel de administración) como en [`src/content.config.ts`](./src/content.config.ts) (validación Zod en Astro).
- Mantén la extensión **`.mdx`** y ejecuta `npm run check` para verificar que los tipos sigan sincronizados.

### 4. Despliegue Estático vs. Despliegue con Keystatic en Producción (Netlify / Vercel)
Por defecto, en [`astro.config.mjs`](./astro.config.mjs), la integración `keystatic()` solo se carga en **modo desarrollo (`npm run dev`)**. Esto permite compilar el sitio como 100% estático (`npm run build`) para subirlo a **GitHub Pages** o cualquier hosting estático sin errores.

Si deseas que el panel `/keystatic` esté disponible en producción (por ejemplo, en **Netlify**) conectado a GitHub:
1. Instala el adaptador correspondiente: `npx astro add netlify` (o `@astrojs/vercel`).
2. En [`astro.config.mjs`](./astro.config.mjs), agrega `adapter: netlify()` y deja `keystatic()` fijo dentro del arreglo `integrations` (quitando la condición `isDev`).
3. Actualiza `GITHUB_REPO` y `SITE_URL` en [`src/consts.ts`](./src/consts.ts).
4. Entra a `/keystatic` en tu dominio desplegado para crear y conectar tu **GitHub App**, y configura en tu panel de hosting las variables de entorno:
   - `KEYSTATIC_GITHUB_CLIENT_ID`
   - `KEYSTATIC_GITHUB_CLIENT_SECRET`
   - `KEYSTATIC_SECRET`
   - `PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`

---

## 📄 Licencia y Atribución (MIT)

Este proyecto se distribuye bajo la **Licencia MIT** (ver [`LICENSE`](./LICENSE)). Eres libre de usar, copiar, modificar y distribuir esta plantilla para proyectos personales o comerciales.

### 🔗 Sobre el icono de GitHub en el Footer
El enlace de GitHub en el pie de página ahora se administra directamente desde Keystatic en **Contacto y Redes Sociales** (`src/content/configuracion/contacto.mdx`). Puedes cambiarlo a tu propio repositorio o dejar el campo vacío para ocultarlo automáticamente del footer.

---

## 🙌 Créditos, Transparencia y Agradecimientos

- Creado y mantenido por **[Proyectos Axioma](https://github.com/Proyectos-axioma/Axioma-Stoa)**.
- Construido inicialmente a partir de la plantilla oficial **[Astro Starter Kit: Blog](https://github.com/withastro/astro/tree/main/examples/blog)** (bajo licencia MIT) y mejorado con integración de WhatsApp, Keystatic CMS (MDX), Tailwind CSS v4, DaisyUI v5 y prácticas de seguridad y accesibilidad.
- El diseño original de la plantilla base de Astro estuvo inspirado en **[Bear Blog](https://github.com/HermanMartinus/bearblog/)** de [Herman Martinus](https://herman.bearblog.dev).
- Se usaron herramientas de IA para el desarrollo (Gemini 3.1 Pro, Gemini 4 Argon y Gemini 4 Neon).
