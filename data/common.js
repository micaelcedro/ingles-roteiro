// Dados comuns a todas as semanas. Usado pelo app (index.html) e pelo gerador do Obsidian (tools/gerar-obsidian.js).
// Placeholders {campo.sub} são preenchidos com os dados da semana.
window.COMMON = {
  // preenche {campo.sub} com dados da semana
  fill(str, w) {
    return str.replace(/\{([\w.]+)\}/g, (_, k) => {
      const v = k.split('.').reduce((x, p) => (x == null ? x : x[p]), w);
      return Array.isArray(v) ? v.join('; ') : (v ?? '');
    });
  },
  // link de um recurso: url fixa ou busca na plataforma certa
  resLink(r) {
    if (r.url) return r.url;
    const q = encodeURIComponent(r.q || r.n);
    return { yt: `https://www.youtube.com/results?search_query=${q}`, pod: `https://open.spotify.com/search/${q}`, tv: `https://www.justwatch.com/br/busca?q=${q}` }[r.t] || `https://www.google.com/search?q=${q}`;
  },
  dias: [
    {
      nome: "Segunda", titulo: "Shadowing & Chorusing", foco: "Pronúncia, ritmo e frases de reunião",
      passos: [
        { min: 4, oque: "Stand-up solo em voz alta: Yesterday / Today / Blocker (90 s)", tool: "standup" },
        { min: 6, oque: "Vocabulário — bloco 1 (palavras 1–25): ouça, repita em voz alta, marque as que já sabe", tool: "flash", de: 0, ate: 25 },
        { min: 16, oque: "Shadowing do diálogo \"{dialogo.titulo}\": ouvir 2x → chorusing com texto 5x → loop das frases-chave (destacadas) → ocultar texto e fazer shadowing → gravar e comparar", tool: "dialogo" },
        { min: 4, oque: "Fechamento: marque ⭐ em 3–5 frases do diálogo para a mineração", tool: "mineracao" }
      ]
    },
    {
      nome: "Terça", titulo: "Gramática + Roleplay de trabalho", foco: "Simulação de reunião técnica",
      passos: [
        { min: 4, oque: "Aquecimento: resolva 2 itens da sua Lista de Lacunas e fale cada um 3x", tool: "lacunas" },
        { min: 8, oque: "Gramática: {gramatica.titulo} — leia a explicação, ouça os exemplos e faça os exercícios", tool: "gramatica" },
        { min: 15, oque: "Roleplay com IA por voz: \"{roleplay.titulo}\" — rodada 1 → peça \"feedback\" → rodada 2 do mesmo cenário", tool: "roleplay" },
        { min: 3, oque: "Fechamento: anote na Lista de Lacunas os 3 erros mais importantes do feedback", tool: "lacunas" }
      ]
    },
    {
      nome: "Quarta", titulo: "Leitura ativa + 4-3-2", foco: "Fluência espontânea e interação com conteúdo",
      passos: [
        { min: 4, oque: "Vocabulário — bloco 2 (palavras 26–50)", tool: "flash", de: 25, ate: 50 },
        { min: 10, oque: "Leia \"{leitura.titulo}\" em voz alta (clique nas frases para ouvir o modelo). Depois responda cada pergunta em voz alta, como se estivesse numa conversa", tool: "leitura" },
        { min: 12, oque: "Técnica 4-3-2: reconte o texto com suas palavras em 4 min, depois em 3, depois em 2", tool: "timer432" },
        { min: 4, oque: "Fechamento: marque ⭐ em 3–5 frases do texto para a mineração", tool: "mineracao" }
      ]
    },
    {
      nome: "Quinta", titulo: "Escrita → Fala", foco: "Precisão com correção de IA",
      passos: [
        { min: 2, oque: "Aquecimento: leia em voz alta as frases mineradas desta semana", tool: "mineracao" },
        { min: 14, oque: "Escrita (150–200 palavras): {escrita.tarefa}", tool: "escrita" },
        { min: 4, oque: "Copie o texto com o prompt de correção, cole na IA e traga a versão nativa de volta para o campo de baixo", tool: null },
        { min: 8, oque: "Leia a versão corrigida em voz alta 2x. Depois feche o texto e grave um resumo falado de 1 min", tool: "gravador" },
        { min: 2, oque: "Fechamento: adicione à mineração os 3 chunks que a IA sugeriu", tool: null }
      ]
    },
    {
      nome: "Sexta", titulo: "Vida real & small talk", foco: "Conversas do dia a dia",
      passos: [
        { min: 4, oque: "Vocabulário — bloco 3 (palavras 51 em diante)", tool: "flash", de: 50, ate: 999 },
        { min: 16, oque: "Roleplay do dia a dia com IA por voz: \"{vidaReal.titulo}\"", tool: "vidareal" },
        { min: 10, oque: "Small talk: ouça cada pergunta e responda em voz alta por ~1 minuto (use o timer)", tool: "smalltalk" }
      ]
    },
    {
      nome: "Sábado", titulo: "Revisão ativa", foco: "Consolidar vocabulário e gramática",
      passos: [
        { min: 12, oque: "Flashcards da semana inteira no modo PT → EN (produção): fale a resposta ANTES de virar", tool: "flash", de: 0, ate: 999, modo: "pt" },
        { min: 8, oque: "Refaça os exercícios de gramática sem olhar a explicação", tool: "gramatica" },
        { min: 10, oque: "Shadowing puro do diálogo: ative \"Ocultar texto\", faça shadowing e grave uma versão final", tool: "dialogo" },
        { min: 0, oque: "Bônus (fora dos 30 min, lazer): {lazer}", tool: null }
      ]
    },
    {
      nome: "Domingo", titulo: "Monólogo & planejamento", foco: "Medir evolução e preparar a semana",
      passos: [
        { min: 8, oque: "Monólogo gravado (3 min): {monologo}", tool: "monologo" },
        { min: 10, oque: "Organize Lacunas e Mineração; exporte as frases para o Anki/Obsidian", tool: "exportar" },
        { min: 7, oque: "Prévia da próxima semana: leia o tema e ouça as 25 primeiras palavras", tool: "previa" },
        { min: 5, oque: "Reflexão: o que foi difícil, o que funcionou, o que mudar", tool: "reflexao" }
      ]
    }
  ],

  standup: [
    "Yesterday I worked on… / I finished… / I had a call with…",
    "Today I'm going to… / I'm planning to… / I'll focus on…",
    "My blocker is… / I'm waiting on… / No blockers so far."
  ],

  tempoMortoFixo: [
    "Flashcards da semana (10 min espalhados: fila, café, espera)",
    "Narração: descreva em voz baixa o que está fazendo (louça, banho, caminho)",
    "Anote no celular toda frase que você quis dizer em inglês e não soube → Lista de Lacunas"
  ],

  prompts: {
    roleplay: "You are {papel}. I'm a Dynamics 365 / Power Platform developer from Brazil and my English is B1–B2.\nScenario: {cenario}\nMy goals in this conversation: {objetivos}\n\nRules:\n- Speak at natural speed and keep your turns short (1–3 sentences).\n- Ask follow-up questions, interrupt me occasionally and push back when it makes sense.\n- Do NOT correct me during the conversation.\n- When I say \"feedback\", give me: (1) my 5 most important errors with corrected versions, (2) 5 more natural/professional phrases I could have used, (3) one thing I did well. Then we'll repeat the same scenario.\n\nStart the conversation now.",
    correcao: "Correct my text. Keep my voice and meaning. Give me:\n(1) corrected version,\n(2) a more natural, professional native version,\n(3) my errors grouped by type (grammar / word choice / false friends), explained briefly in Portuguese,\n(4) 3 useful chunks from the native version to memorize.\n\nMy text:\n\"\"\"\n{texto}\n\"\"\"",
    lacuna: "How would a native English speaker say this? Context: {contexto}. Give me 2 options (one professional, one casual), one example sentence for each, and a short pronunciation tip.\n\nWhat I want to say (in Portuguese): \"{pt}\"",
    benchmark: "Transcribe and analyze my 3-minute English recording (I'll paste the transcript). Give me: words per minute (estimate), number of fillers (uh, um, so, like), the 5 most important errors with corrections, 5 more natural phrases, and a CEFR estimate for speaking (fluency, range, accuracy). Compare with my previous benchmark if I paste it."
  },

  chunks: [
    { funcao: "Pedir esclarecimento", itens: [
      ["Could you clarify what you mean by…?", "Você poderia esclarecer o que quer dizer com…?"],
      ["Just to make sure we're on the same page…", "Só para garantir que estamos alinhados…"],
      ["Sorry, could you run that by me again?", "Desculpe, pode repetir/explicar de novo?"],
      ["When you say X, do you mean…?", "Quando você diz X, você quer dizer…?"],
      ["Could you give me an example?", "Pode me dar um exemplo?"]
    ]},
    { funcao: "Explicar", itens: [
      ["Let me walk you through…", "Deixa eu te mostrar passo a passo…"],
      ["From a technical standpoint…", "Do ponto de vista técnico…"],
      ["The way it works is…", "O jeito que funciona é…"],
      ["The main reason we went with X is…", "O principal motivo de termos escolhido X é…"],
      ["Long story short…", "Resumindo…"]
    ]},
    { funcao: "Discordar com diplomacia", itens: [
      ["I see your point, but…", "Entendo seu ponto, mas…"],
      ["I'd push back a little on that.", "Eu discordaria um pouco disso."],
      ["That could work, but my concern is…", "Isso pode funcionar, mas minha preocupação é…"],
      ["Have we considered…?", "Já consideramos…?"],
      ["I'm not sure that's the best approach, because…", "Não tenho certeza se é a melhor abordagem, porque…"]
    ]},
    { funcao: "Trade-offs e riscos", itens: [
      ["The trade-off here is…", "O trade-off aqui é…"],
      ["The downside is…", "O lado negativo é…"],
      ["It's doable, but it'd take roughly…", "Dá para fazer, mas levaria mais ou menos…"],
      ["That's out of scope for this sprint.", "Isso está fora do escopo desta sprint."],
      ["There's a risk that…", "Existe o risco de…"]
    ]},
    { funcao: "Ganhar tempo", itens: [
      ["That's a good question, let me think for a sec.", "Boa pergunta, deixa eu pensar um segundo."],
      ["I'll need to double-check and get back to you.", "Preciso confirmar e te retorno."],
      ["Off the top of my head…", "Assim de cabeça…"],
      ["Let me rephrase that.", "Deixa eu reformular."]
    ]},
    { funcao: "Encerrar e próximos passos", itens: [
      ["Let's take this offline.", "Vamos conversar sobre isso fora da reunião."],
      ["I'll circle back on that.", "Eu volto nesse assunto depois."],
      ["So the next steps are…", "Então os próximos passos são…"],
      ["I'll follow up by email.", "Vou mandar um follow-up por e-mail."],
      ["Does that work for everyone?", "Funciona para todo mundo?"]
    ]}
  ],

  pronuncia: [
    ["develop", "de-VEL-op (tônica no meio)"],
    ["developer", "de-VEL-o-per"],
    ["component", "com-PO-nent"],
    ["cache", "igual a \"cash\""],
    ["queue", "igual à letra \"Q\""],
    ["suite", "igual a \"sweet\""],
    ["schema", "SKEE-ma"],
    ["Azure", "A-zhur"],
    ["Dynamics", "dai-NAM-iks"],
    ["deployed", "di-PLOYD (sem \"i\" no final)"],
    ["fixed", "fikst (uma sílaba)"],
    ["architecture", "AR-ki-tek-cher"],
    ["environment", "en-VAI-ron-ment"],
    ["required", "ri-KWAI-erd"],
    ["null", "nãl (vogal curta)"],
    ["data", "DEI-ta ou DA-ta"],
    ["method", "METH-od (th com a língua entre os dentes)"],
    ["third-party", "THERD-par-tee"]
  ],

  falsosCognatos: [
    ["actually", "na verdade (≠ atualmente → currently)"],
    ["pretend", "fingir (≠ pretender → intend / plan)"],
    ["push", "empurrar (≠ puxar → pull)"],
    ["assist", "ajudar (≠ assistir → watch)"],
    ["eventually", "no fim das contas (≠ eventualmente → occasionally)"],
    ["discuss X", "sem \"about\": discuss the issue"],
    ["depend on", "não \"depend of\""],
    ["explain to me", "não \"explain me\""],
    ["ask a question", "não \"make a question\""],
    ["I'm 30 (years old)", "não \"I have 30 years\""]
  ],

  // t: yt (YouTube), pod (podcast), web, tv (série/filme), app
  barril: [
    { modo: "🎧 EN-1 PASSIVO", desc: "Só áudio, compreensão ≥ 80%. Para deslocamento, academia, louça.", itens: [
      { n: "The Indicator from Planet Money", t: "pod", lvl: "🟢", tema: "Finanças", nota: "Episódios de ~10 min sobre economia" },
      { n: "6 Minute English (BBC)", t: "pod", lvl: "🟢", tema: "Geral", nota: "Curto, claro, com vocabulário explicado" },
      { n: "Business English Pod", t: "pod", lvl: "🟢", tema: "Trabalho", nota: "Diálogos de reunião com explicação" },
      { n: "Explaining Brazil", t: "pod", lvl: "🟡", tema: "Brasil", nota: "The Brazilian Report — Brasil explicado em inglês" },
      { n: "The Rest Is Football", t: "pod", lvl: "🟡", tema: "Futebol", nota: "Lineker, Shearer e Richards, conversa natural" },
      { n: ".NET Rocks!", t: "pod", lvl: "🟡", tema: "Dev", nota: "C# e .NET, ótimo para plugins" },
      { n: "Hanselminutes", t: "pod", lvl: "🟡", tema: "Dev", nota: "Entrevistas de tecnologia, ritmo calmo" },
      { n: "Planet Money", t: "pod", lvl: "🟡", tema: "Finanças", nota: "Histórias de economia" },
      { n: "Stuff You Should Know", t: "pod", lvl: "🟡", tema: "Curiosidades", nota: "Curiosidades de tudo" },
      { n: "Odd Lots (Bloomberg)", t: "pod", lvl: "🔴", tema: "Finanças", nota: "Mercado financeiro avançado" }
    ]},
    { modo: "🎬 EN-2 SHADOW", desc: "Trechos de 1–3 min, com transcrição, falas que você usaria no trabalho.", itens: [
      { n: "Lisa Crosbie Power Platform", t: "yt", lvl: "🟢", tema: "Dev", nota: "Fala clara e pausada" },
      { n: "Microsoft Mechanics", t: "yt", lvl: "🟢", tema: "Dev", nota: "Demos curtas com roteiro" },
      { n: "Business English Pod meetings", t: "yt", lvl: "🟢", tema: "Trabalho", nota: "Diálogos de reunião" },
      { n: "BBC Learning English English at Work", t: "yt", lvl: "🟢", tema: "Trabalho", nota: "Série cômica de escritório" },
      { n: "Rachel's English", t: "yt", lvl: "🟢", tema: "Pronúncia", nota: "Ritmo, ligação e entonação" },
      { n: "Oxford Online English meetings", t: "yt", lvl: "🟢", tema: "Trabalho", nota: "Aulas de inglês de reunião" }
    ]},
    { modo: "🔁 EN-3 INTERAGIR", desc: "Vídeos que você já viu, com opiniões e diálogo — pausar e responder.", itens: [
      { n: "Tifo Football", t: "yt", lvl: "🟢", tema: "Futebol", nota: "Explicações táticas com narração clara" },
      { n: "The Swedish Investor", t: "yt", lvl: "🟢", tema: "Finanças", nota: "Sotaque não nativo, muito claro" },
      { n: "The Plain Bagel", t: "yt", lvl: "🟢", tema: "Finanças", nota: "Investimentos explicados" },
      { n: "Kurzgesagt", t: "yt", lvl: "🟢", tema: "Curiosidades", nota: "Ciência com narração clara" },
      { n: "Reza Dorrani Power Apps", t: "yt", lvl: "🟢", tema: "Dev", nota: "Power Apps passo a passo" },
      { n: "Joseph Carlson", t: "yt", lvl: "🟡", tema: "Finanças", nota: "Carteira de dividendos, estilo Sardinha" },
      { n: "Ben Felix", t: "yt", lvl: "🟡", tema: "Finanças", nota: "Investimentos baseados em evidências" },
      { n: "Scott Durow Dataverse", t: "yt", lvl: "🟡", tema: "Dev", nota: "Desenvolvimento em Dataverse" },
      { n: "Johnny Harris", t: "yt", lvl: "🟡", tema: "Curiosidades", nota: "Geopolítica e curiosidades" },
      { n: "Tim Vickery Brazilian football", t: "yt", lvl: "🟡", tema: "Futebol", nota: "Futebol brasileiro em inglês" },
      { n: "Fireship", t: "yt", lvl: "🔴", tema: "Dev", nota: "Muito rápido, mas curto — reveja" },
      { n: "Patrick Boyle", t: "yt", lvl: "🔴", tema: "Finanças", nota: "Ironia seca, nível C1" }
    ]},
    { modo: "📖 EN-4 LER", desc: "Artigos de 5–10 min. Leia sobre o que você já conhece em português.", itens: [
      { n: "Microsoft Learn (en-us)", t: "web", lvl: "🟢", tema: "Dev", url: "https://learn.microsoft.com/en-us/dynamics365/", nota: "Troque /pt-br/ por /en-us/ em toda URL" },
      { n: "TLDR Newsletter", t: "web", lvl: "🟢", tema: "Dev", url: "https://tldr.tech/", nota: "Resumo diário de tecnologia" },
      { n: "Morning Brew", t: "web", lvl: "🟢", tema: "Finanças", url: "https://www.morningbrew.com/", nota: "Negócios com linguagem leve" },
      { n: "The Brazilian Report", t: "web", lvl: "🟡", tema: "Brasil", url: "https://brazilian.report/", nota: "Política e economia do Brasil" },
      { n: "Reuters Brazil", t: "web", lvl: "🟡", tema: "Brasil", url: "https://www.reuters.com/world/americas/", nota: "Notícias que você já conhece" },
      { n: "The Guardian Football", t: "web", lvl: "🟡", tema: "Futebol", url: "https://www.theguardian.com/football", nota: "Matérias e análises" }
    ]},
    { modo: "🍿 EN-5 LAZER", desc: "Séries e filmes com legenda em inglês (nunca em português).", itens: [
      { n: "Ted Lasso", t: "tv", lvl: "🟢", tema: "Futebol", nota: "Encaixe perfeito: futebol + sotaques variados" },
      { n: "The Office (US)", t: "tv", lvl: "🟢", tema: "Trabalho", nota: "Escritório e small talk" },
      { n: "Silicon Valley", t: "tv", lvl: "🟡", tema: "Dev", nota: "Vida de dev e startups" },
      { n: "Suits", t: "tv", lvl: "🟡", tema: "Trabalho", nota: "Inglês corporativo formal" },
      { n: "Moneyball", t: "tv", lvl: "🟡", tema: "Esporte", nota: "Esporte + dados" },
      { n: "Sunderland 'Til I Die", t: "tv", lvl: "🟡", tema: "Futebol", nota: "Documentário" },
      { n: "Welcome to Wrexham", t: "tv", lvl: "🟡", tema: "Futebol", nota: "Documentário" },
      { n: "The Big Short", t: "tv", lvl: "🔴", tema: "Finanças", nota: "Crise de 2008" },
      { n: "Margin Call", t: "tv", lvl: "🔴", tema: "Finanças", nota: "Banco de investimento" },
      { n: "Succession", t: "tv", lvl: "🔴", tema: "Trabalho", nota: "O melhor C1 corporativo" }
    ]}
  ]
};
