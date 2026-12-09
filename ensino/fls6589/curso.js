"use strict";

const courseParts = [
  { id: "fundamentos", number: "I", title: "Fundamentos", first: 1, last: 6 },
  { id: "domestica", number: "II", title: "Política doméstica", first: 7, last: 10 },
  { id: "internacional", number: "III", title: "Política internacional", first: 11, last: 13 }
];

const courseReferences = {
  tadelis: ["Tadelis (2013)", "Game Theory: An Introduction", "https://faculty.haas.berkeley.edu/stadelis/gametheory1.htm"],
  mccarty: ["McCarty e Meirowitz (2007)", "Political Game Theory", "https://www.cambridge.org/core/books/abs/political-game-theory/introduction/76ADFEA0B202DA0AEB7DFD98DB5B3468"],
  galdino: ["Galdino (2025)", "Introdução à Teoria dos Jogos para Ciências Sociais", "https://mgaldino.github.io/Teoria-dos-Jogos/"],
  osborne: ["Osborne (2025)", "Models in Political Economy", "https://doi.org/10.11647/OBP.0490"],
  gehlbach: ["Gehlbach (2013)", "Formal Models of Domestic Politics · 1ª edição", "https://doi.org/10.1017/CBO9781139045544"],
  gehlbach1: ["Gehlbach (2013)", "Electoral Competition under Certainty", "https://www.cambridge.org/core/books/abs/formal-models-of-domestic-politics/electoral-competition-under-certainty/8ABAA9B53B4ACECCBD4F09F8BAD9443E"],
  meltzer: ["Meltzer e Richard (1981)", "A Rational Theory of the Size of Government", "https://doi.org/10.1086/261013"],
  baron: ["Baron e Ferejohn (1989)", "Bargaining in Legislatures", "https://doi.org/10.2307/1961664"],
  alesina: ["Alesina (1987)", "Macroeconomic Policy in a Two-Party System as a Repeated Game", "https://doi.org/10.2307/1884222"],
  fearon95: ["Fearon (1995)", "Rationalist Explanations for War", "https://doi.org/10.1017/S0020818300033324"],
  fearon97: ["Fearon (1997)", "Signaling Foreign Policy Interests: Tying Hands versus Sinking Costs", "https://doi.org/10.1177/0022002797041001004"],
  powell: ["Powell (2006)", "War as a Commitment Problem", "https://doi.org/10.1017/S0020818306060061"],
  grossman: ["Grossman e Helpman (1994)", "Protection for Sale", "https://www.jstor.org/stable/2118033"]
};

const courseLessons = [
  {
    number: 1, date: "2027-03-16", title: "Preferências, racionalidade e escolha",
    short: "Preferências e escolha", connects: {},
    question: "Como representar as preferências de um eleitor e encontrar sua política favorita?",
    explanation: "Se podemos ordenar todas as alternativas de modo completo e transitivo, podemos estudar a escolha a partir dessa ordenação. Em um exemplo espacial, cada eleitor tem um ponto ideal. Uma função de utilidade em que a avaliação cai à medida que a política se afasta desse ponto torna a escolha visível no gráfico.",
    work: [
      "Representar uma ordenação de alternativas com uma função de utilidade.",
      "Usar conjuntos, desigualdades e gráficos para localizar a alternativa preferida.",
      "Encontrar o máximo de uma função quadrática e interpretar a derivada como taxa de variação."
    ],
    readings: [["tadelis", "Leitura principal", "Capítulo 1"], ["tadelis", "Consulta matemática", "Capítulo 19"]]
  },
  {
    number: 2, date: "2027-03-30", title: "Estratégias, dominância e equilíbrio de Nash",
    short: "Estratégias e Nash",
    connects: {
      1: "A representação das preferências fornece os pagamentos usados para comparar estratégias."
    },
    question: "Quando as decisões dos jogadores são melhores respostas umas às outras?",
    explanation: "Em um jogo simultâneo, a melhor decisão de cada jogador pode depender da decisão dos demais. A matriz de pagamentos permite identificar as melhores respostas. Em um equilíbrio de Nash, nenhum jogador ganha desviando sozinho.",
    work: [
      "Especificar jogadores, estratégias e pagamentos e resolver jogos em forma normal.",
      "Usar dominância estrita para eliminar estratégias e investigar os equilíbrios puros.",
      "Verificar como a eliminação de estratégias fracamente dominadas pode depender da ordem e eliminar equilíbrios."
    ],
    readings: [["tadelis", "Leitura principal", "Capítulos 3, 4 e 5"], ["galdino", "Apoio em português", "Capítulo sobre equilíbrio de Nash"], ["gehlbach", "Aplicação optativa", "Seção 8.1, pp. 185–187 · coordenação de cidadãos"]]
  },
  {
    number: 3, date: "2027-04-06", title: "Incerteza e estratégias mistas",
    short: "Incerteza e estratégias mistas",
    connects: {
      1: "A representação de preferências dá o ponto de partida para passar da escolha entre resultados certos à escolha entre loterias.",
      2: "Em Nash, todas as ações usadas com probabilidade positiva precisam ser melhores respostas. Daí vêm as condições de indiferença."
    },
    question: "Que probabilidades de jogar tornam duas ações igualmente atraentes para o adversário?",
    explanation: "Para avaliar uma ação diante de um adversário que sorteia sua estratégia, ponderamos os pagamentos pelas probabilidades dos resultados. Quando um jogador atribui probabilidade positiva a duas ações em equilíbrio, elas precisam lhe dar o mesmo pagamento esperado e ser melhores respostas.",
    work: [
      "Comparar uma opção certa com uma loteria usando a utilidade esperada.",
      "Separar a incerteza sobre o mundo da randomização escolhida pelos jogadores.",
      "Resolver um equilíbrio misto em um jogo 2 × 2 pela condição de indiferença."
    ],
    readings: [["tadelis", "Leitura principal", "Capítulos 2 e 6"]]
  },
  {
    number: 4, date: "2027-04-13", title: "Jogos sequenciais e compromisso crível",
    short: "Jogos sequenciais",
    connects: {
      2: "O equilíbrio perfeito em subjogos exige Nash em cada subjogo, inclusive no jogo inteiro. A estratégia passa a especificar um plano para cada situação de decisão."
    },
    question: "Quando uma ameaça anunciada antes do jogo continua sendo racional na hora de cumpri-la?",
    explanation: "Uma estratégia especifica o que fazer em cada ponto em que o jogador pode decidir, inclusive após ações que ele espera que jamais ocorram. Em jogos finitos de informação perfeita, podemos resolver primeiro as últimas decisões e usar essas respostas para avaliar as escolhas anteriores.",
    work: [
      "Representar o jogo em uma árvore e escrever estratégias como planos contingentes.",
      "Resolver um ultimato por indução retroativa e verificar a perfeição em subjogos.",
      "Comparar a informação sobre decisões passadas com a informação sobre a estrutura do jogo."
    ],
    readings: [["tadelis", "Leitura principal", "Capítulos 7 e 8"]]
  },
  {
    number: 5, date: "2027-04-20", title: "Informação incompleta e jogos bayesianos estáticos",
    short: "Jogos bayesianos estáticos",
    connects: {
      2: "O Nash bayesiano estende a lógica de melhores respostas à informação incompleta. Cada tipo compara o ganho de se desviar.",
      3: "Os pagamentos esperados são calculados com as probabilidades condicionadas ao que cada tipo sabe."
    },
    question: "Como escolher uma ação quando o pagamento do outro jogador depende de um tipo privado?",
    explanation: "O movimento da Natureza determina os tipos e o que cada jogador observa. A estratégia indica uma ação para cada tipo próprio. Para verificar um equilíbrio bayesiano, calculamos o pagamento esperado levando em conta o que cada tipo sabe e conferimos seus incentivos para desviar.",
    work: [
      "Especificar tipos, probabilidades a priori e informação privada.",
      "Escrever uma estratégia dependente do tipo e calcular os pagamentos esperados.",
      "Verificar as melhores respostas de cada tipo em um jogo estático."
    ],
    readings: [["tadelis", "Leitura principal", "Capítulo 12"]]
  },
  {
    number: 6, date: "2027-04-27", title: "Jogos sequenciais com informação incompleta",
    short: "Jogos de sinalização",
    connects: {
      2: "As estratégias precisam sustentar um equilíbrio de Nash bayesiano. A análise verifica também os incentivos em cada momento do jogo.",
      3: "As probabilidades conjuntas entram na atualização por Bayes. O posterior pondera os pagamentos das ações do receptor.",
      4: "A árvore e os planos contingentes organizam o teste de racionalidade sequencial.",
      5: "Os tipos privados e as estratégias por tipo determinam a frequência de cada sinal."
    },
    question: "O que se pode inferir sobre o tipo de um jogador depois de observar sua ação?",
    explanation: "Em um jogo de sinalização, a ação do emissor pode revelar parte da sua informação ao receptor. Se ambos os tipos enviam o mesmo sinal, há agrupamento. Se cada um usa um sinal distinto, há separação. A regra de Bayes determina as crenças após sinais observados com probabilidade positiva.",
    work: [
      "Calcular uma probabilidade posterior em um jogo com dois tipos e dois sinais.",
      "Verificar estratégias, crenças e racionalidade sequencial em um equilíbrio bayesiano perfeito.",
      "Identificar para quais sinais o perfil de estratégias permite aplicar a regra de Bayes."
    ],
    readings: [["tadelis", "Leitura principal", "Capítulos 15 e 16"], ["tadelis", "Revisão de probabilidade", "Capítulo 2"], ["gehlbach", "Conexões optativas", "Seções 5.1–5.2 e 5.6–5.7 · delegação e comunicação estratégica"]]
  },
  {
    number: 7, date: "2027-05-04", title: "Competição política e eleitor mediano",
    short: "Competição e eleitor mediano",
    connects: {
      1: "O ponto ideal e as preferências de pico único sustentam o argumento do eleitor mediano na votação majoritária.",
      2: "Nash entra no jogo de escolha de plataformas, quando se verifica se algum candidato ganha ao mudar sua posição sozinho."
    },
    question: "A competição leva à mesma plataforma quando os partidos querem vencer e quando valorizam a política implementada?",
    explanation: "Em Hotelling–Downs, os partidos escolhem plataformas para maximizar a probabilidade de vitória. A política mediana vence as demais em votações par a par sob as hipóteses de pico único e mediana única de Gehlbach. Esse resultado sustenta o equilíbrio de convergência. Em Wittman sob certeza, os partidos avaliam a política de quem vence. Quando a mediana conhecida está entre os pontos ideais dos dois partidos, o equilíbrio também é a convergência à mediana.",
    work: [
      "Representar preferências unimodais sobre uma linha de políticas.",
      "Usar o resultado do eleitor mediano para verificar a convergência de plataformas em Hotelling–Downs.",
      "Comparar a probabilidade de vitória com a utilidade esperada da política no modelo de Wittman sob certeza."
    ],
    readings: [["gehlbach1", "Hotelling–Downs e Wittman", "Capítulo 1, seções 1.1.1–1.1.2 e 1.2, pp. 2–8"], ["mccarty", "Leitura do programa", "Seleções dos capítulos 4 e 5"], ["osborne", "Apoio guiado", "Seções 1.5.1, 8.1.1 e 8.2.1"]]
  },
  {
    number: 8, date: "2027-05-11", title: "Tributação, transferências e redistribuição",
    short: "Tributação e redistribuição",
    connects: {
      1: "Funções, derivadas e soluções de fronteira ajudam a encontrar a alíquota preferida e a escolha de oferta de trabalho.",
      7: "O resultado da votação majoritária liga as alíquotas ideais individuais à escolha do eleitor decisivo."
    },
    question: "Como renda e incentivos ao trabalho moldam a alíquota preferida pelo eleitor decisivo?",
    explanation: "Na reconstrução didática de Meltzer–Richard, um imposto proporcional financia uma transferência uniforme. Quem ganha menos que a média pode se beneficiar da transferência líquida. Se a tributação modifica a oferta de trabalho, a base tributária e a transferência também mudam com a alíquota.",
    work: [
      "Distinguir a renda do eleitor decisivo da renda média e relacioná-las à transferência.",
      "Reconstruir uma alíquota ideal com oferta de trabalho e imposto proporcional.",
      "Usar a derivada para estudar um ótimo interior e verificar as soluções de fronteira."
    ],
    readings: [["meltzer", "Leitura principal", ""], ["osborne", "Apoio guiado", "Seções 11.3.1 e 11.3.2"]]
  },
  {
    number: 9, date: "2027-05-18", title: "Políticos barganhando por poder",
    short: "Barganha legislativa",
    connects: {
      2: "Gehlbach restringe a votação a estratégias fracamente não dominadas. Os votos favoráveis são calculados comparando a proposta com o pagamento de reserva.",
      4: "Na árvore de ultimato, o proponente antecipa os votos antes de escolher a divisão.",
      7: "A regra da maioria determina quantos votos o proponente precisa reunir."
    },
    question: "Como o poder de agenda e a regra majoritária afetam a divisão de recursos?",
    explanation: "Na versão de ultimato legislativo do modelo de Baron–Ferejohn, um proponente escolhe a divisão e o plenário vota. A regra de decisão e o que cada legislador recebe se a proposta cair determinam quantos votos o proponente precisa obter e quanto custa consegui-los.",
    work: [
      "Reconstruir um ultimato legislativo com três legisladores.",
      "Calcular o mínimo necessário para conquistar o apoio de outro legislador.",
      "Explicar a vantagem de agenda e como os pagamentos de reserva afetam a coalizão."
    ],
    readings: [["gehlbach", "Leitura principal", "Capítulo 6, seção 6.1.1, pp. 123–125"], ["baron", "Artigo original · optativo", ""], ["osborne", "Comparação optativa", "Seção 14.1 · barganha dinâmica"]]
  },
  {
    number: 10, date: "2027-05-25", title: "Ciclos partidários e política macroeconômica",
    short: "Ciclos partidários",
    connects: {
      2: "A cooperação no jogo repetido precisa resistir a desvios unilaterais.",
      3: "As expectativas sobre a alternância partidária entram na avaliação de pagamentos futuros.",
      4: "A sequência de decisões permite verificar se promessas e punições futuras são críveis."
    },
    question: "Como alternância partidária, expectativas e compromisso afetam a política econômica?",
    explanation: "Quando partidos valorizam objetivos macroeconômicos de forma diferente, a alternância de governo pode mudar as escolhas de política. Em um jogo repetido, um ganho imediato por desviar precisa ser comparado com a perda esperada de cooperação futura.",
    work: [
      "Identificar preferências partidárias, expectativas e sequência de decisões.",
      "Relacionar o desconto à possibilidade de sustentar cooperação.",
      "Reconstruir um resultado selecionado de Alesina e distinguir ciclo partidário de manipulação oportunista."
    ],
    readings: [["alesina", "Leitura principal", ""], ["gehlbach", "Ampliação optativa", "Seção 7.1, pp. 158–166 · controle eleitoral"]]
  },
  {
    number: 11, date: "2027-06-01", title: "Barganha e sinalização na política internacional",
    short: "Barganha e sinalização",
    connects: {
      2: "A análise da sinalização compara os pagamentos da estratégia proposta com os de um desvio unilateral.",
      3: "O pagamento esperado do conflito ajuda a delimitar o intervalo de barganha.",
      4: "O efeito de um sinal depende da ordem das decisões e do custo das escolhas futuras.",
      6: "Fearon (1997) aplica a atualização de crenças e o equilíbrio bayesiano perfeito."
    },
    question: "Se o conflito destrói recursos, por que as partes podem não chegar a um acordo mutuamente preferível?",
    explanation: "Os custos do conflito ajudam a localizar o intervalo de acordos que as partes prefeririam sob informação completa. A sinalização permite estudar como as partes atualizam suas crenças. Alguns sinais geram custos no momento em que são dados e outros tornam um recuo posterior mais custoso.",
    work: [
      "Derivar o intervalo de barganha na divisão de um recurso.",
      "Comparar os incentivos de sinais com custos afundados e com custos condicionados ao recuo.",
      "Retomar as crenças e a racionalidade sequencial da aula 6 para reconstruir um equilíbrio de sinalização."
    ],
    readings: [["fearon95", "Intervalo de barganha", ""], ["fearon97", "Sinalização", "Tying hands e sinking costs"]]
  },
  {
    number: 12, date: "2027-06-08", title: "Compromisso e mudança de poder",
    short: "Compromisso e mudança de poder",
    connects: {
      2: "Para sustentar um acordo, é preciso verificar se quem ganha poder prefere cumpri-lo a desviar no futuro.",
      4: "A indução retroativa revela o que cada parte aceita no segundo período e como isso afeta as ofertas iniciais.",
      11: "A aula retoma o intervalo de barganha e investiga quando uma divisão pode ser sustentada após a mudança de poder."
    },
    question: "Por que um acordo vantajoso hoje pode depender de uma promessa pouco crível para amanhã?",
    explanation: "Em uma adaptação de dois períodos de Powell, a mudança na distribuição de poder altera o que cada parte poderá exigir no futuro. Se a parte que ganha poder não puder se comprometer a respeitar o acordo, a parte que perde poder pode rejeitá-lo hoje.",
    work: [
      "Representar o que muda entre os dois períodos do jogo.",
      "Calcular o que a parte mais forte aceitaria depois da mudança de poder.",
      "Identificar quando a falta de compromisso impede o acordo mesmo com informação completa."
    ],
    readings: [["powell", "Leitura principal", ""], ["gehlbach", "Comparação doméstica · optativa", "Seções 8.3–8.4, pp. 189–205 · compromisso e mudança institucional"]]
  },
  {
    number: 13, date: "2027-06-15", title: "Lobby, Proteção Comercial e Acordos Internacionais",
    short: "Lobby e proteção comercial",
    connects: {
      1: "A escolha governamental compara as tarifas possíveis pela função objetivo do governo.",
      2: "No jogo completo de Grossman–Helpman, os lobbies comparam os incentivos a desviar de seus menus de contribuições.",
      4: "O governo escolhe a tarifa depois de receber os menus. O artigo caracteriza o equilíbrio perfeito em subjogos desse jogo."
    },
    question: "Como a organização política e os interesses distributivos influenciam a proteção comercial?",
    explanation: "No modelo de Grossman–Helpman, lobbies oferecem contribuições condicionadas à política e o governo escolhe após observar essas ofertas. A aula reconstrói uma versão reduzida da escolha governamental, ligando proteção comercial, rendas setoriais e bem-estar à origem estratégica das contribuições.",
    work: [
      "Identificar a tarifa, os grupos organizados e os interesses que entram na escolha governamental.",
      "Comparar setores organizados e não organizados sob as hipóteses do modelo.",
      "Relacionar os incentivos dos lobbies às contribuições condicionadas à tarifa."
    ],
    readings: [["grossman", "Leitura principal · modelo central", ""], ["gehlbach", "Exposição de apoio", "Seções 3.4–3.5, pp. 57–67"]]
  }
];

const courseConnections = courseLessons.flatMap((lesson) =>
  Object.entries(lesson.connects).map(([number, reason]) => ({
    from: Number(number),
    to: lesson.number,
    reason
  }))
);

function courseConnectionPaths(start, forward, connections = courseConnections) {
  const origin = forward ? "from" : "to";
  const destination = forward ? "to" : "from";
  const reached = new Set([start]);
  const paths = [];
  // Visiting in breadth-first order keeps a shortest path for each lesson.
  for (const number of reached) {
    for (const edge of connections) {
      if (edge[origin] !== number || reached.has(edge[destination])) continue;
      reached.add(edge[destination]);
      paths.push(edge);
    }
  }
  return paths;
}
