import { defineConfig } from 'astro/config';
import bancosLocal from './dev/bancos-local.mjs';

/*
 * Site de usuário do GitHub Pages: servido na raiz, sem `base`.
 * PT é o idioma padrão (sem prefixo); EN vive em /en/.
 * O plugin bancosLocal só roda no `npm run dev`: liga o site local ao banco de habilidades.
 */
export default defineConfig({
	site: 'https://batchuka.github.io',
	vite: { plugins: [bancosLocal()] },
	i18n: {
		defaultLocale: 'pt',
		locales: ['pt', 'en'],
		routing: {
			prefixDefaultLocale: false,
		},
	},
});
