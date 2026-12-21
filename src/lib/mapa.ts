/*
 * O mapa de habilidades a partir de src/data/skills-lightcast.json (Batchuka.carreira,
 * `python -m bancos exportar-portfolio`; nomes e modelo da ADR 0004 de lá). O JSON traz todas as
 * habilidades com nível, inclusive as escondidas (`mapa: false`); aqui se decide o que aparece e se
 * fazem as contas do desenho (subcategorias cobertas, tamanho dos blocos), que dependem disso.
 *
 * Modo "pagina": o mapa como vai ao ar. Modo "completo": também as escondidas, para a edição local
 * poder religá-las.
 */
export type Experiencia = {
	id: number;
	fase: string;
	fase_id: number;
	tipo: string;
	contexto: string;
	descricao: string;
	nivel: number;
	confirmada: boolean;
	inicio: string | null;
	fim: string | null;
	link: string | null;
		secao: string | null;
	feitos: string[];
	evidencias: Evidencia[];
};
export type Habilidade = {
	id: number;
	nome_pt: string;
	nome_en: string | null;
	tipo: string | null;
	link_lightcast: string | null;
	nivel: number;
	peso: number;
	provisorio: boolean;
	mapa: boolean;
	nota: string | null;
		experiencias: Experiencia[];
};
/* Uma evidência é de uma experiência só: a habilidade e a fase vêm dela (ADR 0004 de Batchuka.carreira). */
export type Evidencia = {
	id: number;
	tipo: 'link' | 'imagem' | 'video' | 'repositorio';
	titulo: string;
	url: string;
	nota: string | null;
	data: string | null;
};
export type Sub = { nome: string; nivel: number; peso: number; habilidades: Habilidade[] };
export type Categoria = {
	nome_en: string;
	nome_pt: string;
	nivel: number;
	habilidades: number;
	cobertura: number;
	peso: number;
	subcategorias: Sub[];
};
export type Dados = {
	gerado_em: string;
	fonte: { nome: string; url: string };
	escala: Record<string, string>;
	categorias: { nome_en: string; nome_pt: string; subcategorias: { nome: string; habilidades: Habilidade[] }[] }[];
		fases: { id: number; nome: string; tipo: string }[];
};
export type Modo = 'pagina' | 'completo';

/* O JSON fica fora do git; sem ele o build não quebra, o mapa só não aparece. */
const arquivos = import.meta.glob('../data/skills-lightcast.json', { eager: true, import: 'default' });
export const dadosDoMapa = Object.values(arquivos)[0] as Dados | undefined;

const vazio: Dados = {
	gerado_em: '',
	fonte: { nome: '', url: '' },
	escala: {},
		categorias: [],
	fases: [],
};

/** As categorias com o que aparece no modo, já com as contas e na ordem do desenho. */
export function montar(dados: Dados = vazio, modo: Modo = 'pagina'): Categoria[] {
	const cats: Categoria[] = [];
	for (const c of dados.categorias) {
		const subs: Sub[] = [];
		for (const s of c.subcategorias) {
			const habs = s.habilidades
				.filter((h) => modo === 'completo' || h.mapa)
				.sort((x, y) => y.nivel - x.nivel || x.nome_pt.localeCompare(y.nome_pt));
			if (!habs.length) continue;
			subs.push({
				nome: s.nome,
				habilidades: habs,
				nivel: Math.max(...habs.map((h) => h.nivel)),
				peso: habs.reduce((n, h) => n + h.peso, 0),
			});
		}
		if (!subs.length) continue;
		subs.sort((x, y) => y.nivel - x.nivel || y.habilidades.length - x.habilidades.length || x.nome.localeCompare(y.nome));
		cats.push({
			nome_en: c.nome_en,
			nome_pt: c.nome_pt,
			nivel: Math.max(...subs.map((s) => s.nivel)),
			habilidades: subs.reduce((n, s) => n + s.habilidades.length, 0),
			cobertura: subs.length,
			peso: subs.reduce((n, s) => n + s.peso, 0),
			subcategorias: subs,
		});
	}
	return cats.sort((x, y) => y.habilidades - x.habilidades || x.nome_en.localeCompare(y.nome_en));
}

/** As evidências de uma habilidade: as de todas as experiências dela, cada uma com a sua fase. */
export function evidencias(h: Habilidade): (Evidencia & { fase: string; experiencia_id: number })[] {
	return h.experiencias.flatMap((e) => e.evidencias.map((v) => ({ ...v, fase: e.fase, experiencia_id: e.id })));
}

/** O que falta (só para a edição local): habilidades visíveis no mapa sem nenhuma evidência. */
export function semEvidencia(dados: Dados = vazio): Habilidade[] {
	return dados.categorias
		.flatMap((c) => c.subcategorias.flatMap((s) => s.habilidades))
		.filter((h) => h.mapa && evidencias(h).length === 0)
		.sort((x, y) => y.nivel - x.nivel || x.nome_pt.localeCompare(y.nome_pt));
}

/** O id do vídeo do YouTube num link (youtu.be, watch?v=, embed/, shorts/), ou null. */
export function idYoutube(url: string): string | null {
	const m = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/))([\w-]{11})/.exec(url);
	return m ? m[1] : null;
}

const MESES = {
	pt: ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'],
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
};

/** 'AAAA-MM' como "mar/2025" ('AAAA' fica como está). */
export function mesAno(v: string, lang: 'pt' | 'en'): string {
	return v.length >= 7 ? `${MESES[lang][Number(v.slice(5, 7)) - 1]}/${v.slice(0, 4)}` : v;
}

/** O período de uma experiência: "mar/2025 – jun/2026", "desde mar/2025" ou vazio sem início. */
export function periodo(ini: string | null, fim: string | null, lang: 'pt' | 'en'): string {
	if (!ini) return '';
	if (!fim) return `${lang === 'pt' ? 'desde' : 'since'} ${mesAno(ini, lang)}`;
	return ini === fim ? mesAno(ini, lang) : `${mesAno(ini, lang)} – ${mesAno(fim, lang)}`;
}
