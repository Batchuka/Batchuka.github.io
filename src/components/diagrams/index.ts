/*
 * O índice dos diagramas: o nome com que uma Nota do mapa de habilidades chama cada um, como
 * {{diagrama:plataforma}} (ADR 0004 de Batchuka.carreira). Cada diagrama é um componente próprio,
 * nesta pasta, com o texto em PT e EN. Diagrama novo: um arquivo novo aqui e uma linha neste índice.
 */
import Fiscal from './Fiscal.astro';
import Plataforma from './Plataforma.astro';
import Pytrobot from './Pytrobot.astro';
import Supervisao from './Supervisao.astro';

export const diagramas = {
	fiscal: Fiscal,
	plataforma: Plataforma,
	pytrobot: Pytrobot,
	supervisao: Supervisao,
} as const;

export type NomeDiagrama = keyof typeof diagramas;
