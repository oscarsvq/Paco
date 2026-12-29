# Cámara de Comercio, Consulado del Ecuador

Web con los productos ecuatorianos de exportación. Cada producto tiene su página con los productores y exportadores, y su correo, teléfono y web.

Es una propuesta: no es una web oficial del Consulado. El aviso se quita poniendo `aviso: null` en `src/data/site.ts`.

## Uso

```powershell
npm install
npm run dev                  # http://localhost:4321
npm run build                # comprueba tipos y genera dist/
npm run verificar:contactos  # revisa que correos y teléfonos siguen publicados en su fuente
```

Requiere Node 22.22 o superior.

## Dónde se cambia cada cosa

| Qué | Dónde |
|---|---|
| Productos, productores y contactos | `src/content/productos/<producto>.json` (campos en `docs/contrato-datos.md`) |
| Pasos de importación, organismos y consulados | `src/content/guia.json` |
| Fotos y sus créditos | `src/assets/fotos/` y `src/data/fotos.json` |
| Menú, aviso, fecha de comprobación y buzón de altas | `src/data/site.ts` |
| Colores y tipografía | `src/styles/global.css` |

## Publicar

Cada push a `main` publica la web en los proyectos de Vercel conectados al repositorio. El dominio se toma de Vercel; en otro alojamiento, compilar con `SITE_URL=https://dominio`.

Mientras sea una propuesta, no aparece en buscadores. Al publicar la definitiva: poner `aviso: null` y retirar `X-Robots-Tag` de `vercel.json`.

`index.html` y `quienes-somos.html`, en la raíz, son la primera versión de la propuesta. La web actual no los usa.
