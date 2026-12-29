/** Corte esquemático del Ecuador, de oeste a este: [x en el lienzo, altitud en metros]. */
const COTAS: [number, number][] = [
  [160, 0], [250, 90], [330, 420], [372, 560], [425, 160], [540, 220], [606, 700], [660, 1900], [706, 3300],
  [738, 4700], [770, 6263], [806, 4800], [836, 3500], [866, 2900], [930, 2750], [992, 3050], [1026, 3900],
  [1052, 5000], [1075, 5897], [1102, 4700], [1134, 3300], [1186, 2000], [1240, 1300], [1300, 850], [1360, 480], [1440, 300],
];

export const LIENZO = { ancho: 1440, alto: 460 };
const NIVEL_MAR = 400;
const PX_POR_METRO = 0.055;

export const yDe = (metros: number): number => NIVEL_MAR - metros * PX_POR_METRO;

export const altitudEn = (x: number): number => {
  const i = COTAS.findIndex(([cx]) => cx >= x);
  if (i <= 0) return 0;
  const [x0, m0] = COTAS[i - 1]!;
  const [x1, m1] = COTAS[i]!;
  return m0 + ((m1 - m0) * (x - x0)) / (x1 - x0);
};

export const trazoTierra = `M${COTAS.map(([x, m]) => `${x} ${yDe(m).toFixed(1)}`).join('L')}V${LIENZO.alto}H160Z`;

/** Nieve por encima de los 4.800 m en los dos volcanes que marcan cada cordillera. */
export const nieves = [770, 1075].map((cima) => {
  const corte = 4800;
  const lado = (signo: 1 | -1): number => {
    let x = cima;
    while (altitudEn(x) > corte) x += signo;
    return x;
  };
  const [izq, der] = [lado(-1), lado(1)];
  const y = yDe(corte);
  const ancho = der - izq;
  return `M${cima} ${yDe(altitudEn(cima))}L${der} ${y}L${izq + ancho * 0.72} ${y - 14}L${izq + ancho * 0.5} ${y + 8}L${izq + ancho * 0.28} ${y - 12}L${izq} ${y}Z`;
});

/** Dónde se señala cada producto en el corte y a qué altura del lienzo va su rótulo. */
export const MARCAS: Record<string, { x: number; rotulo: number }> = {
  atun: { x: 76, rotulo: 340 },
  camaron: { x: 178, rotulo: 296 },
  'paja-toquilla': { x: 318, rotulo: 318 },
  banano: { x: 436, rotulo: 344 },
  cacao: { x: 530, rotulo: 296 },
  palmito: { x: 604, rotulo: 246 },
  flores: { x: 872, rotulo: 160 },
  brocoli: { x: 934, rotulo: 200 },
  quinua: { x: 990, rotulo: 150 },
  cafe: { x: 1200, rotulo: 206 },
  minerales: { x: 1262, rotulo: 254 },
  frutas: { x: 1338, rotulo: 302 },
};
