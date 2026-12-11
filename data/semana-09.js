(window.WEEKS = window.WEEKS || []).push({
  n: 9, fase: "Fase 1 — Fundação",
  tema: "Prazos, estimativas e negociação",
  objetivo: "Dar estimativas realistas, falar de probabilidade sem prometer demais e negociar prazo e escopo com segurança.",
  gramatica: {
    titulo: "Futuro e probabilidade: will, going to, present continuous, might",
    explicacao: [
      "**will** = decisão na hora, promessa ou previsão: \"I'll send you the estimate today.\" **going to** = plano já decidido ou previsão com evidência: \"We're going to split the project into two phases.\" \"We're going to miss the deadline if nothing changes.\"",
      "**Present continuous** para agenda já marcada: \"We're deploying to UAT on Monday.\" \"I'm meeting the client tomorrow.\"",
      "**Probabilidade** (essencial em estimativas!): definitely (100%) → probably / likely (70–80%) → might / may / could (30–50%) → probably won't / unlikely → definitely won't. Posição: \"It'll probably take two weeks\" / \"It probably won't be ready\" (probably vem depois de will e antes de won't).",
      "Erro típico: prometer com will o que é incerto. Em vez de \"It will be ready on Friday\", diga \"It should be ready by Friday\" ou \"It'll most likely be ready by Friday\"."
    ],
    exemplos: [
      "It'll probably take about two weeks.",
      "We're going to split the delivery into two phases.",
      "We're deploying to UAT on Monday morning.",
      "We might need an extra week for testing.",
      "It's unlikely that we'll finish everything by June.",
      "It should be ready by Friday at the latest."
    ],
    exercicios: [
      ["Don't worry, I ___ send you the estimate today. (decisão na hora)", "will|'ll"],
      ["It'll ___ take three weeks. (provavelmente)", "probably"],
      ["We ___ need more time — I'm not sure yet. (talvez)", "might|may|could"],
      ["We're ___ (meet) the client on Thursday. (agenda marcada)", "meeting"],
      ["It ___ be ready by Friday. (deveria — menos que promessa)", "should"],
      ["It probably ___ be ready before June. (negativo de will)", "won't|will not"]
    ]
  },
  vocab: [
    ["deadline", "prazo final", "The deadline is the end of June."],
    ["timeline", "cronograma", "Can you share the timeline?"],
    ["milestone", "marco", "The first milestone is the UAT start."],
    ["go-live", "entrada em produção", "Go-live is planned for September."],
    ["cutover", "virada (de sistema)", "The cutover will happen over the weekend."],
    ["estimate", "estimativa", "This is just a rough estimate."],
    ["rough estimate / ballpark figure", "estimativa grosseira / número aproximado", "Can you give me a ballpark figure?"],
    ["effort", "esforço", "The effort is around ten days."],
    ["person-days", "dias-homem", "It's about fifteen person-days."],
    ["buffer / contingency", "margem de segurança", "I added a 20% buffer."],
    ["to slip", "escorregar (atrasar)", "The date might slip by a week."],
    ["delay", "atraso", "There's a two-week delay."],
    ["to postpone / push back", "adiar", "We need to push back the go-live."],
    ["to bring forward", "antecipar", "Can we bring forward the demo?"],
    ["to commit to", "se comprometer com", "I can't commit to that date yet."],
    ["realistic", "realista", "Is that date realistic?"],
    ["tight", "apertado", "The timeline is very tight."],
    ["feasible", "viável", "Is it feasible in two weeks?"],
    ["phased approach", "abordagem em fases", "I suggest a phased approach."],
    ["to break down", "decompor / detalhar", "Let me break down the estimate."],
    ["to split", "dividir", "We can split it into two releases."],
    ["to deliver", "entregar", "We can deliver the core features first."],
    ["deliverable", "entregável", "What are the deliverables for phase one?"],
    ["to cut scope", "reduzir escopo", "If the date is fixed, we need to cut scope."],
    ["scope, time, cost", "escopo, prazo, custo", "You can fix two of them: scope, time or cost."],
    ["capacity", "capacidade", "The team is at full capacity."],
    ["bandwidth", "disponibilidade (tempo)", "I don't have the bandwidth this week."],
    ["availability", "disponibilidade", "It depends on the client's availability for testing."],
    ["overtime", "hora extra", "We don't want to rely on overtime."],
    ["critical path", "caminho crítico", "The migration is on the critical path."],
    ["dependency", "dependência", "There's a dependency on the SAP team."],
    ["UAT", "teste de aceitação do usuário", "UAT will take two weeks."],
    ["testing window", "janela de testes", "The testing window is too short."],
    ["to agree on", "concordar sobre", "Let's agree on a new date."],
    ["to negotiate", "negociar", "We negotiated a new deadline."],
    ["compromise", "acordo / meio-termo", "Let's find a compromise."],
    ["in the meantime", "enquanto isso", "In the meantime, we'll work on the reports."],
    ["by Friday", "até sexta (no máximo)", "I'll send it by Friday."],
    ["within two weeks", "dentro de duas semanas", "We can deliver within two weeks."],
    ["at the latest / at the earliest", "no mais tardar / no mínimo", "End of May at the latest."],
    ["likely / unlikely", "provável / improvável", "It's unlikely we'll finish on time."],
    ["most likely", "muito provavelmente", "It'll most likely be ready next week."],
    ["probably", "provavelmente", "It'll probably take three days."],
    ["definitely", "com certeza", "We'll definitely need more testing."],
    ["might / may", "talvez / pode ser que", "We might need help from another team."],
    ["I can't promise, but…", "Não posso prometer, mas…", "I can't promise, but we'll try."],
    ["worst-case / best-case scenario", "pior / melhor cenário", "In the worst-case scenario, it slips two weeks."],
    ["to manage expectations", "gerenciar expectativas", "We need to manage the client's expectations."],
    ["to underestimate / overestimate", "subestimar / superestimar", "We underestimated the data cleanup."],
    ["unknowns", "incertezas", "There are still a lot of unknowns."],
    ["assumption", "premissa", "This estimate assumes the API is ready."],
    ["to be on hold", "estar em espera", "The project is on hold."],
    ["to fall behind", "ficar para trás", "We fell behind because of the holidays."],
    ["to catch up", "recuperar o atraso", "We can catch up next sprint."],
    ["sign-off", "aprovação formal", "We're waiting for sign-off."],
    ["to firm up", "consolidar / confirmar", "I'll firm up the estimate after the analysis."],
    ["give or take", "mais ou menos", "Two weeks, give or take."],
    ["roughly", "aproximadamente", "It'll take roughly a month."],
    ["realistically", "realisticamente", "Realistically, we need six weeks."],
    ["the sooner the better", "quanto antes melhor", "Send it over, the sooner the better."],
    ["ASAP", "o mais rápido possível", "They want it ASAP."],
    ["non-negotiable", "inegociável", "The legal deadline is non-negotiable."],
    ["to prioritize", "priorizar", "Let's prioritize the must-haves."],
    ["must-have vs nice-to-have", "obrigatório vs desejável", "Reports are a nice-to-have for phase one."],
    ["trade-off", "troca / compensação", "The trade-off is less scope for the same date."],
    ["to propose", "propor", "I'd like to propose two options."],
    ["option A / option B", "opção A / B", "Option A keeps the date, option B keeps the scope."],
    ["Would that work for you?", "Isso funcionaria para você?", "Would that work for you?"],
    ["to meet a deadline", "cumprir um prazo", "We met the deadline."],
    ["to miss a deadline", "perder um prazo", "We can't miss this deadline."]
  ],
  dialogo: {
    titulo: "Negotiating a deadline",
    contexto: "O gerente do cliente quer uma data que você acha impossível.",
    falas: [
      ["Steve", "We need the whole portal live by the end of May. Is that possible?"],
      ["You", "Let me be honest: with the current scope, it's unlikely."],
      ["You", "Realistically, we need about eight weeks, and that already includes a small buffer."],
      ["Steve", "Eight weeks? The board expects it in five."],
      ["You", "I understand. Let me break down the estimate so you can see where the time goes."],
      ["You", "The data migration is on the critical path, and UAT will probably take two weeks."],
      ["Steve", "Can't you just add more developers?"],
      ["You", "That might help a little, but onboarding new people takes time too."],
      ["You", "I'd like to propose two options."],
      ["You", "Option A: we keep the date and deliver the must-haves first. Reports would come in phase two."],
      ["You", "Option B: we keep the full scope and go live in mid-July."],
      ["Steve", "Option A sounds better. When would phase two be ready?"],
      ["You", "Most likely three weeks after go-live. I'll firm up the plan by Friday. Would that work for you?"],
      ["Steve", "Yes, that works."]
    ],
    chave: [1, 2, 4, 9, 12]
  },
  leitura: {
    titulo: "Why developers underestimate",
    texto: [
      "Ask a developer how long a task will take, and you'll probably get an optimistic answer. This isn't laziness or dishonesty. It's a well-known effect called the planning fallacy: people tend to imagine the best-case scenario when they predict their own work.",
      "When we estimate, we think about writing the code. We usually forget the rest: understanding the requirement, waiting for access, fixing tests, code reviews, deployment problems and the meetings in between. These \"invisible\" tasks can easily double the real effort.",
      "Good estimators do three things. First, they break the work down into small pieces, because small tasks are easier to estimate. Second, they make their assumptions explicit: \"This assumes the API is ready by Monday.\" Third, they give ranges instead of single numbers: \"Probably two weeks, three in the worst case.\"",
      "Most importantly, they communicate early. A deadline that might slip is a conversation. A deadline that has already been missed is a crisis."
    ],
    perguntas: [
      "Do you usually underestimate or overestimate your tasks?",
      "What 'invisible tasks' do you often forget when you estimate?",
      "Give an estimate for a real task using a range and an assumption.",
      "How do you say 'no' to an impossible deadline?",
      "Describe a project that slipped. What could have been done differently?"
    ]
  },
  roleplay: {
    titulo: "Negociando prazo com um gerente exigente",
    papel: "Steve, the client's project sponsor, who is under pressure from the board and wants everything faster",
    cenario: "Steve wants the full solution live in five weeks. My realistic estimate is eight. I need to explain my estimate, the risks and dependencies, resist pressure politely, and propose options (cut scope, phased approach, new date).",
    objetivos: ["Use probability words (likely, might, probably) at least 6 times", "Break down your estimate", "Say no without saying 'no'", "Propose two options and close with an agreement"],
    chunks: ["Realistically, we need…", "It's unlikely that…", "Let me break down the estimate.", "I'd like to propose two options.", "Would that work for you?"]
  },
  vidaReal: {
    titulo: "Marcando um churrasco / viagem com amigos estrangeiros",
    papel: "Chris, an Australian friend who lives in your city and is always busy",
    cenario: "I want to organize a barbecue (or a weekend trip) with Chris and other friends. We need to find a date that works, decide who brings what, and deal with Chris changing plans at the last minute.",
    objetivos: ["Suggest dates and react to conflicts", "Use going to / present continuous for plans", "Use might/probably for uncertain plans", "Confirm the final plan"],
    chunks: ["Are you free on Saturday?", "I'm visiting my parents on Sunday.", "I might be a bit late.", "Let's say 1 p.m. at my place?", "Sounds like a plan!"]
  },
  smalltalk: [
    "What are you going to do this weekend?",
    "Where do you think you'll be in five years?",
    "Are you usually early, on time or late?",
    "What's something you've been postponing for a long time?",
    "Do you plan your vacations in detail or improvise?",
    "What's one goal you'll probably achieve this year?"
  ],
  escrita: {
    tarefa: "Escreva um e-mail para o cliente explicando que o prazo vai atrasar: motivo, nova estimativa (com faixa e premissas) e duas opções.",
    dicas: ["Seja direto no primeiro parágrafo", "Use likely / might / should / at the latest", "Ofereça Option A e Option B e peça uma decisão"]
  },
  monologo: "Estime em voz alta um projeto real (ou um app que você gostaria de criar): quebre em partes, diga premissas, riscos e dê uma faixa de prazo com probabilidade.",
  lazer: "Suits T1E1 — negociação o tempo todo, inglês corporativo formal.",
  tempoMorto: [
    "Ao planejar seu dia, fale em voz alta: \"Today I'm going to…, I might…\"",
    "Ouça um episódio de Business English Pod sobre negociação",
    "Leia um artigo sobre planning fallacy ou estimativas de software"
  ],
  recursos: [
    { n: "Business English Pod negotiating", t: "pod", lvl: "🟢", tema: "Trabalho", nota: "Negociações em inglês de negócios" },
    { n: "software estimation planning fallacy", t: "yt", lvl: "🟡", tema: "Dev", nota: "Por que erramos estimativas" },
    { n: "Oxford Online English future tenses", t: "yt", lvl: "🟢", tema: "Gramática", nota: "Tópico da semana" },
    { n: "Speak English with Christina business English", t: "yt", lvl: "🟢", tema: "Trabalho", nota: "Inglês de negócios" },
    { n: "Suits", t: "tv", lvl: "🟡", tema: "Trabalho", nota: "Série da semana" }
  ]
});
