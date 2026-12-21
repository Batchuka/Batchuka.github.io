/*
 * Dados de identidade usados na barra lateral, na abertura e no contato. O cargo aparece só na
 * abertura (2026-12-20: o usuário o quer num lugar só).
 * Link vazio ('') não aparece no site.
 */
export const site = {
	name: 'Matheus Corteletti',
	fullName: 'Matheus Corteletti Delfino',
	initial: 'M',
	/* Mês e ano de nascimento ('AAAA-MM'): a idade na Apresentação é calculada a cada build. Vazio = sem idade. */
	birth: '1997-11',
	role: {
		pt: 'Engenheiro de Controle e Automação',
		en: 'Control and Automation Engineer',
	},
	place: {
		pt: 'Vitória, ES · UTC−3',
		en: 'Vitória, Brazil · UTC−3',
	},
	/* Cidadania italiana: pode morar e trabalhar na União Europeia sem visto. */
	citizenship: {
		pt: 'Cidadão italiano · pode residir na UE',
		en: 'Italian citizen · free to live and work in the EU',
	},
	links: {
		email: 'matheus.corteletti.del@gmail.com',
		linkedin: 'https://www.linkedin.com/in/matheus-corteletti',
		github: 'https://github.com/Batchuka',
		lab: 'https://github.com/Green-Cinnamon-Labs',
		lattes: 'https://lattes.cnpq.br/6488888504638365',
	},
};
