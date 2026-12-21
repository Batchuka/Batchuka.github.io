/*
 * Texto da página inicial, nos dois idiomas. Cada chave de primeiro nível é uma seção.
 */
const lab = 'https://github.com/Green-Cinnamon-Labs';

export const home = {
	pt: {
		hero: {
			lead: [
				'Eu sou um Engenheiro de Controle e Automação por formação e tenho mais de 5 anos de experiência como Engenheiro de Software. Liderei desenvolvedores, fui responsável por elicitar, arquitetar, coordenar e implementar vários projetos até a produção — além de conduzir a sustentação e a evolução dos produtos.',
				'Eu ajudei a atender mais de 200 clientes dos clientes da WM Trading com minhas automações, diretamente. Reduzi mais de 4.500 horas de trabalho manual por ano. Ajudei a empresa a consolidar uma startup chamada Simple Hubi, onde implementei PoCs de agentes com IA ainda em 2024, quando a coisa era incipiente.',
				'Sempre fui naturalmente alçado à posição de líder porque sou perspicaz, porque tenho visão; e sou assim porque sempre vou fundo nas coisas que preciso entender. Eu tenho a necessidade de entender por que as coisas são do jeito que são e de propor uma maneira melhor.',
				'Tenho uma veia de metodologia científica muito forte. Tive a oportunidade de participar de duas iniciações científicas ao longo da minha formação e estou almejando mais: estou buscando mestrado e escrevo e submeto artigos em congressos, como o IEEE ICIT 2027 (International Conference on Industrial Technology), em Florianópolis.',
			],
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
						text: 'habilidades em múltiplas categorias da Lightcast, de TI e engenharia a IA e ciência. Confira no mapa:',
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
			lead: [
				'I am a Control and Automation Engineer by training, with more than 5 years of experience as a Software Engineer. I have led developers and been responsible for eliciting, architecting, coordinating and implementing several projects all the way to production, as well as running the support and evolution of the products.',
				'With my automations, I directly helped serve more than 200 customers of WM Trading’s clients. I cut more than 4,500 hours of manual work a year. I helped the company consolidate a startup called Simple Hubi, where I built AI agent PoCs back in 2024, when the field was still in its infancy.',
				'I have always been naturally raised to leadership because I am perceptive, because I have vision; and I am like that because I always go deep into the things I need to understand. I need to understand why things are the way they are, and to propose a better way.',
				'I have a strong streak for scientific method. I took part in two undergraduate research projects during my degree and I want more: I am pursuing a master’s degree, and I write and submit papers to conferences, such as IEEE ICIT 2027 (International Conference on Industrial Technology) in Florianópolis.',
			],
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
						text: 'skills across multiple Lightcast categories, from IT and engineering to AI and science. See the map:',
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
