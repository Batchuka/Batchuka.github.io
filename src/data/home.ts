/*
 * Texto da página inicial, nos dois idiomas. Cada chave de primeiro nível é uma seção.
 */
const lab = 'https://github.com/Green-Cinnamon-Labs';

export const home = {
	pt: {
		hero: {
			title: 'Desenvolvo sistemas de automação, backends orientados a eventos e supervisão de processos industriais.',
			lead: 'Gosto de entender por que as coisas são como são. Meu primeiro impulso não é o atalho: vou a fundo, abstraio o problema e só então chego a uma solução simples e concisa, que não precise ser resolvida de novo, quase sempre com uma ideia emprestada de outra área. Tenho uma veia forte para padronizar e automatizar, e me dou bem com refatoração, design e arquitetura de produto. Mas sei a urgência das coisas, e sei ser pragmático quando precisa.',
			card: {
				kicker: 'Green Cinnamon Labs',
				title: 'Meu laboratório para problemas que dão trabalho.',
				text: 'Uma iniciativa de projetos ambiciosos. O primeiro: uma planta química supervisionada por Kubernetes.',
				href: lab,
			},
			secondary: { text: 'contato ↓', href: '#contact' },
		},
		stats: {
			/* Duas colunas de cards: à esquerda os números (o que eu fiz), à direita o perfil. Item com
			 * "section" perde o link enquanto a seção estiver oculta (src/data/sections.ts). */
			columns: [
				[
					{ value: '+5 anos', text: 'de experiência, sendo engenheiro de software na WM Trading' },
					{
						value: '+4.500 h/ano',
						text: 'de trabalho manual eliminadas em logística, jurídico e compliance',
						link: 'Automações',
						href: '#wm-trading-1',
						section: 'experience',
					},
					{
						value: '+200',
						text: 'clientes atendidos na WM, entre eles BYD e Vibra',
						link: 'Classificação Fiscal',
						href: '#wm-trading-2',
						section: 'experience',
					},
					{
						value: '+10',
						text: 'projetos sob minha responsabilidade na WM, de robôs de RPA a microsserviços e barramento de eventos',
						link: 'Experiência',
						href: '#wm-trading',
						section: 'experience',
					},
					{ value: '7', text: 'desenvolvedores liderados como líder técnico da squad da WM' },
				],
				[
					{
						value: 'Multidisciplinar',
						text: 'habilidades em 9 das categorias da Lightcast, de TI e engenharia a IA e ciência',
						link: 'Habilidades',
						href: '#skills',
					},
					{
						value: 'Arquiteto',
						text: 'meu tipo no 16Personalities (INTJ-A): planejador e analítico',
						link: 'Perfil',
						href: '#profile-p16',
					},
					{
						value: 'Especialista',
						text: 'meu padrão no Predictive Index: preciso, quer ver a prova antes de confiar',
						link: 'Perfil',
						href: '#profile-pi',
					},
					{
						value: 'Metódico',
						text: 'conscienciosidade, meu traço mais alto no Big Five (91)',
						link: 'Perfil',
						href: '#profile-b5',
					},
					{
						value: 'Pesquisador',
						text: 'artigo submetido ao IEEE ICIT 2027, duas iniciações científicas e TCC aprovado com louvor',
						link: 'Formação',
						href: '#research',
						section: 'research',
					},
				],
			],
		},
		experience: {
			eyebrow: 'Experiência',
			title: 'Uma boa abstração significa ignorar o detalhe certo no momento certo.',
			cite: 'Mary Shaw',
		},
		research: {
			eyebrow: 'Formação',
			title: 'O cientista estuda o que existe; o engenheiro cria o que nunca existiu.',
			cite: 'Theodore von Kármán',
			events: 'Eventos',
			byproducts: 'Feito durante o curso',
			play: 'Assistir',
		},
		contact: {
			eyebrow: 'Contato',
			title: 'Tem um problema difícil? Vamos conversar.',
			labels: {
				email: 'E-mail',
				linkedin: 'LinkedIn',
				github: 'GitHub',
				lab: 'Laboratório',
				lattes: 'Lattes',
			},
		},
	},
	en: {
		hero: {
			title: 'I build automation systems, event-driven backends and industrial process supervision.',
			lead: 'I like to understand why things are the way they are. My first instinct is not the shortcut: I go deep, abstract the problem and only then reach a simple, concise solution that never needs solving again, usually with an idea borrowed from another field. I have a strong streak for standardizing and automating, and I do well at refactoring, design and product architecture. But I know when things are urgent, and I can be pragmatic when it counts.',
			card: {
				kicker: 'Green Cinnamon Labs',
				title: 'My lab for problems that take work.',
				text: 'An initiative for ambitious projects. The first one: a chemical plant supervised by Kubernetes.',
				href: lab,
			},
			secondary: { text: 'contact ↓', href: '#contact' },
		},
		stats: {
			/* Duas colunas de cards: à esquerda os números (o que eu fiz), à direita o perfil. Item com
			 * "section" perde o link enquanto a seção estiver oculta (src/data/sections.ts). */
			columns: [
				[
					{ value: '5+ years', text: 'of experience, as a software engineer at WM Trading' },
					{
						value: '4,500+ h/year',
						text: 'of manual work removed in logistics, legal and compliance',
						link: 'Automations',
						href: '#wm-trading-1',
						section: 'experience',
					},
					{
						value: '200+',
						text: 'clients served at WM, BYD and Vibra among them',
						link: 'Tax Classification',
						href: '#wm-trading-2',
						section: 'experience',
					},
					{
						value: '10+',
						text: 'projects I was responsible for at WM, from RPA bots to microservices and an event bus',
						link: 'Experience',
						href: '#wm-trading',
						section: 'experience',
					},
					{ value: '7', text: 'developers led as the tech lead of the WM squad' },
				],
				[
					{
						value: 'Multidisciplinary',
						text: 'skills in 9 Lightcast categories, from IT and engineering to AI and science',
						link: 'Skills',
						href: '#skills',
					},
					{
						value: 'Architect',
						text: 'my 16Personalities type (INTJ-A): a planner and an analyst',
						link: 'Profile',
						href: '#profile-p16',
					},
					{
						value: 'Specialist',
						text: 'my Predictive Index pattern: precise, wants proof before trusting',
						link: 'Profile',
						href: '#profile-pi',
					},
					{
						value: 'Methodical',
						text: 'conscientiousness, my highest Big Five trait (91)',
						link: 'Profile',
						href: '#profile-b5',
					},
					{
						value: 'Researcher',
						text: 'a paper submitted to IEEE ICIT 2027, two undergraduate research projects and a thesis passed with honors',
						link: 'Education',
						href: '#research',
						section: 'research',
					},
				],
			],
		},
		experience: {
			eyebrow: 'Experience',
			title: 'Good abstraction is ignoring the right detail at the right times.',
			cite: 'Mary Shaw',
		},
		research: {
			eyebrow: 'Education',
			title: 'A scientist studies what is, whereas an engineer creates what never was.',
			cite: 'Theodore von Kármán',
			events: 'Events',
			byproducts: 'Built during the degree',
			play: 'Watch',
		},
		contact: {
			eyebrow: 'Contact',
			title: 'Got a hard problem? Let’s talk.',
			labels: {
				email: 'Email',
				linkedin: 'LinkedIn',
				github: 'GitHub',
				lab: 'Lab',
				lattes: 'Lattes',
			},
		},
	},
};
