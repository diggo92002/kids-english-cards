(() => {
  'use strict';

  const 存檔鍵 = '英文字卡-進度';
  const 類別 = window.字卡類別;
  const 頁面 = window.字卡頁面;
  const $ = id => document.getElementById(id);
  const view = $('view');

  // ---------- 進度 ----------
  // seen：每頁翻過的單字，例如 { "動物-1": ["dog", "cat"] }
  // won：每頁完成過的遊戲，例如 { "動物-1": ["listen", "pick"] }
  const 預設 = { version: 1, seen: {}, won: {}, accent: 'en-US', muted: false, phonics: false,
    zh: true, music: false, goal: 10, today: { date: '', words: [] }, daily: { last: '', streak: 0 }, hit: {}, miss: {}, all: false };
  let 進度 = { ...預設 };
  try { 進度 = { ...預設, ...JSON.parse(localStorage.getItem(存檔鍵)) }; } catch { /* 讀不到就用預設 */ }
  const 存檔 = () => {
    try { localStorage.setItem(存檔鍵, JSON.stringify(進度)); }
    catch { $('note').textContent = '瀏覽器不允許儲存，關掉後進度會消失。'; }
  };

  // 日期一律用台灣時間，格式 YYYY-MM-DD
  const 日期 = (差幾天 = 0) => new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Taipei', year: 'numeric', month: '2-digit', day: '2-digit'
  }).format(new Date(Date.now() + 差幾天 * 86400000));
  const 今日字數 = () => (進度.today.date === 日期() ? 進度.today.words.length : 0);
  const 連續天數 = () => ([日期(), 日期(-1)].includes(進度.daily.last) ? 進度.daily.streak : 0);
  function 練習(en) {
    if (進度.today.date !== 日期()) 進度.today = { date: 日期(), words: [] };
    if (!進度.today.words.includes(en)) 進度.today.words.push(en);
    存檔();
  }
  function 記錄(en, 對) {
    const 表 = 對 ? 進度.hit : 進度.miss;
    表[en] = (表[en] || 0) + 1;
    練習(en);
  }

  const 頁鍵 = p => `${p.category}-${p.page}`;
  const 已翻 = p => p.words.filter(w => (進度.seen[頁鍵(p)] || []).includes(w.en)).length;
  const 有星 = p => 已翻(p) === p.words.length;
  const 遊戲清單 = { listen: '聽音選圖', pick: '看圖選字', match: '配對', spell: '拼字' };
  const 玩過 = (p, 種類) => (進度.won[頁鍵(p)] || []).includes(種類);
  // 每頁五顆星：字卡翻完，加上四個遊戲各一顆
  const 頁星 = p => [有星(p), ...Object.keys(遊戲清單).map(k => 玩過(p, k))];
  const 星數 = pages => pages.flatMap(頁星).filter(Boolean).length;
  const 類別頁 = c => 頁面.filter(p => p.category === c.name).sort((a, b) => a.page - b.page);

  // 前一類的每一頁都翻完字卡，下一類才開放（家長模式可全部開放）
  const 完成類 = c => 類別頁(c).every(有星);
  const 開放 = c => 進度.all || 類別.indexOf(c) === 0 || 完成類(類別[類別.indexOf(c) - 1]);
  // 同一個英文字只算一次（綜合複習會重複用到前面的字）
  const 不重複 = pages => [...new Map(pages.flatMap(p => p.words).map(w => [w.en, w])).values()];
  const 全部單字 = 不重複(頁面);

  // ---------- 聲音 ----------
  const 可發音 = 'speechSynthesis' in window;
  let 語音清單 = [];
  const 載入語音 = () => { 語音清單 = speechSynthesis.getVoices(); };
  if (可發音) { 載入語音(); speechSynthesis.addEventListener('voiceschanged', 載入語音); }

  function 唸(text) {
    if (進度.muted) { $('note').textContent = '目前是靜音，按右上角的按鈕開聲音。'; return; }
    if (!可發音) { $('note').textContent = '這個瀏覽器不支援發音。'; return; }
    $('note').textContent = '';
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 進度.accent;
    u.rate = 0.85;
    const 符合 = 語音清單.filter(v => v.lang.replace('_', '-') === 進度.accent);
    const voice = 符合.find(v => v.localService) || 符合[0];   // 優先用離線語音
    if (voice) u.voice = voice;
    else if (語音清單.length) $('note').textContent = '這台裝置沒有這種英語語音，改用預設語音。';
    speechSynthesis.speak(u);
  }

  let 音訊;
  function 音符(freq, 延遲, 音量, 長度) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    音訊 = 音訊 || new AC();
    音訊.resume();
    const t = 音訊.currentTime + 延遲;
    const osc = 音訊.createOscillator();
    const gain = 音訊.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(音量, t);
    gain.gain.exponentialRampToValueAtTime(0.001, t + 長度);
    osc.connect(gain).connect(音訊.destination);
    osc.start(t);
    osc.stop(t + 長度);
  }
  function 音階(freqs) {
    if (!進度.muted) freqs.forEach((f, i) => 音符(f, i * 0.12, 0.15, 0.25));
  }

  // 背景音樂：預設關閉；瀏覽器規定要先點過畫面才能出聲
  const 旋律 = [262, 330, 392, 330, 349, 440, 392, 330];
  let 音樂計時, 第幾拍 = 0;
  function 調整音樂() {
    const 要播 = 進度.music && !進度.muted && !document.hidden;
    if (要播 && !音樂計時) 音樂計時 = setInterval(() => 音符(旋律[第幾拍++ % 旋律.length], 0, 0.03, 0.55), 600);
    if (!要播) { clearInterval(音樂計時); 音樂計時 = null; }
  }

  // 沒有合適 emoji 的位置詞，用方塊和球的簡圖
  const 盒 = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="#dff2e5" stroke="#1b6b4b" stroke-width="4"/>`;
  const 球 = (x, y, r = 12) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e98a58"/>`;
  const 簡圖 = {
    in: '<path d="M22 35V90H78V35" fill="#dff2e5" stroke="#1b6b4b" stroke-width="4"/>' + 球(50, 72),
    out: 盒(8, 50, 45, 40) + '<path d="M36 46Q52 14 68 28" fill="none" stroke="#17231d" stroke-width="3" stroke-dasharray="6 5"/>' + 球(80, 36),
    on: 盒(25, 52, 50, 38) + 球(50, 37, 14),
    under: 盒(18, 18, 64, 28) + '<path d="M24 46V92M76 46V92" stroke="#1b6b4b" stroke-width="5"/>' + 球(50, 78),
    next: 盒(14, 46, 44, 44) + 球(73, 77),
    behind: 球(50, 36, 18) + 盒(24, 40, 52, 50),
    front: 盒(24, 22, 52, 52) + 球(50, 74, 18),
    between: 盒(4, 50, 30, 40) + 盒(66, 50, 30, 40) + 球(50, 77),
    near: 盒(12, 46, 40, 44) + 球(74, 80, 10),
    far: 盒(3, 52, 34, 38) + 球(91, 83, 7)
  };
  function 圖(emoji, cls) {
    const n = document.createElement('span');
    n.className = cls;
    if (emoji.startsWith('圖:')) {
      n.innerHTML = `<svg viewBox="0 0 100 100" width="1em" height="1em" aria-hidden="true">${簡圖[emoji.slice(2)]}</svg>`;
    } else n.textContent = emoji;
    return n;
  }

  // ---------- 畫面 ----------
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const 連結 = (href, cls, text) => { const a = el('a', cls, text); a.href = href; return a; };
  const 按鈕 = (cls, text, onClick) => {
    const b = el('button', cls, text);
    b.type = 'button';
    b.addEventListener('click', onClick);
    return b;
  };
  const 星 = on => {
    const s = el('span', on ? 'star on' : 'star', on ? '★' : '☆');
    s.setAttribute('aria-label', on ? '已得星星' : '尚未得星星');
    return s;
  };

  function 首頁() {
    const daily = 連結('#/daily', 'tile daily');
    const 今天做完 = 進度.daily.last === 日期();
    daily.append(el('b', '', 今天做完 ? '每日挑戰（今天完成了）' : '每日挑戰'),
      el('small', '', `連續 ${連續天數()} 天　今天練了 ${今日字數()} / ${進度.goal} 個字${今日字數() >= 進度.goal ? '，達成目標' : ''}`));
    view.append(daily);
    const grid = el('div', 'tiles');
    類別.forEach(c => {
      const pages = c.id ? 類別頁(c) : [];
      const 可進 = pages.length && 開放(c);
      const tile = 可進 ? 連結(`#/map/${c.id}`, 'tile') : el('div', 'tile locked');
      if (c.emoji) tile.append(el('span', 'pic', c.emoji));
      tile.append(el('b', '', c.name));
      tile.append(el('small', '', 可進 ? `★ ${星數(pages)} / ${pages.flatMap(頁星).length}${完成類(c) ? '　🏅' : ''}` : `完成「${類別[類別.indexOf(c) - 1].name}」後開放`));
      grid.append(tile);
    });
    const parent = el('div', 'tools');
    parent.append(連結('#/stickers', 'btn', '貼紙牆'), 連結('#/parent', 'btn', '家長模式'));
    view.append(grid, parent);
  }

  function 地圖(c) {
    view.append(el('p', 'hint', '每一頁有五顆星：翻完字卡，再玩四個遊戲'));
    const list = el('div', 'map');
    類別頁(c).forEach(p => {
      const tile = 連結(`#/learn/${c.id}/${p.page}`, 'tile');
      const text = el('span', 'grow');
      text.append(el('b', '', `第 ${p.page} 頁　${p.title || ''}`), el('small', '', `翻過 ${已翻(p)} / ${p.words.length}`));
      const stars = el('span', 'stars');
      stars.append(...頁星(p).map(星));
      text.append(stars);
      tile.append(圖(p.words[0].emoji, 'pic'), text);
      list.append(tile);
    });
    view.append(list);
  }

  function 字卡頁(c, p) {
    const pages = 類別頁(c);
    const i = pages.indexOf(p);
    const hint = el('p', 'hint');
    const 更新提示 = () => {
      const 下一類 = 類別[類別.indexOf(c) + 1];
      hint.textContent = 完成類(c) ? `🏅 「${c.name}」全部完成${下一類 ? `，「${下一類.name}」開放了` : ''}`
        : 有星(p) ? '★ 這一頁完成了' : `點卡片翻面，已翻 ${已翻(p)} / ${p.words.length}`;
    };
    更新提示();

    const cards = el('div', 'cards' + (進度.phonics ? ' show-phonics' : ''));
    const tools = el('div', 'tools');
    const toggle = 按鈕('btn', '', () => {
      進度.phonics = !進度.phonics;
      存檔();
      cards.classList.toggle('show-phonics', 進度.phonics);
      標籤();
    });
    const 標籤 = () => { toggle.textContent = 進度.phonics ? '隱藏拼音拆解' : '顯示拼音拆解'; };
    標籤();
    tools.append(toggle);

    p.words.forEach(w => {
      const item = el('div', 'item');
      const card = 按鈕('card', null, () => 翻面(card, w));
      const inner = el('span', 'inner');
      const front = el('span', 'face front');
      front.append(圖(w.emoji, 'emoji'), el('span', w.en.length > 9 ? 'en long' : 'en', w.en), el('span', 'phonics', w.phonics));
      const back = el('span', 'face back');
      back.append(進度.zh ? el('span', 'zh', w.zh) : 圖(w.emoji, 'emoji'), el('span', 'sentence', w.sentence));
      back.setAttribute('aria-hidden', 'true');
      inner.append(front, back);
      card.append(inner);
      if ((進度.seen[頁鍵(p)] || []).includes(w.en)) card.classList.add('seen');

      // 第一次按唸單字，再按唸例句，輪流
      let 下次唸例句 = false;
      const speak = 按鈕('btn primary', '聽單字', () => {
        唸(下次唸例句 ? w.sentence : w.en);
        下次唸例句 = !下次唸例句;
        speak.textContent = 下次唸例句 ? '聽例句' : '聽單字';
      });
      item.append(card, speak);
      cards.append(item);
    });

    function 翻面(card, w) {
      const flipped = card.classList.toggle('flipped');
      const [front, back] = card.firstChild.children;
      front.setAttribute('aria-hidden', flipped);
      back.setAttribute('aria-hidden', !flipped);
      card.classList.add('seen');
      const list = 進度.seen[頁鍵(p)] || (進度.seen[頁鍵(p)] = []);
      練習(w.en);
      if (list.includes(w.en)) return;
      const 原本有星 = 有星(p);
      list.push(w.en);
      存檔();
      更新提示();
      if (!原本有星 && 有星(p)) 給星星();
    }

    // 左右滑換頁
    let 起點;
    cards.addEventListener('touchstart', e => { 起點 = e.changedTouches[0]; }, { passive: true });
    cards.addEventListener('touchend', e => {
      const t = e.changedTouches[0];
      const dx = t.clientX - 起點.clientX;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(t.clientY - 起點.clientY) * 1.5) return;
      換頁(dx < 0 ? 1 : -1);
    }, { passive: true });
    const 換頁 = d => { if (pages[i + d]) location.hash = `#/learn/${c.id}/${pages[i + d].page}`; };

    const pager = el('nav', 'pager');
    const prev = 按鈕('btn', '上一頁', () => 換頁(-1));
    const next = 按鈕('btn', '下一頁', () => 換頁(1));
    prev.disabled = i === 0;
    next.disabled = i === pages.length - 1;
    pager.append(prev, el('span', '', `${i + 1} / ${pages.length}`), next);

    view.append(分頁(c, p, 'learn'), hint, tools, cards, pager);
  }

  function 給星星() {
    音階([523, 659, 784, 1047]);
    const box = el('div', 'reward');
    box.append(el('span', '', '★'));
    document.body.append(box);
    setTimeout(() => box.remove(), 1500);
  }

  // ---------- 遊戲 ----------
  function 分頁(c, p, 目前) {
    const nav = el('nav', 'modes');
    Object.entries({ learn: '字卡', ...遊戲清單 }).forEach(([k, 名稱]) => {
      const a = 連結(`#/${k}/${c.id}/${p.page}`, k === 目前 ? 'btn primary' : 'btn', 名稱);
      if (k === 目前) a.setAttribute('aria-current', 'page');
      nav.append(a);
    });
    return nav;
  }

  const 洗牌 = (list, 亂數 = Math.random) => {
    const a = [...list];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(亂數() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  let 下一題計時;
  const 說明 = w => (進度.zh ? `${w.en}　${w.zh}` : w.en);
  const 星列 = (總數, 亮幾顆) => {
    const s = el('div', 'score');
    s.append(...Array.from({ length: 總數 }, (_, i) => 星(i < 亮幾顆)));
    return s;
  };
  const 回饋列 = () => {
    const f = el('p', 'feedback');
    f.setAttribute('role', 'status');
    return f;
  };

  // 四選一：聽音選圖、看圖選字、每日挑戰共用。答錯不扣分，可一直再試
  function 選擇題(quiz, 題目, 干擾來源, 種類, 完成) {
    let 第幾題 = 0;
    function 出題() {
      const 答案 = 題目[第幾題];
      const 聽 = 種類(第幾題) === 'listen';
      // 干擾選項的圖不可和答案或彼此相同
      const 干擾 = new Map(洗牌(干擾來源).filter(w => w.en !== 答案.en && w.emoji !== 答案.emoji).map(w => [w.emoji, w]));
      const 選項 = 洗牌([答案, ...[...干擾.values()].slice(0, 3)]);
      quiz.textContent = '';

      const score = 星列(題目.length, 第幾題);
      quiz.append(score, el('p', 'hint', `第 ${第幾題 + 1} / ${題目.length} 題`));
      if (聽) quiz.append(按鈕('btn primary', '再聽一次', () => 唸(答案.en)), el('p', '', '聽到哪一個？點圖片'));
      else {
        const pic = 圖(答案.emoji, 'question');
        pic.setAttribute('role', 'img');
        pic.setAttribute('aria-label', 答案.zh);
        quiz.append(pic, el('p', '', '這是哪一個字？'));
      }

      const options = el('div', 'options');
      const feedback = 回饋列();
      選項.forEach((w, i) => {
        const b = 按鈕(聽 ? 'option pic' : 'option', 聽 ? null : w.en, () => {
          if (w !== 答案) {
            b.classList.add('wrong');
            b.disabled = true;
            feedback.textContent = '再試一次';
            記錄(答案.en, false);
            音階([330, 294]);
            if (聽) setTimeout(() => { if (quiz.isConnected) 唸(答案.en); }, 500);
            return;
          }
          b.classList.add('right');
          options.querySelectorAll('button').forEach(x => { x.disabled = true; });
          feedback.textContent = `答對了！${說明(答案)}`;
          score.replaceChild(星(true), score.children[第幾題]);
          記錄(答案.en, true);
          音階([659, 880]);
          if (!聽) 唸(答案.en);
          下一題計時 = setTimeout(() => {
            第幾題++;
            if (第幾題 < 題目.length) 出題();
            else 完成();
          }, 1500);
        });
        if (聽) {
          b.append(圖(w.emoji, ''));
          b.setAttribute('aria-label', `圖片 ${i + 1}`);
        }
        b.dataset.en = w.en;
        options.append(b);
      });
      quiz.append(options, feedback);
      if (聽) 唸(答案.en);
    }
    出題();
  }

  // 翻牌配對：英文卡配圖片卡
  function 配對(quiz, words, 完成) {
    const score = 星列(words.length, 0);
    const board = el('div', 'board');
    const feedback = 回饋列();
    let 第一張, 鎖住 = false, 對數 = 0;
    洗牌(words.flatMap(w => [{ w, 英: true }, { w, 英: false }])).forEach((牌, i) => {
      const b = 按鈕('option memo', '？', () => {
        if (鎖住 || b === 第一張?.b) return;
        b.textContent = '';
        if (牌.英) b.append(el('span', 'word', 牌.w.en));
        else {
          b.append(圖(牌.w.emoji, 'icon'));
          if (進度.zh) b.append(el('span', 'small', 牌.w.zh));
        }
        b.classList.add('open');
        b.removeAttribute('aria-label');
        if (牌.英) 唸(牌.w.en);
        if (!第一張) { 第一張 = { ...牌, b }; feedback.textContent = ''; return; }
        const 前 = 第一張;
        第一張 = null;
        if (前.w === 牌.w) {
          [前.b, b].forEach(x => { x.classList.add('right'); x.disabled = true; });
          feedback.textContent = `配對成功！${說明(牌.w)}`;
          score.replaceChild(星(true), score.children[對數++]);
          記錄(牌.w.en, true);
          音階([659, 880]);
          if (對數 === words.length) 下一題計時 = setTimeout(完成, 1500);
        } else {
          鎖住 = true;
          feedback.textContent = '再試一次';
          下一題計時 = setTimeout(() => {
            [前.b, b].forEach(x => { x.textContent = '？'; x.classList.remove('open'); x.setAttribute('aria-label', '蓋住的牌'); });
            鎖住 = false;
          }, 1200);
        }
      });
      b.setAttribute('aria-label', `蓋住的牌 ${i + 1}`);
      board.append(b);
    });
    quiz.append(score, el('p', '', '翻兩張牌，找出英文和圖片'), board, feedback);
  }

  // 拼字：依順序點字母
  function 拼字(quiz, 題目, 完成) {
    let 第幾題 = 0;
    function 出題() {
      const w = 題目[第幾題];
      const 要拼 = [...w.en].filter(ch => /[a-z]/i.test(ch));
      let 字母 = 洗牌(要拼);
      while (字母.join('') === 要拼.join('') && new Set(要拼).size > 1) 字母 = 洗牌(字母);
      quiz.textContent = '';
      const score = 星列(題目.length, 第幾題);
      const pic = 圖(w.emoji, 'question small');
      pic.setAttribute('role', 'img');
      pic.setAttribute('aria-label', w.zh);
      const slots = el('div', 'slots');
      // 每個英文字包成一組，換行時不會把字拆開
      const 格子 = [];
      w.en.split(' ').forEach((字, i) => {
        if (i) 格子.push(el('span', 'gap', ' '));
        const 組 = el('span', 'group');
        [...字].forEach(ch => {
          const s = /[a-z]/i.test(ch) ? el('span', 'slot') : el('span', 'gap', ch);
          格子.push(s);
          組.append(s);
        });
        if (i) slots.append(格子[格子.length - 字.length - 1]);
        slots.append(組);
      });
      const letters = el('div', 'letters');
      const feedback = 回饋列();
      let 位置 = 0;
      const 跳過符號 = () => { while (位置 < w.en.length && !/[a-z]/i.test(w.en[位置])) 位置++; };
      跳過符號();
      字母.forEach(ch => {
        const b = 按鈕('option letter', ch, () => {
          b.classList.remove('shake');
          if (ch !== w.en[位置]) {
            void b.offsetWidth;   // 讓晃動動畫可以重播
            b.classList.add('shake');
            feedback.textContent = '再試一次';
            記錄(w.en, false);
            音階([330, 294]);
            return;
          }
          格子[位置++].textContent = ch;
          跳過符號();
          b.disabled = true;
          b.classList.add('used');
          feedback.textContent = '';
          if (位置 < w.en.length) return;
          feedback.textContent = `拼對了！${說明(w)}`;
          score.replaceChild(星(true), score.children[第幾題]);
          記錄(w.en, true);
          音階([659, 880]);
          唸(w.en);
          下一題計時 = setTimeout(() => {
            第幾題++;
            if (第幾題 < 題目.length) 出題();
            else 完成();
          }, 1800);
        });
        letters.append(b);
      });
      quiz.append(score, el('p', 'hint', `第 ${第幾題 + 1} / ${題目.length} 題`), pic);
      if (進度.zh) quiz.append(el('p', 'feedback', w.zh));
      quiz.append(按鈕('btn primary', '聽單字', () => 唸(w.en)), slots, letters, feedback);
    }
    出題();
  }

  function 結束(quiz, 訊息, 按鈕們) {
    quiz.textContent = '';
    quiz.classList.add('done');
    const actions = el('div', 'actions');
    actions.append(...按鈕們);
    quiz.append(el('div', 'big', '★'), el('p', 'feedback', 訊息), actions);
    給星星();
  }

  function 遊戲頁(c, p, 種類) {
    const quiz = el('section', 'quiz');
    view.append(分頁(c, p, 種類), quiz);
    const 完成 = () => {
      const list = 進度.won[頁鍵(p)] || (進度.won[頁鍵(p)] = []);
      const 新星星 = !list.includes(種類);
      if (新星星) { list.push(種類); 存檔(); }
      const 下一個 = Object.keys(遊戲清單).find(k => !list.includes(k));
      const 按鈕們 = [按鈕('btn', '再玩一次', 畫面)];
      if (下一個) 按鈕們.push(連結(`#/${下一個}/${c.id}/${p.page}`, 'btn primary', `玩${遊戲清單[下一個]}`));
      按鈕們.push(連結(`#/map/${c.id}`, 'btn', '回地圖'));
      結束(quiz, 新星星 ? '過關！得到一顆星星' : '過關！這顆星星已經拿過了', 按鈕們);
    };
    if (種類 === 'match') 配對(quiz, p.words, 完成);
    else if (種類 === 'spell') 拼字(quiz, 洗牌(p.words), 完成);
    else 選擇題(quiz, 洗牌(p.words), p.words, () => 種類, 完成);
  }

  // ---------- 每日挑戰 ----------
  const 開放單字 = () => 不重複(類別.filter(開放).flatMap(類別頁));
  // 用日期當亂數種子，同一天的 10 個字固定不變
  function 今日題目() {
    let 種子 = Number(日期().replaceAll('-', ''));
    const 亂數 = () => (種子 = (種子 * 48271) % 2147483647) / 2147483647;
    for (let i = 0; i < 5; i++) 亂數();
    return 洗牌(開放單字(), 亂數).slice(0, 10);
  }

  function 每日頁() {
    const quiz = el('section', 'quiz');
    view.append(quiz);
    選擇題(quiz, 今日題目(), 開放單字(), i => (i % 2 ? 'pick' : 'listen'), () => {
      if (進度.daily.last !== 日期()) {
        進度.daily = { last: 日期(), streak: 進度.daily.last === 日期(-1) ? 進度.daily.streak + 1 : 1 };
        存檔();
      }
      結束(quiz, `挑戰完成！連續 ${進度.daily.streak} 天`, [按鈕('btn', '再玩一次', 畫面), 連結('#/', 'btn primary', '回首頁')]);
    });
  }

  // ---------- 貼紙牆 ----------
  function 貼紙牆() {
    const 區塊 = (標題, 項目) => {
      const s = el('section', 'panel');
      s.append(el('h2', '', 標題));
      if (!項目.length) s.append(el('p', '', '尚無資料'));
      else {
        const wall = el('div', 'wall');
        wall.append(...項目);
        s.append(wall);
      }
      view.append(s);
    };
    const 貼紙 = (emoji, 名稱) => {
      const s = el('div', 'sticker');
      s.append(圖(emoji, 'pic'), el('small', '', 名稱));
      return s;
    };
    區塊('類別徽章（整類字卡翻完）', 類別.filter(完成類).map(c => 貼紙('🏅', c.name)));
    區塊('貼紙（每翻完一頁得一張）', 頁面.filter(有星).map(p => 貼紙(p.words[0].emoji, p.title)));
  }

  // ---------- 家長模式 ----------
  function 家長頁() {
    const 區塊 = 標題 => {
      const s = el('section', 'panel');
      s.append(el('h2', '', 標題));
      view.append(s);
      return s;
    };
    const 已學 = 全部單字.filter(w => 進度.hit[w.en] || 頁面.some(p => (進度.seen[頁鍵(p)] || []).includes(w.en)));

    const 進度區 = 區塊('學習進度');
    [`學過 ${已學.length} / ${全部單字.length} 個字`, `星星 ${星數(頁面)} / ${頁面.flatMap(頁星).length}`,
      `今天練了 ${今日字數()} / ${進度.goal} 個字`, `每日挑戰連續 ${連續天數()} 天`].forEach(t => 進度區.append(el('p', '', t)));

    const 正確率區 = 區塊('各主題正確率（最弱的排前面）');
    const 成績 = 頁面.map(p => {
      const 對 = p.words.reduce((n, w) => n + (進度.hit[w.en] || 0), 0);
      const 錯 = p.words.reduce((n, w) => n + (進度.miss[w.en] || 0), 0);
      return { 名: `${p.category}・${p.title || `第 ${p.page} 頁`}`, 次: 對 + 錯, 率: 對 / (對 + 錯) };
    }).filter(x => x.次).sort((a, b) => a.率 - b.率).slice(0, 10);
    if (!成績.length) 正確率區.append(el('p', '', '尚無資料'));
    成績.forEach(x => 正確率區.append(el('p', '', `${x.名}　${Math.round(x.率 * 100)}%（作答 ${x.次} 次）`)));

    const 錯字區 = 區塊('常答錯的字');
    const 錯字 = 全部單字.filter(w => 進度.miss[w.en]).sort((a, b) => 進度.miss[b.en] - 進度.miss[a.en]).slice(0, 5);
    if (!錯字.length) 錯字區.append(el('p', '', '尚無資料'));
    錯字.forEach(w => 錯字區.append(el('p', '', `${w.emoji.startsWith('圖:') ? '' : w.emoji} ${w.en}　${w.zh}　錯 ${進度.miss[w.en]} 次`)));

    const 設定區 = 區塊('設定');
    const 列 = (文字, 控制) => {
      const label = el('label', 'setting');
      label.append(el('span', '', 文字), 控制);
      設定區.append(label);
    };
    const goal = el('select');
    [5, 10, 15, 20].forEach(n => goal.append(new Option(`${n} 個字`, n, false, n === 進度.goal)));
    goal.addEventListener('change', () => { 進度.goal = Number(goal.value); 存檔(); 畫面(); });
    列('每日目標', goal);
    const 開關 = (鍵, 之後) => {
      const box = el('input');
      box.type = 'checkbox';
      box.checked = 進度[鍵];
      box.addEventListener('change', () => { 進度[鍵] = box.checked; 存檔(); 之後?.(); });
      return box;
    };
    列('顯示中文', 開關('zh'));
    列('背景音樂', 開關('music', 調整音樂));
    列('開放全部類別（不用照順序解鎖）', 開關('all'));
  }

  // ---------- 切換畫面 ----------
  function 畫面() {
    if (可發音) speechSynthesis.cancel();
    clearTimeout(下一題計時);
    view.textContent = '';
    $('note').textContent = '';
    const [, route, id, page] = location.hash.split('/');
    const c = 類別.find(x => x.id === id && 開放(x));
    const p = c && 類別頁(c).find(x => x.page === Number(page));
    const back = $('back');
    back.hidden = false;
    if (route === 'learn' && p) {
      $('title').textContent = `${c.name}・${p.title || `第 ${p.page} 頁`}`;
      back.href = `#/map/${c.id}`;
      字卡頁(c, p);
    } else if (Object.hasOwn(遊戲清單, route) && p) {
      $('title').textContent = `${c.name}・${p.title || `第 ${p.page} 頁`}`;
      back.href = `#/map/${c.id}`;
      遊戲頁(c, p, route);
    } else if (route === 'daily') {
      $('title').textContent = '每日挑戰';
      back.href = '#/';
      每日頁();
    } else if (route === 'stickers') {
      $('title').textContent = '貼紙牆';
      back.href = '#/';
      貼紙牆();
    } else if (route === 'parent') {
      $('title').textContent = '家長模式';
      back.href = '#/';
      家長頁();
    } else if (route === 'map' && c) {
      $('title').textContent = `${c.name}地圖`;
      back.href = '#/';
      地圖(c);
    } else {
      $('title').textContent = '英文字卡';
      back.hidden = true;
      首頁();
    }
    window.scrollTo(0, 0);
  }

  // ---------- 上方按鈕 ----------
  function 更新按鈕() {
    $('accent').textContent = 進度.accent === 'en-US' ? '美式發音' : '英式發音';
    $('mute').textContent = 進度.muted ? '聲音：關' : '聲音：開';
    $('mute').setAttribute('aria-pressed', 進度.muted);
  }
  $('accent').addEventListener('click', () => {
    進度.accent = 進度.accent === 'en-US' ? 'en-GB' : 'en-US';
    存檔(); 更新按鈕();
  });
  $('mute').addEventListener('click', () => {
    進度.muted = !進度.muted;
    if (進度.muted && 可發音) speechSynthesis.cancel();
    $('note').textContent = '';
    存檔(); 更新按鈕();
  });
  $('mute').addEventListener('click', 調整音樂);
  ['pointerdown', 'keydown'].forEach(t => document.addEventListener(t, 調整音樂));
  document.addEventListener('visibilitychange', 調整音樂);
  window.addEventListener('hashchange', 畫面);
  更新按鈕();
  畫面();
})();
