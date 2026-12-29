// Comprueba que cada correo y teléfono del directorio sigue publicado en su `fuente`.
// Uso: npm run verificar:contactos. Sale con código 1 si hay contactos que revisar a mano.
import { readdir, readFile, writeFile } from 'node:fs/promises';

const CARPETA = 'src/content/productos';
const INFORME = 'docs/verificacion-contactos.json';
const AGENTE = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

/** Cloudflare oculta los correos en hexadecimal; el primer byte es la clave XOR. */
const descifrar = (hex) => {
  const bytes = hex.match(/../g).map((b) => parseInt(b, 16));
  return String.fromCharCode(...bytes.slice(1).map((b) => b ^ bytes[0]));
};

const descargar = async (url) => {
  const respuesta = await fetch(url, { headers: { 'user-agent': AGENTE, accept: 'text/html,*/*' }, signal: AbortSignal.timeout(25_000) });
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  return (await respuesta.text())
    .replace(/(?:data-cfemail="|email-protection#)([0-9a-f]+)/gi, (_, hex) => ` ${descifrar(hex)} `)
    .replace(/&#x([0-9a-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/%40/g, '@');
};

/** Últimas siete cifras: iguales con o sin prefijo internacional. */
const cola = (telefono) => telefono.replace(/\D/g, '').slice(-7);

const comprobar = async ({ producto, p }) => {
  const fila = { producto, nombre: p.nombre, fuente: p.fuente, email: null, telefono: null, error: null };
  try {
    const html = await descargar(p.fuente);
    if (p.email) fila.email = html.toLowerCase().includes(p.email.toLowerCase());
    if (p.telefono) fila.telefono = html.replace(/[\s().\-–/]|&nbsp;/g, '').includes(cola(p.telefono));
  } catch (error) {
    fila.error = error.cause?.code ?? error.message;
  }
  return fila;
};

const pendientes = [];
for (const fichero of (await readdir(CARPETA)).filter((f) => f.endsWith('.json'))) {
  const { productores } = JSON.parse(await readFile(`${CARPETA}/${fichero}`, 'utf8'));
  pendientes.push(...productores.map((p) => ({ producto: fichero.replace('.json', ''), p })));
}

const filas = [];
while (pendientes.length) filas.push(...(await Promise.all(pendientes.splice(0, 8).map(comprobar))));

const revisar = filas.filter((f) => f.error || f.email === false || f.telefono === false);
await writeFile(INFORME, `${JSON.stringify({ fecha: new Date().toISOString().slice(0, 10), total: filas.length, revisar }, null, 2)}\n`);

console.log(`${filas.length - revisar.length} de ${filas.length} contactos confirmados en su fuente.`);
for (const f of revisar) console.log(`- ${f.producto} / ${f.nombre}: ${f.error ?? `${f.email === false ? 'correo ' : ''}${f.telefono === false ? 'teléfono ' : ''}no encontrado`} (${f.fuente})`);
process.exitCode = revisar.length ? 1 : 0;
