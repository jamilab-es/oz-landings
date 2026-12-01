# Cómo publicar una landing

Guía de uso diario. No hay que instalar nada: todo desde el navegador.

## 1. Prepara la carpeta

- Nombre en **minúsculas, sin acentos y sin espacios**: `san-valentin`, `black-friday`.
- Dentro debe haber un `index.html` que abra la landing.
- El resto (imágenes, PDFs, CSS, JS) va en su subcarpeta (`assets/`).
- Todas las rutas **relativas**: `assets/foto.jpg`, nunca `/assets/foto.jpg`.

## 2. Súbela a GitHub

1. Entra en `github.com/jamilab-es/oz-landings`
2. **Add file → Upload files**
3. Arrastra **la carpeta completa** (no solo el `index.html`)
4. Abajo: **Commit changes**

## 3. Añade su tarjeta al índice

1. Abre el `index.html` de la raíz del repo
2. Pulsa el lápiz (**Edit**)
3. Copia el bloque `<a class="card" href="mala-vida/">` … `</a>` y pégalo debajo
4. Cambia el `href` por el nombre de tu carpeta y los textos de la tarjeta
5. **Commit changes**

## 4. Comprueba

- Espera 1–2 minutos: Pages reconstruye el sitio solo.
- Abre `https://jamilab-es.github.io/oz-landings/` y pincha la tarjeta.
- Revisa imágenes, vídeo, PDFs y cómo se ve en el móvil.

## Errores típicos

| Síntoma | Causa | Arreglo |
|---|---|---|
| Página sin estilos o en blanco | rutas absolutas `/assets/...` | usar `assets/...` |
| Imagen rota | mayúsculas, tildes o espacios en el nombre | renombrar en minúsculas y sin acentos |
| 404 al abrir la landing | falta el `index.html` o el nombre no coincide | revisar el nombre exacto de la carpeta |
| El cambio no aparece | la reconstrucción tarda o hay caché | esperar 2 min y recargar con `Ctrl + F5` |

## Editar textos, precios o fechas

- **Navidad:** los datos están al principio de `navidad/app.js` (`PRODUCTS`, `MENUS_2026`, `DATE_MENUS_2026`).
- **Mala Vida:** fechas y enlaces de reserva en `mala-vida/index.html`; menús en los PDFs de `mala-vida/assets/`.
- Se edita con el lápiz de GitHub y **Commit changes**. Se republica solo.

## noindex (importante)

Mientras el dominio `landings.ozgastroclub.com` no esté activo, cada landing lleva:

```html
<meta name="robots" content="noindex, nofollow">
```

Al activar el dominio propio, **quitar esa línea del `<head>` de cada `index.html`** para que Google las indexe.
