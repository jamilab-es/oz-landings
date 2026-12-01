# Navidad OZ 2026 — copia de seguridad

- **Origen:** https://navidad.ozgastroclub.com/
- **Fecha de captura:** 2026-12-01
- **Tipo:** sitio 100 % estático (HTML + CSS + JS). Sin backend, sin base de datos.

## Contenido

| Archivo | Qué es |
|---|---|
| `index.html` | Página única con secciones `#grupos`, `#navidad`, `#nochevieja`, `#ano-nuevo`, `#reyes` |
| `styles.css` | Estilos y fuentes (`@font-face` Paralucent) |
| `app.js` | Configurador: productos, menús, precios, salas, experiencias |
| `summary-export.js` | Genera el resumen de la celebración para enviar por WhatsApp |
| `assets/` | Imágenes, vídeo del hero, fuentes y 5 PDFs de menús |

## Cómo verla

Abrir `index.html` con doble clic. No necesita servidor.
Las rutas son relativas, así que funciona igual en la raíz de un dominio o dentro de una
subcarpeta (`/navidad/`).

## Qué la hace distinta del resto de landings

No es una variante de plantilla: es una **aplicación de reserva** con su propio modelo de datos.

- 5 productos: Grupos, Navidad (25 dic), Nochevieja (31 dic), Año Nuevo (1 ene), Reyes (6 ene).
- Menús, precios y platos **codificados en `app.js`** (`MENUS_2026`, `DATE_MENUS_2026`,
  `CHILD_MENU_FIXED`), no en un CMS.
- Cálculo de precio por adulto/niño, elección de sala o terraza, y extras
  (DJ Pinna, live music, coctelería, barra, fotomatón).
- Exportación del resumen para WhatsApp (`summary-export.js`).

## Ojo al actualizar

La temporada 2027 exige editar `app.js` a mano (fechas, precios, platos y PDFs).
Esta copia sirve como referencia exacta de la versión 2026.
