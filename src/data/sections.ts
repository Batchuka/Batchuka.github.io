/*
 * As seções da página, na ordem. A barra lateral e os rótulos das seções ("02 / Experiência") se
 * numeram por esta lista, então o número muda sozinho quando uma seção aparece ou some. O mapa de
 * habilidades e a linha do tempo só existem com os JSONs exportados de Batchuka.carreira (fora do git).
 */
export const temMapa = Object.keys(import.meta.glob('./skills-lightcast.json')).length > 0;
export const temLinha = Object.keys(import.meta.glob('./linha-do-tempo.json')).length > 0;

export type Section =
	| 'skills'
	| 'timeline'
	| 'experience'
	| 'research'
	| 'supervision'
	| 'profile'
	| 'contact';

export const sections: Section[] = [
	...(temMapa ? (['skills'] as const) : []),
	...(temLinha ? (['timeline'] as const) : []),
	'experience',
	'research',
	'supervision',
	'profile',
	'contact',
];

/** Número da seção com dois dígitos ("02"). */
export const sectionNum = (s: Section) => String(sections.indexOf(s) + 1).padStart(2, '0');
