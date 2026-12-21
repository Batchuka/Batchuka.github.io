/*
 * O site local lendo e editando o banco de habilidades (ADR 0004 de Batchuka.carreira). Vigia,
 * endpoints e modo Completo só existem no `npm run dev` (`configureServer`); o build só vê o módulo
 * virtual, com o modo Página, e o GitHub Pages não tem nada disto.
 *
 * 1. Vigia: quando o perfil.db ou o taxonomy.db muda (pela tela, pelo MCP ou por SQL), roda os dois
 *    `python -m bancos exportar-*` e recarrega a página. Também exporta ao subir.
 * 2. Endpoint POST /__bancos/editar: recebe uma operação em JSON da tela (skills/Edicao.astro) e a
 *    passa a `python -m bancos editar`, que valida e grava. As regras ficam no Python.
 * 3. O modo do mapa (Página ou Completo), no módulo virtual `virtual:bancos-local`, que POST
 *    /__bancos/modo troca. Fica aqui porque o Astro tira o ?parâmetro das páginas estáticas no dev. O
 *    módulo existe também no build, sempre com o modo Página.
 *
 * O repositório dos bancos é ../Batchuka.carreira (ou BANCOS_REPO); o Python, `python` (ou PYTHON).
 */
import { spawn } from 'node:child_process';
import { existsSync, statSync, watch } from 'node:fs';
import path from 'node:path';

const BANCOS = ['perfil.db', 'taxonomy.db'];
const VIRTUAL = 'virtual:bancos-local';

export default function bancosLocal() {
	let modo = 'pagina';
	return {
		name: 'bancos-local',
		resolveId(id) {
			return id === VIRTUAL ? `\0${VIRTUAL}` : undefined;
		},
		load(id) {
			return id === `\0${VIRTUAL}` ? `export const modo = ${JSON.stringify(modo)};` : undefined;
		},
		configureServer(server) {
			const log = server.config.logger;
			const repo = process.env.BANCOS_REPO ?? path.resolve(server.config.root, '../Batchuka.carreira');
			const pasta = path.join(repo, 'bancos');
			if (!existsSync(path.join(pasta, 'perfil.db'))) {
				log.warn(`[bancos] ${pasta} não tem o perfil.db: o mapa fica com o JSON que já existe, sem edição.`);
				return;
			}
			const python = process.env.PYTHON ?? 'python';

			/* Roda `python -m bancos ...` no repositório dos bancos e devolve a saída. */
			const rodar = (args, entrada) =>
				new Promise((resolve) => {
					const p = spawn(python, ['-m', 'bancos', ...args], {
						cwd: repo,
						env: { ...process.env, PYTHONUTF8: '1', PYTHONIOENCODING: 'utf-8' },
					});
					let out = '';
					let err = '';
					p.stdout.on('data', (c) => (out += c));
					p.stderr.on('data', (c) => (err += c));
					p.on('error', (e) => resolve({ code: -1, out, err: String(e) }));
					p.on('close', (code) => resolve({ code, out, err }));
					p.stdin.end(entrada ?? '');
				});

			/* A hora da última mudança de cada banco: o vigia só reage quando ela anda (abrir não conta). */
			const marcas = () => BANCOS.map((b) => statSync(path.join(pasta, b), { throwIfNoEntry: false })?.mtimeMs ?? 0).join();
			let visto = marcas();
			let fila = Promise.resolve();
			const exportar = (motivo) =>
				(fila = fila.then(async () => {
					for (const args of [['exportar-linha-do-tempo'], ['exportar-portfolio', '--incluir-propostas']]) {
						const r = await rodar(args);
						if (r.code !== 0) log.error(`[bancos] ${args[0]} falhou: ${r.err.trim()}`);
					}
					visto = marcas();
					log.info(`[bancos] JSON exportado (${motivo}).`, { timestamp: true });
					server.ws.send({ type: 'full-reload' });
				}));

			exportar('ao subir');
			let espera;
			const vigia = watch(pasta, (_, nome) => {
				if (!nome || !BANCOS.includes(String(nome))) return;
				clearTimeout(espera);
				espera = setTimeout(() => {
					if (marcas() !== visto) exportar('o banco mudou');
				}, 500);
			});
			server.httpServer?.on('close', () => vigia.close());

			server.middlewares.use('/__bancos/modo', (req, res) => {
				let corpo = '';
				req.on('data', (c) => (corpo += c));
				req.on('end', () => {
					const pedido = JSON.parse(corpo || '{}').modo;
					modo = pedido === 'completo' ? 'completo' : 'pagina';
					for (const amb of Object.values(server.environments ?? {})) {
						const m = amb.moduleGraph?.getModuleById(`\0${VIRTUAL}`);
						if (m) amb.moduleGraph.invalidateModule(m);
					}
					res.setHeader('content-type', 'application/json; charset=utf-8');
					res.end(JSON.stringify({ ok: true, modo }));
					server.ws.send({ type: 'full-reload' });
				});
			});

			server.middlewares.use('/__bancos/editar', (req, res) => {
				if (req.method !== 'POST') {
					res.statusCode = 405;
					res.end();
					return;
				}
				let corpo = '';
				req.on('data', (c) => (corpo += c));
				req.on('end', async () => {
					const r = await rodar(['editar'], corpo);
					res.setHeader('content-type', 'application/json; charset=utf-8');
					if (r.code === 0) {
						res.end(JSON.stringify({ ok: true, resultado: JSON.parse(r.out || '{}') }));
						exportar('edição pela tela');
					} else {
						res.end(JSON.stringify({ ok: false, erro: r.err.replace(/^Erro: /, '').trim() || 'falhou' }));
					}
				});
			});
		},
	};
}
