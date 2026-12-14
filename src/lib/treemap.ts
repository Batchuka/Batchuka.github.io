/*
 * Treemap "squarified" (Bruls et al.): divide um retângulo em blocos de área proporcional ao valor, o mais quadrados
 * possível. Roda na construção do site; as coordenadas saem em porcentagem do retângulo (0 a 100), então o resultado
 * se estica com o contêiner. Sem biblioteca.
 */
export interface Bloco<T> {
	item: T;
	x: number;
	y: number;
	w: number;
	h: number;
}

export function treemap<T>(itens: { item: T; valor: number }[], largura = 100, altura = 100): Bloco<T>[] {
	const total = itens.reduce((s, i) => s + i.valor, 0);
	if (total <= 0) return [];
	const area = largura * altura;
	const fila = [...itens]
		.filter((i) => i.valor > 0)
		.sort((a, b) => b.valor - a.valor)
		.map((i) => ({ item: i.item, a: (i.valor / total) * area }));
	const saida: Bloco<T>[] = [];
	let x = 0;
	let y = 0;
	let w = largura;
	let h = altura;
	const pior = (linha: number[], lado: number) => {
		const soma = linha.reduce((s, v) => s + v, 0);
		const max = Math.max(...linha);
		const min = Math.min(...linha);
		return Math.max((lado * lado * max) / (soma * soma), (soma * soma) / (lado * lado * min));
	};
	while (fila.length) {
		const lado = Math.min(w, h);
		const linha: typeof fila = [];
		while (fila.length && (linha.length === 0 || pior([...linha, fila[0]].map((l) => l.a), lado) <= pior(linha.map((l) => l.a), lado))) {
			linha.push(fila.shift()!);
		}
		const soma = linha.reduce((s, l) => s + l.a, 0);
		if (w >= h) {
			const larg = soma / h;
			let yy = y;
			for (const l of linha) {
				const alt = l.a / larg;
				saida.push({ item: l.item, x, y: yy, w: larg, h: alt });
				yy += alt;
			}
			x += larg;
			w -= larg;
		} else {
			const alt = soma / w;
			let xx = x;
			for (const l of linha) {
				const larg = l.a / alt;
				saida.push({ item: l.item, x: xx, y, w: larg, h: alt });
				xx += larg;
			}
			y += alt;
			h -= alt;
		}
	}
	return saida;
}
