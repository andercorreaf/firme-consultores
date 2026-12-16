# Sitio web de Firme Consultores (GitHub Pages)

Sitio estático: 4 páginas HTML, un script (`js/sitio.js`) y el logo (`img/logo.svg`). No necesita compilación ni servidor propio.

| Archivo | Página |
|---|---|
| `index.html` | Inicio, Quiénes somos, Servicios, Diagnóstico gratuito, Publicación destacada, Video, Asistente y Contacto |
| `publicacion.html` | Artículo «Formalizarse no es un trámite: es una decisión estratégica» |
| `privacidad.html` | Política de Privacidad (Ley N° 29733 y D.S. N° 016-2024-JUS) |
| `reclamaciones.html` | Libro de Reclamaciones virtual |

## 1. Publicar en GitHub Pages (desde el navegador, sin instalar nada)

1. Crea una cuenta en github.com (si no tienes) e inicia sesión.
2. Botón **New repository**. Nombre sugerido: `firme-consultores`. Marca **Public**. Crear.
3. En el repositorio vacío: **uploading an existing file**. Arrastra **el contenido** de esta carpeta `sitio` (los archivos `index.html`, `publicacion.html`, `privacidad.html`, `reclamaciones.html`, `.nojekyll` y las carpetas `js` e `img`). Botón **Commit changes**.
   - Si Windows oculta `.nojekyll`, no pasa nada: el sitio funciona igual.
4. **Settings → Pages**. En *Build and deployment*: Source **Deploy from a branch**, Branch **main** y carpeta **/ (root)**. Save.
5. En 1–2 minutos aparece la dirección: `https://TU-USUARIO.github.io/firme-consultores/`.

## 2. Activar los formularios (Formspree, gratis)

GitHub Pages no procesa formularios, así que se envían a Formspree, que te los reenvía por correo.

1. Crea una cuenta en formspree.io y un formulario nuevo para **Contacto**. Te da un código como `xabcdwxyz`.
2. En `index.html` busca `https://formspree.io/f/TU_CODIGO` y cambia `TU_CODIGO` por tu código.
3. Crea un segundo formulario para **Libro de Reclamaciones** y reemplaza `TU_CODIGO_RECLAMOS` en `reclamaciones.html`.
4. Sube de nuevo los dos archivos al repositorio (Add file → Upload files).

Mientras no lo configures, el formulario muestra un aviso de «Formulario de demostración» y no envía datos.

Importante (Ley N° 29733): Formspree es un tercero que almacena datos fuera del Perú. La Política de Privacidad ya menciona servidores en Estados Unidos como transferencia internacional; si usas otro proveedor, actualiza la sección 6 de `privacidad.html`.

## 3. Pendientes antes de un uso real

- Reemplazar los **datos ficticios** (RUC, razón social, dirección, teléfono, correos, socios, precios, código del banco de datos).
- **Video**: el reproductor muestra la portada; cuando tengas el video generado con IA, reemplaza el botón por un `<video>` o un iframe de YouTube.
- **Asistente**: clasifica por palabras clave en el navegador (sin IA externa) y deriva a una persona enviando al formulario de contacto.
- Inscribir el banco de datos «Clientes y consultas» ante la Autoridad Nacional de Protección de Datos Personales.
