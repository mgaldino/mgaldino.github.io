// Gerado por site-programa-curso.
const CURSO = {
  "curso": {
    "titulo": "Teoria dos Jogos",
    "codigo": "FLP0464",
    "periodo": "1º semestre de 2027",
    "situacao": "Agenda preliminar",
    "idioma": "pt-BR",
    "resumo": "Uma introdução crítica à teoria dos jogos com aplicações em ciência política e relações internacionais. O curso ensina a analisar decisões estratégicas, refazer os passos de um modelo e usar o mesmo raciocínio em novos problemas.",
    "nome_curto": "Teoria dos Jogos",
    "horario": "16 encontros às quintas · Pausas em 25/03 e 27/05",
    "ensino_url": "https://mgaldino.github.io/ensino/#flp0464"
  },
  "aulas": [
    {
      "id": "aula-1",
      "rotulo": "Aula 1",
      "data": "2027-03-04",
      "titulo": "Apresentação do curso e dinâmica das aulas",
      "resumo": "O que é teoria dos jogos? Aplicações práticas. Jogos em forma normal: definições e exemplos simples.",
      "topicos": [
        {
          "id": "topico-1a",
          "rotulo": "1A",
          "titulo": "Interação estratégica",
          "resumo": "Uma decisão é estratégica quando seu resultado depende também das escolhas de outras pessoas. A aula introduz essa ideia com exemplos."
        },
        {
          "id": "topico-1b",
          "rotulo": "1B",
          "titulo": "Representação em forma normal",
          "resumo": "A forma normal organiza quem joga, as estratégias à disposição de cada jogador e os resultados que cada combinação produz."
        }
      ]
    },
    {
      "id": "aula-2",
      "rotulo": "Aula 2",
      "data": "2027-03-11",
      "titulo": "Preferências e racionalidade",
      "resumo": "Preferências, utilidade e funções de utilidade. Racionalidade dos agentes. Representação de jogos e análise de exemplos.",
      "secoes": [
        {
          "titulo": "Poliarquia · Associação de bairro",
          "itens": [
            "Disputar uma eleição e comparar o que conta como um bom resultado para os perfis carreirista e de convicção."
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "18 de março"
          ]
        }
      ],
      "topicos": [
        {
          "id": "topico-2a",
          "rotulo": "2A",
          "titulo": "Preferências, utilidade e escolha",
          "resumo": "As preferências ordenam as alternativas e a utilidade representa essa ordem. No exercício da associação, os dois perfis avaliam o resultado da eleição de maneiras diferentes."
        },
        {
          "id": "topico-2b",
          "rotulo": "2B",
          "titulo": "Representação e análise de jogos",
          "resumo": "Os exemplos da aula exercitam a passagem de uma situação estratégica para sua representação em um jogo.",
          "depende_de": [
            {
              "id": "topico-1b",
              "tipo": "preparacao",
              "motivo": "Os exemplos reutilizam os elementos da representação introduzidos na primeira aula."
            }
          ]
        }
      ]
    },
    {
      "id": "aula-3",
      "rotulo": "Aula 3",
      "data": "2027-03-18",
      "titulo": "Incerteza e utilidade esperada",
      "resumo": "Definição e conceitos fundamentais.",
      "depende_de": [
        {
          "id": "topico-2a",
          "tipo": "preparacao",
          "motivo": "A utilidade esperada pondera as utilidades atribuídas aos resultados."
        }
      ]
    },
    {
      "id": "aula-4",
      "rotulo": "Aula 4",
      "data": "2027-04-01",
      "titulo": "Jogos na forma normal",
      "resumo": "Estratégias estritamente dominadas, eliminação iterada de estratégias dominadas e racionalizabilidade.",
      "topicos": [
        {
          "id": "topico-4a",
          "rotulo": "4A",
          "titulo": "Estratégias estritamente dominadas",
          "resumo": "Compare duas estratégias de um jogador mantendo fixa a escolha dos outros. Uma estratégia é estritamente dominada se houver uma alternativa que renda mais contra qualquer escolha dos demais.",
          "depende_de": [
            {
              "id": "topico-1b",
              "tipo": "preparacao",
              "motivo": "As estratégias e os pagamentos da forma normal permitem fazer a comparação."
            }
          ]
        },
        {
          "id": "topico-4b",
          "rotulo": "4B",
          "titulo": "Eliminação iterada e racionalizabilidade",
          "resumo": "Elimine estratégias estritamente dominadas, reavalie as que restaram e relacione o procedimento à racionalizabilidade.",
          "depende_de": [
            {
              "id": "topico-4a",
              "tipo": "preparacao",
              "motivo": "Cada passo exige identificar uma estratégia estritamente dominada."
            }
          ]
        }
      ]
    },
    {
      "id": "aula-5",
      "rotulo": "Aula 5",
      "data": "2027-04-08",
      "titulo": "Equilíbrio de Nash",
      "resumo": "Melhores respostas e equilíbrio de Nash em estratégias puras. Aplicações ao jogo P-beauty e ao modelo de competição eleitoral.",
      "topicos": [
        {
          "id": "topico-5a",
          "rotulo": "5A",
          "titulo": "Melhores respostas e Nash puro",
          "resumo": "Uma melhor resposta rende o maior pagamento possível dadas as escolhas dos outros jogadores. Em um equilíbrio de Nash, a estratégia de cada jogador é uma melhor resposta às estratégias dos demais.",
          "depende_de": [
            {
              "id": "topico-1b",
              "tipo": "preparacao",
              "motivo": "Os pagamentos e as estratégias disponíveis na forma normal são a base para identificar melhores respostas."
            }
          ]
        },
        {
          "id": "topico-5b",
          "rotulo": "5B",
          "titulo": "Jogo P-beauty",
          "resumo": "Use o jogo P-beauty para analisar como uma escolha responde ao que se espera que os demais jogadores escolham.",
          "depende_de": [
            {
              "id": "topico-5a",
              "tipo": "preparacao",
              "motivo": "O exercício aplica a noção de melhor resposta a uma previsão sobre o comportamento dos outros."
            }
          ]
        },
        {
          "id": "topico-5c",
          "rotulo": "5C",
          "titulo": "Competição eleitoral",
          "resumo": "Use o modelo de competição eleitoral para avaliar as melhores respostas das chapas. No Conselho da Região em Poliarquia, pergunte como a entrada de uma terceira chapa afeta as escolhas das duas que já concorriam.",
          "depende_de": [
            {
              "id": "topico-5a",
              "tipo": "preparacao",
              "motivo": "Os equilíbrios nas escolhas dos candidatos são analisados por melhores respostas."
            }
          ]
        }
      ],
      "secoes": [
        {
          "titulo": "Poliarquia · Conselho da região",
          "itens": [
            "Prever o que acontece quando entra uma terceira chapa e usar melhores respostas para analisar como as duas chapas iniciais poderiam reagir."
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "15 de abril"
          ]
        }
      ],
      "depende_de": [
        {
          "id": "topico-4b",
          "tipo": "preparacao",
          "motivo": "A eliminação estrita reduz os perfis a examinar, pois uma estratégia estritamente dominada nunca é uma melhor resposta."
        }
      ]
    },
    {
      "id": "aula-6",
      "rotulo": "Aula 6",
      "data": "2027-04-15",
      "titulo": "Equilíbrio de Nash em estratégias mistas",
      "resumo": "Probabilidades sobre estratégias puras, utilidade esperada e melhores respostas. No equilíbrio, cada jogador atribui probabilidade positiva apenas às estratégias puras que maximizam a sua utilidade esperada.",
      "topicos": [
        {
          "id": "topico-6a",
          "rotulo": "6A",
          "titulo": "Misturas e utilidade esperada",
          "resumo": "Uma estratégia mista atribui probabilidades às estratégias puras. Use essas probabilidades para calcular a utilidade esperada de responder a uma mistura.",
          "depende_de": [
            {
              "id": "aula-3",
              "tipo": "preparacao",
              "motivo": "O cálculo retoma a utilidade esperada para ponderar os resultados possíveis."
            }
          ]
        },
        {
          "id": "topico-6b",
          "rotulo": "6B",
          "titulo": "Nash em estratégias mistas",
          "resumo": "Dada a mistura dos demais, só as estratégias puras que maximizam a utilidade esperada podem receber probabilidade positiva no equilíbrio. Se mais de uma recebe probabilidade positiva, o jogador fica indiferente entre elas.",
          "depende_de": [
            {
              "id": "topico-6a",
              "tipo": "preparacao",
              "motivo": "Os valores esperados permitem comparar as estratégias puras contra a mistura."
            },
            {
              "id": "topico-5a",
              "tipo": "preparacao",
              "motivo": "O critério de melhor resposta também se aplica quando o adversário usa uma mistura."
            }
          ]
        }
      ],
      "depende_de": [
        {
          "id": "aula-5",
          "tipo": "preparacao",
          "motivo": "A condição de melhores respostas mútuas se mantém, agora comparando utilidades esperadas diante das misturas dos demais."
        }
      ]
    },
    {
      "id": "aula-7",
      "rotulo": "Aula 7",
      "data": "2027-04-22",
      "titulo": "Estratégias mistas",
      "resumo": "Continuação e aplicações. Calcular os equilíbrios em estratégias mistas e verificar como as misturas mudam quando mudam os pagamentos.",
      "depende_de": [
        {
          "id": "topico-6b",
          "tipo": "preparacao",
          "motivo": "As aplicações retomam as condições de melhor resposta para calcular e reavaliar misturas."
        }
      ],
      "secoes": [
        {
          "titulo": "Poliarquia · Campanha a vereador",
          "itens": [
            "Usar os pagamentos esperados para calcular uma mistura de visitas e reavaliá-la quando muda a pesquisa."
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "29 de abril"
          ]
        }
      ]
    },
    {
      "id": "aula-8",
      "rotulo": "Aula 8",
      "data": "2027-04-29",
      "titulo": "Jogos na forma extensiva",
      "resumo": "Representação em árvores de decisão e introdução à indução retroativa.",
      "topicos": [
        {
          "id": "topico-8a",
          "rotulo": "8A",
          "titulo": "Árvores de decisão",
          "resumo": "Represente a ordem das decisões, as alternativas em cada nó e os resultados ao fim de cada ramo."
        },
        {
          "id": "topico-8b",
          "rotulo": "8B",
          "titulo": "Introdução à indução retroativa",
          "resumo": "Examine as escolhas nos últimos nós de uma árvore e use o que acontece ali para analisar as decisões anteriores.",
          "depende_de": [
            {
              "id": "topico-8a",
              "tipo": "preparacao",
              "motivo": "A árvore indica em que ordem resolver os nós de decisão."
            }
          ]
        }
      ]
    },
    {
      "id": "aula-9",
      "rotulo": "Aula 9",
      "data": "2027-05-06",
      "titulo": "Jogos na forma extensiva",
      "resumo": "Árvores de decisão, indução reversa e racionalidade sequencial.",
      "topicos": [
        {
          "id": "topico-9a",
          "rotulo": "9A",
          "titulo": "Árvores e indução reversa",
          "resumo": "Retome a representação em árvore e examine as escolhas começando pelos nós finais.",
          "depende_de": [
            {
              "id": "topico-8b",
              "tipo": "preparacao",
              "motivo": "A aula retoma o procedimento de resolver a árvore olhando primeiro as decisões finais."
            }
          ]
        },
        {
          "id": "topico-9b",
          "rotulo": "9B",
          "titulo": "Racionalidade sequencial",
          "resumo": "A racionalidade sequencial exige avaliar se a decisão faz sentido diante da história até aquele ponto do jogo.",
          "depende_de": [
            {
              "id": "topico-9a",
              "tipo": "preparacao",
              "motivo": "A indução em árvores fornece exemplos de escolhas ótimas depois de diferentes histórias."
            },
            {
              "id": "topico-5a",
              "tipo": "preparacao",
              "motivo": "A comparação de desvios unilaterais reaparece quando se avalia a melhor decisão em cada ponto do jogo."
            }
          ]
        }
      ]
    },
    {
      "id": "aula-10",
      "rotulo": "Aula 10",
      "data": "2027-05-13",
      "titulo": "Equilíbrio perfeito de subjogo",
      "resumo": "Jogos sequenciais e aplicações.",
      "depende_de": [
        {
          "id": "topico-9b",
          "tipo": "preparacao",
          "motivo": "A perfeição em subjogos compara o que cada jogador prefere fazer nas continuações do jogo."
        },
        {
          "id": "aula-5",
          "tipo": "preparacao",
          "motivo": "Um equilíbrio perfeito em subjogos precisa ser um equilíbrio de Nash no jogo inteiro e em cada subjogo."
        }
      ]
    },
    {
      "id": "aula-11",
      "rotulo": "Aula 11",
      "data": "2027-05-20",
      "titulo": "Modelos de barganha",
      "resumo": "Modelo de Rubinstein e jogo do ultimato.",
      "topicos": [
        {
          "id": "topico-11a",
          "rotulo": "11A",
          "titulo": "Modelo de Rubinstein",
          "resumo": "O modelo organiza a barganha como uma sequência de ofertas alternadas. As partes avaliam aceitar uma oferta considerando o que podem obter se negociarem depois.",
          "depende_de": [
            {
              "id": "aula-10",
              "tipo": "preparacao",
              "motivo": "A perfeição em subjogos orienta a análise das decisões depois de cada histórico de ofertas e rejeições."
            }
          ]
        },
        {
          "id": "topico-11b",
          "rotulo": "11B",
          "titulo": "Jogo do ultimato",
          "resumo": "Uma parte propõe uma divisão. A outra decide se aceita a oferta ou se rejeita, provocando o desfecho previsto para o desacordo.",
          "depende_de": [
            {
              "id": "topico-9a",
              "tipo": "preparacao",
              "motivo": "A árvore do ultimato pode ser lida a partir da decisão final de aceitar ou rejeitar."
            },
            {
              "id": "aula-10",
              "tipo": "preparacao",
              "motivo": "A perfeição em subjogos exclui ameaças de rejeição que o receptor não teria incentivo a cumprir ao receber a oferta."
            }
          ]
        }
      ]
    },
    {
      "id": "aula-12",
      "rotulo": "Aula 12",
      "data": "2027-06-03",
      "titulo": "Barganha legislativa",
      "resumo": "No modelo de Baron–Ferejohn, um legislador é reconhecido para propor uma divisão de recursos. Sob regra fechada, a proposta é votada por maioria sem emendas. Vamos estudar como se forma a coalizão vencedora e como o valor de continuar a negociação depois de uma rejeição afeta as ofertas e os votos.",
      "topicos": [
        {
          "id": "topico-12a",
          "rotulo": "12A",
          "titulo": "Propostas, maioria e coalizões",
          "resumo": "No modelo de Baron–Ferejohn com regra fechada, quem é reconhecido tem a iniciativa de propor uma divisão. A proposta precisa de maioria para ser aprovada. Compare as coalizões que dão esse apoio e o que cada uma deixa ao proponente.",
          "depende_de": [
            {
              "id": "topico-4a",
              "tipo": "preparacao",
              "motivo": "Baron e Ferejohn excluem estratégias fracamente dominadas na votação. Votar contra a alternativa estritamente preferida dá o mesmo resultado quando o voto não decide e um resultado pior quando decide."
            },
            {
              "id": "topico-8a",
              "tipo": "preparacao",
              "motivo": "A árvore separa a escolha do proponente, a proposta, a votação e a continuação em caso de rejeição."
            }
          ]
        },
        {
          "id": "topico-12b",
          "rotulo": "12B",
          "titulo": "Rejeição e valor de continuação",
          "resumo": "Avalie a proposta atual em relação ao valor esperado de negociar outra rodada. Em Poliarquia, use essa comparação para explicar o que muda se a primeira proposta de coalizão na Câmara é rejeitada.",
          "depende_de": [
            {
              "id": "topico-12a",
              "tipo": "preparacao",
              "motivo": "As regras de proposta e votação definem quando a proposta passa e quando começa outra rodada."
            },
            {
              "id": "topico-11b",
              "tipo": "preparacao",
              "motivo": "A decisão de aceitar ou rejeitar estudada no ultimato prepara a comparação com o que se espera obter depois da rejeição."
            },
            {
              "id": "topico-11a",
              "tipo": "preparacao",
              "motivo": "Como no modelo de Rubinstein, o valor de continuar a negociação ajuda a determinar quanto exigir para aceitar a oferta atual."
            }
          ]
        }
      ],
      "secoes": [
        {
          "titulo": "Poliarquia · Câmara",
          "itens": [
            "Comparar duas coalizões e analisar o que muda quando a primeira proposta é rejeitada. Relacionar a comparação ao apoio necessário para aprovar a proposta e ao valor de continuar a negociação."
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "10 de junho"
          ]
        }
      ],
      "depende_de": [
        {
          "id": "aula-10",
          "tipo": "preparacao",
          "motivo": "A análise exige que propostas e votos formem um equilíbrio em cada subjogo, inclusive após uma rejeição."
        }
      ]
    },
    {
      "id": "aula-13",
      "rotulo": "Aula 13",
      "data": "2027-06-10",
      "titulo": "Jogos bayesianos",
      "resumo": "Introdução aos jogos com assimetria de informação e tipos.",
      "secoes": [
        {
          "titulo": "Poliarquia · Sondagem do bairro (atividade provisória)",
          "itens": [
            "Retomar a sondagem do bairro para analisar como duas perguntas mudam a inferência sobre a preferência de um eleitor."
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "17 de junho (data prevista)"
          ]
        }
      ],
      "topicos": [
        {
          "id": "topico-13a",
          "rotulo": "13A",
          "titulo": "Assimetria de informação",
          "resumo": "A aula introduz situações em que os jogadores decidem com informações diferentes sobre características relevantes do jogo."
        },
        {
          "id": "topico-13b",
          "rotulo": "13B",
          "titulo": "Tipos de jogador",
          "resumo": "O tipo representa uma característica relevante para a decisão. Conhecer o próprio tipo e ter informação incompleta sobre o do outro muda o problema estratégico.",
          "depende_de": [
            {
              "id": "topico-13a",
              "tipo": "preparacao",
              "motivo": "Os tipos permitem representar quem tem informação sobre cada característica."
            }
          ]
        }
      ],
      "depende_de": [
        {
          "id": "topico-1b",
          "tipo": "preparacao",
          "motivo": "A forma normal é retomada com estratégias puras que atribuem uma ação a cada tipo possível do jogador."
        },
        {
          "id": "aula-3",
          "tipo": "preparacao",
          "motivo": "Cada tipo calcula a utilidade esperada de uma ação usando as probabilidades dos tipos dos demais, dado o que observa."
        },
        {
          "id": "aula-5",
          "tipo": "preparacao",
          "motivo": "O conceito de melhor resposta permite verificar se algum tipo ganharia ao mudar de ação, dadas suas crenças e as estratégias dos demais."
        }
      ]
    },
    {
      "id": "aula-14",
      "rotulo": "Aula 14",
      "data": "2027-06-17",
      "titulo": "Jogos bayesianos: sinalização",
      "resumo": "Modelos de sinalização.",
      "depende_de": [
        {
          "id": "topico-13b",
          "tipo": "preparacao",
          "motivo": "Um jogo de sinalização usa tipos para representar o que o emissor sabe sobre si e o receptor precisa inferir."
        },
        {
          "id": "aula-8",
          "tipo": "preparacao",
          "motivo": "A árvore organiza o sorteio do tipo pela Natureza, a escolha do sinal pelo emissor e a resposta de quem observa o sinal."
        },
        {
          "id": "topico-9b",
          "tipo": "preparacao",
          "motivo": "A racionalidade sequencial exige que a resposta do receptor seja ótima dadas as crenças depois de cada sinal."
        },
        {
          "id": "aula-5",
          "tipo": "preparacao",
          "motivo": "O teste de desvios unilaterais reaparece na comparação dos sinais que cada tipo de emissor poderia enviar."
        }
      ]
    },
    {
      "id": "aula-15",
      "rotulo": "Aula 15",
      "data": "2027-06-24",
      "titulo": "Revisão"
    },
    {
      "id": "aula-16",
      "rotulo": "Aula 16",
      "data": "2027-07-01",
      "titulo": "Prova",
      "resumo": "Prova final composta de uma seleção dos exercícios feitos em casa, conforme a seção de avaliação do programa."
    }
  ],
  "trilhas": [
    {
      "titulo": "Fundamentos e forma normal",
      "aulas": [
        "aula-1",
        "aula-2",
        "aula-3",
        "aula-4",
        "aula-5"
      ]
    },
    {
      "titulo": "Equilíbrio e jogos sequenciais",
      "aulas": [
        "aula-6",
        "aula-7",
        "aula-8",
        "aula-9",
        "aula-10"
      ]
    },
    {
      "titulo": "Barganha, informação e revisão",
      "aulas": [
        "aula-11",
        "aula-12",
        "aula-13",
        "aula-14",
        "aula-15",
        "aula-16"
      ]
    }
  ],
  "agenda": [
    {
      "data": "2027-03-18",
      "titulo": "Entrega de Poliarquia — Associação de bairro"
    },
    {
      "data": "2027-03-25",
      "titulo": "Sem aula — Semana Santa"
    },
    {
      "data": "2027-04-15",
      "titulo": "Entrega de Poliarquia — Conselho da região"
    },
    {
      "data": "2027-04-29",
      "titulo": "Entrega de Poliarquia — Campanha a vereador"
    },
    {
      "data": "2027-05-27",
      "titulo": "Sem aula — Corpus Christi"
    },
    {
      "data": "2027-06-10",
      "titulo": "Entrega de Poliarquia — Câmara"
    },
    {
      "data": "2027-06-17",
      "titulo": "Entrega prevista de Poliarquia — Sondagem do bairro",
      "resumo": "Atividade provisória."
    },
    {
      "data": "2027-07-22",
      "titulo": "Recuperação (data proposta)"
    }
  ],
  "pratica": [
    {
      "titulo": "Associação de bairro",
      "aula": "aula-2",
      "topico": "topico-2a",
      "texto": "Disputar uma eleição e comparar o que conta como um bom resultado para os perfis carreirista e de convicção. Entrega em 18/03."
    },
    {
      "titulo": "Conselho da região",
      "aula": "aula-5",
      "topico": "topico-5c",
      "texto": "Prever o que acontece quando entra uma terceira chapa e usar melhores respostas para analisar como as duas chapas iniciais poderiam reagir. Entrega em 15/04."
    },
    {
      "titulo": "Campanha a vereador",
      "aula": "aula-7",
      "topico": "aula-7",
      "texto": "Usar os pagamentos esperados para calcular uma mistura de visitas e reavaliá-la quando muda a pesquisa. Entrega em 29/04."
    },
    {
      "titulo": "Câmara",
      "aula": "aula-12",
      "topico": "topico-12b",
      "texto": "Comparar duas coalizões e analisar o que muda quando a primeira proposta é rejeitada. Relacionar a comparação ao apoio necessário para aprovar a proposta e ao valor de continuar a negociação. Entrega em 10/06."
    },
    {
      "titulo": "Sondagem do bairro (provisória)",
      "aula": "aula-13",
      "topico": "topico-13b",
      "texto": "Retomar a sondagem do bairro para analisar como duas perguntas mudam a inferência sobre a preferência de um eleitor. Atividade provisória. Entrega prevista para 17/06."
    }
  ],
  "livro": {
    "titulo": "Introdução à Teoria dos Jogos para Ciências Sociais",
    "url": "https://mgaldino.github.io/Teoria-dos-Jogos/",
    "aulas": [
      {
        "aula": "aula-1",
        "trechos": [
          {
            "titulo": "§4.3 · Jogos na forma normal ou estratégica",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-na-forma-normal.html#jogos-na-forma-normal-ou-estrat%C3%A9gica"
          }
        ],
        "atividade": "No Dilema do Prisioneiro, identifique os jogadores e as escolhas de cada um. Mantenha fixa a confissão da primeira pessoa. O que muda para ela se a segunda troca o silêncio pela confissão?",
        "resposta": "Os dois presos escolhem entre confessar e ficar em silêncio. Com a primeira pessoa confessando, os pagamentos passam de (0, −20) para (−10, −10) quando a segunda confessa. A primeira perde 10 na escala da matriz, embora tenha mantido sua escolha."
      },
      {
        "aula": "aula-2",
        "trechos": [
          {
            "titulo": "§2.5 · O exemplo dos sucos de limão",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/racionalidade-e-rela%C3%A7%C3%B5es-de-prefer%C3%AAncia.html#fun%C3%A7%C3%B5es-de-payoff"
          }
        ],
        "atividade": "Ordene os três sucos do livro pelo lucro de vender uma unidade. Depois, suponha que produzir o de alta qualidade passe a custar 20, com o preço de venda ainda em 32. Qual das três opções você escolheria?",
        "resposta": "Os lucros originais são 5, 10 e 7 para as qualidades baixa, média e alta. A média vem primeiro. Com o novo custo, o lucro da alta sobe a 12 e ela passa a ser preferida."
      },
      {
        "aula": "aula-3",
        "trechos": [
          {
            "titulo": "Exercício 3.5 · A escolha de Alice",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/incerteza-risco-e-utilidade-esperada.html#exr:unnamed-chunk-18"
          }
        ],
        "atividade": "Compare o emprego seguro e o empreendimento de Alice. Primeiro use a renda esperada. Depois calcule a utilidade esperada atribuindo a cada renda uma utilidade igual à sua raiz quadrada. A escolha muda?",
        "resposta": "A renda esperada é de 55 mil no empreendimento e 50 mil no emprego. Com a raiz quadrada, a utilidade esperada do empreendimento é 208,11 e a do emprego é 223,61. A primeira comparação favorece empreender. A segunda favorece o emprego seguro."
      },
      {
        "aula": "aula-4",
        "trechos": [
          {
            "titulo": "§5.5 · Eliminação iterativa de estratégias estritamente dominadas",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/solucao-de-um-jogo.html#elimina%C3%A7%C3%A3o-iterativa-de-estrat%C3%A9gias-estritamente-dominadas-iesds-em-ingl%C3%AAs-eieed-em-pt"
          }
        ],
        "atividade": "Na matriz com Alto, Médio e Baixo, risque uma estratégia por vez. Em cada passo, diga qual alternativa rende estritamente mais contra todas as escolhas do outro jogador que ainda estão na matriz.",
        "resposta": "Uma sequência é eliminar Baixo por Médio, Esquerda por Centro, Alto por Médio e Direita por Centro. Resta (Médio, Centro), com pagamentos (1, 5). A comparação de cada passo usa a matriz que sobrou do passo anterior."
      },
      {
        "aula": "aula-5",
        "trechos": [
          {
            "titulo": "§6.6 · Competição eleitoral sem incerteza",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash.html#aplica%C3%A7%C3%A3o---competi%C3%A7%C3%A3o-eleitoral-sem-incerteza"
          }
        ],
        "atividade": "No exemplo com 101 eleitores, A anuncia −9 e B anuncia 12. Calcule o placar pelo ponto médio entre as plataformas. Depois mantenha A em −9 e leve B a 0. O perfil original passa no teste de Nash?",
        "resposta": "O primeiro ponto médio é 1,5. A vence por 52 a 49. Com B em 0, o ponto médio vai a −4,5 e B vence por 55 a 46. Como B melhora mudando sozinho, o perfil original falha no teste de Nash."
      },
      {
        "aula": "aula-6",
        "trechos": [
          {
            "titulo": "Cap. 7 · Cara ou coroa",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash-em-estrat%C3%A9gias-mistas.html#equil%C3%ADbrio-de-nash-em-estrat%C3%A9gias-mistas"
          }
        ],
        "atividade": "Na matriz de cara ou coroa, chame de q a probabilidade de o jogador 2 escolher cara. Que pagamento esperado cada escolha dá ao jogador 1? Qual valor de q permite que ele sorteie entre as duas escolhas em equilíbrio?",
        "resposta": "Para o jogador 1, cara rende 2q − 1 e coroa rende 1 − 2q. Igualando os dois, q = 1/2. A indiferença do jogador 2 também exige que o primeiro escolha cara com probabilidade 1/2."
      },
      {
        "aula": "aula-7",
        "trechos": [
          {
            "titulo": "Cap. 7 · Campanha em dois estados, antes de Pedra, papel, tesoura",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash-em-estrat%C3%A9gias-mistas.html#equil%C3%ADbrio-de-nash-em-estrat%C3%A9gias-mistas"
          }
        ],
        "atividade": "No quadro das duas candidatas, localize o caso em que a candidata 1 vai a B e a 2 vai a A. Uma pesquisa reduz a chance de vitória da 1 nesse caso de 0,9 para 0,7. Antes de olhar o resultado no livro, preveja quem passará a ir mais a A e refaça as duas condições de indiferença.",
        "resposta": "Antes da pesquisa, cada candidata escolhe A com probabilidade 3/7. Depois, a probabilidade vai a 1/5 para a candidata 1 e a 3/5 para a 2. O aumento das visitas da candidata 2 a A muda os incentivos da candidata 1."
      },
      {
        "aula": "aula-8",
        "trechos": [
          {
            "titulo": "§8.2 · A árvore de Bach e Stravinski",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-din%C3%A2micos.html#jogo-na-forma-extensiva"
          }
        ],
        "atividade": "Na Figura 8.1, marque quem decide primeiro, os nós em que Nina escolhe e os resultados ao fim dos ramos. Se Serena escolher Bach, siga esse ramo e encontre a melhor resposta de Nina.",
        "resposta": "Serena está na raiz. Nina decide em dois nós, um após cada escolha de Serena. Há quatro resultados terminais. Depois de Bach, Nina também escolhe Bach, pois recebe 1 em vez de 0."
      },
      {
        "aula": "aula-9",
        "trechos": [
          {
            "titulo": "§9.2 · Racionalidade sequencial e indução reversa",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/credibilidade-e-racionalidade-sequencial.html#racionalidade-sequencial-e-indu%C3%A7%C3%A3o-reversa"
          },
          {
            "titulo": "§8.3 · A árvore do jogo da confiança",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-din%C3%A2micos.html#jogo-da-confian%C3%A7a"
          }
        ],
        "atividade": "Comece pelo fim do jogo da confiança. Suponha que o jogador 2 prometeu cooperar. O que ele escolheria se o jogador 1 de fato confiasse? Com essa previsão, o que o primeiro jogador faz?",
        "resposta": "Após a confiança, o jogador 2 prefere não cooperar, pois recebe 2 em vez de 1. Ao prever isso, o jogador 1 escolhe não confiar e recebe 0 em vez de −1. A avaliação da promessa exige resolver um nó que fica fora do caminho de equilíbrio."
      },
      {
        "aula": "aula-10",
        "trechos": [
          {
            "titulo": "§9.4 · Equilíbrio perfeito em subjogos",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/credibilidade-e-racionalidade-sequencial.html#equil%C3%ADbrio-de-nash-perfeito-de-subjogo"
          },
          {
            "titulo": "§9.5 · Exercício de Rosa, Ernesto e Karl",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/credibilidade-e-racionalidade-sequencial.html#exerc%C3%ADcios-5"
          }
        ],
        "atividade": "No exercício de Rosa, Ernesto e Karl, marque os nós que iniciam subjogos. Resolva as escolhas de trás para frente e diga quem Karl põe para jogar primeiro.",
        "resposta": "Há sete subjogos, contando o jogo inteiro. Quem decide em segundo acompanha a escolha de quem abriu a rodada. Rosa começa por Berlim e Ernesto por Havana. Karl escolhe Ernesto, e os dois terminam em Havana."
      },
      {
        "aula": "aula-11",
        "trechos": [
          {
            "titulo": "§10.2 · Jogo do ultimato",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#jogo-do-ultimato"
          },
          {
            "titulo": "§10.6.1 · Valor de continuação em Rubinstein",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#valor-de-continua%C3%A7%C3%A3o"
          }
        ],
        "atividade": "Serena oferece uma divisão de um bolo a Martín. Encontre a menor parcela que ele aceita no ultimato com desacordo zero e depois no jogo de ofertas alternadas sem prazo final. Use desconto comum de 1/2 e aceitação na indiferença.",
        "resposta": "Martín aceita zero no ultimato. Em Rubinstein, Serena fica com 2/3 e Martín recebe 1/3. Ao rejeitar, ele pode propor na rodada seguinte e obter 2/3, que valem (1/2) × (2/3) = 1/3 hoje."
      },
      {
        "aula": "aula-12",
        "trechos": [
          {
            "titulo": "§10.7 · O modelo de Baron–Ferejohn",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#modelo-de-baron-ferejohn-de-bargana-legislativa"
          },
          {
            "titulo": "§10.9 · Modelo de dois períodos",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#modelo-de-dois-per%C3%ADodos"
          }
        ],
        "atividade": "Aplique o modelo de dois períodos a três legisladores que dividem 1. A proposta passa por maioria, cada legislador tem a mesma chance de propor na rodada seguinte, o desconto é 3/5 e o desacordo final vale zero. Com voto favorável na indiferença, quanto é preciso oferecer a outro legislador para aprovar a primeira proposta?",
        "resposta": "No último período, quem propõe pode ficar com 1. Por isso, o valor presente de rejeitar no primeiro período é (3/5) × (1/3) = 1/5 para cada legislador. O proponente oferece 1/5 a um dos outros dois, reúne a maioria e retém 4/5."
      },
      {
        "aula": "aula-13",
        "trechos": [
          {
            "titulo": "§11.3 · Incumbente democrata ou golpista",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-bayesianos.html#jogo-bayesiano-incumbente-democrata-ou-golpista"
          }
        ],
        "atividade": "Nas duas matrizes do livro, suponha que ambos os tipos de incumbente escolham não cooperar. Qual é a melhor resposta da oposição se ela atribui 75% de chance ao tipo democrata? E se atribui 25%?",
        "resposta": "Com 75%, cooperar rende 1,75 e não cooperar rende 1,25 em expectativa. Com 25%, os valores se invertem. O limiar é 50%. As duas respostas foram calculadas mantendo fixas as ações de cada tipo de incumbente."
      },
      {
        "aula": "aula-14",
        "trechos": [
          {
            "titulo": "Cap. 11 · Como um júri atualiza a crença após um sinal",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-bayesianos.html#aplica%C3%A7%C3%A3o---vota%C3%A7%C3%A3o-em-um-j%C3%BAri"
          }
        ],
        "atividade": "Use o cálculo do júri numa extensão do exercício do incumbente. Os dois tipos são igualmente prováveis. O democrata sempre aceita fiscalização independente e o golpista aceita em um quarto dos casos. Qual a probabilidade de ser democrata após uma aceitação? E após uma recusa?",
        "resposta": "Após a aceitação, a probabilidade é (1/2) ÷ [(1/2) + (1/2) × (1/4)] = 4/5. Após recusa, é zero. Isso atualiza as crenças dadas as escolhas de sinal. Para verificar equilíbrio, avalie também se cada tipo prefere a escolha de sinal que lhe foi atribuída."
      },
      {
        "aula": "aula-15",
        "trechos": [
          {
            "titulo": "Exercício 11.4 · Comparar conceitos de solução",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-bayesianos.html#exr:unnamed-chunk-82"
          }
        ],
        "atividade": "Faça uma ficha de quatro linhas. Para cada conceito, escreva o teste que faria em um exemplo: eliminação estrita, Nash, perfeição em subjogos e Nash bayesiano. Use, respectivamente, as matrizes da Aula 4, a eleição da Aula 5, a árvore da Aula 10 e o incumbente da Aula 13.",
        "resposta": "Na eliminação estrita, procure uma alternativa que dê pagamento estritamente maior contra cada perfil restante dos demais. Em Nash, procure um desvio unilateral lucrativo. Para a perfeição, repita o teste de Nash em cada subjogo. Em Nash bayesiano, confira a melhor resposta esperada de cada tipo, dadas as suas crenças."
      },
      {
        "aula": "aula-16",
        "trechos": [
          {
            "titulo": "§6.3 · O jogo dos números de 1 a 9",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash.html#equil%C3%ADbrio-de-nash-1"
          }
        ],
        "atividade": "Para revisar antes da prova, volte ao jogo dos números. Se a soma for no máximo 10, cada jogadora fica com o número que escolheu. Acima de 10, ambas recebem zero. Justifique por que (4, 6) é Nash e encontre um desvio lucrativo em (3, 6).",
        "resposta": "Em (4, 6), aumentar o número faz a soma ultrapassar 10 e reduzir diminui o próprio pagamento. Em (3, 6), a primeira jogadora ganha ao mudar de 3 para 4. Essa mudança mantém a soma dentro do limite."
      }
    ],
    "topicos": [
      {
        "topico": "topico-1a",
        "trechos": [
          {
            "titulo": "§1.2 · Dilema da ação coletiva",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/introdu%C3%A7%C3%A3o.html#dilema-da-a%C3%A7%C3%A3o-coletiva"
          }
        ],
        "orientacao": "No dilema da ação coletiva, compare o ganho de todos quando o grupo coopera com o incentivo de uma pessoa a não contribuir, mantendo fixas as escolhas dos demais."
      },
      {
        "topico": "topico-1b",
        "trechos": [
          {
            "titulo": "§4.3 · Jogos na forma normal ou estratégica",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-na-forma-normal.html#jogos-na-forma-normal-ou-estrat%C3%A9gica"
          }
        ],
        "orientacao": "Na matriz do Dilema do Prisioneiro, identifique quem joga, quais estratégias estão disponíveis e como ler os dois pagamentos em uma mesma célula."
      },
      {
        "topico": "topico-2a",
        "trechos": [
          {
            "titulo": "§2.1 · Tomada de decisão",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/racionalidade-e-rela%C3%A7%C3%B5es-de-prefer%C3%AAncia.html#tomada-de-decis%C3%A3o"
          },
          {
            "titulo": "§2.5 · Funções de payoff e o exemplo dos sucos",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/racionalidade-e-rela%C3%A7%C3%B5es-de-prefer%C3%AAncia.html#fun%C3%A7%C3%B5es-de-payoff"
          },
          {
            "titulo": "§2.6 · Utilidade ordinal",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/racionalidade-e-rela%C3%A7%C3%B5es-de-prefer%C3%AAncia.html#utilidade-ordinal"
          }
        ],
        "orientacao": "Separe a ação escolhida do resultado que ela produz. No exemplo dos sucos, ordene as opções pelo lucro e verifique por que somar 10 a todos os valores preserva a preferência e a escolha."
      },
      {
        "topico": "topico-2b",
        "trechos": [
          {
            "titulo": "§1.3 · Happy hour",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/introdu%C3%A7%C3%A3o.html#happy-hour"
          },
          {
            "titulo": "Exercício 4.1 · Representar a divisão da conta",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-na-forma-normal.html#exr:unnamed-chunk-21"
          }
        ],
        "orientacao": "Passe do relato da conta dividida à matriz. Trate uma pessoa e o restante do grupo como os dois jogadores e use o rateio para preencher os pagamentos."
      },
      {
        "topico": "topico-4a",
        "trechos": [
          {
            "titulo": "§5.3 · Estratégia dominante",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/solucao-de-um-jogo.html#estrat%C3%A9gia-dominante"
          }
        ],
        "orientacao": "Na primeira matriz, compare Alto e Baixo para o jogador 1 mantendo fixa cada coluna. Confira se a mesma linha dá um pagamento estritamente maior nas duas comparações."
      },
      {
        "topico": "topico-4b",
        "trechos": [
          {
            "titulo": "§5.5 · Eliminação iterativa",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/solucao-de-um-jogo.html#elimina%C3%A7%C3%A3o-iterativa-de-estrat%C3%A9gias-estritamente-dominadas-iesds-em-ingl%C3%AAs-eieed-em-pt"
          },
          {
            "titulo": "§5.6 · Racionalizabilidade",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/solucao-de-um-jogo.html#racionaliza%C3%A7%C3%A3o-rationalizability-ou-racionalizabilidade-de-estrat%C3%A9gias"
          }
        ],
        "orientacao": "Na primeira leitura, acompanhe como cada exclusão muda a matriz restante. Na segunda, procure quais ações ainda podem ser melhores respostas a crenças sobre o que os demais jogadores farão."
      },
      {
        "topico": "topico-5a",
        "trechos": [
          {
            "titulo": "§6.2 · Melhor resposta",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash.html#melhor-resposta"
          },
          {
            "titulo": "§6.3 · Equilíbrio de Nash",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash.html#equil%C3%ADbrio-de-nash-1"
          }
        ],
        "orientacao": "Compare cada ação com as alternativas mantendo fixa a estratégia do outro jogador. Na matriz com Alto, Médio e Baixo, procure as células em que os dois jogadores fazem sua melhor escolha."
      },
      {
        "topico": "topico-5b",
        "trechos": [
          {
            "titulo": "§6.1 · P-beauty contest",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash.html#p-beauty-contest"
          }
        ],
        "orientacao": "Se a média dos palpites for 40, encontre o alvo pela regra do livro. Em seguida, explique por que sua previsão sobre os números dos demais importa para a escolha do seu palpite."
      },
      {
        "topico": "topico-5c",
        "trechos": [
          {
            "titulo": "§6.6 · Competição eleitoral com dois partidos",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash.html#aplica%C3%A7%C3%A3o---competi%C3%A7%C3%A3o-eleitoral-sem-incerteza"
          },
          {
            "titulo": "§6.10 · Competição multipartidária",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash.html#competi%C3%A7%C3%A3o-multipartid%C3%A1ria"
          }
        ],
        "orientacao": "Com dois partidos, localize o eleitor indiferente e examine o ganho de mudar de plataforma. Compare com o caso de três partidos já na disputa, mantendo fixa a participação de todos."
      },
      {
        "topico": "topico-6a",
        "trechos": [
          {
            "titulo": "§3.4 · Utilidade esperada",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/incerteza-risco-e-utilidade-esperada.html#utilidade-esperada"
          },
          {
            "titulo": "§7.1 · Pedra, papel e tesoura",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash-em-estrat%C3%A9gias-mistas.html#pedra-papel-tesoura"
          }
        ],
        "orientacao": "Use a matriz para calcular o retorno esperado de Pedra contra um adversário que escolhe Pedra, Papel e Tesoura com probabilidades de 1/2, 1/3 e 1/6, nessa ordem."
      },
      {
        "topico": "topico-6b",
        "trechos": [
          {
            "titulo": "Exercício 7.4 · Ações usadas no equilíbrio misto",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/equil%C3%ADbrio-de-nash-em-estrat%C3%A9gias-mistas.html#exr:unnamed-chunk-65"
          }
        ],
        "orientacao": "No exercício 7.4, teste os dois conjuntos de ações propostas para a mistura. Confira a indiferença entre as ações usadas e verifique se uma ação deixada de fora rende mais."
      },
      {
        "topico": "topico-8a",
        "trechos": [
          {
            "titulo": "§8.2.1 · Definição de árvore de um jogo",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-din%C3%A2micos.html#defini%C3%A7%C3%A3o-de-%C3%A1rvore-de-um-jogo"
          },
          {
            "titulo": "Figura 8.1 · Bach e Stravinski",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-din%C3%A2micos.html#fig:bach-strav"
          }
        ],
        "orientacao": "Use a definição de árvore e marque na Figura 8.1 a raiz, quem decide em cada nó, as ações nos ramos e a ordem dos pagamentos nas folhas."
      },
      {
        "topico": "topico-8b",
        "trechos": [
          {
            "titulo": "Figura 8.1 · Bach e Stravinski",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-din%C3%A2micos.html#fig:bach-strav"
          }
        ],
        "orientacao": "Faça o primeiro passo da indução na Figura 8.1. No ramo em que Serena escolhe Bach, compare os dois pagamentos de Nina e anote o resultado que Serena deve antecipar nesse ramo."
      },
      {
        "topico": "topico-9a",
        "trechos": [
          {
            "titulo": "§8.3 · Jogo da confiança",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-din%C3%A2micos.html#jogo-da-confian%C3%A7a"
          }
        ],
        "orientacao": "Resolva a árvore inteira do jogo da confiança. Comece pela decisão de cooperar ou não após a confiança e volte à raiz para calcular a escolha e o pagamento do primeiro jogador."
      },
      {
        "topico": "topico-9b",
        "trechos": [
          {
            "titulo": "§8.9 · Equilíbrio de Nash e caminhos de jogada",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-din%C3%A2micos.html#equil%C3%ADbrio-de-nash-e-caminhos-de-jogada"
          },
          {
            "titulo": "§9.2 · Racionalidade sequencial e indução reversa",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/credibilidade-e-racionalidade-sequencial.html#racionalidade-sequencial-e-indu%C3%A7%C3%A3o-reversa"
          }
        ],
        "orientacao": "Compare os planos BB e BS de Nina no jogo de Bach e Stravinski. Se Serena escolhesse Stravinski, qual plano continuaria a recomendar a melhor resposta de Nina naquele nó?"
      },
      {
        "topico": "topico-11a",
        "trechos": [
          {
            "titulo": "§10.3 · Barganha em dois períodos",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#per%C3%ADodos"
          },
          {
            "titulo": "§10.6.1 · Valor de continuação em Rubinstein",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#valor-de-continua%C3%A7%C3%A3o"
          }
        ],
        "orientacao": "Depois de uma rejeição, identifique quem faz a contraproposta. No caso de ofertas alternadas sem prazo final, use o item 2 da prova de existência para calcular o valor hoje de poder propor na próxima rodada."
      },
      {
        "topico": "topico-11b",
        "trechos": [
          {
            "titulo": "§10.2 · Jogo do ultimato",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#jogo-do-ultimato"
          }
        ],
        "orientacao": "Na divisão do bolo, identifique o que Martín recebe se rejeitar e use esse valor para calcular a menor oferta de Serena quando Martín aceita na indiferença."
      },
      {
        "topico": "topico-12a",
        "trechos": [
          {
            "titulo": "§10.8 · Ultimato legislativo",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#ultimato-legislativo"
          },
          {
            "titulo": "§10.8.2 · Equilíbrio no ultimato legislativo",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#equil%C3%ADbrio-no-ultimato-legislativo"
          }
        ],
        "orientacao": "No ultimato legislativo, identifique o proponente, conte os votos necessários além do dele e veja como o custo de cada apoio orienta a composição da coalizão."
      },
      {
        "topico": "topico-12b",
        "trechos": [
          {
            "titulo": "§10.9 · Modelo de dois períodos",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/barganha.html#modelo-de-dois-per%C3%ADodos"
          }
        ],
        "orientacao": "Comece pela última rodada. Calcule quanto cada legislador espera receber com o novo sorteio, traga esse valor para o presente e compare com a parcela oferecida hoje."
      },
      {
        "topico": "topico-13a",
        "trechos": [
          {
            "titulo": "§11.4 · Jogo da coordenação bayesiano",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-bayesianos.html#jogo-da-coordena%C3%A7%C3%A3o-bayesiano"
          }
        ],
        "orientacao": "No jogo dos concertos, identifique qual jogadora sabe qual matriz se aplica e qual precisa formar uma crença sobre o tipo da outra antes de decidir."
      },
      {
        "topico": "topico-13b",
        "trechos": [
          {
            "titulo": "§11.3 · Incumbente democrata ou golpista",
            "url": "https://mgaldino.github.io/Teoria-dos-Jogos/jogos-bayesianos.html#jogo-bayesiano-incumbente-democrata-ou-golpista"
          }
        ],
        "orientacao": "Use as duas matrizes para escrever uma estratégia completa do incumbente. Especifique o que faria se fosse do tipo democrata e o que faria se fosse do tipo golpista."
      }
    ]
  }
};
