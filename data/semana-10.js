(window.WEEKS = window.WEEKS || []).push({
  n: 10, fase: "Fase 1 — Fundação",
  tema: "Concordar, discordar e diplomacia",
  objetivo: "Discordar sem parecer rude, recusar pedidos fora do escopo e dar/receber feedback em code reviews com tato.",
  gramatica: {
    titulo: "Modais para suavizar: would, could, might + hedging",
    explicacao: [
      "Em inglês profissional, ser direto demais soa rude. Brasileiros traduzindo \"isso está errado\" para \"this is wrong\" parecem agressivos sem querer. A solução é **suavizar** com modais.",
      "**would**: \"I'd suggest…\", \"I would recommend…\", \"Would it be possible to…?\", \"I'd rather not…\". **could / might**: \"We could try…\", \"It might be better to…\", \"Could we consider…?\".",
      "**Hedging** (amortecer): \"I'm not sure that…\", \"It seems to me that…\", \"I'm afraid…\", \"a bit / slightly\", e perguntas negativas: \"Wouldn't it be better to…?\" \"Shouldn't we test it first?\"",
      "Compare: \"Your code is wrong.\" ❌ → \"I think there might be an issue here.\" ✅ | \"No, we won't do that.\" ❌ → \"I'm afraid that's out of scope for this phase.\" ✅"
    ],
    exemplos: [
      "I'd suggest we keep it simple for now.",
      "It might be better to test it in UAT first.",
      "Wouldn't it be easier to use the standard feature?",
      "I'm afraid that's out of scope for this sprint.",
      "I see your point, but I'm not sure it will scale.",
      "Would it be possible to move the meeting to Thursday?"
    ],
    exercicios: [
      ["Suavize: \"Use a flow.\" → We ___ try a flow.", "could|might"],
      ["Suavize: \"Change the date.\" → ___ it be possible to change the date?", "would"],
      ["Suavize: \"No, it's out of scope.\" → I'm ___ it's out of scope.", "afraid"],
      ["Pergunta negativa: ___ it be better to test first?", "wouldn't|would not"],
      ["\"I ___ suggest we wait for the client.\" (eu sugeriria)", "would|'d"],
      ["\"It ___ be better to refactor this later.\" (talvez seja)", "might|could|may"]
    ]
  },
  vocab: [
    ["I agree", "concordo", "I agree, that's the best option."],
    ["exactly / absolutely", "exatamente / com certeza", "Exactly, that's what I meant."],
    ["fair point", "ponto válido", "Fair point, I hadn't thought of that."],
    ["good point", "bom argumento", "That's a good point."],
    ["I see where you're coming from", "entendo seu ponto de vista", "I see where you're coming from, but…"],
    ["I see your point, but…", "entendo, mas…", "I see your point, but the volume is too high."],
    ["I'm not sure about that", "não tenho certeza disso", "I'm not sure about that approach."],
    ["I'm afraid…", "infelizmente… (educado)", "I'm afraid we can't do that this sprint."],
    ["with all due respect", "com todo respeito", "With all due respect, the data says otherwise."],
    ["to have concerns", "ter preocupações", "I have some concerns about performance."],
    ["to raise a concern", "levantar uma preocupação", "I'd like to raise a concern."],
    ["to push back", "discordar / contestar", "I'd push back a little on that."],
    ["to challenge", "questionar", "I want to challenge that assumption."],
    ["alternative", "alternativa", "Can I suggest an alternative?"],
    ["suggestion", "sugestão", "Just a suggestion: what if we…?"],
    ["proposal", "proposta", "I like your proposal, but…"],
    ["compromise / middle ground", "meio-termo", "Let's find a middle ground."],
    ["to meet halfway", "ceder dos dois lados", "Can we meet halfway?"],
    ["to reconsider", "reconsiderar", "Could we reconsider this decision?"],
    ["to be open to", "estar aberto a", "I'm open to other ideas."],
    ["constructive feedback", "feedback construtivo", "Thanks for the constructive feedback."],
    ["to be honest / frankly", "para ser sincero", "To be honest, I don't think it'll work."],
    ["to come across as", "passar a impressão de", "I don't want to come across as rude."],
    ["rude / polite", "grosseiro / educado", "It sounds a bit rude in English."],
    ["tactful / blunt", "diplomático / direto demais", "She's very blunt, but she's right."],
    ["misunderstanding", "mal-entendido", "I think there's a misunderstanding."],
    ["to clear up", "esclarecer", "Let me clear that up."],
    ["to agree to disagree", "concordar em discordar", "Let's agree to disagree on this one."],
    ["to back up (an argument)", "embasar", "Can you back that up with data?"],
    ["in my experience", "na minha experiência", "In my experience, this causes problems."],
    ["consensus", "consenso", "We need consensus before we move on."],
    ["decision maker", "quem decide", "Who's the decision maker here?"],
    ["scope creep", "aumento descontrolado de escopo", "This is classic scope creep."],
    ["change request", "solicitação de mudança", "We can raise a change request for that."],
    ["out of scope", "fora do escopo", "I'm afraid that's out of scope."],
    ["additional cost", "custo adicional", "That would mean additional cost."],
    ["impact analysis", "análise de impacto", "Let me do an impact analysis first."],
    ["to accommodate", "acomodar / atender", "We can't accommodate this request now."],
    ["to turn down / decline", "recusar", "We had to turn down the request."],
    ["reasonable / unreasonable", "razoável / irracional", "That's a reasonable request."],
    ["to insist", "insistir", "If they insist, we'll need a change request."],
    ["I'd rather…", "eu preferiria…", "I'd rather not change it now."],
    ["What if we…?", "E se nós…?", "What if we did it in phase two?"],
    ["Have you considered…?", "Você já considerou…?", "Have you considered the standard feature?"],
    ["Wouldn't it be better to…?", "Não seria melhor…?", "Wouldn't it be better to test it first?"],
    ["It might be worth -ing", "pode valer a pena…", "It might be worth checking the logs."],
    ["code review comment", "comentário de code review", "I left a few code review comments."],
    ["nitpick (nit)", "detalhe pequeno", "Just a nit: rename this variable."],
    ["blocker vs suggestion", "impeditivo vs sugestão", "This is a suggestion, not a blocker."],
    ["readability", "legibilidade", "This would improve readability."],
    ["convention", "convenção", "This doesn't follow our naming convention."],
    ["to approve with comments", "aprovar com comentários", "I approved it with a couple of comments."],
    ["LGTM", "parece bom para mim", "LGTM, just one small nit."],
    ["to take something personally", "levar para o lado pessoal", "Don't take it personally, it's just code."],
    ["on second thought", "pensando melhor", "On second thought, you're right."],
    ["that's a fair criticism", "é uma crítica justa", "That's a fair criticism, I'll fix it."],
    ["to admit", "admitir", "I have to admit, your solution is cleaner."],
    ["to compromise on", "ceder em", "We can compromise on the design, not on security."],
    ["deal", "combinado", "Okay, deal."],
    ["Let's take this offline", "vamos discutir fora da reunião", "This is getting long. Let's take this offline."],
    ["to step back", "dar um passo atrás", "Let's step back and look at the goal."],
    ["the bigger picture", "visão geral / contexto maior", "Let's think about the bigger picture."],
    ["the elephant in the room", "o problema que ninguém menciona", "The elephant in the room is the deadline."],
    ["to sit on the fence", "ficar em cima do muro", "I'm not sitting on the fence, I think option B is better."],
    ["to play devil's advocate", "bancar o advogado do diabo", "Let me play devil's advocate for a second."],
    ["I couldn't agree more", "concordo totalmente", "I couldn't agree more."],
    ["I partly agree", "concordo em parte", "I partly agree, but…"],
    ["That's not quite what I meant", "não foi bem isso que eu quis dizer", "Sorry, that's not quite what I meant."],
    ["to soften", "suavizar", "Try to soften your message."],
    ["to tone down", "amenizar o tom", "Maybe tone down the email a little before sending it."]
  ],
  dialogo: {
    titulo: "Pushing back on scope creep",
    contexto: "No meio da sprint, o cliente pede uma funcionalidade nova \"rapidinha\".",
    falas: [
      ["Kate", "Oh, one more thing. Could you also add an export to Excel with charts? It should be quick."],
      ["You", "I see why that would be useful. Could you tell me a bit more about how you'd use it?"],
      ["Kate", "The directors want to download the data every Monday."],
      ["You", "Got it. I'm afraid it's not as quick as it looks. The charts alone would take a few days."],
      ["You", "And it's out of scope for this sprint, so it might put the current delivery at risk."],
      ["Kate", "But it's really important for the directors."],
      ["You", "I understand. Have you considered using the standard export to Excel for now?"],
      ["You", "It doesn't have charts, but they could create them in Excel in two minutes."],
      ["Kate", "Hmm, that could work for a while."],
      ["You", "Then I'd suggest we raise a change request for the full version and plan it for the next sprint."],
      ["Kate", "Wouldn't it be faster to just do it now?"],
      ["You", "I'd rather not risk Friday's demo. But if it's a priority, we can swap it for another story."],
      ["Kate", "Okay, fair enough. Let's do the change request."],
      ["You", "Great, I'll send it today with an impact analysis."]
    ],
    chave: [1, 3, 4, 6, 9, 11]
  },
  leitura: {
    titulo: "The art of saying no at work",
    texto: [
      "Saying no is one of the hardest skills in any job, and it's even harder in a second language. Many non-native speakers avoid it completely, because they're afraid of sounding rude. The result is overtime, stress and promises they can't keep.",
      "The secret is that, in professional English, you rarely say \"no\" directly. Instead, you show that you understand the request, explain the impact and offer an alternative. \"I see why that's important. If we add it now, the demo might slip. What if we plan it for the next sprint?\"",
      "Notice the structure: empathy, consequence, alternative. Nobody hears a \"no\", but the message is clear. Modal verbs like would, could and might do a lot of the work, because they make your sentences sound like suggestions, not orders.",
      "The same applies to code reviews. \"This is wrong\" creates conflict. \"I think this might cause a problem with large volumes. What do you think?\" starts a conversation. Good developers criticize the code, never the person."
    ],
    perguntas: [
      "Is it difficult for you to say no at work? Why?",
      "Rewrite 'This is wrong' in three softer ways, out loud.",
      "Tell me about a time when a 'quick request' became a big problem.",
      "How do Brazilian and American/British people disagree differently, in your opinion?",
      "Use the structure empathy → consequence → alternative for a real request."
    ]
  },
  roleplay: {
    titulo: "Recusando aumento de escopo (scope creep) com diplomacia",
    papel: "Kate, a friendly but insistent business stakeholder who keeps asking for 'small' extra features in the middle of the sprint",
    cenario: "In the middle of the sprint, Kate asks for a new feature that she thinks is quick. It's actually a few days of work and puts the demo at risk. I need to push back politely, explain the impact, offer alternatives and suggest a change request. She insists twice.",
    objetivos: ["Never say a direct 'no'", "Use would/could/might at least 8 times", "Follow the structure empathy → consequence → alternative", "Stay polite when she insists"],
    chunks: ["I see why that would be useful.", "I'm afraid it's out of scope for this sprint.", "It might put the delivery at risk.", "Have you considered…?", "I'd suggest we raise a change request."]
  },
  vidaReal: {
    titulo: "Reclamando com educação num restaurante/hotel",
    papel: "a restaurant manager in Lisbon (speaks English) who is defensive at first",
    cenario: "I ordered a steak medium-rare and it came well done, and we've been waiting 40 minutes for the second dish. I call the manager and complain politely but firmly, and negotiate a solution (new dish, discount).",
    objetivos: ["Complain without sounding aggressive", "Explain the problem clearly", "Reject the first solution politely and negotiate", "End on a positive note"],
    chunks: ["Excuse me, I'm afraid there's a problem with my order.", "I asked for medium-rare, but this is well done.", "We've been waiting for over 40 minutes.", "I'd appreciate it if…", "That's very kind, thank you."]
  },
  smalltalk: [
    "What's an opinion you have that most people disagree with?",
    "Is it rude to be direct? Does it depend on the culture?",
    "How do you usually react to criticism?",
    "What's something you changed your mind about recently?",
    "Pineapple on pizza: yes or no? Defend your opinion politely.",
    "What's the best piece of feedback you've ever received?"
  ],
  escrita: {
    tarefa: "Escreva (1) uma resposta educada a um pedido fora do escopo e (2) três comentários de code review diplomáticos para problemas reais (nome ruim, falta de tratamento de erro, consulta lenta).",
    dicas: ["Estrutura: empatia → consequência → alternativa", "Use I'd suggest / might / could / Wouldn't it be…?", "Marque o que é blocker e o que é nit"]
  },
  monologo: "Defenda uma opinião técnica polêmica (ex.: \"Low-code não serve para sistemas críticos\" ou \"Devs deveriam participar de todas as reuniões com cliente\"), reconhecendo o outro lado com diplomacia.",
  lazer: "Succession T1E1 (difícil!) — observe como todos discordam e manipulam com educação.",
  tempoMorto: [
    "Releia seus últimos comentários de code review e reescreva 2 de forma mais diplomática",
    "Ouça um episódio de podcast de negócios sobre feedback ou negociação",
    "Ao discordar de algo (mesmo em pensamento), formule em inglês: \"I see your point, but…\""
  ],
  recursos: [
    { n: "how to disagree politely in English business", t: "yt", lvl: "🟢", tema: "Trabalho", nota: "Frases para discordar" },
    { n: "Business English Pod disagreeing in meetings", t: "pod", lvl: "🟢", tema: "Trabalho", nota: "Diálogos com discordância" },
    { n: "code review best practices communication", t: "yt", lvl: "🟡", tema: "Dev", nota: "Comunicação em code reviews" },
    { n: "Speak Confident English", t: "yt", lvl: "🟢", tema: "Trabalho", nota: "Confiança para falar em reuniões" },
    { n: "Succession", t: "tv", lvl: "🔴", tema: "Trabalho", nota: "Série da semana (desafio)" }
  ]
});
