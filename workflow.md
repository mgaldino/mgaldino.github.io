---
layout: default
language: pt
lang_code: pt-BR
title: AI Workflow
permalink: /ai-workflow/
description: Como uso Codex e Claude Code na pesquisa em ciência política e na criação de sites interativos para disciplinas.
---

<p class="eyebrow">Ferramentas</p>
<section class="bio-layout" aria-labelledby="workflow-overview">
  <article class="bio-copy" id="workflow-overview">
    <h1 class="page-title">AI Workflow</h1>
    <p class="page-intro">Uso Codex e Claude Code na pesquisa em ciência política e economia política internacional e na preparação de materiais de ensino. Para tarefas recorrentes, como revisar uma estratégia causal ou montar o site de uma disciplina, uso <em>skills</em>. Cada skill reúne instruções para uma tarefa e pode trazer referências ou scripts de apoio.</p>
    <p>Comecei a organizar esse fluxo depois de conhecer o <a href="https://psantanna.com/claude-code-my-workflow/">workflow de Pedro Sant’Anna para Claude Code</a>.</p>
  </article>

  <aside class="profile-card" aria-labelledby="workflow-links">
    <h2 id="workflow-links">Catálogo de skills</h2>
    <p><a href="https://github.com/mgaldino/agents-workflow#skills-de-pesquisa">Consultar o catálogo no GitHub</a></p>
    <p><a href="https://github.com/mgaldino/agents-workflow#usar-no-seu-projeto">Usar as skills no seu projeto</a></p>
  </aside>
</section>

<section aria-labelledby="how-it-works">
  <div class="section-header">
    <h2 id="how-it-works" class="section-title">Como trabalho</h2>
  </div>

  <div class="featured-grid">
    <article class="featured-card">
      <div class="featured-top teal"></div>
      <div class="featured-body">
        <h3>Definir o escopo e registrar o estado</h3>
        <p>Começo pela tarefa e pela versão dos arquivos aos quais ela se aplica. Em trabalhos longos, deixo no projeto as decisões, os testes executados e o próximo passo, para que o trabalho possa ser retomado em outra sessão.</p>
      </div>
    </article>

    <article class="featured-card">
      <div class="featured-top peach"></div>
      <div class="featured-body">
        <h3>Conferir os achados de revisão</h3>
        <p>Em manuscritos complexos, registro o argumento e as evidências com remissões ao texto. Se a revisão prevê leitores independentes, confiro seus apontamentos na fonte antes de decidir quais correções aplicar.</p>
      </div>
    </article>

    <article class="featured-card">
      <div class="featured-top blue"></div>
      <div class="featured-body">
        <h3>Verificar o resultado</h3>
        <p>Uso principalmente R para análise de dados. Os cálculos ficam em scripts separados do manuscrito, com a procedência dos dados documentada. Confiro as tabelas e figuras contra os resultados que as geraram.</p>
      </div>
    </article>
  </div>
</section>

<section class="section-block" aria-labelledby="skills-review">
  <h2 id="skills-review">Revisão de manuscritos</h2>
  <p>Em uma revisão longa, primeiro registro as afirmações do manuscrito, as hipóteses de que dependem e a evidência que as sustenta. Depois verifico se os pareceres apontam um problema no argumento, em uma passagem específica ou na interpretação de quem leu. <a href="https://github.com/mgaldino/agents-workflow/blob/main/skills/argument-fidelity-gate/SKILL.md"><code>argument-fidelity-gate</code></a> e <a href="https://github.com/mgaldino/agents-workflow/blob/main/skills/adjudicate-review/SKILL.md"><code>adjudicate-review</code></a>.</p>
</section>

<section class="section-block" aria-labelledby="skills-data">
  <h2 id="skills-data">Inferência causal</h2>
  <p>Quando reviso um estudo de diferenças em diferenças, confiro as hipóteses que sustentam a comparação, se o estimador recupera o efeito de interesse e se a inferência leva em conta a dependência dos dados. Há também um roteiro para diferenças em diferenças sintéticas. <a href="https://github.com/mgaldino/agents-workflow/blob/main/skills/causal-did-review/SKILL.md"><code>causal-did-review</code></a> e <a href="https://github.com/mgaldino/agents-workflow/blob/main/skills/sdid-review/SKILL.md"><code>sdid-review</code></a>.</p>
</section>

<section class="section-block" aria-labelledby="skills-formal">
  <h2 id="skills-formal">Modelos formais</h2>
  <p>Reviso condições de equilíbrio e provas e avalio como apresentar cada resultado no artigo. Quando uso Lean, confiro a compilação da prova e a correspondência entre o enunciado formal e o do manuscrito. <a href="https://github.com/mgaldino/agents-workflow/blob/main/skills/game-theory-audit/SKILL.md"><code>game-theory-audit</code></a> e <a href="https://github.com/mgaldino/agents-workflow/blob/main/skills/formal-model-presentation/SKILL.md"><code>formal-model-presentation</code></a>.</p>
</section>

<section class="section-block" aria-labelledby="course-sites">
  <h2 id="course-sites">Sites de disciplinas</h2>
  <p>Uso o programa vigente da disciplina para montar um site com um mapa navegável de aulas e tópicos. O mapa mostra quais conceitos serão retomados e leva aos detalhes, às leituras e às atividades práticas. O modelo segue o desenho da FLS 6589. <a href="https://github.com/mgaldino/agents-workflow/blob/main/skills/site-programa-curso/SKILL.md"><code>site-programa-curso</code></a>.</p>
</section>

<section aria-labelledby="examples">
  <div class="section-header">
    <h2 id="examples" class="section-title">Exemplos de uso</h2>
  </div>

  <div class="featured-grid">
    <article class="featured-card">
      <div class="featured-top teal"></div>
      <div class="featured-body">
        <h3>Definindo a mensagem deste site</h3>
        <p>Quando montei o site, usei <code>interview-me</code> para responder a perguntas sobre minha pesquisa, trajetória e público-alvo. Em três rodadas, ficou claro que a Ordem Liberal Internacional era o fio condutor da minha agenda de pesquisa. Isso reorganizou a bio e a apresentação dos projetos.</p>
      </div>
    </article>

    <article class="featured-card">
      <div class="featured-top peach"></div>
      <div class="featured-body">
        <h3>Reescrevendo a introdução de um artigo</h3>
        <p>Usei <code>edmans-review</code> antes de submeter um artigo. O parecer apontou que eu listava vários resultados sem deixar claro qual era a contribuição central. Reescrevi a introdução em torno de um único resultado e cortei uma seção que pouco acrescentava à conclusão.</p>
      </div>
    </article>

    <article class="featured-card">
      <div class="featured-top blue"></div>
      <div class="featured-body">
        <h3>Retomando projetos de pesquisa</h3>
        <p>Uso <code>dashboard</code> para consultar o estado dos projetos em um só lugar. Quando volto a um deles, a visão geral me ajuda a localizar a última decisão e o arquivo que preciso abrir para continuar.</p>
      </div>
    </article>
  </div>
</section>

<section class="section-block" aria-labelledby="rules">
  <h2 id="rules">Quando uma instrução atrapalha</h2>
  <p>Quando o agente repete um comportamento que eu já corrigi, procuro a instrução que pode explicá-lo, confiro se ela se aplicava ao caso e proponho uma mudança pontual. A skill registra a diferença entre encontrar uma regra compatível com o erro e demonstrar que ela causou o que aconteceu. <a href="https://github.com/mgaldino/agents-workflow/blob/main/skills/rastrear-regra/SKILL.md"><code>rastrear-regra</code></a>.</p>
</section>
