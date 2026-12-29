export const site = {
  nombre: 'Cámara de Comercio del Consulado del Ecuador',
  descripcion:
    'Directorio de productos ecuatorianos de exportación con los contactos de sus productores y exportadores.',
  /** Fecha de la última pasada de `npm run verificar:contactos`. */
  comprobado: '29/12/2026',
  /** Buzón propio para altas y correcciones. Mientras sea null, la web no ofrece ese contacto. */
  correoDirectorio: null as string | null,
  /** Aviso visible mientras el Consulado no respalde la web. Poner null cuando sea oficial. */
  aviso:
    'Esta web es una propuesta independiente para un futuro espacio comercial consular. No es una web oficial del Consulado del Ecuador, no representa a ninguna institución y no certifica a los proveedores.' as string | null,
};

export const nav = [
  { href: '/productos', label: 'Productos' },
  { href: '/productores', label: 'Productores' },
  { href: '/como-importar', label: 'Cómo importar' },
  { href: '/quienes-somos', label: 'Quiénes somos' },
  { href: '/contacto', label: 'Contacto' },
];
