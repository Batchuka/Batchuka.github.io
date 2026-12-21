/*
 * As fotos que o site já publica (public/photos/), achadas pelo endereço. Uma evidência do mapa de
 * habilidades pode apontar para uma delas (url "/photos/<nome>.webp"): o texto alternativo, o
 * recorte e a seta vêm de onde a foto foi descrita, nas coleções experience e education, para não
 * existirem em dois lugares. Entradas em rascunho também contam: a foto continua publicada.
 */
import { getCollection } from 'astro:content';

export interface Foto {
	src: string;
	alt: string;
	caption?: string;
	position?: string;
	poster?: string;
	marker?: { x: number; y: number; label: string };
}

export async function fotoDoSite(src: string, lang: string): Promise<Foto | undefined> {
	const doIdioma = (e: { id: string }) => e.id.startsWith(`${lang}/`);
	const entradas = [
		...(await getCollection('experience', doIdioma)),
		...(await getCollection('education', doIdioma)),
	];
	for (const e of entradas) {
		const f = e.data.photos.find((p) => p.src === src);
		if (f) return f;
	}
	return undefined;
}
