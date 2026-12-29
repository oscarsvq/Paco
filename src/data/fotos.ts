import type { ImageMetadata } from 'astro';
import creditos from '@/data/fotos.json';

const archivos = import.meta.glob<{ default: ImageMetadata }>('/src/assets/fotos/*.jpg', { eager: true });

export interface Foto {
  src: ImageMetadata;
  alt: string;
}

export const foto = (id: string): Foto => {
  const archivo = archivos[`/src/assets/fotos/${id}.jpg`];
  const credito = creditos.find((c) => c.id === id);
  if (!archivo || !credito) throw new Error(`Falta la foto o el crédito de «${id}»`);
  return { src: archivo.default, alt: credito.alt };
};

export { creditos };
