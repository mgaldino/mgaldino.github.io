"use strict";

// Gerado por scripts/gerar_topicos_site.py a partir do esboço.
const courseTopics = [
  {
    "code": "1A",
    "lesson": 1,
    "title": "Preferências e escolha",
    "outcome": "Verificar completude e transitividade comparando três alternativas. Identificar as alternativas máximas de uma ordenação.",
    "prerequisites": []
  },
  {
    "code": "1B",
    "lesson": 1,
    "title": "Utilidade ordinal e ponto ideal",
    "outcome": "Representar a mesma ordenação com dois índices de utilidade. Localizar a política preferida de um eleitor a partir de seu ponto ideal.",
    "prerequisites": [
      "1A"
    ]
  },
  {
    "code": "1C",
    "lesson": 1,
    "title": "Funções, desigualdades e máximos",
    "outcome": "Usar conjuntos e desigualdades para delimitar as escolhas viáveis. Encontrar e interpretar o máximo de uma quadrática no gráfico e pela derivada, conferindo as fronteiras.",
    "prerequisites": [
      "1B"
    ]
  },
  {
    "code": "2A",
    "lesson": 2,
    "title": "Dominância e eliminação iterada",
    "outcome": "Identificar estratégias dominantes e dominadas, aplicar eliminação iterada de estratégias estritamente dominadas e mostrar em um exemplo como a eliminação fraca pode depender da ordem.",
    "prerequisites": [
      "1B"
    ]
  },
  {
    "code": "2B",
    "lesson": 2,
    "title": "Melhores respostas e Nash puro",
    "outcome": "Marcar as melhores respostas condicionais, identificar os perfis de Nash e verificar os desvios unilaterais em cada candidato. Usar a racionalizabilidade como primeira aplicação da ideia de melhor resposta a crenças.",
    "prerequisites": [
      "1B"
    ]
  },
  {
    "code": "3A",
    "lesson": 3,
    "title": "Loterias e utilidade esperada",
    "outcome": "Comparar uma opção certa com uma loteria binária calculando a média ponderada das utilidades dos resultados.",
    "prerequisites": [
      "1B"
    ]
  },
  {
    "code": "3B",
    "lesson": 3,
    "title": "Estratégias mistas",
    "outcome": "Resolver um jogo 2 × 2 por indiferença. Conferir se as probabilidades são válidas e se as ações sorteadas são melhores respostas. Distinguir o sorteio escolhido pelo jogador do sorteio da Natureza.",
    "prerequisites": [
      "2B",
      "3A"
    ]
  },
  {
    "code": "4A",
    "lesson": 4,
    "title": "Árvores, informação e planos contingentes",
    "outcome": "Desenhar a árvore com pagamentos terminais, distinguir informação perfeita de informação completa e especificar uma ação em cada conjunto de informação do jogador, inclusive os que ficam fora da trajetória.",
    "prerequisites": [
      "1B"
    ]
  },
  {
    "code": "4B",
    "lesson": 4,
    "title": "Subjogos e indução retroativa",
    "outcome": "Identificar os subjogos válidos e resolver um exemplo finito de informação perfeita começando pelas decisões finais.",
    "prerequisites": [
      "4A"
    ]
  },
  {
    "code": "4C",
    "lesson": 4,
    "title": "Perfeição em subjogos e compromisso",
    "outcome": "Verificar Nash em cada subjogo, inclusive no jogo inteiro. Testar se uma ameaça fora da trajetória é crível e usar o mesmo raciocínio para resolver uma oferta única com regra explícita para a indiferença.",
    "prerequisites": [
      "2B",
      "4B"
    ]
  },
  {
    "code": "5A",
    "lesson": 5,
    "title": "Tipos privados e informação",
    "outcome": "Representar o sorteio de tipos pela Natureza, indicar o que cada jogador observa e escrever uma estratégia pura que especifique uma ação para cada tipo próprio.",
    "prerequisites": [
      "3A"
    ]
  },
  {
    "code": "5B",
    "lesson": 5,
    "title": "Pagamentos esperados por tipo",
    "outcome": "Para um tipo dado, calcular o retorno esperado de cada ação usando as crenças sobre os tipos dos demais e suas estratégias.",
    "prerequisites": [
      "3A",
      "5A"
    ]
  },
  {
    "code": "5C",
    "lesson": 5,
    "title": "Equilíbrio de Nash bayesiano",
    "outcome": "Verificar um perfil em um jogo de dois tipos, comparando a ação prevista com os desvios possíveis para cada tipo.",
    "prerequisites": [
      "2B",
      "5B"
    ]
  },
  {
    "code": "6A",
    "lesson": 6,
    "title": "Crenças após um sinal",
    "outcome": "Construir a tabela de probabilidades de tipos e sinais e atualizar a crença por Bayes após um sinal de probabilidade positiva.",
    "prerequisites": [
      "5A"
    ]
  },
  {
    "code": "6B",
    "lesson": 6,
    "title": "Equilíbrio bayesiano perfeito",
    "outcome": "Formular um candidato com estratégias e crenças. Verificar a racionalidade sequencial em cada conjunto de informação e aplicar Bayes após os sinais de probabilidade positiva. Explicitar as crenças adotadas fora da trajetória.",
    "prerequisites": [
      "4A",
      "4C",
      "5C",
      "6A"
    ]
  },
  {
    "code": "6C",
    "lesson": 6,
    "title": "Agrupamento e separação",
    "outcome": "Comparar um perfil em que os tipos enviam o mesmo sinal com outro em que se distinguem. Verificar que incentivos e crenças sustentam cada padrão nos exemplos escolhidos.",
    "prerequisites": [
      "6B"
    ]
  },
  {
    "code": "7A",
    "lesson": 7,
    "title": "Hotelling–Downs e eleitor mediano",
    "outcome": "Usar a votação em uma dimensão para mostrar por que a política mediana derrota as alternativas par a par. A partir desse resultado, verificar a convergência em Nash quando dois partidos escolhem plataformas para maximizar a chance de vencer.",
    "prerequisites": [
      "1B",
      "2B"
    ]
  },
  {
    "code": "7B",
    "lesson": 7,
    "title": "Wittman sob certeza",
    "outcome": "Trocar o objetivo dos partidos pela utilidade esperada da política implementada. Com mediana em 0,6 e plataformas em 0,3 e 0,9, compare o empate com a vitória certa do partido de ideal 0 se ele se mover para 0,4. Depois, verifique por que os dois partidos convergem à mediana conhecida entre seus pontos ideais.",
    "prerequisites": [
      "3A",
      "7A"
    ]
  },
  {
    "code": "8A",
    "lesson": 8,
    "title": "Imposto e transferência com renda fixa",
    "outcome": "Calcular a transferência uniforme em um orçamento balanceado e comparar a renda do eleitor com a renda média para localizar sua alíquota preferida quando a renda é fixa.",
    "prerequisites": [
      "1B",
      "1C"
    ]
  },
  {
    "code": "8B",
    "lesson": 8,
    "title": "Oferta de trabalho e base tributária",
    "outcome": "Resolver a oferta de trabalho em uma versão didática de Meltzer–Richard, recalcular a base do imposto e encontrar a alíquota ideal, conferindo o ótimo interior e as fronteiras.",
    "prerequisites": [
      "1C",
      "8A"
    ]
  },
  {
    "code": "8C",
    "lesson": 8,
    "title": "Eleitor decisivo e alíquota escolhida",
    "outcome": "Usar a hipótese de ordenação entre os eleitores para ligar preferências sobre alíquotas ao resultado majoritário. Variar a renda relativa do decisivo ou o custo de tributar e explicar o efeito sob as hipóteses adotadas.",
    "prerequisites": [
      "7A",
      "8B"
    ]
  },
  {
    "code": "9A",
    "lesson": 9,
    "title": "Agenda, votação e reserva",
    "outcome": "Especificar quem propõe, quantos votos precisa e o que cada legislador recebe se a oferta cair. Usar o caso do voto decisivo para mostrar por que votar contra a alternativa estritamente preferida é fracamente dominado.",
    "prerequisites": [
      "2A",
      "4A",
      "7A"
    ]
  },
  {
    "code": "9B",
    "lesson": 9,
    "title": "Coalizão mínima e divisão",
    "outcome": "Dado o proponente, resolver o ultimato de três legisladores. Identificar o voto de apoio menos caro e o pagamento que o proponente retém. Explicitar a convenção adotada quando a oferta iguala a reserva.",
    "prerequisites": [
      "4B",
      "4C",
      "9A"
    ]
  },
  {
    "code": "9C",
    "lesson": 9,
    "title": "Reconhecimento e pagamento esperado",
    "outcome": "Usar o exemplo da mesma rodada para calcular o pagamento antes do sorteio do proponente. Ponderar as divisões pelas probabilidades de reconhecimento e pelo desempate na escolha de parceiro, quando houver.",
    "prerequisites": [
      "3A",
      "9B"
    ]
  },
  {
    "code": "10A",
    "lesson": 10,
    "title": "Partidos e expectativas antes da eleição",
    "outcome": "Desenhar a sequência entre a definição de salários nominais, a eleição e a política escolhida. Calcular a inflação esperada dada a probabilidade de vitória de cada partido.",
    "prerequisites": [
      "3A",
      "4A"
    ]
  },
  {
    "code": "10B",
    "lesson": 10,
    "title": "Política discricionária e ciclo partidário",
    "outcome": "Dado o partido vencedor, comparar a inflação escolhida com a esperada e explicar o efeito real inicial. Comparar os dois vencedores possíveis com a mesma data de eleição para isolar o papel das preferências partidárias.",
    "prerequisites": [
      "10A"
    ]
  },
  {
    "code": "10C",
    "lesson": 10,
    "title": "Desconto e cooperação",
    "outcome": "Verificar, em um exemplo simples de compromisso com uma regra comum, quando a perda futura de cooperação, descontada, é pelo menos tão grande quanto o ganho imediato de desviar.",
    "prerequisites": [
      "2B",
      "4C",
      "10B"
    ]
  },
  {
    "code": "11A",
    "lesson": 11,
    "title": "Intervalo de barganha",
    "outcome": "Calcular os limites do intervalo de acordos aceitáveis a ambos e identificar onde ambos preferem estritamente o acordo. Localizar o papel da informação privada, do compromisso e da indivisibilidade em Fearon (1995).",
    "prerequisites": [
      "3A",
      "9A"
    ]
  },
  {
    "code": "11B",
    "lesson": 11,
    "title": "Momento do custo de sinalizar",
    "outcome": "Ler a sequência de decisões de Fearon (1997). Distinguir o custo incorrido ao enviar um sinal do custo que só se realiza se o emissor recuar.",
    "prerequisites": [
      "4A",
      "4C"
    ]
  },
  {
    "code": "11C",
    "lesson": 11,
    "title": "Equilíbrio de sinalização",
    "outcome": "Reconstruir um equilíbrio selecionado. Calcular a crença após um sinal observado com probabilidade positiva e verificar por que cada tipo e o receptor seguem as estratégias propostas.",
    "prerequisites": [
      "6A",
      "6B",
      "6C",
      "11B"
    ]
  },
  {
    "code": "12A",
    "lesson": 12,
    "title": "Mudança no poder de barganha",
    "outcome": "Representar uma mudança de poder conhecida por ambas as partes. Identificar o recurso em disputa, as ofertas possíveis e as opções de cada parte caso o acordo falhe.",
    "prerequisites": [
      "4A",
      "11A"
    ]
  },
  {
    "code": "12B",
    "lesson": 12,
    "title": "Incentivos para cumprir o acordo",
    "outcome": "Resolver a decisão futura primeiro. Determinar a menor parcela que a parte que ganha poder aceita depois da mudança e quais promessas são sustentáveis.",
    "prerequisites": [
      "4B",
      "4C",
      "12A"
    ]
  },
  {
    "code": "12C",
    "lesson": 12,
    "title": "Quando a mudança de poder impede o acordo",
    "outcome": "Comparar o melhor acordo crível com a alternativa imediata da parte que perde poder. Formular a condição de inviabilidade para a adaptação e variar o tamanho da mudança de poder.",
    "prerequisites": [
      "11A",
      "12B"
    ]
  },
  {
    "code": "13A",
    "lesson": 13,
    "title": "Tarifas, rendas setoriais e bem-estar",
    "outcome": "Usar um gráfico simples para indicar como uma tarifa afeta o setor protegido e o bem-estar agregado. Identificar quais interesses entram na decisão.",
    "prerequisites": [
      "1C"
    ]
  },
  {
    "code": "13B",
    "lesson": 13,
    "title": "Contribuições condicionadas à política",
    "outcome": "Escrever a sequência em que os lobbies oferecem contribuições dependentes da tarifa e o governo escolhe após observá-las. Interpretar a maximização do governo em uma versão reduzida.",
    "prerequisites": [
      "1C",
      "4A",
      "4C",
      "13A"
    ]
  },
  {
    "code": "13C",
    "lesson": 13,
    "title": "Organização política e proteção",
    "outcome": "Comparar setores organizados e desorganizados sob as hipóteses da versão escolhida. Explicar como o interesse de cada lobby em alterar a tarifa dá origem à contribuição condicionada.",
    "prerequisites": [
      "2B",
      "13B"
    ]
  }
];
