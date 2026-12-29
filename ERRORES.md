# ERRORES.md

Errores resueltos en este proyecto. Consultar antes de tocar los datos o la guía de importación.

## 2026-12-29: La guía de importación citaba la prueba de origen y el documento de frontera equivocados

- **Contexto:** `src/content/guia.json`, primera redacción.
- **Error:** pedía el registro REX como prueba de origen, asignaba CHED-A al pescado y trataba el certificado fitosanitario como obligatorio para toda la fruta.
- **Causa raíz:** se generalizaron requisitos de otros acuerdos y se citaron fuentes que no se habían leído para esa afirmación concreta.
- **Solución:** contraste con Access2Markets y la Comisión Europea. Prueba de origen: EUR.1 o declaración del exportador (por encima de 6.000 euros, solo exportador autorizado). Pescado: CHED-P. Banano y piña: exentos de certificado fitosanitario.
- **Regla aprendida:** cada requisito normativo se comprueba en la página oficial que lo enuncia, no solo se le adjunta un enlace oficial.

## 2026-12-29: `verificar:contactos` marca como ausentes correos que sí están publicados

- **Contexto:** `scripts/verificar-contactos.mjs`.
- **Error:** unas 15 empresas salen «a revisar» aunque su web muestra el contacto.
- **Causa raíz:** webs que pintan el contacto con JavaScript, bloquean peticiones automáticas o tienen el certificado caducado.
- **Solución:** abrir en el navegador las que lista el script. El 29/12/2026 se revisaron todas y se retiró una empresa cuyo dominio no respondía.
- **Regla aprendida:** la salida del script es una lista de revisión, no de borrado.

## 2026-12-29: `vercel build` falla en Windows al crear enlaces simbólicos

- **Contexto:** despliegue con Vercel CLI 65.15.0 desde Windows.
- **Error:** `EPERM: operation not permitted, symlink ... @emnapi\core`.
- **Causa raíz:** la CLI crea enlaces simbólicos en su caché y Windows no lo permite sin privilegios.
- **Solución:** compilar en Vercel con `vercel deploy --prod` o con un push a `main`.
- **Regla aprendida:** no usar `--prebuilt` en este equipo.

## 2026-12-29: Un proyecto de Vercel ya conectado al repositorio publicó la web con URLs de `localhost`

- **Contexto:** `Paco` ya estaba conectado al proyecto `paco` (`camaradecomerciodeecuador.vercel.app`) y cada push lo actualiza.
- **Error:** canonical y Open Graph apuntaban a `http://localhost:4321`.
- **Causa raíz:** el dominio dependía de `SITE_URL`, que solo existía en el otro proyecto, y no se comprobó qué despliegues tenía el repositorio antes de subir.
- **Solución:** `astro.config.mjs` usa `VERCEL_PROJECT_PRODUCTION_URL` y el noindex depende de `site.aviso`.
- **Regla aprendida:** antes de subir a `main`, mirar los estados del último commit en GitHub: dicen qué proyectos publica ese push.
