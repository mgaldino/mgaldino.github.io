"use strict";

const exerciseBooks = {
  tadelis: {
    label: "Tadelis",
    author: "Steven Tadelis (2013)",
    title: "Game Theory: An Introduction",
    url: "https://press.princeton.edu/books/hardcover/9780691129082/game-theory"
  },
  galdino: {
    label: "Galdino",
    author: "Manoel Galdino",
    title: "Introdução à Teoria dos Jogos para Ciências Sociais",
    url: "https://mgaldino.github.io/Teoria-dos-Jogos/"
  }
};

const bookQuestions = [
  {
    lesson: 1, title: "O melhor orçamento sob um teto",
    prompt: "Uma cidade tem R$ 10 milhões no orçamento e pode dedicar até 4% a parques. A cidade avalia o gasto c pela função V(c) = 12c − c², em que c mede centenas de milhares de reais. Qual valor viável de c maximiza V?",
    answer: 4,
    hint: "Encontre o máximo sem restrição e compare sua posição com o teto.",
    explanation: "O máximo sem restrição é c = 6. O teto é R$ 400 mil, ou c = 4. A função é crescente no intervalo viável de 0 a 4, então o melhor gasto é c = 4.",
    source: {
      book: "tadelis", locator: "cap. 1, exercício 1.7, p. 13",
      url: "https://assets.press.princeton.edu/releases/tadelis/game-theory-tadelis-part1.pdf#page=13"
    }
  },
  {
    lesson: 2, title: "Contribuir para um bem público",
    prompt: "Três bairros decidem simultaneamente se contribuem. Contribuir custa 2, mesmo se o projeto fracassar. Se pelo menos dois bairros contribuem, cada bairro recebe um benefício bruto de 5. Quantos equilíbrios de Nash em estratégias puras existem?",
    answer: 4,
    hint: "Para cada número de contribuintes, verifique se um bairro que paga ou um que deixa de pagar ganharia ao mudar sua decisão.",
    explanation: "Há um equilíbrio em que ninguém contribui e três em que contribuem exatamente dois bairros. Com uma contribuição isolada, o contribuinte pouparia 2 ao desistir. Com três contribuições, um bairro pode deixar de pagar e ainda receber o benefício.",
    source: {
      book: "tadelis", locator: "cap. 5, exercício 5.5, p. 96",
      url: "https://assets.press.princeton.edu/releases/tadelis/game-theory-tadelis-part2.pdf#page=56"
    }
  },
  {
    lesson: 3, title: "A chance de sucesso que justifica investir",
    prompt: "Um projeto piloto custa 18. Ele dá retorno bruto de 45 se for bem-sucedido e zero se fracassar. A alternativa rende zero. Qual é a menor probabilidade de sucesso em que investir rende pelo menos tanto quanto a alternativa?",
    answer: 2 / 5, displayAnswer: "2/5",
    hint: "O custo de 18 é pago nos dois resultados.",
    explanation: "O ganho esperado de investir é 45p − 18. Para alcançar pelo menos zero, é preciso que p ≥ 18/45 = 2/5.",
    source: {
      book: "tadelis", locator: "cap. 2, exercício 2.4, p. 34",
      url: "https://assets.press.princeton.edu/releases/tadelis/game-theory-tadelis-part1.pdf#page=34"
    }
  },
  {
    lesson: 3, title: "Trabalho e monitoramento",
    prompt: "Um trabalhador decide se trabalha ou folga enquanto o gestor decide se monitora. No equilíbrio em que ambos misturam entre as duas ações, qual é a probabilidade de o gestor monitorar?",
    matrix: { rows: ["Trabalhar", "Folgar"], columns: ["Monitorar", "Sem monitorar"], cells: [["2, 2", "2, 4"], ["0, 5", "5, 1"]] },
    answer: 3 / 5, displayAnswer: "3/5",
    hint: "A mistura do gestor tem de deixar o trabalhador indiferente.",
    explanation: "Trabalhar rende 2 com ou sem monitoramento. Folgar rende 5(1 − m), onde m é a probabilidade de monitoramento. Igualar os dois dá m = 3/5. Por sua vez, o gestor fica indiferente quando a probabilidade de trabalhar é 2/3.",
    source: {
      book: "tadelis", locator: "cap. 6, exercício 6.4, pp. 123–124",
      url: "https://assets.press.princeton.edu/releases/tadelis/game-theory-tadelis-part2.pdf#page=83"
    }
  },
  {
    lesson: 4, title: "Uma cobrança crível",
    prompt: "Um empréstimo de 60 viabiliza um projeto que rende 90. O tomador decide se devolve 75 ou zero. Se ele deixar de pagar, o credor pode recuperar 75 por meio de uma cobrança que tem custo. Nesse caso o tomador também paga uma multa de 6 ao tribunal. Sem empréstimo, ambos recebem zero. Em que caso o empréstimo ocorre por indução retroativa?",
    options: ["Somente com custo de cobrança de 80", "Com ambos os custos de cobrança", "Somente com custo de cobrança de 5"], answer: 2,
    hint: "Comece pela decisão de cobrar quando os 60 já foram emprestados.",
    explanation: "Com custo 5, cobrar rende 70 a mais do que deixar passar. O tomador prefere pagar e ficar com 15 a sofrer a cobrança e ficar com 9. O credor empresta e recebe 75. Com custo 80, cobrar rende −5, de modo que o tomador deixaria de pagar e o credor antecipa isso.",
    source: { book: "tadelis", locator: "cap. 8, exercício 8.7, p. 171" }
  },
  {
    lesson: 5, title: "Dois pareceres favoráveis",
    prompt: "A chance inicial de um projeto ser adequado é 2/5. Cada parecer é favorável com probabilidade 3/4 se o projeto é adequado e 1/4 caso contrário. Os dois pareceres são independentes dado o estado do projeto. Qual é a chance de ser adequado, dados dois pareceres favoráveis?",
    answer: 6 / 7, displayAnswer: "6/7",
    hint: "Calcule a probabilidade conjunta de dois pareceres favoráveis em cada um dos dois estados.",
    explanation: "A massa de projetos adequados com dois pareceres positivos é (2/5) × (3/4)² = 18/80. A dos demais projetos com os mesmos pareceres é (3/5) × (1/4)² = 3/80. O posterior é 18/(18 + 3) = 6/7.",
    source: { book: "tadelis", locator: "cap. 12, exercício 12.8, pp. 268–269" }
  },
  {
    lesson: 6, title: "O gasto de campanha como sinal",
    prompt: "Uma candidata tem apoio amplo com probabilidade a priori de 2/5. Faz uma campanha cara com probabilidade 3/4 se o apoio é amplo e 1/4 se é restrito. Ao observar uma campanha cara, que probabilidade o rival deve atribuir a apoio amplo?",
    answer: 2 / 3, displayAnswer: "2/3",
    hint: "A campanha cara também pode ser observada quando o apoio é restrito.",
    explanation: "A probabilidade conjunta de apoio amplo e campanha cara é (2/5) × (3/4) = 3/10. Para apoio restrito, é (3/5) × (1/4) = 3/20. Dividindo 3/10 pela soma das duas massas obtemos 2/3.",
    source: { book: "tadelis", locator: "cap. 15, exercício 15.4, p. 316" }
  },
  {
    lesson: 6, title: "Uma ação fora do caminho de equilíbrio",
    prompt: "Uma empresa pode ser de tipo A ou B, ambos com probabilidade a priori positiva. No perfil proposto, A sempre entra em escala média e B sempre entra em escala pequena. O que a regra de Bayes determina sobre o tipo da empresa depois de uma entrada em escala grande?",
    options: ["O posterior de A é zero", "O posterior fica indeterminado pela regra de Bayes", "O posterior de A é igual à probabilidade a priori"], answer: 1,
    explanation: "A entrada em escala grande tem probabilidade zero no perfil. A fórmula de Bayes tem denominador zero nesse caso. As demais condições do conceito de equilíbrio ainda podem restringir quais crenças sustentam o perfil.",
    source: { book: "tadelis", locator: "cap. 16, exercício 16.1, p. 335" }
  },
  {
    lesson: 1, title: "Um ciclo nas preferências",
    prompt: "Uma vereadora prefere estritamente ampliar creches a ampliar postos de saúde, ampliar postos a ampliar bibliotecas e ampliar bibliotecas a ampliar creches. Qual propriedade essa ordenação viola?",
    options: ["Completude", "Transitividade", "Possibilidade de comparar as três alternativas duas a duas"], answer: 1,
    explanation: "Pela transitividade da preferência estrita, as duas primeiras comparações implicariam preferir creches a bibliotecas. A terceira comparação inverte essa ordem.",
    source: {
      book: "galdino", locator: "cap. 2, exercício 2.2",
      url: "https://mgaldino.github.io/Teoria-dos-Jogos/racionalidade-e-rela%C3%A7%C3%B5es-de-prefer%C3%AAncia.html#exr:unnamed-chunk-3"
    }
  },
  {
    lesson: 2, title: "A ordem da eliminação importa",
    prompt: "Elimine estratégias fracamente dominadas uma de cada vez. Quais estratégias da jogadora da linha sobrevivem se começamos retirando P? E se começamos retirando a coluna A?",
    matrix: { rows: ["P", "Q"], columns: ["A", "B", "C"], cells: [["1, 1", "3, 4", "2, 6"], ["4, 5", "3, 5", "2, 2"]] },
    options: ["Só Q em ambos os casos", "P e Q em ambos os casos", "Só Q no primeiro caso e P e Q no segundo"], answer: 2,
    hint: "Localize a única coluna na qual Q dá um pagamento estritamente maior do que P.",
    explanation: "Q domina fracamente P pela vantagem na coluna A. Se começamos retirando P, só Q pode sobreviver. B domina fracamente A. Se começamos retirando A, P e Q ficam com os mesmos pagamentos em B e C, e as colunas restantes também deixam de se dominar.",
    source: {
      book: "galdino", locator: "cap. 6, exercício 6.6",
      url: "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash.html#exr:unnamed-chunk-48"
    }
  },
  {
    lesson: 3, title: "Misturar entre duas de três ações",
    prompt: "Em um equilíbrio em que cada jogadora sorteia entre B e C, quais são as probabilidades de B para a jogadora da linha e para a jogadora da coluna, nessa ordem?",
    matrix: { rows: ["A", "B", "C"], columns: ["A", "B", "C"], cells: [["1, 1", "0, 6", "−2, 0"], ["5, 0", "4, 2", "0, 0"], ["0, −2", "0, 0", "2, 5"]] },
    options: ["5/7 e 1/3", "1/3 e 5/7", "1/2 e 1/2"], answer: 0,
    hint: "Encontre a probabilidade da coluna que torna a linha indiferente entre B e C, e vice-versa.",
    explanation: "Com q de B na coluna, a linha iguala 4q e 2(1 − q), dando q = 1/3. Com p de B na linha, a coluna iguala 2p e 5(1 − p), dando p = 5/7. A linha obtém −4/3 com A e 4/3 com B ou C. A coluna obtém −4/7 com A e 10/7 com B ou C. Nenhuma ganha desviando para A.",
    source: {
      book: "galdino", locator: "cap. 7, exercício 7.4",
      url: "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash-em-estrat%C3%A9gias-mistas.html#exr:unnamed-chunk-65"
    }
  },
  {
    lesson: 4, title: "O menor preço aceito",
    prompt: "Uma compradora valoriza um bem em 12 e pode oferecer 3 ou 7. A vendedora valoriza o bem em 4 e observa a oferta antes de decidir. Se não houver venda, a compradora fica com zero. Qual é o perfil perfeito em subjogos?",
    options: ["Oferta 3; rejeitar 3 e aceitar 7", "Oferta 7; rejeitar 3 e aceitar 7", "Oferta 7; aceitar qualquer uma das duas ofertas"], answer: 1,
    explanation: "Manter o bem vale 4, então a vendedora rejeita 3 e aceita 7. Sabendo disso, a compradora prefere o ganho de 12 − 7 = 5 à rejeição que ocorreria se oferecesse 3.",
    source: {
      book: "galdino", locator: "cap. 10, exercício 10.2",
      url: "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#exr:unnamed-chunk-72"
    }
  },
  {
    lesson: 5, title: "Evidências privadas no júri",
    prompt: "A probabilidade a priori de culpa é 1/4. Cada jurado recebe um sinal que aponta para culpa com probabilidade 4/5 se o réu é culpado e 1/5 se é inocente. Os sinais são independentes dado o estado. Ao observar que os sinais de dois jurados apontam para culpa, qual é a probabilidade posterior de culpa?",
    answer: 16 / 19, displayAnswer: "16/19",
    hint: "Use as probabilidades de observar os dois sinais juntos, primeiro sob culpa e depois sob inocência.",
    explanation: "A massa de culpa e dois sinais é (1/4) × (4/5)² = 16/100. A de inocência e dois sinais é (3/4) × (1/5)² = 3/100. O posterior é 16/19.",
    source: {
      book: "galdino", locator: "cap. 11, exercício 11.3",
      url: "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-bayesianos.html#exr:unnamed-chunk-81",
      model: ["Feddersen e Pesendorfer (1998)", "https://doi.org/10.2307/2585926"]
    }
  },
  {
    lesson: 7, title: "Uma plataforma certa ou duas possíveis",
    prompt: "Uma eleitora tem ponto ideal 10 e utilidade u(x) = −(x − 10)². Ela avalia pela utilidade esperada uma política certa em 12 e um sorteio que dá a mesma chance a 7 e 13. Qual alternativa prefere?",
    options: ["O sorteio, que tem média 10", "É indiferente entre as alternativas", "A política certa em 12"], answer: 2,
    explanation: "A política certa dá utilidade −4. Cada realização do sorteio dá −9, portanto a utilidade esperada do sorteio é −9, mesmo quando sua posição média é 10.",
    source: {
      book: "galdino", locator: "cap. 3, exercício 3.7, item d",
      url: "https://mgaldino.github.io/Teoria-dos-Jogos/incerteza-risco-e-utilidade-esperada.html#exr:unnamed-chunk-20"
    }
  },
  {
    lesson: 9, title: "Quem decide por último?",
    prompt: "Três membros vetam, em sequência e com os vetos anteriores observados, uma alternativa ainda disponível entre A, B, C e D. A que sobrar vence. As preferências, da melhor à pior, são C > A > D > B para o membro 1, B > D > A > C para o 2 e A > D > B > C para o 3. O que vence nas ordens 1–2–3 e 1–3–2?",
    options: ["D na primeira ordem e A na segunda", "B na primeira ordem e D na segunda", "A em ambas as ordens"], answer: 0,
    hint: "Em cada par que chega ao último membro, ele preserva sua alternativa favorita.",
    explanation: "Se o primeiro membro veta A, B, C ou D, na ordem 1–2–3 os resultados são B, D, D e B. Sua melhor opção entre esses resultados é D. Na ordem 1–3–2, os mesmos vetos levam a D, A, D e A. O primeiro membro consegue A.",
    source: {
      book: "galdino", locator: "cap. 10, exercício 10.4",
      url: "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#exr:unnamed-chunk-74"
    }
  },
  {
    lesson: 11, title: "A faixa de acordo antes da arbitragem",
    prompt: "A e B dividem 120 unidades e avaliam resultados pelo valor esperado. Se recorrerem à arbitragem, A recebe tudo com probabilidade de 65% e B recebe tudo com 35%. Se houver arbitragem, A paga 15 e B paga 9 em qualquer resultado. Que faixa da parcela de A deixa ambas as partes pelo menos tão bem quanto arbitrar?",
    options: ["63 a 78", "63 a 87", "33 a 87"], answer: 1,
    explanation: "A precisa de pelo menos 0,65 × 120 − 15 = 63. B precisa de pelo menos 0,35 × 120 − 9 = 33. Como a soma é 120, A pode receber no máximo 87.",
    source: {
      book: "galdino", locator: "cap. 3, exercício 3.6, itens c–d",
      url: "https://mgaldino.github.io/Teoria-dos-Jogos/incerteza-risco-e-utilidade-esperada.html#exr:unnamed-chunk-19"
    }
  }
];
