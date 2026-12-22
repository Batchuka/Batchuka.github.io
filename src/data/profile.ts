/*
 * Perfil de personalidade: o resumo e um teste por subaba (PI, 16Personalities, Big Five, Mindsight, Gupy).
 * Os números foram lidos dos relatórios; os textos são resumo próprio, não cópia.
 * O guia de relacionamento do PI, que fala de outra pessoa, fica de fora.
 */

/* PI: posição do fator em desvios-padrão (de -3 a +3); pole é o lado que ele puxa. */
type Factor = {
	key: 'A' | 'B' | 'C' | 'D';
	score: number;
	pole: 'left' | 'right' | 'none';
	name: string;
	level: string;
	poles: [string, string];
	text: string;
	care: string;
};

/* 16Personalities: escala entre dois polos; value é a porcentagem no polo de side. */
type Scale = { group: string; poles: [string, string]; value: number; side: 'left' | 'right' };

/* Big Five: percentil do traço e dos seus dois aspectos. */
type Trait = { name: string; value: number; aspects: [string, number][]; text: string };

/*
 * Mindsight: os 16 construtos do teste de perfil com a pontuação do relatório (0 a 100), na ordem
 * do relatório; o componente ordena do maior para o menor. No estilo de trabalho o relatório não
 * dá número, só uma seta sobre a barra: pos é onde a seta está, em % a partir do polo da esquerda.
 */
type Construct = [string, number];
type Axis = { poles: [string, string]; pos: number; text: string };

/*
 * Gupy: a página do resultado não escreve números; a pontuação (0 a 99) foi calculada pelas
 * coordenadas do radar, e o nível é o que a Gupy escreve. Não é percentil: não chamar assim.
 */
type Dim = { name: string; value: number; level: string; text: string };

/*
 * Resumo: o que os testes dizem juntos. Cada evidência cita o resultado de um teste (test é o id
 * da subaba) e leva a ela. Comparar só o sentido: as escalas dos testes são diferentes.
 */
type TestId = 'pi' | 'p16' | 'b5' | 'ms' | 'gp';
type Evidence = { test: TestId; label: string };
type Theme = { name: string; text: string; evidence: Evidence[] };

const href = {
	pi: 'https://www.predictiveindex.com/',
	p16: 'https://www.16personalities.com/br/teste-de-personalidade',
	p16en: 'https://www.16personalities.com/free-personality-test',
	b5: 'https://bigfiveaspects.com/',
	ms: 'https://mindsight.com.br/',
	gp: 'https://www.gupy.io/',
};

export const profile = {
	pt: {
		tab: 'Perfil',
		title: 'O que os testes de personalidade dizem sobre mim?',
		tabsLabel: 'Testes',
		site: 'site do teste ↗',
		strengthsLabel: 'Forte',
		careLabel: 'Atenção',
		rs: {
			short: 'Resumo',
			name: 'Resumo',
			about: 'Fiz estes cinco testes ao longo dos últimos seis anos, em épocas e contextos diferentes: uns por conta própria, outros em processos seletivos. Cada um parte de um modelo e usa uma escala própria, então os números não se comparam direto; o que dá para comparar é o sentido. Abaixo, os traços em que os testes concordam, os pontos em que discordam e o resultado de cada um (clique para abrir o teste).',
			result: {
				label: 'Em comum',
				name: 'Analítico, metódico e calmo sob pressão',
				text: 'Decide a partir dos dados, gosta de estrutura e de coisa bem-feita, fala de forma direta e não se abala fácil. Reservado no convívio, curioso com ideias.',
			},
			themesTitle: 'O que se repete',
			themes: [
				{
					name: 'Analítico',
					text: 'Decide a partir dos dados e pensa antes de agir.',
					evidence: [
						{ test: 'p16', label: 'Analítico 96%' },
						{ test: 'ms', label: 'Reflexão 85' },
						{ test: 'ms', label: 'Capacidade analítica 82' },
						{ test: 'gp', label: 'Decisão racional 74' },
						{ test: 'pi', label: 'Guiado por dados' },
					],
				},
				{
					name: 'Metódico',
					text: 'Gosta de estrutura, de processo e de coisa bem-feita; planeja antes de agir.',
					evidence: [
						{ test: 'b5', label: 'Conscienciosidade 91' },
						{ test: 'p16', label: 'Planejador 97%' },
						{ test: 'pi', label: 'Formalidade +0,9σ' },
					],
				},
				{
					name: 'Calmo sob pressão',
					text: 'Pressão e imprevisto abalam pouco.',
					evidence: [
						{ test: 'gp', label: 'Estabilidade emocional 89' },
						{ test: 'b5', label: 'Volatilidade 10' },
						{ test: 'ms', label: 'Estabilidade emocional 73' },
						{ test: 'p16', label: 'Assertivo 58%' },
					],
				},
				{
					name: 'Direto',
					text: 'Fala o que pensa e prefere resolver o problema a preservar a harmonia.',
					evidence: [
						{ test: 'b5', label: 'Amabilidade 9' },
						{ test: 'gp', label: 'Assertividade 89' },
						{ test: 'ms', label: 'Assertividade 73' },
					],
				},
				{
					name: 'Curioso',
					text: 'Gosta de ideias abstratas, de entender como as coisas funcionam e de aprender.',
					evidence: [
						{ test: 'b5', label: 'Intelecto 91' },
						{ test: 'gp', label: 'Abertura 79' },
						{ test: 'ms', label: 'Pensamento conceitual 73' },
						{ test: 'p16', label: 'Intuitivo 70%' },
					],
				},
				{
					name: 'Reservado',
					text: 'Prefere grupo pequeno e observa antes de falar.',
					evidence: [
						{ test: 'p16', label: 'Introvertido 72%' },
						{ test: 'gp', label: 'Extroversão 29' },
						{ test: 'pi', label: 'Extroversão −0,5σ' },
					],
				},
				{
					name: 'Cauteloso com risco',
					text: 'Prefere o caminho comprovado e quer ver a prova antes de confiar.',
					evidence: [
						{ test: 'ms', label: 'Tomada de riscos 60, a mais baixa' },
						{ test: 'pi', label: 'Padrão Especialista' },
					],
				},
			] as Theme[],
			splitsTitle: 'Onde discordam',
			splits: [
				{
					name: 'Disciplina',
					text: 'Big Five e 16Personalities apontam muita organização e planejamento; a Gupy aponta o contrário.',
					evidence: [
						{ test: 'b5', label: 'Conscienciosidade 91' },
						{ test: 'p16', label: 'Planejador 97%' },
						{ test: 'gp', label: 'Autodisciplina 9' },
					],
				},
				{
					name: 'Iniciativa',
					text: 'O nome coincide, a pergunta não: a Mindsight mede tomar a frente sem esperar orientação; a Gupy, se expor e se envolver no que é do grupo.',
					evidence: [
						{ test: 'ms', label: 'Iniciativa 87' },
						{ test: 'gp', label: 'Iniciativa individual 9' },
					],
				},
				{
					name: 'Extroversão',
					text: 'Os outros testes apontam perfil reservado; no Big Five a extroversão fica acima da média, puxada pela assertividade, não pelo entusiasmo.',
					evidence: [
						{ test: 'b5', label: 'Extroversão 67' },
						{ test: 'b5', label: 'Assertividade 73' },
						{ test: 'b5', label: 'Entusiasmo 56' },
					],
				},
			] as Theme[],
			testsTitle: 'Os testes',
			tests: [
				{ test: 'pi', text: 'quatro impulsos comportamentais, em desvios-padrão em relação à média' },
				{ test: 'p16', text: 'cinco escalas entre dois polos, em %, resumidas num de dezesseis tipos' },
				{ test: 'b5', text: 'cinco traços e dez aspectos, em percentis' },
				{ test: 'ms', text: 'dezesseis construtos de 0 a 100, mais estilo de trabalho, inferência e situacional' },
				{ test: 'gp', text: 'Big Five e sete características, de 0 a 99' },
			] as { test: TestId; text: string }[],
		},
		pi: {
			short: 'PI',
			name: 'Predictive Index',
			href: href.pi,
			about: 'Avaliação comportamental usada por empresas em contratação e gestão de times. A pessoa marca, numa lista de adjetivos, os que a descrevem; o resultado posiciona quatro impulsos (dominância, extroversão, paciência e formalidade) em relação à média da população, em desvios-padrão, e os resume num padrão de referência.',
			result: {
				label: 'Padrão',
				name: 'Especialista',
				text: 'Trabalha com precisão, quer ver a prova antes de confiar e respeita a estrutura em que está.',
			},
			chartLabel:
				'Gráfico dos quatro fatores, de −3 a +3 desvios-padrão: dominância um pouco abaixo da média, extroversão abaixo, paciência no meio e formalidade acima.',
			factors: [
				{
					key: 'A',
					score: -0.3,
					pole: 'left',
					name: 'Dominância',
					level: 'um pouco abaixo da média',
					poles: ['Colaborativo', 'Independente'],
					text: 'Colaborativo e receptivo às decisões do grupo; se importa com o crescimento da equipe.',
					care: 'Pode evitar conversas difíceis ou parecer cauteloso demais.',
				},
				{
					key: 'B',
					score: -0.5,
					pole: 'left',
					name: 'Extroversão',
					level: 'abaixo da média',
					poles: ['Reservado', 'Sociável'],
					text: 'Reservado e analítico, guiado por dados. Reflete antes de falar, antecipa problemas e é criativo para resolvê-los.',
					care: 'Demora a se abrir com quem não conhece; a comunicação pode sair enxuta demais.',
				},
				{
					key: 'C',
					score: 0,
					pole: 'none',
					name: 'Paciência',
					level: 'na média',
					poles: ['Dinâmico', 'Estável'],
					text: 'Equilibra ritmo e estabilidade: dá conta de prazo urgente e de variedade sem perder a calma.',
					care: 'Pode ficar impaciente com atrasos que travam o resultado.',
				},
				{
					key: 'D',
					score: 0.9,
					pole: 'right',
					name: 'Formalidade',
					level: 'acima da média',
					poles: ['Flexível', 'Preciso'],
					text: 'Preciso. Disciplina na execução, gosto por estrutura e por coisa bem-feita, atenção ao detalhe.',
					care: 'Perfeccionista; fica pouco à vontade com ambiguidade.',
				},
			] as Factor[],
			works: {
				title: 'Como trabalho melhor',
				items: [
					'Deixe-me colaborar.',
					'Deixe-me pensar antes de responder.',
					'Dê-me estrutura: papéis e expectativas claros.',
					'Dê-me problemas da minha área para resolver.',
				],
			},
		},
		p16: {
			short: '16Personalities',
			name: '16Personalities',
			href: href.p16,
			about: 'Teste gratuito on-line que parte da tipologia de Myers-Briggs e a combina com traços do Big Five. Mede cinco escalas, cada uma entre dois polos; a porcentagem diz o quanto a pessoa pende para um lado. O resultado é um de dezesseis tipos, na variante assertiva (-A) ou turbulenta (-T).',
			result: {
				label: 'Tipo',
				name: 'Arquiteto (INTJ-A)',
				text: 'Estratégico e independente; quer entender como os sistemas funcionam para melhorá-los, e planeja antes de agir.',
			},
			scales: [
				{ group: 'Energia', poles: ['Extrovertido', 'Introvertido'], value: 72, side: 'right' },
				{ group: 'Mente', poles: ['Intuitivo', 'Realista'], value: 70, side: 'left' },
				{ group: 'Natureza', poles: ['Analítico', 'Emocional'], value: 96, side: 'left' },
				{ group: 'Abordagem', poles: ['Planejador', 'Desbravador'], value: 97, side: 'left' },
				{ group: 'Identidade', poles: ['Assertivo', 'Turbulento'], value: 58, side: 'left' },
			] as Scale[],
			strengths: [
				'Pensamento conceitual: facilidade com ideias abstratas e com planejamento de longo prazo.',
				'Aprimoramento contínuo: procura ineficiências e melhora o processo onde estiver.',
				'Entrega confiável: tarefa crítica sai precisa e bem-feita.',
			],
			cares: [
				'Impaciência com rotina e tarefa repetitiva.',
				'Feedback direto demais, que pode soar duro.',
				'Relutância em delegar o que sabe fazer bem.',
			],
		},
		b5: {
			short: 'Big Five',
			name: 'Big Five Aspects',
			href: href.b5,
			about: 'O Big Five é o modelo de personalidade mais usado na psicologia acadêmica, com cinco traços: abertura, conscienciosidade, extroversão, amabilidade e neuroticismo. A Big Five Aspect Scale, de Colin DeYoung, Lena Quilty e Jordan Peterson, divide cada traço em dois aspectos, mais específicos: a abertura, por exemplo, junta o intelecto (gosto por ideias) e a estética (gosto por arte e beleza). As respostas dos dois aspectos formam o traço, e cada número compara o resultado com o de outras pessoas: 79 quer dizer acima de 79% delas, e 50 é o meio.',
			chartLabel:
				'Percentis dos cinco traços: abertura 79, conscienciosidade 91, extroversão 67, amabilidade 9 e neuroticismo 26.',
			howto: {
				title: 'Como ler',
				key: [
					'o traço: os dois aspectos juntos, comparados com outras pessoas',
					'os aspectos: as duas partes que formam o traço',
					'a mediana, 50: metade das pessoas fica abaixo',
				],
			},
			traits: [
				{
					name: 'Abertura',
					value: 79,
					aspects: [
						['Intelecto', 91],
						['Estética', 47],
					],
					text: 'Curiosidade intelectual alta: gosta de ideias abstratas e de aprender por aprender.',
				},
				{
					name: 'Conscienciosidade',
					value: 91,
					aspects: [
						['Diligência', 90],
						['Ordem', 82],
					],
					text: 'Muito diligente e organizado: termina o que começa e gosta de processo.',
				},
				{
					name: 'Extroversão',
					value: 67,
					aspects: [
						['Entusiasmo', 56],
						['Assertividade', 73],
					],
					text: 'Acima da média, mais pela assertividade do que pelo entusiasmo: fala o que pensa.',
				},
				{
					name: 'Amabilidade',
					value: 9,
					aspects: [
						['Compaixão', 1],
						['Polidez', 50],
					],
					text: 'Bem abaixo da média: direto e cético, prefere resolver o problema a preservar a harmonia.',
				},
				{
					name: 'Neuroticismo',
					value: 26,
					aspects: [
						['Volatilidade', 10],
						['Retraimento', 53],
					],
					text: 'Abaixo da média: pouca volatilidade, não se abala fácil sob pressão.',
				},
			] as Trait[],
		},
		ms: {
			short: 'Mindsight',
			name: 'Mindsight',
			href: href.ms,
			about: 'Avaliação usada por empresas em processos seletivos, em quatro partes: um teste de perfil com dezesseis construtos derivados do Big Five, um de estilo de trabalho (o modelo de valores concorrentes, de Robert Quinn), um de inferência (raciocínio condicional, que mede a motivação diante do risco) e um situacional (julgamento de situações de trabalho, que mede habilidades sociais).',
			result: {
				label: 'Mais alto',
				name: 'Iniciativa, reflexão e análise',
				text: 'Toma a frente sem esperar orientação, examina o próprio trabalho com senso crítico e decide a partir dos dados.',
			},
			profileTitle: 'Teste de perfil',
			chartLabel:
				'Pontuação dos dezesseis construtos, de 0 a 100: o mais alto é iniciativa (87) e o mais baixo, tomada de riscos (60).',
			constructs: [
				['Capacidade analítica', 82.34],
				['Pensamento conceitual', 73.25],
				['Reflexão', 84.62],
				['Pensamento criativo', 75.53],
				['Planejamento e organização', 66.43],
				['Comunicação', 61.88],
				['Consideração pelos outros', 66.43],
				['Influência', 77.8],
				['Sociabilidade', 64.16],
				['Facilitação', 75.53],
				['Flexibilidade', 68.7],
				['Estabilidade emocional', 73.25],
				['Ambição', 82.34],
				['Iniciativa', 86.88],
				['Assertividade', 73.25],
				['Tomada de riscos', 59.62],
			] as Construct[],
			style: {
				title: 'Estilo de trabalho',
				axes: [
					{
						poles: ['Foco interno', 'Foco externo'],
						pos: 37,
						text: 'Pende um pouco para dentro: as pessoas e o alinhamento do time, mais do que a disputa por cliente.',
					},
					{
						poles: ['Estabilidade', 'Flexibilidade'],
						pos: 58,
						text: 'Pende um pouco para a flexibilidade: estrutura mais horizontal e processos menos rígidos.',
					},
				] as Axis[],
			},
			reads: [
				{
					title: 'Inferência',
					text: 'Prefere o caminho seguro e comprovado ao arriscado; a motivação vem de evitar falhas. Rende mais com processos bem estabelecidos e clareza sobre o que se espera.',
				},
				{
					title: 'Situacional',
					text: 'Olha um problema de cada vez e o passa a quem estiver mais preparado para resolvê-lo, mesmo que seja outra pessoa. Dá e recebe opinião com moderação, e pesa em cada caso qual conflito vale enfrentar.',
				},
			],
		},
		gp: {
			short: 'Gupy',
			name: 'Gupy',
			href: href.gp,
			about: 'Teste comportamental da Gupy, plataforma de recrutamento usada por muitas empresas no Brasil. Mede as cinco dimensões do Big Five e sete características que a Gupy considera importantes para o trabalho no futuro. A página do resultado não mostra números: as pontuações, de 0 a 99, foram lidas do gráfico; o nível é o que a Gupy escreve.',
			groups: [
				{
					title: 'Dimensões da personalidade',
					items: [
						{
							name: 'Extroversão',
							value: 29,
							level: 'moderadamente baixo',
							text: 'Prefere trabalhar só ou em grupo pequeno; em reunião, observa antes de falar e, no grupo, foca em executar mais do que em liderar.',
						},
						{
							name: 'Abertura',
							value: 79,
							level: 'alto',
							text: 'Gosta de desafio criativo, questiona o que é tradicional e ganha energia com mudança; rotina e repetição não atraem.',
						},
						{
							name: 'Amabilidade',
							value: 19,
							level: 'baixo',
							text: 'Desconfia mais dos outros e toma a decisão difícil mesmo quando ela pesa na própria imagem.',
						},
						{
							name: 'Autodisciplina',
							value: 9,
							level: 'baixo',
							text: 'Prefere contexto com poucas regras e obrigações: faz mais do que planeja, decide rápido e age.',
						},
						{
							name: 'Estabilidade emocional',
							value: 89,
							level: 'alto',
							text: 'Situação difícil abala pouco: trabalha bem sob pressão e raramente se irrita ou se angustia.',
						},
					] as Dim[],
				},
				{
					title: 'Preparação para o futuro',
					items: [
						{
							name: 'Decisão intuitiva',
							value: 59,
							level: 'moderadamente alto',
							text: 'Valoriza a informação objetiva, mas confia na intuição e não gosta de demorar para decidir diante do novo.',
						},
						{
							name: 'Decisão racional',
							value: 74,
							level: 'moderadamente alto',
							text: 'Na decisão importante, busca informação e pesa prós e contras, mesmo que leve mais tempo.',
						},
						{
							name: 'Facilitação interpessoal',
							value: 34,
							level: 'moderadamente baixo',
							text: 'Tende a resolver os próprios problemas antes de oferecer ajuda; rende mais em equipe com autonomia entre os membros.',
						},
						{
							name: 'Assertividade',
							value: 89,
							level: 'alto',
							text: 'Diz o que pensa, confia no próprio julgamento e se posiciona diante de injustiça.',
						},
						{
							name: 'Iniciativa individual',
							value: 9,
							level: 'baixo',
							text: 'Evita se expor a situação desconfortável e não se envolve no que não lhe diz respeito; a Gupy ressalva que isso não é passividade.',
						},
						{
							name: 'Resiliência',
							value: 59,
							level: 'moderadamente alto',
							text: 'Confia na capacidade de superar obstáculos e se adapta bem ao imprevisto.',
						},
						{
							name: 'Entusiasmo por tecnologia',
							value: 49,
							level: 'moderadamente baixo',
							text: 'Tecnologia precisa ter propósito e ser fácil de usar; adota o que serve à produtividade e ao contato com o time.',
						},
					] as Dim[],
				},
			],
		},
	},
	en: {
		tab: 'Profile',
		title: 'What do personality tests say about me?',
		tabsLabel: 'Tests',
		site: 'test website ↗',
		strengthsLabel: 'Strong',
		careLabel: 'Watch out',
		rs: {
			short: 'Summary',
			name: 'Summary',
			about: 'I took these five tests over the last six years, at different times and in different contexts: some on my own, others in hiring processes. Each starts from its own model and uses its own scale, so the numbers do not compare directly; what compares is the direction. Below, the traits the tests agree on, the points where they disagree and the result of each test (click to open it).',
			result: {
				label: 'In common',
				name: 'Analytical, methodical and calm under pressure',
				text: 'Decides from the data, likes structure and work done right, speaks directly and is not easily shaken. Reserved socially, curious about ideas.',
			},
			themesTitle: 'What repeats',
			themes: [
				{
					name: 'Analytical',
					text: 'Decides from the data and thinks before acting.',
					evidence: [
						{ test: 'p16', label: 'Analytical 96%' },
						{ test: 'ms', label: 'Reflection 85' },
						{ test: 'ms', label: 'Analytical ability 82' },
						{ test: 'gp', label: 'Rational decision-making 74' },
						{ test: 'pi', label: 'Driven by data' },
					],
				},
				{
					name: 'Methodical',
					text: 'Likes structure, process and work done right; plans before acting.',
					evidence: [
						{ test: 'b5', label: 'Conscientiousness 91' },
						{ test: 'p16', label: 'Planner 97%' },
						{ test: 'pi', label: 'Formality +0.9σ' },
					],
				},
				{
					name: 'Calm under pressure',
					text: 'Pressure and the unexpected have little effect.',
					evidence: [
						{ test: 'gp', label: 'Emotional stability 89' },
						{ test: 'b5', label: 'Volatility 10' },
						{ test: 'ms', label: 'Emotional stability 73' },
						{ test: 'p16', label: 'Assertive 58%' },
					],
				},
				{
					name: 'Direct',
					text: 'Says what they think and would rather solve the problem than keep the peace.',
					evidence: [
						{ test: 'b5', label: 'Agreeableness 9' },
						{ test: 'gp', label: 'Assertiveness 89' },
						{ test: 'ms', label: 'Assertiveness 73' },
					],
				},
				{
					name: 'Curious',
					text: 'Enjoys abstract ideas, understanding how things work and learning.',
					evidence: [
						{ test: 'b5', label: 'Intellect 91' },
						{ test: 'gp', label: 'Openness 79' },
						{ test: 'ms', label: 'Conceptual thinking 73' },
						{ test: 'p16', label: 'Intuitive 70%' },
					],
				},
				{
					name: 'Reserved',
					text: 'Prefers small groups and observes before speaking.',
					evidence: [
						{ test: 'p16', label: 'Introverted 72%' },
						{ test: 'gp', label: 'Extraversion 29' },
						{ test: 'pi', label: 'Extraversion −0.5σ' },
					],
				},
				{
					name: 'Wary of risk',
					text: 'Prefers the proven path and wants proof before trusting.',
					evidence: [
						{ test: 'ms', label: 'Risk taking 60, the lowest' },
						{ test: 'pi', label: 'Specialist pattern' },
					],
				},
			] as Theme[],
			splitsTitle: 'Where they disagree',
			splits: [
				{
					name: 'Discipline',
					text: 'Big Five and 16Personalities point to a lot of organization and planning; Gupy points the other way.',
					evidence: [
						{ test: 'b5', label: 'Conscientiousness 91' },
						{ test: 'p16', label: 'Planner 97%' },
						{ test: 'gp', label: 'Self-discipline 9' },
					],
				},
				{
					name: 'Initiative',
					text: 'Same name, different question: Mindsight measures taking the lead without waiting for direction; Gupy, exposing oneself and getting involved in what belongs to the group.',
					evidence: [
						{ test: 'ms', label: 'Initiative 87' },
						{ test: 'gp', label: 'Individual initiative 9' },
					],
				},
				{
					name: 'Extraversion',
					text: 'The other tests point to a reserved profile; in the Big Five, extraversion is above average, driven by assertiveness rather than enthusiasm.',
					evidence: [
						{ test: 'b5', label: 'Extraversion 67' },
						{ test: 'b5', label: 'Assertiveness 73' },
						{ test: 'b5', label: 'Enthusiasm 56' },
					],
				},
			] as Theme[],
			testsTitle: 'The tests',
			tests: [
				{ test: 'pi', text: 'four behavioral drives, in standard deviations from the average' },
				{ test: 'p16', text: 'five scales between two poles, in %, summed up in one of sixteen types' },
				{ test: 'b5', text: 'five traits and ten aspects, in percentiles' },
				{ test: 'ms', text: 'sixteen constructs from 0 to 100, plus work style, inference and situational' },
				{ test: 'gp', text: 'the Big Five and seven traits, from 0 to 99' },
			] as { test: TestId; text: string }[],
		},
		pi: {
			short: 'PI',
			name: 'Predictive Index',
			href: href.pi,
			about: 'A behavioral assessment companies use for hiring and managing teams. The person picks, from a list of adjectives, the ones that describe them; the result places four drives (dominance, extraversion, patience and formality) against the population average, in standard deviations, and sums them up in a reference pattern.',
			result: {
				label: 'Pattern',
				name: 'Specialist',
				text: 'Works with precision, wants proof before trusting and respects the structure around them.',
			},
			chartLabel:
				'Chart of the four factors, from −3 to +3 standard deviations: dominance slightly below average, extraversion below, patience in the middle and formality above.',
			factors: [
				{
					key: 'A',
					score: -0.3,
					pole: 'left',
					name: 'Dominance',
					level: 'slightly below average',
					poles: ['Collaborative', 'Independent'],
					text: 'Collaborative and open to group decisions; cares about the team growing.',
					care: 'May avoid hard conversations or come across as too cautious.',
				},
				{
					key: 'B',
					score: -0.5,
					pole: 'left',
					name: 'Extraversion',
					level: 'below average',
					poles: ['Reserved', 'Sociable'],
					text: 'Reserved and analytical, driven by data. Thinks before speaking, anticipates problems and is creative in solving them.',
					care: 'Takes time to open up to strangers; communication can come out too terse.',
				},
				{
					key: 'C',
					score: 0,
					pole: 'none',
					name: 'Patience',
					level: 'average',
					poles: ['Driving', 'Steady'],
					text: 'Balances pace and stability: handles tight deadlines and variety without losing calm.',
					care: 'May grow impatient with delays that block results.',
				},
				{
					key: 'D',
					score: 0.9,
					pole: 'right',
					name: 'Formality',
					level: 'above average',
					poles: ['Flexible', 'Precise'],
					text: 'Precise. Disciplined execution, a taste for structure and work done right, attention to detail.',
					care: 'Perfectionist; uneasy with ambiguity.',
				},
			] as Factor[],
			works: {
				title: 'How I work best',
				items: [
					'Let me collaborate.',
					'Let me think before I answer.',
					'Give me structure: clear roles and expectations.',
					'Give me problems in my field to solve.',
				],
			},
		},
		p16: {
			short: '16Personalities',
			name: '16Personalities',
			href: href.p16en,
			about: 'A free online test that starts from the Myers-Briggs typology and blends it with Big Five traits. It measures five scales, each between two poles; the percentage says how far the person leans to one side. The result is one of sixteen types, in an assertive (-A) or turbulent (-T) variant.',
			result: {
				label: 'Type',
				name: 'Architect (INTJ-A)',
				text: 'Strategic and independent; wants to understand how systems work in order to improve them, and plans before acting.',
			},
			scales: [
				{ group: 'Energy', poles: ['Extraverted', 'Introverted'], value: 72, side: 'right' },
				{ group: 'Mind', poles: ['Intuitive', 'Observant'], value: 70, side: 'left' },
				{ group: 'Nature', poles: ['Thinking', 'Feeling'], value: 96, side: 'left' },
				{ group: 'Tactics', poles: ['Judging', 'Prospecting'], value: 97, side: 'left' },
				{ group: 'Identity', poles: ['Assertive', 'Turbulent'], value: 58, side: 'left' },
			] as Scale[],
			strengths: [
				'Conceptual thinking: at ease with abstract ideas and long-term planning.',
				'Continuous improvement: looks for inefficiencies and improves the process everywhere.',
				'Reliable delivery: critical work comes out precise and done right.',
			],
			cares: [
				'Impatience with routine and repetitive tasks.',
				'Overly direct feedback that can sound harsh.',
				'Reluctance to delegate work already mastered.',
			],
		},
		b5: {
			short: 'Big Five',
			name: 'Big Five Aspects',
			href: href.b5,
			about: 'The Big Five is the most widely used personality model in academic psychology, with five traits: openness, conscientiousness, extraversion, agreeableness and neuroticism. The Big Five Aspect Scale, by Colin DeYoung, Lena Quilty and Jordan Peterson, splits each trait into two narrower aspects: openness, for example, joins intellect (a taste for ideas) and aesthetics (a taste for art and beauty). The answers on the two aspects make up the trait, and each number compares the result with other people: 79 means above 79% of them, and 50 is the middle.',
			chartLabel:
				'Percentiles of the five traits: openness 79, conscientiousness 91, extraversion 67, agreeableness 9 and neuroticism 26.',
			howto: {
				title: 'How to read',
				key: [
					'the trait: both aspects together, compared with other people',
					'the aspects: the two parts that make up the trait',
					'the median, 50: half of people fall below',
				],
			},
			traits: [
				{
					name: 'Openness',
					value: 79,
					aspects: [
						['Intellect', 91],
						['Aesthetics', 47],
					],
					text: 'High intellectual curiosity: enjoys abstract ideas and learning for its own sake.',
				},
				{
					name: 'Conscientiousness',
					value: 91,
					aspects: [
						['Industriousness', 90],
						['Orderliness', 82],
					],
					text: 'Very industrious and orderly: sees things through and likes process.',
				},
				{
					name: 'Extraversion',
					value: 67,
					aspects: [
						['Enthusiasm', 56],
						['Assertiveness', 73],
					],
					text: 'Above average, driven more by assertiveness than enthusiasm: outspoken.',
				},
				{
					name: 'Agreeableness',
					value: 9,
					aspects: [
						['Compassion', 1],
						['Politeness', 50],
					],
					text: 'Well below average: direct and skeptical, would rather solve the problem than keep the peace.',
				},
				{
					name: 'Neuroticism',
					value: 26,
					aspects: [
						['Volatility', 10],
						['Withdrawal', 53],
					],
					text: 'Below average: low volatility, not easily shaken under pressure.',
				},
			] as Trait[],
		},
		ms: {
			short: 'Mindsight',
			name: 'Mindsight',
			href: href.ms,
			about: 'An assessment companies use in hiring, in four parts: a profile test with sixteen constructs derived from the Big Five, a work style test (Robert Quinn\'s competing values framework), an inference test (conditional reasoning, measuring motivation in the face of risk) and a situational test (judgment of workplace situations, measuring social skills).',
			result: {
				label: 'Highest',
				name: 'Initiative, reflection and analysis',
				text: 'Takes the lead without waiting for direction, looks at the work critically and decides from the data.',
			},
			profileTitle: 'Profile test',
			chartLabel:
				'Scores of the sixteen constructs, from 0 to 100: the highest is initiative (87) and the lowest, risk taking (60).',
			constructs: [
				['Analytical ability', 82.34],
				['Conceptual thinking', 73.25],
				['Reflection', 84.62],
				['Creative thinking', 75.53],
				['Planning and organization', 66.43],
				['Communication', 61.88],
				['Consideration for others', 66.43],
				['Influence', 77.8],
				['Sociability', 64.16],
				['Facilitation', 75.53],
				['Flexibility', 68.7],
				['Emotional stability', 73.25],
				['Ambition', 82.34],
				['Initiative', 86.88],
				['Assertiveness', 73.25],
				['Risk taking', 59.62],
			] as Construct[],
			style: {
				title: 'Work style',
				axes: [
					{
						poles: ['Internal focus', 'External focus'],
						pos: 37,
						text: 'Leans slightly inward: people and team alignment, more than competing for customers.',
					},
					{
						poles: ['Stability', 'Flexibility'],
						pos: 58,
						text: 'Leans slightly toward flexibility: a flatter structure and less rigid processes.',
					},
				] as Axis[],
			},
			reads: [
				{
					title: 'Inference',
					text: 'Prefers the safe, proven path to the risky one; motivation comes from avoiding failure. Does best with well-established processes and a clear sense of what is expected.',
				},
				{
					title: 'Situational',
					text: 'Takes one problem at a time and hands it to whoever is best prepared to solve it, even if that is someone else. Gives and takes feedback in moderation, and weighs in each case which conflict is worth facing.',
				},
			],
		},
		gp: {
			short: 'Gupy',
			name: 'Gupy',
			href: href.gp,
			about: 'The behavioral test of Gupy, a recruiting platform many companies in Brazil use. It measures the five Big Five dimensions and seven traits Gupy considers important for the work of the future. The result page shows no numbers: the scores, from 0 to 99, were read from its chart; the level is the one Gupy writes.',
			groups: [
				{
					title: 'Personality dimensions',
					items: [
						{
							name: 'Extraversion',
							value: 29,
							level: 'moderately low',
							text: 'Prefers working alone or in a small group; in meetings, observes before speaking and, in a group, focuses on doing more than on leading.',
						},
						{
							name: 'Openness',
							value: 79,
							level: 'high',
							text: 'Enjoys creative challenges, questions what is traditional and draws energy from change; routine and repetition do not appeal.',
						},
						{
							name: 'Agreeableness',
							value: 19,
							level: 'low',
							text: 'More wary of others, and makes the hard call even when it costs some goodwill.',
						},
						{
							name: 'Self-discipline',
							value: 9,
							level: 'low',
							text: 'Prefers settings with few rules and obligations: does more than plans, decides fast and acts.',
						},
						{
							name: 'Emotional stability',
							value: 89,
							level: 'high',
							text: 'Hard situations have little effect: works well under pressure and is rarely anxious or irritated.',
						},
					] as Dim[],
				},
				{
					title: 'Preparing for the future',
					items: [
						{
							name: 'Intuitive decision-making',
							value: 59,
							level: 'moderately high',
							text: 'Values objective information but trusts intuition, and dislikes taking long to decide when facing something new.',
						},
						{
							name: 'Rational decision-making',
							value: 74,
							level: 'moderately high',
							text: 'For important decisions, gathers information and weighs pros and cons, even if it takes longer.',
						},
						{
							name: 'Interpersonal facilitation',
							value: 34,
							level: 'moderately low',
							text: 'Tends to solve their own problems before offering help; does best in teams whose members work independently.',
						},
						{
							name: 'Assertiveness',
							value: 89,
							level: 'high',
							text: 'Says what they think, trusts their own judgment and takes a stand against unfairness.',
						},
						{
							name: 'Individual initiative',
							value: 9,
							level: 'low',
							text: 'Avoids uncomfortable exposure and stays out of what is not their direct concern; Gupy notes this does not mean being passive.',
						},
						{
							name: 'Resilience',
							value: 59,
							level: 'moderately high',
							text: 'Trusts the ability to overcome obstacles and adapts well to the unexpected.',
						},
						{
							name: 'Enthusiasm for technology',
							value: 49,
							level: 'moderately low',
							text: 'Technology needs a purpose and has to be easy to use; adopts what serves productivity and contact with the team.',
						},
					] as Dim[],
				},
			],
		},
	},
};
