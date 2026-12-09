"use strict";

const practiceQuestions = [
  {
    lesson: 1, title: "Escolha no espaço de políticas",
    prompt: "Um eleitor avalia a política x pela função U(x) = 16 − (x − 4)². Qual das três políticas ele prefere?",
    options: ["x = 2", "x = 4", "x = 6"], answer: 1,
    explanation: "O termo (x − 4)² é zero em x = 4 e positivo nas outras duas alternativas. A utilidade é 16 em x = 4 e 12 tanto em x = 2 quanto em x = 6."
  },
  {
    lesson: 2, title: "Melhores respostas em um jogo de coordenação",
    prompt: "Dois jogadores escolhem A ou B simultaneamente. Cada um recebe 3 se ambos escolhem A, 2 se ambos escolhem B e 0 se escolhem ações diferentes. Quais são os equilíbrios de Nash em estratégias puras?",
    options: ["(A, A) e (B, B)", "Apenas (A, A)", "(A, B) e (B, A)"], answer: 0,
    explanation: "Diante de A, responder A rende 3 em vez de 0. Diante de B, responder B rende 2 em vez de 0. Portanto, tanto (A, A) quanto (B, B) são pares de melhores respostas."
  },
  {
    lesson: 3, title: "A probabilidade que iguala pagamentos",
    prompt: "Seu adversário joga A com probabilidade p. Sua ação X rende 4 diante de A e 0 diante de B. A ação Y rende 1 em qualquer caso. Para qual p você fica indiferente entre X e Y?",
    options: ["p = 1/2", "p = 3/4", "p = 1/4"], answer: 2,
    explanation: "O pagamento esperado de X é 4p + 0(1 − p). O de Y é 1. A condição de indiferença é 4p = 1, então p = 1/4."
  },
  {
    lesson: 4, title: "Uma oferta que será aceita",
    prompt: "Um proponente divide 10 unidades. O receptor recebe 3 se rejeitar e aceita quando a oferta vale pelo menos 3. O proponente recebe 0 se a proposta for rejeitada. Quanto o proponente retém por indução retroativa?",
    options: ["3 unidades", "7 unidades", "10 unidades"], answer: 1,
    explanation: "O receptor aceita uma oferta de 3 pela regra de desempate dada. O proponente escolhe essa oferta e retém 7. Ofertas menores são rejeitadas e rendem 0 ao proponente."
  },
  {
    lesson: 5, title: "Decisão diante de um tipo privado",
    prompt: "O parceiro é do tipo H com probabilidade 1/3. Investir rende 6 se ele é H e −4 se é do outro tipo. Esperar rende 0. Qual é a melhor resposta?",
    options: ["Esperar, pois investir rende −2/3 em média", "Investir, pois investir rende 2/3 em média", "Ambas, pois investir rende 0 em média"], answer: 0,
    explanation: "O pagamento esperado de investir é (1/3) × 6 + (2/3) × (−4) = −2/3. Como esperar rende 0, é a melhor resposta."
  },
  {
    lesson: 6, title: "Atualização depois de um sinal",
    prompt: "A probabilidade a priori do tipo H é 1/4. O tipo H sempre emite o sinal s e o outro tipo o emite com probabilidade 1/3. Ao observar s, qual é a probabilidade posterior de H?",
    options: ["1/4", "3/4", "1/2"], answer: 2,
    explanation: "O tipo H e o sinal s ocorrem juntos com probabilidade 1/4. O outro tipo e s ocorrem juntos com probabilidade (3/4) × (1/3) = 1/4. Logo, a razão entre 1/4 e a probabilidade total de s, 1/2, é 1/2."
  },
  {
    lesson: 7, title: "Da votação à escolha de plataformas",
    prompt: "Entre duas plataformas fixas, a mais próxima do eleitor mediano vence. O que precisamos verificar para concluir que dois candidatos escolhem a plataforma mediana em equilíbrio?",
    options: ["Se a votação é secreta", "Se algum candidato ganharia mudando sua plataforma sozinho", "Se os eleitores têm a mesma intensidade de preferência"], answer: 1,
    explanation: "A votação informa quem vence para um par dado de plataformas. O equilíbrio de localização exige modelar as escolhas dos candidatos, o que eles maximizam e como se resolvem empates. Com isso, verificamos os desvios unilaterais."
  },
  {
    lesson: 8, title: "Imposto e transferência com renda fixa",
    prompt: "Em um exemplo com renda fixa, a renda média é 100, a do eleitor decisivo é 70 e um imposto proporcional de 20% financia uma transferência igual para todos. Qual é a transferência líquida desse eleitor?",
    options: ["6 a receber", "14 a receber", "20 a receber"], answer: 0,
    explanation: "A transferência uniforme é a receita média, 0,20 × 100 = 20. O eleitor paga 0,20 × 70 = 14, então recebe 6 líquidos. Com oferta de trabalho sensível ao imposto, a própria base tributária pode mudar."
  },
  {
    lesson: 9, title: "O custo de um voto",
    prompt: "Um proponente divide 12 unidades entre três legisladores, incluindo a si próprio. Seu voto e mais um aprovam a proposta. Os outros dois votam a favor se receberem pelo menos 2 e 4 unidades, respectivamente. Quanto o proponente pode reter?",
    options: ["6 unidades", "8 unidades", "10 unidades"], answer: 2,
    explanation: "O apoio mais barato custa 2. A proposta que dá 2 a esse legislador e 0 ao outro tem dois votos e deixa 12 − 2 = 10 ao proponente."
  },
  {
    lesson: 10, title: "Quando vale preservar a cooperação",
    prompt: "Em um exemplo de jogo repetido, desviar acrescenta 2 ao pagamento de hoje, mas reduz em 3 o pagamento em cada período futuro. O desconto por período é δ. Qual é o menor δ para que cooperar renda pelo menos tanto quanto desviar?",
    options: ["δ = 2/3", "δ = 2/5", "δ = 3/5"], answer: 1,
    explanation: "O custo descontado do desvio é 3δ + 3δ² + … = 3δ/(1 − δ), para 0 ≤ δ < 1. Igualando esse custo ao ganho de 2 obtemos 2 − 2δ = 3δ e δ = 2/5."
  },
  {
    lesson: 11, title: "O intervalo de acordos aceitáveis",
    prompt: "Duas partes dividem um recurso de tamanho 1. A recebe x e B recebe 1 − x. Sem acordo, os pagamentos esperados são 0,35 para A e 0,45 para B. Que valores de x deixam ambas pelo menos tão bem quanto sem acordo?",
    options: ["De 0,35 a 0,55", "De 0,35 a 0,45", "De 0,45 a 0,65"], answer: 0,
    explanation: "A exige x ≥ 0,35. B exige 1 − x ≥ 0,45, ou x ≤ 0,55. O intervalo comum é [0,35; 0,55]."
  },
  {
    lesson: 12, title: "Um acordo sob mudança de poder",
    prompt: "As duas partes sabem que B ganhará poder no próximo período. O acordo depende de que B aceite receber menos no futuro do que poderá obter ao descumpri-lo. Qual é o obstáculo descrito?",
    options: ["Um tipo privado de B", "Um erro na atualização das crenças", "Falta de compromisso crível de B"], answer: 2,
    explanation: "Quando chegar o próximo período, descumprir dá mais a B do que respeitar a promessa. A antecipa esse incentivo hoje. O mecanismo funciona mesmo quando a mudança de poder é conhecida pelas duas partes."
  },
  {
    lesson: 13, title: "Como as contribuições entram na escolha",
    prompt: "No modelo de Grossman–Helpman, qual decisão dos lobbies conecta a organização política à tarifa que o governo escolhe?",
    options: ["Sortear diretamente a tarifa vencedora", "Oferecer ao governo contribuições condicionadas à política", "Fixar a tarifa depois da decisão do governo"], answer: 1,
    explanation: "Os lobbies propõem contribuições que dependem da política escolhida. O governo observa os menus e avalia as contribuições e o bem-estar ao escolher a tarifa."
  }
];

const mathReviewQuestions = [
  {
    lesson: 1, title: "Localizar um máximo",
    prompt: "Para qual valor real de x a expressão 9 − (x − 3)² é máxima?",
    options: ["x = 0", "x = 3", "x = 9"], answer: 1,
    explanation: "O quadrado é sempre não negativo e se anula em x = 3. Nesse ponto o valor da expressão chega a 9."
  },
  {
    lesson: 1, title: "Resolver uma desigualdade",
    prompt: "A função 10 − 2x vale pelo menos 4 para quais valores reais de x?",
    options: ["x ≥ 3", "x ≤ 7", "x ≤ 3"], answer: 2,
    explanation: "De 10 − 2x ≥ 4 segue 6 ≥ 2x. Dividir os dois lados por 2 dá x ≤ 3."
  },
  {
    lesson: 3, title: "Combinar eventos independentes",
    prompt: "Duas tentativas independentes têm, cada uma, probabilidade 1/4 de sucesso. Qual é a probabilidade de pelo menos um sucesso?",
    options: ["7/16", "1/16", "1/2"], answer: 0,
    explanation: "A probabilidade de duas falhas é (3/4)² = 9/16. Subtrair esse resultado de 1 dá 7/16."
  }
];

const bayesReviewQuestions = [
  {
    lesson: 5, title: "Qual é a probabilidade do sinal?",
    prompt: "Um projeto é do tipo H com probabilidade 1/4 e do tipo L caso contrário. Um parecer favorável aparece com probabilidade 4/5 em H e 1/5 em L. Antes de conhecer o tipo, qual é a probabilidade de o parecer ser favorável?",
    answer: 7 / 20, displayAnswer: "7/20",
    hint: "O parecer favorável pode vir de qualquer um dos dois tipos.",
    explanation: "Some as probabilidades conjuntas. Um projeto H com parecer favorável ocorre com probabilidade (1/4) × (4/5) = 4/20. Um projeto L com o mesmo parecer ocorre com probabilidade (3/4) × (1/5) = 3/20. A soma é 7/20."
  },
  {
    lesson: 5, title: "A probabilidade depois de observar o sinal",
    prompt: "Um quarto dos projetos é do tipo H. O parecer é favorável para 4/5 dos projetos H e 1/5 dos demais. Entre os projetos com parecer favorável, qual é a proporção de projetos H?",
    answer: 4 / 7, displayAnswer: "4/7",
    hint: "Divida a probabilidade conjunta de H e parecer favorável pela probabilidade de parecer favorável.",
    explanation: "A massa de projetos H com parecer favorável é 4/20 e a massa total de pareceres favoráveis é 7/20. O posterior é (4/20)/(7/20) = 4/7, aproximadamente 57,14%."
  },
  {
    lesson: 5, title: "Atualizar quando o sinal não aparece",
    prompt: "Uma candidata tem apoio amplo com probabilidade 2/5. Recebe um endosso com probabilidade 3/4 se o apoio é amplo e 1/4 se é restrito. Qual é a probabilidade de apoio amplo sabendo que ela ficou sem endosso?",
    answer: 2 / 11, displayAnswer: "2/11",
    hint: "Comece calculando, para cada tipo, a probabilidade complementar à de receber um endosso.",
    explanation: "A falta de endosso ocorre com probabilidade 1/4 para apoio amplo e 3/4 para apoio restrito. As massas conjuntas são (2/5) × (1/4) = 2/20 e (3/5) × (3/4) = 9/20. O posterior de apoio amplo é 2/11."
  },
  {
    lesson: 6, title: "O posterior vira a próxima probabilidade a priori",
    prompt: "Após um primeiro sinal, você atribui probabilidade 2/3 ao tipo H e 1/3 ao tipo L. Dado esse primeiro sinal, um segundo sinal t aparece com probabilidade 1/4 em H e 1/2 em L. Qual é a probabilidade de H depois de observar também t?",
    answer: 1 / 2, displayAnswer: "1/2",
    hint: "Use as probabilidades depois do primeiro sinal como ponto de partida para a nova atualização.",
    explanation: "As massas condicionadas ao primeiro sinal são (2/3) × (1/4) = 1/6 para H e (1/3) × (1/2) = 1/6 para L. O novo posterior é (1/6)/(1/6 + 1/6) = 1/2."
  },
  {
    lesson: 6, title: "Um sinal que não distingue os tipos",
    prompt: "A chance de um candidato ser do tipo H é 30%. Tanto o tipo H quanto o tipo L divulgam a mesma mensagem com probabilidade 60%. Que probabilidade você atribui ao tipo H depois de ver a mensagem?",
    answer: 3 / 10, displayAnswer: "30%",
    explanation: "A mensagem tem a mesma probabilidade de aparecer nos dois tipos. O fator 0,60 se cancela no cálculo, que dá (0,30 × 0,60)/0,60 = 0,30."
  },
  {
    lesson: 6, title: "Um sinal que revela o tipo",
    prompt: "Os tipos H e L têm probabilidade a priori positiva. Pela estratégia proposta, todo H escolhe A e todo L escolhe B. Ao observar B, qual é a probabilidade posterior de L?",
    answer: 1, displayAnswer: "100%",
    explanation: "Apenas L pode gerar B nesse perfil. Toda a massa no denominador vem de L, de modo que o posterior de L é 1."
  },
  {
    lesson: 6, title: "Quando a regra de Bayes deixa a crença em aberto",
    prompt: "Em um perfil de estratégias, ambos os tipos escolhem A com probabilidade 1. Se o observador visse B, o que a regra de Bayes diria sobre a probabilidade posterior do tipo H?",
    options: ["É igual a zero", "É igual à crença a priori", "A fórmula não determina um posterior"], answer: 2,
    explanation: "O perfil implica P(B) = 0. Condicionar a uma realização com probabilidade zero deixa 0/0 na fórmula. Em um jogo, a crença fora do caminho ainda pode importar para verificar incentivos."
  }
];

function readNumericAnswer(value) {
  const normalized = value.trim().replaceAll(",", ".").replaceAll("−", "-");
  const decimal = /^[+-]?(?:\d+(?:\.\d+)?|\.\d+)$/;
  if (decimal.test(normalized)) return Number(normalized);
  if (normalized.endsWith("%") && decimal.test(normalized.slice(0, -1).trim())) {
    return Number(normalized.slice(0, -1)) / 100;
  }
  const parts = normalized.split("/").map((part) => part.trim());
  if (parts.length === 2 && parts.every((part) => decimal.test(part)) && Number(parts[1]) !== 0) {
    const fraction = Number(parts[0]) / Number(parts[1]);
    return Number.isFinite(fraction) ? fraction : null;
  }
  return null;
}

const modelVoters = [1, 3, 5, 6, 9];
const modelMedian = modelVoters[Math.floor(modelVoters.length / 2)];
const initialPlatforms = { a: 3, b: 8 };

function modelElection(a, b) {
  const totals = { a: 0, b: 0, indifferent: 0 };
  const votes = modelVoters.map((ideal) => {
    const distanceA = Math.abs(ideal - a);
    const distanceB = Math.abs(ideal - b);
    let vote = "indifferent";
    if (distanceA < distanceB) vote = "a";
    if (distanceB < distanceA) vote = "b";
    totals[vote] += 1;
    return { ideal, distanceA, distanceB, vote };
  });
  return { votes, totals, midpoint: a === b ? null : (a + b) / 2 };
}
