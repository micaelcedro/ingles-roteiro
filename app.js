// Roteiro de Inglês — app em JS puro (sem build). Estado salvo no localStorage do navegador.
(() => {
  const C = window.COMMON;
  const WEEKS = (window.WEEKS || []).slice().sort((a, b) => a.n - b.n);
  const KEY = 'ingles-roteiro-v1';
  const DEFAULT = { done: {}, mastered: {}, writing: {}, corrected: {}, gaps: [], mining: [], reflex: {}, calls: [], settings: { rate: 0.9, voice: '' } };
  let S = load();
  function load() {
    try { return Object.assign(structuredClone(DEFAULT), JSON.parse(localStorage.getItem(KEY) || '{}')); }
    catch { return structuredClone(DEFAULT); }
  }
  const save = () => { S.updated = Date.now(); localStorage.setItem(KEY, JSON.stringify(S)); cloudPush(); };

  // ---------- utilidades ----------
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const h = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const md = s => h(s).replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const fill = C.fill, resLink = C.resLink;
  const fmt = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const wk = n => WEEKS.find(w => w.n === n);
  const pad = n => String(n).padStart(2, '0');
  const div = (html, cls = '') => { const d = document.createElement('div'); if (cls) d.className = cls; d.innerHTML = html; return d; };

  function toast(msg) {
    const t = div(h(msg), 'toast'); document.body.append(t); setTimeout(() => t.remove(), 1800);
  }
  async function copy(text) {
    try { await navigator.clipboard.writeText(text); }
    catch { const ta = document.createElement('textarea'); ta.value = text; document.body.append(ta); ta.select(); document.execCommand('copy'); ta.remove(); }
    toast('Copiado!');
  }
  function download(name, text, type = 'text/plain') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([text], { type: type + ';charset=utf-8' }));
    a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  function beep() {
    try {
      const ac = new AudioContext(), o = ac.createOscillator(), g = ac.createGain();
      o.connect(g); g.connect(ac.destination); o.frequency.value = 880; g.gain.value = .15;
      o.start(); o.stop(ac.currentTime + .35);
    } catch { /* sem áudio */ }
  }
  const csvCell = s => `"${String(s ?? '').replace(/"/g, '""')}"`;

  // ---------- voz (Text-to-Speech do navegador) ----------
  let voices = [];
  function loadVoices() { voices = speechSynthesis.getVoices().filter(v => v.lang.toLowerCase().startsWith('en')); }
  if ('speechSynthesis' in window) { speechSynthesis.onvoiceschanged = loadVoices; loadVoices(); }
  function mainVoice() {
    return voices.find(v => v.name === S.settings.voice)
      || voices.find(v => /en-US/i.test(v.lang) && /natural|online|google/i.test(v.name))
      || voices.find(v => /en-US/i.test(v.lang)) || voices[0];
  }
  function voiceFor(k) {
    const m = mainVoice(); if (!k) return m;
    return voices.find(v => v !== m && /en-(US|GB)/i.test(v.lang) && /natural|online|google/i.test(v.name))
      || voices.find(v => v !== m) || m;
  }
  let seq = 0;
  function speakSeq(items, gap = 450, onDone) {
    if (!('speechSynthesis' in window)) return toast('Seu navegador não tem voz (TTS).');
    const id = ++seq; let i = 0; speechSynthesis.cancel();
    const next = () => {
      if (id !== seq) return;
      if (i >= items.length) return onDone && onDone();
      const it = typeof items[i] === 'string' ? { t: items[i] } : items[i]; i++;
      const u = new SpeechSynthesisUtterance(it.t);
      const v = voiceFor(it.k || 0); if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
      u.rate = S.settings.rate;
      u.onend = () => setTimeout(next, gap);
      speechSynthesis.speak(u);
    };
    setTimeout(next, 60);
  }
  const speak = t => speakSeq([t]);
  function stopAudio() { seq++; if ('speechSynthesis' in window) speechSynthesis.cancel(); }
  const say = t => `<button class="ghost mini" data-say="${h(t)}" title="Ouvir">🔊</button>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-say]'); if (b) { e.preventDefault(); speak(b.dataset.say); }
    const c = e.target.closest('[data-copy]'); if (c) copy(c.dataset.copy);
  });
  function rateSelect() {
    const opts = [0.7, 0.8, 0.9, 1, 1.15, 1.3].map(r => `<option value="${r}" ${r === S.settings.rate ? 'selected' : ''}>${r}x</option>`).join('');
    return `<label class="inline small">velocidade <select data-rate style="width:auto">${opts}</select></label>`;
  }
  document.addEventListener('change', e => {
    if (e.target.matches('[data-rate]')) { S.settings.rate = +e.target.value; save(); $$('[data-rate]').forEach(s => s.value = e.target.value); }
  });

  // ---------- componentes ----------
  function timer(presets, label = '') {
    const d = div(`${label ? `<span class="muted small">${h(label)}</span>` : ''}<span class="timer">0:00</span>`
      + presets.map(s => `<button class="ghost mini" data-s="${s}">▶ ${fmt(s)}</button>`).join('')
      + `<button class="ghost mini" data-s="0">⏹</button>`, 'row');
    let iv; const t = $('.timer', d);
    d.addEventListener('click', e => {
      const b = e.target.closest('button[data-s]'); if (!b) return;
      clearInterval(iv); let left = +b.dataset.s; t.classList.remove('end'); t.textContent = fmt(left);
      if (!left) return;
      const end = Date.now() + left * 1000;
      iv = setInterval(() => {
        left = Math.max(0, Math.round((end - Date.now()) / 1000)); t.textContent = fmt(left);
        if (!left) { clearInterval(iv); t.classList.add('end'); t.textContent = 'Tempo!'; beep(); }
      }, 250);
    });
    return d;
  }

  function recorder(filename = 'gravacao') {
    const d = div(`<button class="mini rec">🎙️ Gravar</button><span class="muted small st"></span><audio controls hidden></audio><a class="small dl" hidden>⬇ baixar áudio</a>`, 'row');
    let mr, chunks = [];
    const btn = $('.rec', d), au = $('audio', d), dl = $('.dl', d), st = $('.st', d);
    btn.onclick = async () => {
      if (mr && mr.state === 'recording') return mr.stop();
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        chunks = []; mr = new MediaRecorder(stream);
        mr.ondataavailable = e => chunks.push(e.data);
        mr.onstop = () => {
          stream.getTracks().forEach(t => t.stop());
          const url = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType }));
          au.src = url; au.hidden = false; dl.href = url; dl.download = `${filename}-${new Date().toISOString().slice(0, 10)}.webm`; dl.hidden = false;
          btn.textContent = '🎙️ Gravar de novo'; st.textContent = '';
        };
        mr.start(); btn.textContent = '⏹ Parar gravação'; st.textContent = 'gravando…';
      } catch (err) { st.textContent = 'Microfone indisponível: ' + err.message; }
    };
    return d;
  }

  function addMine(en, pt, n) {
    en = (en || '').trim(); if (!en) return false;
    if (S.mining.some(m => m.en === en)) { toast('Já está na mineração'); return false; }
    S.mining.push({ en, pt: (pt || '').trim(), w: n || 0, d: new Date().toISOString().slice(0, 10) }); save();
    toast('⭐ Adicionada à mineração'); return true;
  }
  const star = (en, pt, n) => `<button class="star ${S.mining.some(m => m.en === en) ? 'on' : ''}" data-mine="${h(en)}" data-pt="${h(pt || '')}" data-w="${n}" title="Adicionar à mineração">⭐</button>`;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-mine]'); if (!b) return;
    e.stopPropagation(); if (addMine(b.dataset.mine, b.dataset.pt, +b.dataset.w)) b.classList.add('on');
  });

  // ---------- IA: API da OpenAI (chave fica só neste navegador, FORA do backup) ----------
  const AIKEY = 'ingles-openai-key', AIMODEL = 'ingles-openai-model';
  const aiKey = () => localStorage.getItem(AIKEY) || '';
  const aiModel = () => localStorage.getItem(AIMODEL) || 'gpt-5.4-mini';
  async function askAI(messages, json = false) {
    const r = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + aiKey() },
      body: JSON.stringify({ model: aiModel(), messages, ...(json ? { response_format: { type: 'json_object' } } : {}) })
    }).catch(() => { // a OpenAI responde 401 sem cabeçalho CORS, então chave errada chega aqui como erro de rede
      throw new Error('Sem resposta da OpenAI: confira a chave (chave inválida dá este erro), o crédito e a internet.');
    });
    const data = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error((data.error && data.error.message) || 'HTTP ' + r.status);
    return data.choices[0].message.content;
  }
  function keyForm(onSave) {
    const d = div(`<p class="small">Cole sua chave da API da OpenAI (começa com <code>sk-</code>). Ela fica salva <b>só neste navegador</b> e não vai para o backup.
      Crie em <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener">platform.openai.com/api-keys</a> e defina um teto de gasto em
      <a href="https://platform.openai.com/settings/organization/limits" target="_blank" rel="noopener">Limits</a>.</p>
      <div class="row"><input type="password" data-k placeholder="${aiKey() ? 'chave salva ✔ (cole outra para trocar)' : 'sk-…'}" autocomplete="off">
      <input type="text" data-m value="${h(aiModel())}" style="width:150px" title="Modelo"><button class="mini" data-sv>Salvar</button>
      <button class="ghost mini" data-ts>Testar</button><button class="ghost mini" data-rm>Remover chave</button></div><span class="small muted st"></span>`);
    const st = $('.st', d);
    $('[data-sv]', d).onclick = () => {
      const k = $('[data-k]', d).value.trim(), m = $('[data-m]', d).value.trim();
      if (k) localStorage.setItem(AIKEY, k);
      if (m) localStorage.setItem(AIMODEL, m);
      $('[data-k]', d).value = ''; st.textContent = aiKey() ? 'Salvo.' : 'Cole a chave.';
      if (aiKey() && onSave) onSave();
    };
    $('[data-rm]', d).onclick = () => { localStorage.removeItem(AIKEY); st.textContent = 'Chave removida.'; };
    $('[data-ts]', d).onclick = async () => {
      st.textContent = 'Testando…';
      try { st.textContent = '✅ ' + await askAI([{ role: 'user', content: 'Say "Connection OK" and nothing else.' }]); }
      catch (err) { st.textContent = '❌ ' + err.message; }
    };
    return d;
  }

  // Ligação: ouvir (reconhecimento de fala do navegador) → IA responde → falar (voz do navegador) → ouvir de novo.
  let hangUp = () => {};
  const FEEDBACK = `Analyze only MY turns (role "user") in this spoken roleplay transcript. I'm a Brazilian Dynamics 365 developer, English B1–B2.
My turns come from speech recognition: ignore punctuation, capitalization and obvious recognition mistakes.
Return JSON only: {"bom": "one thing I did well (in Portuguese)", "erros": [{"eu": "what I said", "melhor": "natural native version", "porque": "short explanation in Portuguese"}], "frases": [{"en": "natural/professional phrase I could have used here", "pt": "meaning in Portuguese"}], "lacunas": [{"pt": "an idea I struggled to express or said in Portuguese", "en": "how to say it naturally"}]}
Max 6 erros (most important first), exactly 5 frases, 0–3 lacunas.`;
  function aiCall(w, key, system) {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    const d = div('', 'ai-call');
    let msgs = [], on = false, rec = null, noMic = !SR, silence;
    const turns = () => msgs.filter(m => m.role !== 'system');
    const render = () => {
      if (!aiKey()) { d.innerHTML = `<h3>📞 Ligar com IA aqui no app</h3>`; d.append(keyForm(render)); return; }
      d.innerHTML = `<h3>📞 Ligar com IA aqui no app</h3>
        <p class="small muted">A IA começa. Depois de cada fala dela o microfone liga sozinho; fique ~2 s em silêncio para mandar sua resposta.</p>
        <div class="row"><button data-call>📞 Ligar</button><button class="ghost" data-hang hidden>⏹ Desligar</button><button class="ghost" data-fb hidden>📝 Feedback</button><span class="small muted st"></span></div>
        <div class="chat"></div>
        <div class="row" data-typ hidden><input type="text" data-msg placeholder="Sua fala aparece aqui (ou digite)"><button class="mini" data-send>Enviar</button></div>
        <div class="fbx"></div>`;
      $('[data-call]', d).onclick = start;
      $('[data-hang]', d).onclick = () => hang();
      $('[data-fb]', d).onclick = feedback;
      $('[data-send]', d).onclick = () => { const t = $('[data-msg]', d).value.trim(); if (t && on) { stopRec(); userSay(t); } };
      $('[data-msg]', d).onkeydown = e => { if (e.key === 'Enter') $('[data-send]', d).click(); };
    };
    const st = t => { const s = $('.st', d); if (s) s.textContent = t; };
    const bubble = (role, text) => {
      const b = div(`<b>${role === 'user' ? 'Você' : 'IA'}:</b> ${h(text)} ${role === 'user' ? '' : say(text)}`, 'msg ' + role);
      $('.chat', d).append(b); b.scrollIntoView({ block: 'nearest' });
    };
    function stopRec() { clearTimeout(silence); if (rec) { rec.onend = null; rec.abort(); rec = null; } }
    function start() {
      hangUp(); hangUp = hang; on = true;
      msgs = [{ role: 'system', content: system + '\n\nThis is a SPOKEN phone-style conversation: plain sentences only, no markdown, no lists, no emojis.' }];
      $('.chat', d).innerHTML = ''; $('.fbx', d).innerHTML = '';
      $('[data-call]', d).hidden = true; $('[data-hang]', d).hidden = false; $('[data-fb]', d).hidden = true; $('[data-typ]', d).hidden = false;
      aiTurn();
    }
    async function aiTurn() {
      st('🤔 IA pensando…');
      try {
        const text = await askAI(msgs); if (!on) return;
        msgs.push({ role: 'assistant', content: text }); bubble('assistant', text); st('🔊 IA falando…');
        // frases separadas: o Chrome corta falas longas num único utterance
        speakSeq(text.match(/[^.!?]+[.!?]*\s*/g) || [text], 120, () => on && listen());
      } catch (err) { st('❌ ' + err.message); }
    }
    function listen() {
      if (noMic) return st('⌨️ Sua vez — digite e Enviar');
      const inp = $('[data-msg]', d); let finalTxt = '';
      rec = new SR(); rec.lang = 'en-US'; rec.continuous = true; rec.interimResults = true;
      rec.onresult = e => {
        let interim = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          if (e.results[i].isFinal) finalTxt += e.results[i][0].transcript + ' '; else interim += e.results[i][0].transcript;
        }
        inp.value = (finalTxt + interim).trim();
        clearTimeout(silence); silence = setTimeout(() => rec && rec.stop(), 2200);
      };
      rec.onerror = e => {
        if (/not-allowed|service-not-allowed|audio-capture|network/.test(e.error)) { noMic = true; st('🎙️ Microfone indisponível (' + e.error + ') — digite sua resposta'); }
      };
      rec.onend = () => {
        rec = null; if (!on) return;
        const t = inp.value.trim();
        if (t) userSay(t); else listen(); // silêncio total: continua ouvindo
      };
      try { rec.start(); st('🎙️ Sua vez — fale…'); } catch { noMic = true; st('⌨️ Digite sua resposta'); }
    }
    function userSay(t) { $('[data-msg]', d).value = ''; msgs.push({ role: 'user', content: t }); bubble('user', t); aiTurn(); }
    function hang() {
      if (!on) return;
      on = false; stopRec(); stopAudio(); hangUp = () => {};
      if (turns().some(m => m.role === 'user')) { S.calls.push({ d: new Date().toISOString().slice(0, 10), w: w.n, k: key, msgs: turns() }); S.calls = S.calls.slice(-40); save(); }
      if (!d.isConnected) return;
      $('[data-call]', d).hidden = false; $('[data-call]', d).textContent = '📞 Ligar de novo'; $('[data-hang]', d).hidden = true; $('[data-typ]', d).hidden = true;
      $('[data-fb]', d).hidden = !turns().some(m => m.role === 'user');
      st('Ligação encerrada. Peça o feedback e depois faça a rodada 2.');
    }
    async function feedback() {
      const box = $('.fbx', d); box.innerHTML = '<p class="muted">⏳ Analisando sua conversa…</p>';
      try {
        const call = S.calls[S.calls.length - 1];
        const transcript = turns().map(m => `${m.role}: ${m.content}`).join('\n');
        const f = JSON.parse(await askAI([{ role: 'system', content: FEEDBACK }, { role: 'user', content: transcript }], true));
        if (call) { call.fb = f; save(); }
        const erros = f.erros || [], frases = f.frases || [], lac = f.lacunas || [];
        const today = new Date().toISOString().slice(0, 10);
        box.innerHTML = `<div class="card">${f.bom ? `<p>👍 ${h(f.bom)}</p>` : ''}
          ${erros.length ? `<h3>Correções</h3>${erros.map(x => `<div class="small" style="margin-bottom:6px"><s class="muted">${h(x.eu)}</s><br><b>${h(x.melhor)}</b> ${say(x.melhor)}${star(x.melhor, x.porque, w.n)}<br><span class="muted">${h(x.porque)}</span></div>`).join('')}` : ''}
          ${frases.length ? `<h3>Frases que você poderia ter usado</h3>${frases.map(x => `<div class="small"><b>${h(x.en)}</b> ${say(x.en)}${star(x.en, x.pt, w.n)} — <span class="muted">${h(x.pt)}</span></div>`).join('')}` : ''}
          ${lac.length ? `<h3>Lacunas</h3>${lac.map(x => `<div class="small">${h(x.pt)} → <b>${h(x.en)}</b> ${say(x.en)}</div>`).join('')}` : ''}
          <div class="row"><button class="mini" data-all>⭐ Tudo para mineração${lac.length ? ' + lacunas' : ''}</button></div></div>`;
        $('[data-all]', box).onclick = e => {
          [...erros.map(x => [x.melhor, x.porque]), ...frases.map(x => [x.en, x.pt])].forEach(([en, pt]) => {
            en = (en || '').trim(); if (en && !S.mining.some(m => m.en === en)) S.mining.push({ en, pt: (pt || '').trim(), w: w.n, d: today });
          });
          lac.forEach(x => S.gaps.push({ pt: x.pt, ctx: 'ligação IA · S' + w.n, en: x.en, ok: false, d: today }));
          save(); e.target.disabled = true; e.target.textContent = '✔ Adicionado'; $$('.star', box).forEach(s => s.classList.add('on'));
        };
      } catch (err) { box.innerHTML = `<p>❌ ${h(err.message)}</p>`; }
    }
    render();
    return d;
  }

  const isM = (n, i) => !!(S.mastered[n] && S.mastered[n][i]);
  function setM(n, i, v) { S.mastered[n] = S.mastered[n] || {}; if (v) S.mastered[n][i] = true; else delete S.mastered[n][i]; save(); }
  const masteredCount = n => Object.keys(S.mastered[n] || {}).length;

  const aiLinks = `<a href="https://chatgpt.com/" target="_blank" rel="noopener">ChatGPT</a> · <a href="https://claude.ai/new" target="_blank" rel="noopener">Claude</a> · <a href="https://gemini.google.com/" target="_blank" rel="noopener">Gemini</a>`;
  const tipo = { yt: '▶ YouTube', pod: '🎧 Podcast', web: '📖 Leitura', tv: '🍿 Série/filme', app: '🧩 App' };
  const resItem = r => `<div class="res-item"><a href="${h(resLink(r))}" target="_blank" rel="noopener"><b>${h(r.n)}</b></a> <span class="pill">${h(r.lvl || '')} ${tipo[r.t] || ''}</span>${r.tema ? `<span class="pill">${h(r.tema)}</span>` : ''}<div class="small muted">${h(r.nota || '')}</div></div>`;

  // ---------- ferramentas (widgets) ----------
  const TOOLS = {
    standup(node) {
      node.innerHTML = `<p class="small muted">Fale em voz alta, sem ler. Use frases reais do seu trabalho.</p><ul class="clean">${C.standup.map(s => `<li>${h(s)} ${say(s)}</li>`).join('')}</ul>`;
      node.append(timer([90]));
    },

    flash(node, w, o) {
      const de = +(o.de || 0), ate = +(o.ate || 999);
      const all = w.vocab.map((v, i) => ({ v, i })).slice(de, ate);
      let mode = o.modo || 'en', onlyNew = false, idx = 0, flipped = false;
      const render = () => {
        const list = onlyNew ? all.filter(x => !isM(w.n, x.i)) : all;
        const done = all.filter(x => isM(w.n, x.i)).length;
        if (idx >= list.length) idx = 0;
        const cur = list[idx];
        node.innerHTML = `<div class="flash">
          <div class="row small"><b>${list.length ? idx + 1 : 0}/${list.length}</b><span class="muted">dominadas ${done}/${all.length}</span>
            <label class="inline"><select data-mode style="width:auto"><option value="en" ${mode === 'en' ? 'selected' : ''}>EN → PT (reconhecer)</option><option value="pt" ${mode === 'pt' ? 'selected' : ''}>PT → EN (produzir)</option></select></label>
            <label class="inline"><input type="checkbox" data-only ${onlyNew ? 'checked' : ''}> só não dominadas</label></div>
          ${cur ? `<div class="fc ${isM(w.n, cur.i) ? 'mastered' : ''}" data-flip>
              <div class="front">${h(mode === 'en' ? cur.v[0] : cur.v[1])}</div>
              ${flipped ? `<div class="back"><b>${h(mode === 'en' ? cur.v[1] : cur.v[0])}</b></div><div class="ex">${h(cur.v[2] || '')}</div>` : `<div class="small muted" style="margin-top:8px">clique para virar${mode === 'pt' ? ' — fale a resposta antes!' : ''}</div>`}
            </div>
            <div class="row"><button class="ghost" data-prev>◀</button>${say(cur.v[0] + (flipped && cur.v[2] ? '. ' + cur.v[2] : ''))}
              <button class="ghost" data-again>↻ Rever</button><button class="okb" data-know>${isM(w.n, cur.i) ? '✓ Dominada' : '✓ Sei'}</button>
              ${star(cur.v[2] || cur.v[0], cur.v[1], w.n)}<button class="ghost" data-next>▶</button></div>`
            : `<p class="res-ok">🎉 Todas dominadas neste bloco!</p>`}
        </div>`;
      };
      node.onclick = e => {
        const list = onlyNew ? all.filter(x => !isM(w.n, x.i)) : all; const cur = list[idx];
        if (e.target.closest('[data-flip]')) { flipped = !flipped; if (flipped && mode === 'pt' && cur) speak(cur.v[0]); render(); }
        else if (e.target.closest('[data-next]') || e.target.closest('[data-again]')) { idx = (idx + 1) % Math.max(list.length, 1); flipped = false; if (mode === 'en' && list[idx]) speak(list[idx].v[0]); render(); }
        else if (e.target.closest('[data-prev]')) { idx = (idx - 1 + list.length) % Math.max(list.length, 1); flipped = false; render(); }
        else if (e.target.closest('[data-know]') && cur) {
          setM(w.n, cur.i, !isM(w.n, cur.i)); flipped = false;
          if (!onlyNew) idx = (idx + 1) % list.length; render(); renderProgress();
        }
      };
      node.onchange = e => {
        if (e.target.matches('[data-mode]')) { mode = e.target.value; flipped = false; render(); }
        if (e.target.matches('[data-only]')) { onlyNew = e.target.checked; idx = 0; flipped = false; render(); }
      };
      render();
    },

    vocabtab(node, w) {
      node.innerHTML = `<div class="row"><button class="ghost mini" data-csv>⬇ Exportar CSV (Anki)</button><span class="small muted">Clique 🔊 para ouvir · ⭐ para minerar a frase de exemplo. Os flashcards estão nos dias (seg/qua/sex/sáb).</span></div>
        <table><thead><tr><th>#</th><th>Inglês</th><th>Português</th><th>Exemplo</th></tr></thead><tbody>
        ${w.vocab.map((v, i) => `<tr class="${isM(w.n, i) ? 'mastered' : ''}"><td class="muted">${i + 1}</td><td><b>${h(v[0])}</b> ${say(v[0])}</td><td>${h(v[1])}</td><td><i>${h(v[2] || '')}</i> ${v[2] ? say(v[2]) + star(v[2], v[1], w.n) : ''}</td></tr>`).join('')}
        </tbody></table>`;
      $('[data-csv]', node).onclick = () => download(`vocab-semana-${pad(w.n)}.csv`, w.vocab.map(v => [v[0], `${v[1]}<br><i>${v[2] || ''}</i>`].map(csvCell).join(',')).join('\n'), 'text/csv');
    },

    gramatica(node, w) {
      const g = w.gramatica;
      node.innerHTML = `<h3>${h(g.titulo)}</h3>${g.explicacao.map(p => `<p>${md(p)}</p>`).join('')}
        <h4>Exemplos</h4><ul class="clean">${g.exemplos.map(e => `<li>${h(e)} ${say(e)}</li>`).join('')}</ul>
        <h4>Exercícios</h4>${g.exercicios.map((x, i) => `<div class="ex-item"><div class="q">${i + 1}. ${h(x[0])}</div>
          <div class="row"><input type="text" data-i="${i}" placeholder="sua resposta"><button class="ghost mini" data-conf="${i}">Conferir</button><span class="res" data-r="${i}"></span></div></div>`).join('')}
        <button class="ghost mini" data-show>Mostrar todas as respostas</button>`;
      const norm = s => s.toLowerCase().replace(/[’`]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '');
      const check = i => {
        const inp = $(`input[data-i="${i}"]`, node), r = $(`[data-r="${i}"]`, node);
        const ok = g.exercicios[i][1].split('|').some(a => norm(a) === norm(inp.value));
        r.className = 'res ' + (ok ? 'res-ok' : 'res-no'); r.textContent = ok ? '✓ Correto' : '✗ Tente de novo';
      };
      node.onclick = e => {
        const b = e.target.closest("[data-conf]"); if (b) check(+b.dataset.conf);
        if (e.target.closest('[data-show]')) g.exercicios.forEach((x, i) => { const r = $(`[data-r="${i}"]`, node); r.className = 'res muted'; r.textContent = '→ ' + x[1].split('|')[0]; });
      };
      node.onkeydown = e => { if (e.key === 'Enter' && e.target.dataset.i) check(+e.target.dataset.i); };
    },

    dialogo(node, w) {
      const d = w.dialogo, who = [...new Set(d.falas.map(f => f[0]))];
      node.innerHTML = `<h3>${h(d.titulo)}</h3><p class="small muted">${h(d.contexto || '')} Frases destacadas = frases-chave para loop (chorusing).</p>
        <div class="row"><button data-all>▶ Tocar diálogo</button><button class="ghost" data-keys>▶ Só frases-chave</button>
          <label class="inline"><input type="checkbox" data-hide> Ocultar texto (shadowing puro)</label>${rateSelect()}</div>
        <div class="lines">${d.falas.map((f, i) => `<div class="line ${d.chave.includes(i) ? 'key' : ''}"><span class="who">${h(f[0])}</span>
          <span class="txt">${h(f[1])}</span><span style="flex:none">${say(f[1])}<button class="ghost mini" data-loop="${i}" title="Loop 10x para chorusing">🔁</button>${star(f[1], '', w.n)}</span></div>`).join('')}</div>`;
      const item = i => ({ t: d.falas[i][1], k: who.indexOf(d.falas[i][0]) });
      $('[data-all]', node).onclick = () => speakSeq(d.falas.map((_, i) => item(i)), 600);
      $('[data-keys]', node).onclick = () => speakSeq(d.chave.map(item), 1500);
      $('[data-hide]', node).onchange = e => $('.lines', node).classList.toggle('hide-text', e.target.checked);
      node.addEventListener('click', e => { const b = e.target.closest('[data-loop]'); if (b) speakSeq(Array(10).fill(item(+b.dataset.loop)), 900); });
      node.append(recorder(`semana-${pad(w.n)}-dialogo`));
    },

    leitura(node, w) {
      const l = w.leitura;
      const sents = p => (p.match(/[^.!?]+[.!?]+["”']?\s*|[^.!?]+$/g) || [p]).map(s => s.trim()).filter(Boolean);
      node.innerHTML = `<h3>${h(l.titulo)}</h3><div class="row"><button data-all>▶ Ouvir texto</button>${rateSelect()}<span class="small muted">Clique numa frase para ouvir · ⭐ minera</span></div>
        ${l.texto.map(p => `<p>${sents(p).map(s => `<span class="sent" data-say="${h(s)}">${h(s)}</span>${star(s, '', w.n)} `).join('')}</p>`).join('')}
        <h4>Interaja: responda em voz alta (pause e fale ~1 min cada)</h4><ol>${l.perguntas.map(q => `<li>${h(q)} ${say(q)}</li>`).join('')}</ol>`;
      $('[data-all]', node).onclick = () => speakSeq(l.texto.flatMap(sents), 300);
      node.append(timer([60]), recorder(`semana-${pad(w.n)}-leitura`));
    },

    timer432(node, w) {
      node.innerHTML = `<p class="small">Reconte <b>"${h(w.leitura.titulo)}"</b> com suas palavras. Mesmo conteúdo, menos tempo a cada rodada: isso força frases mais completas e menos pausas. Não olhe o texto.</p>`;
      node.append(timer([240, 180, 120]), recorder(`semana-${pad(w.n)}-432`));
    },

    escrita(node, w) {
      const e = w.escrita;
      const sug = w.vocab.filter((_, i) => i % 9 === 3).slice(0, 8).map(v => v[0]);
      node.innerHTML = `<p><b>Tarefa:</b> ${h(e.tarefa)}</p>${e.dicas ? `<ul class="clean small">${e.dicas.map(d => `<li>${h(d)}</li>`).join('')}</ul>` : ''}
        <p class="small muted">Use pelo menos 5 destas: ${sug.map(h).join(' · ')}</p>
        <textarea data-w placeholder="Escreva aqui (salva automaticamente)…">${h(S.writing[w.n] || '')}</textarea>
        <div class="row"><span class="small muted" data-count></span><button data-ai>🤖 Corrigir com IA aqui</button><button class="ghost" data-cp>📋 Copiar com prompt de correção</button><span class="small">Abrir: ${aiLinks}</span></div>
        <p class="small"><b>Cole aqui a versão nativa que a IA devolveu:</b></p>
        <textarea data-c placeholder="Versão corrigida (salva automaticamente)…">${h(S.corrected[w.n] || '')}</textarea>
        <div class="row"><button class="ghost" data-read>🔊 Ouvir versão corrigida</button>${rateSelect()}</div>`;
      const ta = $('[data-w]', node), tc = $('[data-c]', node), cnt = $('[data-count]', node);
      const upd = () => { const n = (ta.value.match(/\b[\w'’-]+\b/g) || []).length; cnt.textContent = `${n} palavras`; };
      ta.oninput = () => { S.writing[w.n] = ta.value; save(); upd(); };
      tc.oninput = () => { S.corrected[w.n] = tc.value; save(); };
      $('[data-cp]', node).onclick = () => copy(C.prompts.correcao.replace('{texto}', ta.value));
      $('[data-ai]', node).onclick = async e => {
        if (!aiKey()) return toast('Cadastre a chave da OpenAI em 🧰 Ferramentas → IA');
        if (!ta.value.trim()) return toast('Escreva o texto primeiro');
        const b = e.target; b.disabled = true; b.textContent = '⏳ Corrigindo…';
        try { tc.value = await askAI([{ role: 'user', content: C.prompts.correcao.replace('{texto}', ta.value) }]); S.corrected[w.n] = tc.value; save(); }
        catch (err) { toast('Erro da IA: ' + err.message); }
        b.disabled = false; b.textContent = '🤖 Corrigir com IA aqui';
      };
      $('[data-read]', node).onclick = () => tc.value.trim() ? speak(tc.value) : toast('Cole a versão corrigida primeiro');
      upd();
    },

    gravador(node, w) { node.append(timer([60]), recorder(`semana-${pad(w.n)}-resumo`)); },

    roleplay(node, w, o, key = 'roleplay') {
      const r = w[key]; if (!r) return;
      const prompt = fill(C.prompts.roleplay, { papel: r.papel, cenario: r.cenario, objetivos: (r.objetivos || []).join('; ') });
      node.innerHTML = `<h3>${key === 'roleplay' ? '💼' : '🏠'} ${h(r.titulo)}</h3>
        <p><b>Cenário:</b> ${h(r.cenario)}</p><p><b>A IA será:</b> ${h(r.papel)}</p>
        <b>Seus objetivos:</b><ul class="clean">${(r.objetivos || []).map(x => `<li>${h(x)}</li>`).join('')}</ul>
        ${r.chunks ? `<p style="margin-top:8px"><b>Frases para usar:</b></p><ul class="clean">${r.chunks.map(c => `<li>${h(c)} ${say(c)}${star(c, '', w.n)}</li>`).join('')}</ul>` : ''}
        <div class="row"><button data-copy="${h(prompt)}">📋 Copiar prompt</button><span class="small">Cole no modo de VOZ: ${aiLinks}</span></div>
        <details><summary class="small muted">ver prompt</summary><div class="prompt-box">${h(prompt)}</div></details>`;
      node.append(aiCall(w, key, prompt), timer(key === 'roleplay' ? [420, 900] : [480, 960], 'rodada / total'));
    },
    vidareal(node, w, o) { TOOLS.roleplay(node, w, o, 'vidaReal'); },

    smalltalk(node, w) {
      node.innerHTML = `<ol>${w.smalltalk.map(q => `<li>${h(q)} ${say(q)}</li>`).join('')}</ol>`;
      node.append(timer([60]), recorder(`semana-${pad(w.n)}-smalltalk`));
    },

    mineracao(node, w) {
      const render = () => {
        const list = w ? S.mining.filter(m => m.w === w.n) : S.mining;
        node.innerHTML = `<div class="row"><input type="text" data-en placeholder="Frase em inglês"><input type="text" data-pt placeholder="Significado / contexto (PT)"><button class="mini" data-add>+ Minerar</button></div>
          <p class="small muted">${list.length} frase(s) ${w ? 'nesta semana' : 'no total'} · ${S.mining.length} no total. Exporte no domingo (ferramenta Exportar).</p>
          ${list.length ? `<div class="row"><button class="ghost mini" data-readall>▶ Ler todas em voz alta</button></div>` : ''}
          <table><tbody>${list.map(m => `<tr><td>${h(m.en)} ${say(m.en)}</td><td class="muted">${h(m.pt)}</td><td><button class="ghost mini" data-del="${h(m.en)}">✕</button></td></tr>`).join('')}</tbody></table>`;
      };
      node.onclick = e => {
        if (e.target.closest('[data-add]')) { if (addMine($('[data-en]', node).value, $('[data-pt]', node).value, w ? w.n : 0)) render(); }
        const d = e.target.closest('[data-del]'); if (d) { S.mining = S.mining.filter(m => m.en !== d.dataset.del); save(); render(); }
        if (e.target.closest('[data-readall]')) speakSeq((w ? S.mining.filter(m => m.w === w.n) : S.mining).map(m => m.en), 900);
      };
      render();
    },

    lacunas(node, w) {
      const render = () => {
        const open = S.gaps.filter(g => !g.ok), closed = S.gaps.filter(g => g.ok);
        node.innerHTML = `<p class="small muted">Tudo o que você quis dizer em inglês e não soube. Resolva com a IA, escreva a versão em inglês e fale 3x.</p>
          <div class="row"><input type="text" data-new placeholder="O que eu quis dizer (em português)"><select data-ctx style="width:auto"><option>reunião de trabalho</option><option>conversa do dia a dia</option></select><button class="mini" data-add>+ Lacuna</button></div>
          ${open.map(g => { const i = S.gaps.indexOf(g); return `<div class="res-item"><div><b>${h(g.pt)}</b> <span class="pill">${h(g.ctx || '')}</span></div>
            <div class="row"><input type="text" data-en="${i}" value="${h(g.en || '')}" placeholder="Como se diz em inglês"><button class="ghost mini" data-copy="${h(C.prompts.lacuna.replace('{pt}', g.pt).replace('{contexto}', g.ctx || ''))}">📋 Prompt</button>
            ${g.en ? say(g.en) : ''}<button class="okb mini" data-ok="${i}">✓ Resolvida</button><button class="ghost mini" data-del="${i}">✕</button></div></div>`; }).join('') || '<p class="small">Nenhuma lacuna aberta. 👏</p>'}
          ${closed.length ? `<details><summary class="small muted">${closed.length} resolvida(s)</summary>${closed.map(g => `<div class="small">${h(g.pt)} → <b>${h(g.en)}</b> ${g.en ? say(g.en) : ''}</div>`).join('')}</details>` : ''}`;
      };
      node.onclick = e => {
        if (e.target.closest('[data-add]')) { const v = $('[data-new]', node).value.trim(); if (v) { S.gaps.push({ pt: v, ctx: $('[data-ctx]', node).value, en: '', ok: false, d: new Date().toISOString().slice(0, 10) }); save(); render(); } }
        const ok = e.target.closest('[data-ok]'); if (ok) { const g = S.gaps[+ok.dataset.ok]; g.ok = true; if (g.en) addMine(g.en, g.pt, w ? w.n : 0); save(); render(); }
        const d = e.target.closest('[data-del]'); if (d) { S.gaps.splice(+d.dataset.del, 1); save(); render(); }
      };
      node.onchange = e => { if (e.target.dataset.en != null) { S.gaps[+e.target.dataset.en].en = e.target.value; save(); render(); } };
      render();
    },

    monologo(node, w) {
      node.innerHTML = `<p><b>Tema:</b> ${h(w.monologo)}</p>${w.benchmark ? `<p class="pill ok">📏 Benchmark mensal</p><p class="small">Grave, baixe o áudio e salve em <b>09 Benchmarks</b> no Obsidian. Depois transcreva (ou fale com a IA) e use o prompt de análise para medir palavras/minuto, hesitações e nível.</p><div class="row"><button class="ghost mini" data-copy="${h(C.prompts.benchmark)}">📋 Prompt de análise</button><span class="small">${aiLinks}</span></div>` : ''}`;
      node.append(timer([180]), recorder(`semana-${pad(w.n)}-${w.benchmark ? 'benchmark' : 'monologo'}`));
    },

    exportar(node, w) {
      node.innerHTML = `<div class="row">
        <button class="ghost mini" data-x="anki">⬇ Mineração → CSV (Anki)</button>
        <button class="ghost mini" data-x="minemd">📋 Mineração → Markdown</button>
        <button class="ghost mini" data-x="gapmd">📋 Lacunas → Markdown</button>
        ${w ? '<button class="ghost mini" data-x="vocab">⬇ Vocabulário da semana → CSV</button>' : ''}
        <button class="ghost mini" data-x="backup">⬇ Backup do progresso (JSON)</button></div>
        <p class="small muted">Markdown: cole em <b>07 Lacunas e Mineração</b> no Obsidian. CSV: Anki → Arquivo → Importar. Backup: guarde em <b>99 Backup</b>.</p>`;
      node.onclick = e => {
        const x = e.target.closest('[data-x]')?.dataset.x; if (!x) return;
        if (x === 'anki') download('mineracao-anki.csv', S.mining.map(m => [m.en, m.pt].map(csvCell).join(',')).join('\n'), 'text/csv');
        if (x === 'minemd') copy(S.mining.map(m => `- ${m.en} :: ${m.pt || '—'} <!-- semana ${m.w} · ${m.d} -->`).join('\n'));
        if (x === 'gapmd') copy(S.gaps.map(g => `- [${g.ok ? 'x' : ' '}] ${g.pt} → ${g.en || '?'} (${g.ctx || ''})`).join('\n'));
        if (x === 'vocab') download(`vocab-semana-${pad(w.n)}.csv`, w.vocab.map(v => [v[0], `${v[1]}<br><i>${v[2] || ''}</i>`].map(csvCell).join(',')).join('\n'), 'text/csv');
        if (x === 'backup') download(`backup-roteiro-${new Date().toISOString().slice(0, 10)}.json`, JSON.stringify(S, null, 2), 'application/json');
      };
    },

    previa(node, w) {
      const nx = wk(w.n + 1);
      if (!nx) { node.innerHTML = '<p>🎉 Esta é a última semana da Fase 1. Faça o benchmark e compare com a semana 1.</p>'; return; }
      const v = nx.vocab.slice(0, 25);
      node.innerHTML = `<p><b>Semana ${nx.n}: ${h(nx.tema)}</b><br><span class="small muted">${h(nx.objetivo)}</span></p>
        <div class="row"><button class="ghost mini" data-pv>▶ Ouvir as 25 palavras</button></div><p class="small">${v.map(x => `${h(x[0])} <span class="muted">(${h(x[1])})</span>`).join(' · ')}</p>`;
      $('[data-pv]', node).onclick = () => speakSeq(v.map(x => x[0]), 700);
    },

    reflexao(node, w) {
      node.innerHTML = `<textarea data-r placeholder="O que foi difícil? O que funcionou? O que vou mudar na próxima semana?">${h(S.reflex[w.n] || '')}</textarea>
        <div class="row"><button class="ghost mini" data-cpr>📋 Copiar como nota do Diário (Markdown)</button></div>`;
      const ta = $('[data-r]', node);
      ta.oninput = () => { S.reflex[w.n] = ta.value; save(); };
      $('[data-cpr]', node).onclick = () => copy(`## Semana ${w.n} — ${w.tema}\n\n- Dias concluídos: ${weekDone(w)}/7\n- Vocabulário dominado: ${masteredCount(w.n)}/${w.vocab.length}\n\n${ta.value}\n`);
    },

    recursos(node, w) {
      node.innerHTML = `<h3>Recursos da semana (tempos mortos)</h3>${(w.recursos || []).map(resItem).join('')}
        <h3 style="margin-top:14px">Tempos mortos desta semana</h3><ul class="clean">${[...(w.tempoMorto || []), ...C.tempoMortoFixo].map(t => `<li>${h(t)}</li>`).join('')}</ul>
        <p style="margin-top:10px"><b>🍿 Lazer:</b> ${h(w.lazer || '')}</p><p class="small muted">Barril completo em 🧰 Ferramentas.</p>`;
    }
  };

  function mountTools(root, w) {
    $$('[data-tool]', root).forEach(n => { const f = TOOLS[n.dataset.tool]; if (f) f(n, w, { ...n.dataset }); });
  }

  // ---------- progresso ----------
  const dayKey = (n, i) => `${n}-${i}`;
  const weekDone = w => C.dias.filter((_, i) => S.done[dayKey(w.n, i)]).length;
  function currentWeek() { return WEEKS.find(w => weekDone(w) < 7) || WEEKS[WEEKS.length - 1]; }
  function renderProgress() {
    const total = WEEKS.length * 7, done = WEEKS.reduce((a, w) => a + weekDone(w), 0);
    const pct = total ? Math.round(done / total * 100) : 0;
    const vocT = WEEKS.reduce((a, w) => a + w.vocab.length, 0), vocM = WEEKS.reduce((a, w) => a + masteredCount(w.n), 0);
    $('#pg-pct').textContent = pct + '%';
    $('#pg-detail').textContent = `${done}/${total} dias · ${vocM}/${vocT} palavras dominadas · ${S.mining.length} frases mineradas`;
    $('#pg-bar').style.width = pct + '%';
  }
  function renderSidebar(active) {
    $('#sidebar').innerHTML = WEEKS.map(w => {
      const d = weekDone(w);
      return `<a class="week-link ${w.n === active ? 'active' : ''}" href="#semana-${w.n}"><div class="wl-top"><span>Semana ${w.n}</span><span>${d === 7 ? '✅' : d + '/7'}</span></div>
        <div class="wl-title">${h(w.tema)}</div><div class="bar thin"><div style="width:${d / 7 * 100}%"></div></div></a>`;
    }).join('');
  }

  // ---------- telas ----------
  function renderWeek(w) {
    const d = weekDone(w);
    $('#main').innerHTML = `
      <section class="card hero"><span class="tag">Semana ${w.n} · ${h(w.fase || 'Fase 1 — Fundação')}</span><h1>${h(w.tema)}</h1><p>${h(w.objetivo)}</p>
        <div class="row"><span class="pill">📘 ${h(w.gramatica.titulo)}</span><span class="pill">🧠 ${w.vocab.length} palavras (${masteredCount(w.n)} dominadas)</span><span class="pill ok">${d}/7 dias</span>${w.benchmark ? '<span class="pill ok">📏 benchmark</span>' : ''}</div>
        <div class="bar thin"><div style="width:${d / 7 * 100}%"></div></div></section>
      <section class="card"><h2>Dias da semana</h2><p class="small muted">Clique num dia para abrir o roteiro. Marque ✔ quando concluir.</p>
        <div class="days">${C.dias.map((x, i) => {
          const on = S.done[dayKey(w.n, i)], min = x.passos.reduce((a, p) => a + p.min, 0);
          return `<div class="day ${on ? 'done' : ''}" role="button" tabindex="0" data-day="${i}"><input type="checkbox" class="check" data-chk="${i}" ${on ? 'checked' : ''} title="Concluído">
            <div class="d-name">${x.nome}</div><div class="d-title">${h(x.titulo)}</div><div class="d-min">${min} min · ${h(x.foco)}</div></div>`;
        }).join('')}</div></section>
      <details class="card" open><summary>📘 Gramática — ${h(w.gramatica.titulo)}</summary><div data-tool="gramatica"></div></details>
      <details class="card"><summary>🧠 Vocabulário (${w.vocab.length})</summary><div data-tool="vocabtab"></div></details>
      <details class="card"><summary>🎭 Diálogo — ${h(w.dialogo.titulo)}</summary><div data-tool="dialogo"></div></details>
      <details class="card"><summary>📖 Leitura — ${h(w.leitura.titulo)}</summary><div data-tool="leitura"></div></details>
      <details class="card"><summary>💼 Roleplays da semana</summary><div data-tool="roleplay"></div><hr style="border:none;border-top:1px solid var(--line);margin:16px 0"><div data-tool="vidareal"></div></details>
      <details class="card"><summary>🎧 Recursos, tempos mortos e lazer</summary><div data-tool="recursos"></div></details>`;
    mountTools($('#main'), w);
    const days = $('.days');
    days.onclick = e => {
      const c = e.target.closest('[data-chk]');
      if (c) { toggleDay(w, +c.dataset.chk); return; }
      const d = e.target.closest('[data-day]'); if (d) openDay(w, +d.dataset.day);
    };
    days.onkeydown = e => { const d = e.target.closest('[data-day]'); if (d && (e.key === 'Enter' || e.key === ' ') && !e.target.matches('input')) { e.preventDefault(); openDay(w, +d.dataset.day); } };
  }

  function toggleDay(w, i) {
    const k = dayKey(w.n, i); S.done[k] = !S.done[k]; if (!S.done[k]) delete S.done[k]; save();
    renderProgress(); renderSidebar(w.n);
    const card = $(`.day[data-day="${i}"]`); if (card) { card.classList.toggle('done', !!S.done[k]); $('input', card).checked = !!S.done[k]; }
    const b = $('#md-done'); if (b) b.textContent = S.done[k] ? '✅ Concluído' : '✔ Marcar como concluído';
    if (S.done[k] && weekDone(w) === 7) toast(`🎉 Semana ${w.n} completa!`);
  }

  const SRC = {
    standup: 'App: roteiro de stand-up + timer', flash: 'App: flashcards com áudio', dialogo: 'App: diálogo com áudio, loop e gravador',
    mineracao: 'App: mineração de frases', lacunas: 'App: Lista de Lacunas', gramatica: 'App: explicação + exercícios',
    roleplay: 'App: 📞 ligação com IA (ou prompt para ChatGPT/Claude)', vidareal: 'App: 📞 ligação com IA (ou prompt para ChatGPT/Claude)',
    leitura: 'App: texto com áudio + perguntas', timer432: 'App: timer 4-3-2 + gravador', escrita: 'App: editor + prompt de correção',
    gravador: 'App: gravador + timer', smalltalk: 'App: perguntas com áudio + timer', monologo: 'App: timer 3 min + gravador',
    exportar: 'App: exportar para Anki/Obsidian', previa: 'App: prévia da próxima semana', reflexao: 'App: reflexão (vai para o Diário)'
  };

  function openDay(w, i) {
    const d = C.dias[i], total = d.passos.reduce((a, p) => a + p.min, 0), on = S.done[dayKey(w.n, i)];
    $('#day-body').innerHTML = `
      <div class="modal-head"><div style="flex:1"><div class="muted small">Semana ${w.n} · ${d.nome} · ${h(w.tema)}</div><h2>${h(d.titulo)}</h2></div>
        <span class="pill">${total} min</span><button class="okb" id="md-done">${on ? '✅ Concluído' : '✔ Marcar como concluído'}</button><button class="ghost" id="md-close" title="Fechar">✕</button></div>
      <div class="modal-body"><p class="muted">${h(d.foco)}. Siga os passos na ordem; o tempo de cada um está à esquerda.</p>
        ${d.passos.map(p => `<div class="step"><div class="step-head"><span class="step-min">${p.min ? p.min + ' min' : 'bônus'}</span>
          <div><div class="step-text">${h(fill(p.oque, w))}</div>${p.tool ? `<div class="step-src">📍 ${SRC[p.tool] || ''}</div>` : ''}</div></div>
          ${p.tool ? `<div class="tool" data-tool="${p.tool}" ${p.de != null ? `data-de="${p.de}" data-ate="${p.ate}"` : ''} ${p.modo ? `data-modo="${p.modo}"` : ''}></div>` : ''}</div>`).join('')}
        <div class="step"><div class="step-text">⏱️ Tempos mortos de hoje (fora dos 30 min)</div>
          <ul class="clean small">${[...(w.tempoMorto || []), ...C.tempoMortoFixo].map(t => `<li>${h(t)}</li>`).join('')}</ul></div>
      </div>`;
    mountTools($('#day-body'), w);
    $('#md-done').onclick = () => toggleDay(w, i);
    $('#md-close').onclick = () => $('#day-modal').close();
    const dlg = $('#day-modal'); if (!dlg.open) dlg.showModal();
    $('#day-body').scrollTop = 0; dlg.scrollTop = 0;
  }
  $('#day-modal').addEventListener('close', () => { stopAudio(); route(); });

  function renderTools() {
    $('#main').innerHTML = `
      <section class="card hero"><span class="tag">Ferramentas</span><h1>🧰 Central de estudo</h1><p>Lacunas, mineração, chunks de reunião, pronúncia, prompts, barril de conteúdos e backup — tudo num lugar.</p></section>
      <details class="card" open><summary>📝 Lista de Lacunas</summary><div data-tool="lacunas"></div></details>
      <details class="card"><summary>⭐ Mineração de frases (todas as semanas)</summary><div data-tool="mineracao" data-all="1"></div></details>
      <details class="card"><summary>⬇ Exportar & backup</summary><div data-tool="exportar"></div>
        <div class="row"><label class="ghost small">Restaurar backup: <input type="file" accept=".json" id="imp"></label><button class="ghost mini" id="reset">Apagar todo o progresso</button></div></details>
      <details class="card"><summary>💬 Chunks de reunião</summary><div class="grid2">${C.chunks.map(g => `<div><h3>${h(g.funcao)}</h3>${g.itens.map(c => `<div class="small" style="margin-bottom:4px"><b>${h(c[0])}</b> ${say(c[0])}${star(c[0], c[1], 0)}<br><span class="muted">${h(c[1])}</span></div>`).join('')}</div>`).join('')}</div></details>
      <details class="card"><summary>🗣️ Armadilhas de pronúncia & falsos cognatos</summary><div class="grid2">
        <div><h3>Pronúncia (dev)</h3>${C.pronuncia.map(p => `<div class="small">${say(p[0])} <b>${h(p[0])}</b> — ${h(p[1])}</div>`).join('')}</div>
        <div><h3>Falsos cognatos e erros comuns</h3>${C.falsosCognatos.map(p => `<div class="small"><b>${h(p[0])}</b> — ${h(p[1])}</div>`).join('')}</div></div></details>
      <details class="card"><summary>🤖 Prompts de IA</summary>${Object.entries({ 'Correção de texto': C.prompts.correcao, 'Resolver lacuna': C.prompts.lacuna, 'Análise de benchmark': C.prompts.benchmark, 'Roleplay (modelo)': C.prompts.roleplay }).map(([k, v]) => `<h3>${k}</h3><div class="prompt-box">${h(v)}</div><div class="row"><button class="ghost mini" data-copy="${h(v)}">📋 Copiar</button></div>`).join('')}</details>
      <details class="card"><summary>🛢️ Barril de conteúdos</summary>${C.barril.map(b => `<h3>${h(b.modo)}</h3><p class="small muted">${h(b.desc)}</p>${b.itens.map(resItem).join('')}`).join('')}</details>
      <details class="card"><summary>☁️ Sincronizar com o OneDrive</summary><div data-cloud></div></details>
      <details class="card" ${aiKey() ? '' : 'open'}><summary>🤖 IA (ligação e correção)</summary><div data-aikey></div></details>
      <details class="card"><summary>⚙️ Voz e velocidade</summary><div class="row"><select id="voice" style="width:auto"></select>${rateSelect()}<button class="ghost mini" data-say="Let me walk you through the solution architecture.">🔊 Testar</button></div>
        <p class="small muted">Dica: no Microsoft Edge aparecem vozes "Natural" (muito melhores). No Chrome, "Google US English".</p></details>`;
    $$('[data-tool]', $('#main')).forEach(n => TOOLS[n.dataset.tool](n, null, {}));
    $('[data-aikey]').append(keyForm(() => toast('Chave salva')));
    $('[data-cloud]').append(cloudCard());
    const fillVoices = () => { $('#voice').innerHTML = `<option value="">Automática</option>` + voices.map(v => `<option ${v.name === S.settings.voice ? 'selected' : ''}>${h(v.name)}</option>`).join(''); };
    fillVoices(); if ('speechSynthesis' in window) speechSynthesis.addEventListener('voiceschanged', fillVoices);
    $('#voice').onchange = e => { S.settings.voice = e.target.value; save(); };
    $('#imp').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { const data = JSON.parse(await f.text()); S = Object.assign(structuredClone(DEFAULT), data); save(); toast('Backup restaurado'); route(); }
      catch { toast('Arquivo inválido'); }
    };
    $('#reset').onclick = () => {
      if (confirm('Apagar TODO o progresso (dias, lacunas, mineração, textos)? Faça um backup antes. Isso não pode ser desfeito.')) { localStorage.removeItem(KEY); S = load(); save(); route(); }
    };
  }

  // ---------- Nuvem: OneDrive pessoal (Microsoft Graph, pasta exclusiva do app) ----------
  // O progresso vira o arquivo "progresso.json" em OneDrive/Aplicativos/<nome do app>. Vale o mais recente (S.updated).
  const OD_CLIENT = ''; // ID do aplicativo (client ID) registrado no Azure: preencha aqui
  const OD_AUTH = 'https://login.microsoftonline.com/consumers/oauth2/v2.0/';
  const OD_SCOPE = 'Files.ReadWrite.AppFolder offline_access';
  const OD_FILE = 'https://graph.microsoft.com/v1.0/me/drive/special/approot:/progresso.json:/content';
  const OD_TOK = 'ingles-od-token', OD_SYNCED = 'ingles-od-synced';
  const odRedirect = () => location.origin + location.pathname;
  const odCan = () => !!OD_CLIENT && (location.protocol === 'https:' || location.hostname === 'localhost');
  const odTok = () => { try { return JSON.parse(localStorage.getItem(OD_TOK)); } catch { return null; } };
  const b64url = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  let odState = '';
  function odStatus(t) { odState = t; const el = $('#cloud-st'); if (el) el.textContent = t; const c = $('[data-cloudst]'); if (c) c.textContent = t; }

  async function odLogin() {
    const verifier = b64url(crypto.getRandomValues(new Uint8Array(48)));
    const challenge = b64url(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(verifier)));
    const state = b64url(crypto.getRandomValues(new Uint8Array(16)));
    sessionStorage.setItem('od-pkce', JSON.stringify({ verifier, state }));
    location.href = OD_AUTH + 'authorize?' + new URLSearchParams({
      client_id: OD_CLIENT, response_type: 'code', redirect_uri: odRedirect(), scope: OD_SCOPE,
      code_challenge: challenge, code_challenge_method: 'S256', state, response_mode: 'query'
    });
  }
  async function odTokenReq(params) {
    const r = await fetch(OD_AUTH + 'token', { method: 'POST', body: new URLSearchParams({ client_id: OD_CLIENT, scope: OD_SCOPE, ...params }) });
    const d = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(d.error_description || d.error || 'HTTP ' + r.status);
    const t = { access: d.access_token, refresh: d.refresh_token, exp: Date.now() + (d.expires_in - 60) * 1000 };
    localStorage.setItem(OD_TOK, JSON.stringify(t)); return t;
  }
  async function odCallback() { // volta do login da Microsoft com ?code=
    const q = new URLSearchParams(location.search); if (!q.has('code') && !q.has('error')) return;
    const p = JSON.parse(sessionStorage.getItem('od-pkce') || '{}'); sessionStorage.removeItem('od-pkce');
    history.replaceState(null, '', location.pathname + '#semana-atual');
    if (q.has('error')) return toast('OneDrive: ' + (q.get('error_description') || q.get('error')));
    if (q.get('state') !== p.state) return toast('OneDrive: login inválido, tente de novo');
    try { await odTokenReq({ grant_type: 'authorization_code', code: q.get('code'), redirect_uri: odRedirect(), code_verifier: p.verifier }); toast('☁️ OneDrive conectado'); }
    catch (err) { toast('OneDrive: ' + err.message); }
  }
  async function odAccess() {
    const t = odTok(); if (!t) return null;
    if (Date.now() < t.exp) return t.access;
    try { return (await odTokenReq({ grant_type: 'refresh_token', refresh_token: t.refresh })).access; }
    catch { localStorage.removeItem(OD_TOK); odStatus('☁️ reconectar'); return null; } // o refresh de app web vale ~24 h
  }
  async function odFetch(method, body) {
    const a = await odAccess(); if (!a) throw new Error('desconectado');
    const r = await fetch(OD_FILE, { method, headers: { Authorization: 'Bearer ' + a, ...(body ? { 'Content-Type': 'application/json' } : {}) }, body });
    if (method === 'GET' && r.status === 404) return null;
    if (r.status === 401) { const t = odTok(); if (t) { t.exp = 0; localStorage.setItem(OD_TOK, JSON.stringify(t)); } } // força renovar na próxima
    if (!r.ok) throw new Error('OneDrive HTTP ' + r.status);
    return method === 'GET' ? r.json() : true;
  }
  let pushT, busy = false;
  function cloudPush() {
    if (!odTok() || !localStorage.getItem(OD_SYNCED)) return; // só envia depois da 1ª sincronização deste aparelho
    clearTimeout(pushT);
    pushT = setTimeout(async () => {
      try { odStatus('☁️ salvando…'); await odFetch('PUT', JSON.stringify(S)); odStatus('☁️ salvo'); }
      catch (err) { odStatus('☁️ ' + err.message); }
    }, 2500);
  }
  async function cloudPull() {
    if (!odTok() || busy) return; busy = true;
    try {
      odStatus('☁️ sincronizando…');
      const remote = await odFetch('GET'), first = !localStorage.getItem(OD_SYNCED);
      const days = s => Object.keys((s && s.done) || {}).length;
      let useRemote;
      if (!remote) useRemote = false;
      else if (first) // 1ª vez neste aparelho: aparelho vazio puxa da nuvem; se os dois têm progresso, o usuário escolhe
        useRemote = days(S) === 0 || confirm(`Já existe progresso no OneDrive (${days(remote)} dias concluídos). Neste aparelho há ${days(S)}.\n\nOK = usar o do OneDrive\nCancelar = substituir o do OneDrive pelo deste aparelho`);
      else useRemote = (remote.updated || 0) > (S.updated || 0);
      if (useRemote) {
        localStorage.setItem(KEY + '-antes-da-nuvem', JSON.stringify(S)); // cópia de segurança do que estava aqui
        S = Object.assign(structuredClone(DEFAULT), remote); localStorage.setItem(KEY, JSON.stringify(S));
        if (!$('#day-modal').open) route(); else renderProgress();
      }
      localStorage.setItem(OD_SYNCED, '1');
      if (!useRemote && (!remote || first || (S.updated || 0) > (remote.updated || 0))) { await odFetch('PUT', JSON.stringify(S)); }
      odStatus('☁️ sincronizado');
    } catch (err) { odStatus('☁️ ' + err.message); }
    busy = false;
  }
  function cloudCard() {
    const d = div('');
    const render = () => {
      if (!odCan()) {
        d.innerHTML = `<p class="small">Para sincronizar com o OneDrive, o app precisa estar publicado (endereço https) e com o ID do aplicativo da Microsoft configurado. Veja o passo a passo em <b>10 Método/Instalar no tablet</b> no Obsidian.</p>`;
        return;
      }
      const on = !!odTok();
      d.innerHTML = `<p class="small">Seu progresso fica no arquivo <code>progresso.json</code>, em OneDrive → Aplicativos. Abra o app em qualquer aparelho, conecte a mesma conta e ele sincroniza sozinho. A chave da OpenAI não vai para a nuvem.</p>
        <div class="row"><b data-cloudst>${h(odState || (on ? '☁️ conectado' : '☁️ desconectado'))}</b>
        ${on ? `<button class="mini" data-sync>🔄 Sincronizar agora</button><button class="ghost mini" data-out>Desconectar</button>` : `<button class="mini" data-in>Conectar ao OneDrive</button>`}</div>`;
      const b = sel => $(sel, d);
      if (b('[data-in]')) b('[data-in]').onclick = odLogin;
      if (b('[data-sync]')) b('[data-sync]').onclick = cloudPull;
      if (b('[data-out]')) b('[data-out]').onclick = () => { localStorage.removeItem(OD_TOK); localStorage.removeItem(OD_SYNCED); odStatus('☁️ desconectado'); render(); };
    };
    render(); return d;
  }

  function route() {
    hangUp();
    const hs = location.hash;
    if (hs === '#ferramentas') { renderTools(); renderSidebar(0); }
    else {
      const today = hs === '#semana-atual' || !hs;
      const w = today ? currentWeek() : (wk(+(hs.match(/semana-(\d+)/) || [])[1]) || currentWeek());
      renderWeek(w); renderSidebar(w.n);
      if (hs === '#semana-atual') {
        history.replaceState(null, '', '#semana-' + w.n);
        const i = C.dias.findIndex((_, k) => !S.done[dayKey(w.n, k)]);
        openDay(w, i < 0 ? 6 : i);
      }
    }
    renderProgress();
  }
  $('#tts-stop').onclick = stopAudio;
  window.addEventListener('hashchange', () => { if ($('#day-modal').open) $('#day-modal').close(); else route(); window.scrollTo(0, 0); });
  if (!WEEKS.length) { $('#main').innerHTML = '<p>Nenhuma semana carregada. Verifique a pasta data/.</p>'; return; }
  route();
  if (odCan()) {
    odStatus(odTok() ? '☁️' : '☁️ off');
    odCallback().then(cloudPull);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') cloudPull(); });
  }
})();
