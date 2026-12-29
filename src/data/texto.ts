/** Minúsculas y sin tildes, para que «camaron» encuentre «camarón». Se usa al generar el índice y al buscar. */
export const normalizar = (texto: string): string =>
  texto.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();
