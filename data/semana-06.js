(window.WEEKS = window.WEEKS || []).push({
  n: 6, fase: "Fase 1 — Fundação",
  tema: "Trade-offs e comparações técnicas",
  objetivo: "Comparar opções (plugin vs Power Automate, low-code vs pro-code), pesar prós e contras e fazer uma recomendação clara.",
  gramatica: {
    titulo: "Comparativos, superlativos e recomendações",
    explicacao: [
      "**Comparativo**: palavras curtas + -er + than (faster than, cheaper than); palavras longas + more/less + than (more flexible than, less expensive than). Irregulares: good → better, bad → worse, far → further.",
      "**Superlativo**: the + -est (the fastest) / the most + adjetivo (the most reliable). **Igualdade**: as … as (\"Flows are not as fast as plugins\").",
      "Para graduar: much / a lot / way + comparativo (\"much faster\"), slightly / a bit (\"slightly more expensive\"). Estrutura chique: \"The more logic we put in flows, the harder it is to debug.\"",
      "Para recomendar: \"I'd go with…\", \"I'd recommend + -ing\" (\"I'd recommend using a plugin\"), \"I'd suggest we…\". Erro típico: \"more fast\" ❌ → \"faster\" ✅; \"I recommend you to use\" ❌ → \"I recommend using\" ✅."
    ],
    exemplos: [
      "Plugins are faster than cloud flows for high volumes.",
      "Power Automate is much easier to maintain for business users.",
      "This is the most reliable option we have.",
      "A flow is not as flexible as a custom API.",
      "The more complex the logic, the better it is to use code.",
      "I'd recommend using a plugin for the validation."
    ],
    exercicios: [
      ["Plugins are ___ (fast) than flows.", "faster"],
      ["This option is ___ (expensive) than the other one.", "more expensive"],
      ["It's the ___ (good) solution for this volume.", "best"],
      ["Flows are not ___ fast as plugins.", "as"],
      ["I'd recommend ___ (use) Azure Functions here.", "using"],
      ["The ___ (big) the volume, the more we need a queue.", "bigger"]
    ]
  },
  vocab: [
    ["trade-off", "compensação / troca", "The trade-off is speed versus maintainability."],
    ["pros and cons", "prós e contras", "Let's list the pros and cons of each option."],
    ["advantage", "vantagem", "The main advantage is that users can change it."],
    ["drawback / downside", "desvantagem", "The downside is the licensing cost."],
    ["upside", "lado bom", "The upside is that it's easy to change."],
    ["flexible", "flexível", "Code is more flexible than low-code."],
    ["maintainable", "fácil de manter", "We need something maintainable for the next five years."],
    ["scalable", "escalável", "Is this approach scalable?"],
    ["reliable", "confiável", "The queue makes it more reliable."],
    ["performance", "desempenho", "Performance is critical here."],
    ["licensing cost", "custo de licença", "Premium connectors increase the licensing cost."],
    ["low-code / pro-code", "low-code / código tradicional", "Low-code is great for simple automations."],
    ["citizen developer", "desenvolvedor cidadão (usuário de negócio)", "Citizen developers can maintain the flows."],
    ["learning curve", "curva de aprendizado", "The learning curve for Azure is steeper."],
    ["complexity", "complexidade", "This adds unnecessary complexity."],
    ["straightforward", "simples / direto", "The solution is pretty straightforward."],
    ["overkill", "exagero", "An Azure Function is overkill for this."],
    ["good enough", "bom o suficiente", "A simple flow is good enough for now."],
    ["best practice", "boa prática", "It's best practice to keep plugins short."],
    ["in the long run", "a longo prazo", "In the long run, code is cheaper to maintain."],
    ["short-term / long-term", "curto prazo / longo prazo", "It's a short-term fix."],
    ["to outweigh", "superar (em peso)", "The benefits outweigh the costs."],
    ["it depends on", "depende de", "It depends on the volume."],
    ["whereas / while", "enquanto (contraste)", "Plugins run on the server, whereas form scripts run in the browser."],
    ["on the other hand", "por outro lado", "On the other hand, flows are easier to change."],
    ["compared to", "comparado a", "Compared to plugins, flows are slower."],
    ["by far", "de longe", "This is by far the best option."],
    ["slightly", "ligeiramente", "It's slightly more expensive."],
    ["way more", "muito mais (informal)", "It's way more complicated than it looks."],
    ["to weigh up", "pesar (opções)", "Let's weigh up the options."],
    ["to go with", "optar por", "I'd go with the plugin."],
    ["to opt for", "optar por", "We opted for a custom API."],
    ["recommendation", "recomendação", "My recommendation is option B."],
    ["risk / mitigation", "risco / mitigação", "What's the mitigation for that risk?"],
    ["governance", "governança", "Governance is easier with a central team."],
    ["monitoring", "monitoramento", "Monitoring flows at scale is hard."],
    ["debugging", "depuração", "Debugging a plugin is easier with the profiler."],
    ["error handling", "tratamento de erros", "Error handling in flows is limited."],
    ["retry policy", "política de nova tentativa", "We can configure a retry policy."],
    ["concurrency", "concorrência", "Concurrency can cause duplicate records."],
    ["transaction / rollback", "transação / reversão", "Synchronous plugins run inside the transaction."],
    ["consistency", "consistência", "We need strong consistency between the systems."],
    ["latency", "latência", "Users won't accept high latency."],
    ["threshold", "limite", "Above this threshold, we need batching."],
    ["vendor lock-in", "dependência de fornecedor", "Is there a risk of vendor lock-in?"],
    ["future-proof", "preparado para o futuro", "We want a future-proof solution."],
    ["quick win", "ganho rápido", "Automating this email is a quick win."],
    ["proof of concept (PoC)", "prova de conceito", "Let's build a quick proof of concept."],
    ["to measure", "medir", "Let's measure the performance first."],
    ["benchmark", "teste comparativo", "We ran a benchmark with 10,000 records."],
    ["I'd go with…", "Eu iria de…", "If it were up to me, I'd go with the plugin."],
    ["I'd recommend -ing", "Eu recomendaria…", "I'd recommend starting with a flow."],
    ["The main reason is…", "O principal motivo é…", "The main reason is performance."],
    ["That being said…", "Dito isso…", "That being said, the flow is cheaper."],
    ["at the end of the day", "no fim das contas", "At the end of the day, it's a business decision."],
    ["it's not worth it", "não vale a pena", "It's not worth it for such a small volume."],
    ["worth -ing", "vale a pena…", "It's worth testing both options."],
    ["either … or", "ou… ou", "We can use either a plugin or a flow."],
    ["neither … nor", "nem… nem", "Neither option is perfect."],
    ["both", "ambos", "Both options work."],
    ["option A / option B", "opção A / B", "Option A is cheaper, option B is faster."],
    ["middle ground", "meio-termo", "Maybe there's a middle ground."],
    ["hybrid approach", "abordagem híbrida", "We could use a hybrid approach."],
    ["requirement-driven", "guiado pelo requisito", "The choice should be requirement-driven."],
    ["a rule of thumb", "regra geral", "As a rule of thumb, keep business logic in one place."],
    ["to be a good fit", "ser adequado", "Power Automate is a good fit for approvals."],
    ["edge case", "caso extremo", "Flows don't handle this edge case well."],
    ["to scale", "escalar", "This won't scale to a million records."],
    ["peak", "pico", "We have peaks at the end of the month."],
    ["to support (handle)", "suportar", "Can it support 50,000 records a day?"]
  ],
  dialogo: {
    titulo: "Plugin or Power Automate?",
    contexto: "Discussão técnica com o arquiteto sobre qual tecnologia usar.",
    falas: [
      ["Mark", "So, for the credit check, should we use a plugin or a cloud flow?"],
      ["You", "It depends on a few things. How many records do we expect per day?"],
      ["Mark", "Around twenty thousand, with peaks at the end of the month."],
      ["You", "In that case, I'd go with a plugin. It's much faster and it runs inside the transaction."],
      ["Mark", "But a flow is easier to maintain. The business team could change it."],
      ["You", "That's true. On the other hand, error handling in flows is more limited."],
      ["You", "And with that volume, we could hit the API limits."],
      ["Mark", "What about the licensing cost?"],
      ["You", "The plugin is cheaper in the long run. The flow would need premium connectors."],
      ["Mark", "Fair point. Is there a middle ground?"],
      ["You", "We could use a hybrid approach: the plugin does the validation, and a flow sends the notifications."],
      ["Mark", "I like that. Can you build a quick proof of concept?"],
      ["You", "Sure. I'll run a benchmark with ten thousand records and share the results."]
    ],
    chave: [1, 3, 5, 8, 10]
  },
  leitura: {
    titulo: "Low-code vs pro-code: the wrong question",
    texto: [
      "Many teams spend hours arguing about low-code and pro-code as if they were rival football teams. Low-code fans say it's faster and lets business users build their own solutions. Pro-code fans say it's harder to test, version and debug.",
      "Both sides are partly right. Power Automate is excellent for approvals, notifications and simple integrations with low volume. It's quick to build and easy to change. However, when the logic becomes complex or the volume grows, flows can become slow, expensive and difficult to monitor.",
      "Plugins and Azure Functions are faster and more reliable for heavy processing, but they need developers, code reviews and deployment pipelines. For a small automation, that's often overkill.",
      "A better question is: what does this requirement need? Volume, complexity, who will maintain it, and how critical it is should guide the decision. In many real projects, the best answer is a hybrid approach, where each tool does what it does best."
    ],
    perguntas: [
      "Are you more on the low-code side or the pro-code side? Why?",
      "Describe a case where Power Automate was the wrong choice.",
      "Compare two technologies you use, using three comparatives.",
      "What would you recommend for a process with 100 records a day? And 100,000?",
      "Use 'The more…, the…' to describe something in your work."
    ]
  },
  roleplay: {
    titulo: "Discussão de trade-off: plugin vs Power Automate",
    papel: "Mark, a solution architect who prefers low-code and challenges my technical recommendations",
    cenario: "We need to implement a credit check when an order is created (20,000 orders/day, peaks at month end). Mark wants Power Automate; I believe a plugin is better. We compare performance, cost, maintenance, error handling and try to reach a decision.",
    objetivos: ["Ask about the requirements before recommending", "Use at least 5 comparatives", "Acknowledge Mark's point before disagreeing", "Propose a middle ground and a next step (PoC)"],
    chunks: ["It depends on…", "I'd go with…, because…", "That's true. On the other hand…", "The trade-off here is…", "Is there a middle ground?"]
  },
  vidaReal: {
    titulo: "Comprando (e devolvendo) um celular",
    papel: "a salesperson in an electronics store in the US",
    cenario: "I want to buy a new phone. I compare two models (camera, battery, price, storage), ask about the warranty and the return policy. Then, in a second part, I come back a week later to return it because it has a problem.",
    objetivos: ["Compare two products with comparatives and superlatives", "Ask about warranty and return policy", "Explain the problem and ask for a refund or exchange", "Stay polite but firm"],
    chunks: ["What's the difference between these two?", "Which one has the best battery?", "What's your return policy?", "I'd like to return this, please.", "Could I get a refund or an exchange?"]
  },
  smalltalk: [
    "iPhone or Android? Why?",
    "Is it better to live in a big city or a small town?",
    "What's better: working from home or at the office?",
    "Which is harder to learn: programming or a new language?",
    "What's the best purchase you've made this year?",
    "Coffee or tea? Defend your choice."
  ],
  escrita: {
    tarefa: "Escreva uma recomendação técnica curta (como um ADR — Architecture Decision Record): contexto, opções consideradas, prós e contras e a decisão recomendada.",
    dicas: ["Seções: Context / Options / Decision / Consequences", "Use comparativos e whereas / on the other hand", "Termine com \"I'd recommend…, because…\""]
  },
  monologo: "Compare duas tecnologias ou abordagens que você usa no trabalho e defenda qual você escolheria para um projeto novo, com prós, contras e recomendação.",
  lazer: "Moneyball (filme) — esporte + dados + decisões difíceis.",
  tempoMorto: [
    "Ouça um episódio de .NET Rocks! ou Hanselminutes",
    "Leia um artigo do Microsoft Learn sobre limites de API (service protection limits)",
    "Compare em voz alta duas coisas que você vê no dia (dois cafés, dois caminhos…)"
  ],
  recursos: [
    { n: "Power Automate vs plugin Dataverse when to use", t: "yt", lvl: "🟡", tema: "Dev", nota: "Discussões reais sobre o tema" },
    { n: "Microsoft Learn service protection API limits", t: "web", lvl: "🟡", tema: "Dev", url: "https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits", nota: "Vocabulário de limites e throttling" },
    { n: "Reza Dorrani Power Automate", t: "yt", lvl: "🟢", tema: "Dev", nota: "Fala clara, passo a passo" },
    { n: "Hanselminutes", t: "pod", lvl: "🟡", tema: "Dev", nota: "Conversas técnicas calmas" },
    { n: "Moneyball", t: "tv", lvl: "🟡", tema: "Esporte", nota: "Filme da semana" }
  ]
});
