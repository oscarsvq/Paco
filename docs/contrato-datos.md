# Contrato de datos del directorio

Un fichero JSON (UTF-8, sin comentarios) por producto en `src/content/productos/<slug>.json`.
Todo el texto va en español de España, con tildes, frases cortas y tono informativo. Sin adjetivos de venta.

```json
{
  "nombre": "Banano y plátano",
  "nombreCorto": "Banano",
  "resumen": "Una frase, máximo 140 caracteres: qué es y qué compra el importador.",
  "descripcion": ["Párrafo 1 (300-450 caracteres)", "Párrafo 2 (300-450 caracteres)"],
  "zona": "costa",
  "altitud": { "min": 0, "max": 300 },
  "provincias": ["Los Ríos", "Guayas", "El Oro"],
  "variedades": ["Cavendish", "Baby banana (orito)"],
  "formatos": ["Caja de 18,14 kg", "Contenedor refrigerado"],
  "temporada": "Todo el año",
  "partidas": [{ "codigo": "0803.90", "descripcion": "Bananas frescas, excepto plátanos" }],
  "datos": [{ "valor": "3.500 M$", "etiqueta": "exportados en 2025", "fuente": "https://..." }],
  "requisitosUE": ["Certificado fitosanitario de Agrocalidad", "..."],
  "productores": [
    {
      "nombre": "Nombre comercial",
      "razonSocial": "Razón social o null",
      "tipo": "productor",
      "ciudad": "Machala",
      "provincia": "El Oro",
      "descripcion": "Máximo 220 caracteres, con hechos de su web, redactado con palabras propias.",
      "productos": ["Banano Cavendish", "Orito"],
      "certificaciones": ["GlobalG.A.P."],
      "email": "ventas@ejemplo.com",
      "telefono": "+593 7 000 0000",
      "web": "https://ejemplo.com",
      "fuente": "https://ejemplo.com/contacto"
    }
  ]
}
```

## Valores cerrados
- `zona`: `mar` | `costa` | `sierra` | `amazonia` (la zona principal).
- `tipo`: `productor` | `exportador` | `productor-exportador` | `cooperativa` | `gremio`.
- Campo desconocido: `null` en escalares, `[]` en listas. Nunca una cadena vacía ni un dato supuesto.

## Reglas de veracidad (innegociables)
1. `email` y `telefono` se copian LITERALMENTE de una página abierta y leída. Está prohibido deducir `info@dominio`.
2. `fuente` es la URL exacta donde se ha visto ese correo (o ese teléfono si no hay correo). Se comprobará con un script que descarga `fuente` y busca el correo dentro.
3. Fuente preferente: la web de la propia empresa. Segunda opción: gremio o directorio oficial (PRO ECUADOR, AEBE, ANECACAO, Expoflores, CNA…). No valen los agregadores de datos comerciales (ZoomInfo, Volza, Panjiva, RocketReach, EMIS…).
4. Solo buzones de empresa. Nada de correos ni móviles personales con nombre y apellidos si existe un buzón general; si el único es personal, `email: null`.
5. La empresa debe producir o exportar desde Ecuador y su web debe estar operativa hoy.
6. `certificaciones`: solo las que declare la fuente.
7. `datos`: 2 o 3 cifras, cada una con la URL que la respalda (gremio, Banco Central del Ecuador, ministerio). Si no hay cifra fiable, menos cifras.
8. Entre 6 y 8 entradas en `productores`; al menos 5 con `email`. Puede incluirse el gremio del sector como una más (`tipo: gremio`). Si no se llega, menos entradas y se dice; no se rellena.
