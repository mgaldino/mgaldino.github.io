// Gerado por site-programa-curso.
const CURSO = {
  "curso": {
    "titulo": "Teoria dos Jogos",
    "codigo": "FLP0464",
    "periodo": "1º semestre de 2027",
    "situacao": "Agenda preliminar",
    "idioma": "pt-BR",
    "fonte_principal": "programa",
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 49–50"
        }
      ],
      "topicos": [
        {
          "id": "topico-1a",
          "rotulo": "1A",
          "titulo": "Interação estratégica",
          "resumo": "Uma decisão é estratégica quando seu resultado depende também das escolhas de outras pessoas. A aula introduz essa ideia com exemplos.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 49–50"
            }
          ]
        },
        {
          "id": "topico-1b",
          "rotulo": "1B",
          "titulo": "Representação em forma normal",
          "resumo": "A forma normal organiza quem joga, as estratégias à disposição de cada jogador e os resultados que cada combinação produz.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 49–50"
            }
          ]
        }
      ]
    },
    {
      "id": "aula-2",
      "rotulo": "Aula 2",
      "data": "2027-03-11",
      "titulo": "Preferências e racionalidade",
      "resumo": "Preferências, utilidade e funções de utilidade. Racionalidade dos agentes. Representação de jogos e análise de exemplos.",
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 53–56"
        }
      ],
      "secoes": [
        {
          "titulo": "Poliarquia · Associação de bairro",
          "itens": [
            "Disputar uma eleição e comparar o que conta como um bom resultado para os perfis carreirista e de convicção."
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 56"
            },
            {
              "id": "poliarquia"
            }
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "18 de março"
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 56"
            }
          ]
        }
      ],
      "topicos": [
        {
          "id": "topico-2a",
          "rotulo": "2A",
          "titulo": "Preferências, utilidade e escolha",
          "resumo": "As preferências ordenam as alternativas e a utilidade representa essa ordem. No exercício da associação, os dois perfis avaliam o resultado da eleição de maneiras diferentes.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 53–56"
            }
          ]
        },
        {
          "id": "topico-2b",
          "rotulo": "2B",
          "titulo": "Representação e análise de jogos",
          "resumo": "Os exemplos da aula exercitam a passagem de uma situação estratégica para sua representação em um jogo.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 53–54"
            }
          ],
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 58–59"
        }
      ],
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 63–64"
        }
      ],
      "topicos": [
        {
          "id": "topico-4a",
          "rotulo": "4A",
          "titulo": "Estratégias estritamente dominadas",
          "resumo": "Compare duas estratégias de um jogador mantendo fixa a escolha dos outros. Uma estratégia é estritamente dominada se houver uma alternativa que renda mais contra qualquer escolha dos demais.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 63–64"
            }
          ],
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
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 63–64"
            }
          ],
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 66–69"
        }
      ],
      "topicos": [
        {
          "id": "topico-5a",
          "rotulo": "5A",
          "titulo": "Melhores respostas e Nash puro",
          "resumo": "Uma melhor resposta rende o maior pagamento possível dadas as escolhas dos outros jogadores. Em um equilíbrio de Nash, a estratégia de cada jogador é uma melhor resposta às estratégias dos demais.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 66–67"
            }
          ],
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
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 66–67"
            }
          ],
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
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 66–67"
            }
          ],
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
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 69"
            },
            {
              "id": "poliarquia"
            }
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "15 de abril"
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 69"
            }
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 71–72"
        }
      ],
      "topicos": [
        {
          "id": "topico-6a",
          "rotulo": "6A",
          "titulo": "Misturas e utilidade esperada",
          "resumo": "Uma estratégia mista atribui probabilidades às estratégias puras. Use essas probabilidades para calcular a utilidade esperada de responder a uma mistura.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 71–72"
            }
          ],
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
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 71–72"
            }
          ],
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 74–77"
        }
      ],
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
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 77"
            },
            {
              "id": "poliarquia"
            }
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "29 de abril"
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 77"
            }
          ]
        }
      ]
    },
    {
      "id": "aula-8",
      "rotulo": "Aula 8",
      "data": "2027-04-29",
      "titulo": "Jogos na forma extensiva",
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 79–80"
        }
      ],
      "resumo": "Representação em árvores de decisão e introdução à indução retroativa.",
      "topicos": [
        {
          "id": "topico-8a",
          "rotulo": "8A",
          "titulo": "Árvores de decisão",
          "resumo": "Represente a ordem das decisões, as alternativas em cada nó e os resultados ao fim de cada ramo.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 79–80"
            }
          ]
        },
        {
          "id": "topico-8b",
          "rotulo": "8B",
          "titulo": "Introdução à indução retroativa",
          "resumo": "Examine as escolhas nos últimos nós de uma árvore e use o que acontece ali para analisar as decisões anteriores.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 79–80"
            }
          ],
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 83–84"
        }
      ],
      "topicos": [
        {
          "id": "topico-9a",
          "rotulo": "9A",
          "titulo": "Árvores e indução reversa",
          "resumo": "Retome a representação em árvore e examine as escolhas começando pelos nós finais.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 83–84"
            }
          ],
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
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 83–84"
            }
          ],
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 86–87"
        }
      ],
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 90–91"
        }
      ],
      "topicos": [
        {
          "id": "topico-11a",
          "rotulo": "11A",
          "titulo": "Modelo de Rubinstein",
          "resumo": "O modelo organiza a barganha como uma sequência de ofertas alternadas. As partes avaliam aceitar uma oferta considerando o que podem obter se negociarem depois.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 90–91"
            }
          ],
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
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 90–91"
            }
          ],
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 95–98"
        },
        {
          "id": "baron-ferejohn"
        }
      ],
      "topicos": [
        {
          "id": "topico-12a",
          "rotulo": "12A",
          "titulo": "Propostas, maioria e coalizões",
          "resumo": "No modelo de Baron–Ferejohn com regra fechada, quem é reconhecido tem a iniciativa de propor uma divisão. A proposta precisa de maioria para ser aprovada. Compare as coalizões que dão esse apoio e o que cada uma deixa ao proponente.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 95–96"
            },
            {
              "id": "baron-ferejohn",
              "trecho": "regra fechada e decisão de continuar a negociação"
            }
          ],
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
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 95–96"
            },
            {
              "id": "baron-ferejohn",
              "trecho": "regra fechada e decisão de continuar a negociação"
            }
          ],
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
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 98"
            },
            {
              "id": "poliarquia"
            }
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "10 de junho"
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 98"
            }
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 100–103"
        }
      ],
      "secoes": [
        {
          "titulo": "Poliarquia · Sondagem do bairro (atividade provisória)",
          "itens": [
            "Retomar a sondagem do bairro para analisar como duas perguntas mudam a inferência sobre a preferência de um eleitor."
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 103"
            },
            {
              "id": "poliarquia"
            }
          ]
        },
        {
          "titulo": "Entrega",
          "itens": [
            "17 de junho (data prevista)"
          ],
          "fontes": [
            {
              "id": "programa",
              "trecho": "linha 103"
            }
          ]
        }
      ],
      "topicos": [
        {
          "id": "topico-13a",
          "rotulo": "13A",
          "titulo": "Assimetria de informação",
          "resumo": "A aula introduz situações em que os jogadores decidem com informações diferentes sobre características relevantes do jogo.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 100–101"
            }
          ]
        },
        {
          "id": "topico-13b",
          "rotulo": "13B",
          "titulo": "Tipos de jogador",
          "resumo": "O tipo representa uma característica relevante para a decisão. Conhecer o próprio tipo e ter informação incompleta sobre o do outro muda o problema estratégico.",
          "fontes": [
            {
              "id": "programa",
              "trecho": "linhas 100–101"
            }
          ],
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
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 105–106"
        }
      ],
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
      "titulo": "Revisão",
      "fontes": [
        {
          "id": "programa",
          "trecho": "linha 108"
        }
      ]
    },
    {
      "id": "aula-16",
      "rotulo": "Aula 16",
      "data": "2027-07-01",
      "titulo": "Prova",
      "resumo": "Prova final composta de uma seleção dos exercícios feitos em casa, conforme a seção de avaliação do programa.",
      "fontes": [
        {
          "id": "programa",
          "trecho": "linha 110 e linhas 125–129"
        }
      ]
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
  "programa": [
    {
      "titulo": "Dados do curso",
      "itens": [
        "Docente: Manoel Galdino. Sala 2081. Atendimento às quintas, às 19h. E-mail mgaldino@usp.br."
      ],
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 20–28"
        },
        {
          "id": "repositorio"
        }
      ]
    },
    {
      "titulo": "Motivação",
      "itens": [
        "Pensar a política pela teoria dos jogos é considerar as circunstâncias, as regras e o que os outros atores provavelmente farão.",
        "Um aumento da multa pelo descarte irregular, por exemplo, pode levar algumas empresas a descartar os resíduos de forma correta e outras a buscar lugares menos fiscalizados. A teoria dos jogos ajuda a analisar como o governo pode antecipar essas reações e ajustar a fiscalização.",
        "As listas de exercícios treinam a leitura das hipóteses, a reconstrução dos argumentos e a aplicação do raciocínio a novos problemas."
      ],
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 31–37"
        }
      ]
    },
    {
      "titulo": "Objetivos",
      "itens": [
        "Aprender os principais conceitos de equilíbrio e conhecer aplicações de modelos formais em ciência política e relações internacionais.",
        "Os exemplos incluem barganha legislativa de Baron e Ferejohn, agregação de informação com eleitores desinformados e causas de guerras. Modelos sobre racismo e discriminação podem ser apresentados se houver tempo."
      ],
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 40–44"
        }
      ]
    },
    {
      "titulo": "Avaliação",
      "itens": [
        "Exercícios valem 30% da nota. As listas serão quase semanais e entregues na semana seguinte. A nota registra a proporção de listas entregues com esforço demonstrado. Se todas forem entregues, a nota é 10. Se 90% forem entregues, a nota é 9.",
        "Algumas listas usam Poliarquia. Os estudantes podem jogar toda a trajetória. Cada atividade indica uma fase e pede a análise de uma decisão com base no conteúdo estudado. As listas trazem os dados ou cenários comuns necessários.",
        "A prova final vale 70% da nota e será integralmente composta de uma seleção dos exercícios feitos em casa. A nota final é a média ponderada das notas dos exercícios e da prova."
      ],
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 115–129"
        },
        {
          "id": "poliarquia"
        }
      ]
    },
    {
      "titulo": "Bibliografia",
      "itens": [
        "O texto principal é o livro de Teoria dos Jogos do docente, baseado nas notas das aulas anteriores e disponível gratuitamente na web. A bibliografia geral complementar reúne seis livros."
      ],
      "fontes": [
        {
          "id": "programa",
          "trecho": "linhas 131–147"
        }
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
  "leituras": [
    {
      "id": "texto-principal",
      "titulo": "Teoria dos Jogos",
      "referencia": "Livro de Manoel Galdino em preparação, elaborado a partir de notas de aula. Texto principal.",
      "url": "https://mgaldino.github.io/Teoria-dos-Jogos/"
    },
    {
      "id": "cap-negociacoes",
      "titulo": "Capacitação em Negociações Internacionais",
      "referencia": "Amâncio, J. O. e Onuki, Janina. Global South Press, 2015. Material suplementar."
    },
    {
      "id": "negociacoes",
      "titulo": "Negociações Internacionais: Conceitos, Técnicas e Casos",
      "referencia": "Amâncio, J. O. Edusp, 2021. Material suplementar."
    },
    {
      "id": "fiani",
      "titulo": "Teoria dos jogos: para cursos de administração e economia",
      "referencia": "Fiani, R. Elsevier Brasil, 2015. Material suplementar."
    },
    {
      "id": "critical",
      "titulo": "Game Theory: A Critical Text",
      "referencia": "Heap, S. P. H., Heap, S. H. e Varoufakis, Y. Psychology Press, 2004. Material suplementar."
    },
    {
      "id": "strategy",
      "titulo": "Strategy and Politics: An Introduction to Game Theory",
      "referencia": "Niou, E. e Ordeshook, P. C. Routledge, 2015. Material suplementar."
    },
    {
      "id": "tadelis",
      "titulo": "Game Theory: An Introduction",
      "referencia": "Tadelis, S. Princeton University Press, 2013. Material suplementar."
    }
  ],
  "fontes": [
    {
      "id": "programa",
      "titulo": "Programa FLP0464 (R Markdown)",
      "url": "https://github.com/mgaldino/mgaldino.github.io/blob/main/ensino/flp0464/_fontes/programa.Rmd"
    },
    {
      "id": "repositorio",
      "titulo": "Repositório indicado no programa",
      "url": "https://github.com/mgaldino/Curso-Teoria-dos-Jogos"
    },
    {
      "id": "poliarquia",
      "titulo": "Poliarquia",
      "url": "https://poliarquia-csex.pages.dev/"
    },
    {
      "id": "baron-ferejohn",
      "titulo": "Baron e Ferejohn (1989), Bargaining in Legislatures",
      "url": "https://doi.org/10.2307/1961664"
    },
    {
      "id": "programa-pdf",
      "titulo": "Baixar programa em PDF",
      "url": "materiais/programa.pdf",
      "baixar": true
    }
  ],
  "pratica": [
    {
      "titulo": "Associação de bairro",
      "aula": "aula-2",
      "topico": "topico-2a",
      "texto": "Disputar uma eleição e comparar o que conta como um bom resultado para os perfis carreirista e de convicção. Entrega em 18/03.",
      "fontes": [
        {
          "id": "programa",
          "trecho": "linha 56"
        }
      ]
    },
    {
      "titulo": "Conselho da região",
      "aula": "aula-5",
      "topico": "topico-5c",
      "texto": "Prever o que acontece quando entra uma terceira chapa e usar melhores respostas para analisar como as duas chapas iniciais poderiam reagir. Entrega em 15/04.",
      "fontes": [
        {
          "id": "programa",
          "trecho": "linha 69"
        }
      ]
    },
    {
      "titulo": "Campanha a vereador",
      "aula": "aula-7",
      "topico": "aula-7",
      "texto": "Usar os pagamentos esperados para calcular uma mistura de visitas e reavaliá-la quando muda a pesquisa. Entrega em 29/04.",
      "fontes": [
        {
          "id": "programa",
          "trecho": "linha 77"
        }
      ]
    },
    {
      "titulo": "Câmara",
      "aula": "aula-12",
      "topico": "topico-12b",
      "texto": "Comparar duas coalizões e analisar o que muda quando a primeira proposta é rejeitada. Relacionar a comparação ao apoio necessário para aprovar a proposta e ao valor de continuar a negociação. Entrega em 10/06.",
      "fontes": [
        {
          "id": "programa",
          "trecho": "linha 98"
        }
      ]
    },
    {
      "titulo": "Sondagem do bairro (provisória)",
      "aula": "aula-13",
      "topico": "topico-13b",
      "texto": "Retomar a sondagem do bairro para analisar como duas perguntas mudam a inferência sobre a preferência de um eleitor. Atividade provisória. Entrega prevista para 17/06.",
      "fontes": [
        {
          "id": "programa",
          "trecho": "linha 103"
        }
      ]
    }
  ]
};
