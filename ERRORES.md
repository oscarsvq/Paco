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
- **Solución:** compilar en Vercel con `vercel deploy --prod` o con un push a `main`. `SITE_URL` y `PUBLIC_DEMO` están guardadas en el proyecto de Vercel.
- **Regla aprendida:** no usar `--prebuilt` en este equipo; las variables de compilación van en el proyecto, no en la línea de comandos.
