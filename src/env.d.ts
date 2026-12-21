/*
 * O módulo virtual do plugin dev/bancos-local.mjs: o modo do mapa de habilidades na edição local
 * (no build é sempre 'pagina').
 */
declare module 'virtual:bancos-local' {
	export const modo: 'pagina' | 'completo';
}
