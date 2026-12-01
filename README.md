# OZ gastroclub · Landings

Un único repositorio con todas las landings de OZ. Cada landing vive en su carpeta y se
publica en una URL propia bajo el mismo dominio.

```
oz-landings/
├── index.html      ← página índice con enlaces a cada landing
├── .nojekyll       ← necesario para que Pages sirva los archivos tal cual
├── .gitignore
├── navidad/        ← landing de Navidad 2026
├── mala-vida/      ← landing de Mala Vida (Octubre Canalla)
└── nueva-carpeta/  ← cada landing nueva: una carpeta con su index.html
```

## Guía práctica

Para el día a día (subir una landing nueva, editar precios, errores típicos):
[PUBLICAR.md](PUBLICAR.md).

## URLs

| Ahora (GitHub Pages) | Cuando el dominio apunte aquí |
|---|---|
| `https://<organizacion>.github.io/oz-landings/navidad/` | `https://landings.ozgastroclub.com/navidad/` |

Las rutas internas son relativas, así que no hay que tocar nada al cambiar de dominio.

## Añadir una landing

1. Crea una carpeta con el nombre de la campaña (`san-valentin`, `black-friday`…).
2. Mete dentro su `index.html` y sus assets (imágenes, CSS, JS) en rutas relativas.
3. Añade una tarjeta en el `index.html` de la raíz.
4. Sube los archivos a GitHub. Se publica solo.

## Publicar en GitHub Pages

`Settings` → `Pages` → `Deploy from a branch` → rama `main` → carpeta `/ (root)` → Save.

## Dominio propio

Cuando la agencia pueda tocar el DNS: `Settings` → `Pages` → `Custom domain` →
`landings.ozgastroclub.com`, y crear un registro **CNAME** `landings` apuntando a
`<organizacion>.github.io`. Marcar `Enforce HTTPS`.

Un sitio de Pages = un dominio. Por eso todas las landings van bajo el mismo dominio y
cada una en su ruta (`/navidad/`), no en subdominios separados.

## noindex temporal

Mientras el sitio viva en `*.github.io` (copia de revisión), cada landing lleva
`<meta name="robots" content="noindex, nofollow">` para no competir en Google con las webs
reales. **Al activar el dominio propio, quitar esa línea del `<head>` de cada `index.html`.**
