# str-aida.github.io

Portfolio personal de Aida Sattari, publicado con GitHub Pages en https://str-aida.github.io

Sitio estático: HTML, CSS y JavaScript sin frameworks ni build.

## Estructura

```
index.html        contenido de todas las secciones
css/styles.css    estilos (colores en :root, arriba de todo)
js/main.js        avatar en video, navegación y animaciones de scroll
assets/           avatar.mp4 / avatar.webm / avatar-poster.jpg / foto.jpg
```

## Cambiar el avatar o la foto

Subí a `assets/` archivos con estos nombres exactos y hacé commit:

| Archivo | Qué es |
| --- | --- |
| `avatar.mp4` | video del avatar en loop (obligatorio para que aparezca) |
| `avatar.webm` | opcional, versión más liviana del mismo video |
| `avatar-poster.jpg` | primer cuadro del video, se ve mientras carga |
| `foto.jpg` | foto real para "Sobre mí", vertical 4:5 |

Si un archivo no existe, el sitio muestra la ilustración del escritorio (hero) o la inicial (foto).

## Correrlo localmente

```
python -m http.server 8000
```

y abrir http://localhost:8000
