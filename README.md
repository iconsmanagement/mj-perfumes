# MJ Perfumes

Tienda en línea de perfumes árabes con pedidos por WhatsApp.
En línea: https://mj-perfumes.netlify.app

Es HTML, CSS y JavaScript, sin base de datos ni dependencias que instalar. Las animaciones usan GSAP y WebGL.

## Qué cambiar y dónde

| Quiero cambiar… | Archivo |
|---|---|
| WhatsApp, costo de envío, envío gratis y los 3 destacados | `productos.js` |
| Precios, tamaños y perfumes del catálogo | `catalogo.js` |
| Descripciones y parecidos (dupes) | `textos.js` |
| Títulos y textos de la página | `index.html` |
| Colores y diseño | `estilos.css` |
| Fotos | `img/` (destacados: `img/frasco-*.webp`; catálogo: `img/p/`) |
| Videos de la portada | `video/` (AV1 y H.264; los `-m` son el recorte para celular) y `img/portada-*.webp` |
| Fondos del recomendador | `img/fondo-*.webp` |
| Vistas previas al compartir | `compartir/` |

`app.js` maneja el catálogo, la bolsa y el pedido; `escena.js`, la portada animada; `viaje.js`, la entrada por los arcos.
`paginas.css` solo se usa en la versión pública.

## Ver la tienda en tu computador

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000

## Publicar cambios

Netlify está enlazado con este repositorio: cada cambio que llega a la rama `main` se publica solo.
Cada publicación gasta créditos del plan de Netlify, así que conviene juntar varios cambios en uno.

## Armar la versión pública

Necesitas Node.js. Este comando crea `sitio/` con una página por perfume, marca y categoría:

```bash
node construir.js https://mj-perfumes.netlify.app
```

Si cambias de dominio, usa la dirección nueva en el comando y en `netlify.toml`.

## Fotos y marcas

Las fotos de los perfumes y los nombres de las marcas pertenecen a sus dueños.
