import { getCollection, type CollectionEntry } from 'astro:content';
import { normalizar } from '@/data/texto';

export type Producto = CollectionEntry<'productos'>;
export type Productor = Producto['data']['productores'][number];

/** Orden del catálogo: primero lo que más pesa en la exportación del país. */
const ORDEN = [
  'banano',
  'camaron',
  'cacao',
  'flores',
  'minerales',
  'atun',
  'frutas',
  'cafe',
  'brocoli',
  'palmito',
  'quinua',
  'paja-toquilla',
];

export const obtenerProductos = async (): Promise<Producto[]> => {
  const productos = await getCollection('productos');
  return productos.sort((a, b) => ORDEN.indexOf(a.id) - ORDEN.indexOf(b.id));
};

export interface FichaDirectorio {
  productor: Productor;
  productos: { id: string; nombre: string }[];
}

/** Una empresa que aparece en varios productos sale una sola vez en el directorio general. */
export const obtenerDirectorio = async (): Promise<FichaDirectorio[]> => {
  const fichas = new Map<string, FichaDirectorio>();
  for (const { id, data } of await obtenerProductos()) {
    for (const productor of data.productores) {
      const clave = normalizar(productor.nombre);
      const ficha = fichas.get(clave);
      const producto = { id, nombre: data.nombreCorto };
      if (ficha) ficha.productos.push(producto);
      else fichas.set(clave, { productor, productos: [producto] });
    }
  }
  return [...fichas.values()].sort((a, b) => a.productor.nombre.localeCompare(b.productor.nombre, 'es'));
};

export const TIPOS: Record<Productor['tipo'], string> = {
  productor: 'Productor',
  exportador: 'Exportador',
  'productor-exportador': 'Productor y exportador',
  cooperativa: 'Cooperativa',
  gremio: 'Asociación del sector',
};

