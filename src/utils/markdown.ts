/*
 * O Markdown das Notas do mapa de habilidades, que vêm do perfil.db (ADR 0004 de Batchuka.carreira).
 * Um subconjunto pequeno, sem biblioteca: parágrafos, listas com "- ", títulos com "#", **negrito**,
 * *itálico*, `código` e [link](https://...). Todo o resto é escapado. A marcação {{diagrama:nome}}
 * separa a Nota em pedaços: texto e diagramas, que o componente Nota troca pelo diagrama do índice.
 */
const escape = (s: string) =>
	s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function emLinha(texto: string): string {
	return escape(texto)
		.replace(/`([^`]+)`/g, '<code>$1</code>')
		.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
		.replace(/\*([^*]+)\*/g, '<em>$1</em>')
		.replace(
			/\[([^\]]+)\]\((https?:\/\/[^)\s]+|#[^)\s]+)\)/g,
			(_, rotulo: string, href: string) =>
				`<a href="${href}"${href.startsWith('#') ? '' : ' rel="noopener"'}>${rotulo}</a>`,
		);
}

/** Markdown (o subconjunto acima) para HTML pronto para set:html. */
export function markdown(texto: string): string {
	const blocos = texto.replace(/\r\n/g, '\n').trim().split(/\n\s*\n/);
	return blocos
		.map((bloco) => {
			const linhas = bloco.split('\n');
			if (linhas.every((l) => /^\s*[-*] /.test(l))) {
				return `<ul>${linhas.map((l) => `<li>${emLinha(l.replace(/^\s*[-*] /, ''))}</li>`).join('')}</ul>`;
			}
			const titulo = /^(#{1,3}) (.*)$/.exec(linhas[0]);
			if (titulo && linhas.length === 1) return `<p class="nt">${emLinha(titulo[2])}</p>`;
			return `<p>${linhas.map(emLinha).join('<br>')}</p>`;
		})
		.join('');
}

export type Pedaco = { tipo: 'texto'; html: string } | { tipo: 'diagrama'; nome: string };

/** Separa a Nota em texto e diagramas, na ordem em que aparecem. */
export function pedacos(texto: string): Pedaco[] {
	const saida: Pedaco[] = [];
	const marca = /\{\{\s*diagrama:\s*([a-z0-9-]+)\s*\}\}/g;
	let inicio = 0;
	for (const m of texto.matchAll(marca)) {
		const antes = texto.slice(inicio, m.index).trim();
		if (antes) saida.push({ tipo: 'texto', html: markdown(antes) });
		saida.push({ tipo: 'diagrama', nome: m[1] });
		inicio = (m.index ?? 0) + m[0].length;
	}
	const resto = texto.slice(inicio).trim();
	if (resto) saida.push({ tipo: 'texto', html: markdown(resto) });
	return saida;
}
