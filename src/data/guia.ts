import guia from '@/content/guia.json';
import { normalizar } from '@/data/texto';

export { guia };

/** Categoría de controles de la guía que corresponde a cada producto. */
export const CATEGORIA: Record<string, string> = {
  banano: 'Fruta y hortaliza fresca',
  frutas: 'Fruta y hortaliza fresca',
  flores: 'Flor cortada',
  camaron: 'Pescado y camarón',
  atun: 'Pescado y camarón',
  cacao: 'Cacao y café',
  cafe: 'Cacao y café',
  brocoli: 'Conservas y congelados',
  palmito: 'Conservas y congelados',
  quinua: 'Conservas y congelados',
  minerales: 'Minerales',
  'paja-toquilla': 'Artesanía',
};

export const anclaDe = (categoria: string): string => normalizar(categoria).replace(/\s+/g, '-');
