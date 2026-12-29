import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const url = z.url({ protocol: /^https?$/ });

const productor = z.object({
  nombre: z.string().min(2),
  razonSocial: z.string().nullable(),
  tipo: z.enum(['productor', 'exportador', 'productor-exportador', 'cooperativa', 'gremio']),
  ciudad: z.string().nullable(),
  provincia: z.string().nullable(),
  descripcion: z.string(),
  productos: z.array(z.string()),
  certificaciones: z.array(z.string()),
  email: z.email().nullable(),
  telefono: z.string().nullable(),
  web: url.nullable(),
  fuente: url,
});

const productos = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/productos' }),
  schema: z.object({
    nombre: z.string(),
    nombreCorto: z.string(),
    resumen: z.string(),
    descripcion: z.array(z.string()),
    zona: z.enum(['mar', 'costa', 'sierra', 'amazonia']),
    altitud: z.object({ min: z.number(), max: z.number() }).nullable(),
    provincias: z.array(z.string()),
    variedades: z.array(z.string()),
    formatos: z.array(z.string()),
    temporada: z.string().nullable(),
    partidas: z.array(z.object({ codigo: z.string(), descripcion: z.string() })),
    datos: z.array(z.object({ valor: z.string(), etiqueta: z.string(), fuente: url })),
    requisitosUE: z.array(z.string()),
    productores: z.array(productor),
  }),
});

export const collections = { productos };
