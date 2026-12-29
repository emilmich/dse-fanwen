/* ===== DSE 指定篇章溫習網 主程式 ===== */
(function(){
"use strict";

/* ---------- 字詞庫：只收單字詞 ---------- */
window.WORDS = (window.WORDS || []).concat(window.WORDS_EXT || [])
  .filter(w => w && w.term && w.term.length === 1);

/* ---------- 工具 ---------- */
const $ = s => document.querySelector(s);
const app = $("#app");
const esc = s => String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");

const CAT_META = {
  "重點字詞": {cls:"cat"},
  "通假字": {cls:"cat-tongjia"},
  "一詞多義": {cls:"cat-duoyi"},
  "古今異義": {cls:"cat-gujin"},
  "詞類活用": {cls:"cat-huoyong"},
  "虛詞": {cls:"cat-xuci"}
};

function chapterLabel(ch, part){
  const c = CHAPTERS.find(x => x.num === ch);
  if(!c) return "";
  if(part && c.parts) return c.parts[part-1].title;
  return c.title;
}
function chapterTitle(ch, part){
  const base = CHAPTERS.find(x => x.num === ch);
  if(!base) return "";
  if(part && base.parts) return base.parts[part-1].title + "（" + base.title + "）";
  return base.title;
}
function catChips(w){
  return (w.cats||[]).map(c => {
    const meta = CAT_META[c] || {cls:"cat"};
    return "<span class='chip " + meta.cls + "'>" + esc(c) + "</span>";
  }).join("");
}
function hlTerm(sentence, term, occ){
  if(!sentence || !term) return esc(sentence||"");
  const target = occ || 1;
  let idx = -1, from = 0;
  for(let k = 0; k < target; k++){
    const found = sentence.indexOf(term, from);
    if(found < 0) break;
    idx = found;
    from = found + term.length;
  }
  if(idx < 0) return esc(sentence);
  return esc(sentence.slice(0, idx)) + "<mark>" + esc(term) + "</mark>" + esc(sentence.slice(idx + term.length));
}
function examChip(id){
  const y = (window.EXAMWORDS || {})[id];
  return y ? `<span class="chip exam">${y} 曾考</span>` : "";
}
function regexEscape(s){ return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }
// 將句子逐字拆成等寬字格，方便倒裝／正裝對照
function seqSpans(s){
  return (s||"").split("").map(c => `<span>${esc(c)}</span>`).join("");
}
// 在原文中標出字詞庫收錄的字詞，並可點擊查看釋義
function annotateText(line, terms){
  if(!terms.length) return esc(line);
  const sorted = terms.slice().sort((a,b) => b.length - a.length);
  const re = new RegExp(sorted.map(regexEscape).join("|"), "g");
  let out = "", last = 0, m;
  while((m = re.exec(line)) !== null){
    out += esc(line.slice(last, m.index));
    const t = m[0];
    out += `<span class="tw" data-term="${esc(t)}">${esc(t)}</span>`;
    last = m.index + t.length;
  }
  out += esc(line.slice(last));
  return out;
}
function shuffle(arr){
  const a = arr.slice();
  for(let i = a.length-1; i>0; i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]] = [a[j],a[i]];
  }
  return a;
}
/* ---------- 進度儲存 ---------- */
const LS = "dse_words_progress_v1";
let progress = {};
try{ progress = JSON.parse(localStorage.getItem(LS) || "{}"); }catch(e){ progress = {}; }
function saveProgress(){ try{ localStorage.setItem(LS, JSON.stringify(progress)); }catch(e){} }
function wordState(id){ return progress[id] ? progress[id].s : 0; } // 0未見 1學習中 2已掌握
function setWordState(id, s){
  progress[id] = progress[id] || {s:0};
  progress[id].s = s;
  saveProgress();
}
function markRight(id){
  progress[id] = progress[id] || {s:0};
  progress[id].s = 2;
  saveProgress();
}

/* ---------- 導航 ---------- */
const NAVS = [
  ["home","首頁"],["flash","字卡"],["quiz","測驗"],["pattern","句式"],["duoyi","一字多義"]
];
let view = "home";
function renderNav(){
  $("#nav").innerHTML = NAVS.map(([k,label]) =>
    `<button data-view="${k}" class="${view===k?'active':''}">${label}</button>`).join("");
  document.querySelectorAll("#nav button").forEach(b => {
    b.onclick = () => go(b.dataset.view);
  });
}
function go(v, arg){
  view = v;
  renderNav();
  window.scrollTo(0,0);
  if(v==="home") renderHome();
  else if(v==="flash") renderFlash(arg);
  else if(v==="quiz") renderQuiz();
  else if(v==="pattern") renderPattern();
  else if(v==="duoyi") renderDuoyi();
  else if(v==="chapter") renderChapter(arg);
}

/* ---------- 首頁 ---------- */
function renderHome(){
  app.innerHTML = `
  <h1>12 篇指定篇章</h1>
  <p class="sub">溫習字詞・文言句式，應付卷一甲部。共 ${WORDS.length} 個字詞條目、${PATTERNS.length} 類句式。</p>
  <div class="row" style="margin-bottom:1rem">
    <button class="btn big" id="goFlash">🔤 開始溫字卡</button>
    <button class="btn big ghost" id="goQuiz">✍️ 選擇題測驗</button>
    <button class="btn big ghost" id="goPattern">🧩 句式練習</button>
  </div>
  <div class="grid g3" id="chGrid"></div>
  <div class="card tips-card">
    <h2>🎯 備試攻略（卷一甲部）</h2>
    <div class="tips-grid">
      <div><h3>1️⃣ 字詞解釋（每題 2–3 分）</h3>
        <p>答「本義＋文中義」最穩陣。先判斷詞性（名／動／形／副），再想句意代入。見過<b>曾考</b>標記的字詞優先溫熟。</p></div>
      <div><h3>2️⃣ 語譯（約 4 分）</h3>
        <p>逐字對譯、補回省略成分、理順倒裝語序。譯完要「讀一次」，確認通順。<br>可配合「句式」頁的<b>語譯自測</b>練習。</p></div>
      <div><h3>3️⃣ 句式及虛詞</h3>
        <p>常考：判斷句（……者，……也）、被動句（見／於／為）、賓語前置、定語後置、狀語後置、省略句。</p></div>
      <div><h3>4️⃣ 內容及手法題</h3>
        <p>先答<b>手法</b>（對比／比喻／舉例／排比／反問等），再<b>引原文</b>，最後<b>析作用</b>（表達效果＋主旨）。</p></div>
    </div>
    <p class="sub" style="margin-top:.5rem">📌 建議流程：讀原文 → 字卡溫字義 → 測驗查漏 → 句式自測 → 重溫未掌握。</p>
  </div>`;
  $("#goFlash").onclick = () => go("flash");
  $("#goQuiz").onclick = () => go("quiz");
  $("#goPattern").onclick = () => go("pattern");
  const grid = $("#chGrid");
  grid.innerHTML = CHAPTERS.map(c => {
    const ws = WORDS.filter(w => w.ch === c.num);
    const done = ws.filter(w => wordState(w.id) === 2).length;
    const cnt = (c.parts ? c.parts.map((p,i)=>`<span class="ch-meta">${esc(p.title)}・${esc(p.author)}</span>`).join("") :
      `<span class="ch-meta">${esc(c.author)}・${esc(c.dynasty)}</span>`);
    return `<a class="ch-card" data-ch="${c.num}">
      <div><span class="ch-num">${c.num}</span><span class="ch-title">${esc(c.title)}</span></div>
      ${cnt}
      <div class="ch-stats">字詞 ${ws.length} 條・已掌握 ${done}</div>
    </a>`;
  }).join("");
  grid.querySelectorAll(".ch-card").forEach(el => {
    el.onclick = () => go("chapter", +el.dataset.ch);
  });
}

/* ---------- 篇章頁 ---------- */
function renderChapter(ch){
  const c = CHAPTERS.find(x => x.num === ch);
  if(!c){ go("home"); return; }
  const ws = WORDS.filter(w => w.ch === ch);
  const pats = [];
  PATTERNS.forEach(p => p.examples.forEach(ex => { if(ex.ch === ch) pats.push({type:p.type, ex}); }));
  app.innerHTML = `
  <div class="spread" style="margin-bottom:.6rem">
    <h1><span class="ch-num">${c.num}</span>${esc(c.title)}</h1>
    <button class="btn small ghost" id="backHome">← 回首頁</button>
  </div>
  <p class="sub">${esc([c.author, c.dynasty, c.source].filter(Boolean).join("・"))}</p>
  <div class="row" style="margin-bottom:1rem">
    <button class="btn small" id="chFlash">🔤 溫這篇字卡</button>
    <button class="btn small soft" id="chQuiz">✍️ 測這篇</button>
    <button class="btn small soft" id="chPattern">🧩 這篇句式</button>
  </div>
  <div class="card">
    <div class="spread"><h2>📜 原文</h2>
      <span class="sub" style="margin:0">💡 點擊反白字詞可看釋義</span></div>
    <div id="chText"></div>
    <div id="termDetail" class="term-detail" style="display:none"></div>
  </div>
  <div class="card" id="wordsCard">
    <div class="spread"><h2>🔤 字詞（${ws.length}）</h2>
      <div class="row">
        <input type="search" id="chSearch" placeholder="🔍 搜尋字詞／字義" style="max-width:170px">
        <button class="btn small soft no-print" id="chPrint">🖨 列印</button>
      </div>
    </div>
    <div class="row no-print" id="chCats" style="margin-bottom:.5rem"></div>
    <table id="chWords"></table>
  </div>
  ${pats.length ? `<div class="card"><h2>🧩 本篇句式例句（${pats.length}）</h2>
    ${pats.map(p => `
      <div class="ex-item">
        <div class="chip cat-xuci">${esc(p.type)}</div>
        <div class="ex-sentence">${esc(p.ex.sentence)}</div>
        <div class="ex-analysis">${esc(p.ex.analysis)}</div>
        <div class="ex-trans"><b>語譯：</b>${esc(p.ex.translation)}</div>
      </div>`).join("")}
  </div>` : ""}`;
  $("#backHome").onclick = () => go("home");
  $("#chFlash").onclick = () => go("flash", {ch});
  $("#chQuiz").onclick = () => goQuizWith({ch});
  $("#chPattern").onclick = () => goPatternWith({ch});

  // 原文（過濾標題行，標出可點擊字詞）
  const textEl = $("#chText");
  const terms = [...new Set(ws.map(w => w.term))];
  const termsByName = {};
  ws.forEach(w => { (termsByName[w.term] = termsByName[w.term] || []).push(w); });
  const isTitleLine = l => /^《.+?》(——|$)/.test(l) || l === c.title || /^【.+?】$/.test(l);
  function renderTextLine(l){
    const m = l.match(/^【(.+?)】$/);
    if(m) return `<div class="text-line part-head">【${esc(m[1])}】</div>`;
    if(/^《.+?》——/.test(l)) return ""; // 略去「《篇名》——作者」行
    return `<div class="text-line">${annotateText(l, terms)}</div>`;
  }
  if(c.parts){
    textEl.innerHTML = c.parts.map((p,i) => `
      <div class="text-line part-head">【${esc(p.title)}】<span class="src">${esc(p.author)}</span></div>
      ${p.lines.map(l => `<div class="text-line">${annotateText(l, terms)}</div>`).join("")}`).join("");
  }else{
    textEl.innerHTML = (c.text || []).map(renderTextLine).join("");
  }
  // 點擊原文中的字詞顯示釋義
  const detail = $("#termDetail");
  const stripPunc = str => (str||"").replace(/[，。；：？！「」『』、（）《》【】—\s　]/g, "");
  textEl.querySelectorAll(".tw").forEach(el => {
    el.title = "點擊查看釋義";
    el.onclick = () => {
      const list = termsByName[el.dataset.term];
      if(!list || !list.length) return;
      const lineTxt = stripPunc((el.closest(".text-line") || {}).textContent || "");
      const ordered = list.slice().sort((a,b) => {
        const ma = lineTxt && lineTxt.includes(stripPunc(a.context)) ? 1 : 0;
        const mb = lineTxt && lineTxt.includes(stripPunc(b.context)) ? 1 : 0;
        return mb - ma;
      });
      detail.style.display = "block";
      detail.innerHTML = `
        <div class="spread"><b style="font-size:1.2rem">${esc(el.dataset.term)}</b>
          <button class="btn small ghost" id="tdClose">✕</button></div>
        ${ordered.map((w, idx) => `
          <div style="${idx > 0 ? "margin-top:.7rem; padding-top:.7rem; border-top:1px dashed var(--line)" : ""}">
            <div style="margin:.3rem 0">${ordered.length > 1 ? `<span class="chip">本篇義項 ${idx+1}</span>` : ""}${w.pos ? `<span class="chip">${esc(w.pos)}</span>` : ""}${examChip(w.id)}${catChips(w)}</div>
            <div class="meaning" style="font-size:1rem">${esc(w.meaning)}</div>
            ${w.note ? `<div class="sub">${esc(w.note)}</div>` : ""}
            <div class="sentence" style="font-size:.95rem;margin-top:.3rem">${hlTerm(w.context, w.term, w.occ)}</div>
          </div>`).join("")}`;
      $("#tdClose").onclick = () => { detail.style.display = "none"; };
    };
  });
  // 字詞分類篩選
  const cats = ["全部", ...new Set(ws.flatMap(w => w.cats||[]))];
  let catSel = "全部";
  const catEl = $("#chCats");
  function drawCatBtns(){
    catEl.innerHTML = cats.map(cat =>
      `<button class="btn small ${catSel===cat?'':'ghost'}" data-cat="${esc(cat)}">${esc(cat)}</button>`).join("");
    catEl.querySelectorAll("button").forEach(b => b.onclick = () => { catSel = b.dataset.cat; drawCatBtns(); drawTable(); });
  }
  function drawTable(){
    const q = ($("#chSearch").value || "").trim();
    const list = ws.filter(w => {
      if(catSel !== "全部" && !(w.cats||[]).includes(catSel)) return false;
      if(q && !(w.term.includes(q) || w.meaning.includes(q) || (w.context||"").includes(q))) return false;
      return true;
    });
    $("#chWords").innerHTML = `
      <tr><th>字詞</th><th>詞性</th><th>字義</th><th>原文例句</th><th>分類</th></tr>` +
      list.map(w => `
        <tr>
          <td><b>${esc(w.term)}</b><br>${examChip(w.id)}</td>
          <td>${esc(w.pos||"")}</td>
          <td>${esc(w.meaning)}${w.note?`<br><span class="sub">${esc(w.note)}</span>`:""}</td>
          <td>${hlTerm(w.context, w.term, w.occ)}</td>
          <td>${catChips(w)}</td>
        </tr>`).join("");
    if(!list.length){
      $("#chWords").innerHTML += `<tr><td colspan="5" class="empty">沒有符合的字詞</td></tr>`;
    }
  }
  drawCatBtns(); drawTable();
  $("#chSearch").oninput = drawTable;
  $("#chPrint").onclick = () => {
    document.body.classList.add("print-words");
    window.print();
    setTimeout(() => document.body.classList.remove("print-words"), 300);
  };
  window.addEventListener("afterprint", () => document.body.classList.remove("print-words"), {once:true});
}

/* ---------- 字卡 ---------- */
let flashState = null;
function renderFlash(arg){
  if(arg && typeof arg === "object"){
    flashState = {ch: arg.ch, cat: "全部", onlyLearning:false, onlyExam:false, ordered:false, reverse:false, deck:[], idx:0};
  } else if(!flashState){
    flashState = {ch: 0, cat: "全部", onlyLearning:false, onlyExam:false, ordered:false, reverse:false, deck:[], idx:0};
  }
  const st = flashState;
  const cats = ["全部", ...new Set(WORDS.flatMap(w => w.cats||[]))];
  app.innerHTML = `
  <h1>🔤 字卡溫習</h1>
  <p class="sub">看到原文句子，先想字義，再點卡翻面核對。</p>
  <div class="card">
    <div class="row" style="margin-bottom:.8rem">
      <select id="fCh"></select>
      <select id="fCat"></select>
      <label style="font-size:.9rem"><input type="checkbox" id="fLearn"> 只溫未掌握</label>
      <label style="font-size:.9rem"><input type="checkbox" id="fExam"> 只溫曾考</label>
      <label style="font-size:.9rem"><input type="checkbox" id="fReverse"> 反向（看義背句）</label>
      <label style="font-size:.9rem"><input type="checkbox" id="fOrdered"> 按課文順序</label>
      <button class="btn small soft" id="fShuffle">🔀 洗牌</button>
    </div>
    <div class="spread">
      <span id="fCount" style="color:var(--muted);font-size:.9rem"></span>
      <div class="row">
        <button class="btn small ghost" id="fPrev">上一張</button>
        <button class="btn small" id="fNext">下一張 →</button>
      </div>
    </div>
  </div>
  <div id="fCard"></div>
  <div class="row" style="justify-content:center; margin-top:.6rem" id="fBtns"></div>
  <p class="sub" style="text-align:center;margin-top:.6rem">⌨️ 快捷鍵：空格翻面・← 上一張・→ 下一張</p>`;
  const chSel = $("#fCh");
  chSel.innerHTML = `<option value="0">全部篇章</option>` +
    CHAPTERS.map(c => {
      const parts = c.parts ? c.parts.map((p,i)=>`<option value="${c.num}-${i+1}">　${esc(p.title)}</option>`).join("") : "";
      return `<option value="${c.num}">${esc(c.title)}</option>${parts}`;
    }).join("");
  chSel.value = st.ch || 0;
  const catSel = $("#fCat");
  catSel.innerHTML = cats.map(c => `<option>${esc(c)}</option>`).join("");
  catSel.value = st.cat;
  $("#fLearn").checked = !!st.onlyLearning;
  $("#fExam").checked = !!st.onlyExam;
  $("#fReverse").checked = !!st.reverse;
  $("#fOrdered").checked = !!st.ordered;
  chSel.onchange = () => { st.ch = chSel.value; buildDeck(); };
  catSel.onchange = () => { st.cat = catSel.value; buildDeck(); };
  $("#fLearn").onchange = e => { st.onlyLearning = e.target.checked; buildDeck(); };
  $("#fExam").onchange = e => { st.onlyExam = e.target.checked; buildDeck(); };
  $("#fReverse").onchange = e => { st.reverse = e.target.checked; drawCard(); };
  $("#fOrdered").onchange = e => { st.ordered = e.target.checked; buildDeck(); };
  $("#fShuffle").onclick = () => { st.deck = shuffle(st.deck); st.idx = 0; drawCard(); };
  $("#fPrev").onclick = () => { if(st.idx>0){ st.idx--; drawCard(); } };
  $("#fNext").onclick = () => { if(st.idx < st.deck.length-1){ st.idx++; drawCard(); } };

  function matches(w){
    if(st.ch && String(st.ch) !== "0"){
      const s = String(st.ch);
      if(s.includes("-")){
        const [c,p] = s.split("-").map(Number);
        if(w.ch !== c || w.part !== p) return false;
      }else if(w.ch !== +st.ch) return false;
    }
    if(st.cat !== "全部" && !(w.cats||[]).includes(st.cat)) return false;
    if(st.onlyLearning && wordState(w.id) === 2) return false;
    if(st.onlyExam && !((window.EXAMWORDS||{})[w.id])) return false;
    return true;
  }
  function buildDeck(){
    const list = WORDS.filter(matches);
    st.deck = st.ordered ? list : shuffle(list);
    st.idx = 0;
    drawCard();
  }
  function drawCard(){
    $("#fCount").textContent = st.deck.length ? `第 ${st.idx+1} / ${st.deck.length} 張` : "";
    const card = $("#fCard");
    const btns = $("#fBtns");
    if(!st.deck.length){
      card.innerHTML = `<div class="card empty">🎉 沒有符合條件的字詞了，調整篩選或繼續其他篇章吧！</div>`;
      btns.innerHTML = "";
      return;
    }
    const w = st.deck[st.idx];
    const stt = wordState(w.id);
    const chips = `${catChips(w)}${examChip(w.id)}`;
    const front = st.reverse ?
      `<div class="row"><b style="font-size:2rem">${esc(w.term)}</b></div>
       ${w.pos ? `<div class="pos">詞性：${esc(w.pos)}</div>` : ""}
       <div class="meaning">${esc(w.meaning)}</div>
       ${w.note ? `<div class="sub">${esc(w.note)}</div>` : ""}
       <div class="part-tag">說出包含「${esc(w.term)}」的原文句子</div>` :
      `<div class="sentence"><span class="part-tag">以下句子中「<b>${esc(w.term)}</b>」解作甚麼？</span>${hlTerm(w.context, w.term, w.occ)}</div>`;
    const back = st.reverse ?
      `<div class="sentence">${hlTerm(w.context, w.term, w.occ)}</div>` :
      `<div class="row"><b style="font-size:2rem">${esc(w.term)}</b></div>
       ${w.pos ? `<div class="pos">詞性：${esc(w.pos)}</div>` : ""}
       <div class="meaning">${esc(w.meaning)}</div>
       ${w.note ? `<div class="sub">${esc(w.note)}</div>` : ""}`;
    card.innerHTML = `
    <div class="flash" id="flashWrap">
      <div class="flash-inner">
        <div class="face">
          <div><span class="chip">${esc(chapterTitle(w.ch, w.part))}</span>${chips}</div>
          ${front}
          <div class="flash-hint">👆 點擊翻面</div>
        </div>
        <div class="face back">
          ${back}
          <div>${chips}</div>
          <div class="flash-hint">出處：${esc(chapterTitle(w.ch, w.part))}</div>
        </div>
      </div>
    </div>`;
    $("#flashWrap").onclick = () => $("#flashWrap").classList.toggle("flipped");
    btns.innerHTML = `
      <button class="btn small soft" id="b1">😕 未掌握</button>
      <button class="btn small" id="b2">😊 已掌握</button>`;
    $("#b1").onclick = () => { setWordState(w.id, 1); next(); };
    $("#b2").onclick = () => { setWordState(w.id, 2); next(); };
    const stateLabel = stt===2 ? "已掌握 ✅" : (stt===1 ? "學習中" : "未溫");
    btns.insertAdjacentHTML("afterbegin", `<span class="chip" style="align-self:center">${stateLabel}</span>`);
  }
  function next(){
    if(st.idx < st.deck.length-1){ st.idx++; }
    drawCard();
  }
  buildDeck();
}

/* ---------- 測驗 ---------- */
let quizState = null;
function goQuizWith(arg){ quizState = null; quizFilter = arg || {}; go("quiz"); }
let quizFilter = {};
function renderQuiz(){
  if(quizState){
    renderQuizSession();
    return;
  }
  app.innerHTML = `
  <h1>✍️ 選擇題測驗</h1>
  <p class="sub">可自選 10 至 50 題，即時對答案。</p>
  <div class="card">
    <div class="row" style="margin-bottom:.8rem">
      <select id="qCh"></select>
      <select id="qType">
        <option value="A">題型：看原句・選字義</option>
        <option value="B">題型：通假字・找本字</option>
        <option value="C">題型：一字多義・選原句</option>
        <option value="mix">混合題型</option>
      </select>
      <select id="qCount">
        <option value="10">10 題</option>
        <option value="20">20 題</option>
        <option value="30">30 題</option>
        <option value="50">50 題</option>
      </select>
    </div>
    <button class="btn big" id="qStart">開始測驗</button>
  </div>`;
  const chSel = $("#qCh");
  chSel.innerHTML = `<option value="0">全部篇章</option>` +
    CHAPTERS.map(c => `<option value="${c.num}">${esc(c.title)}</option>`).join("");
  if(quizFilter && quizFilter.ch) chSel.value = quizFilter.ch;
  $("#qStart").onclick = () => {
    const ch = +chSel.value;
    const type = $("#qType").value;
    const count = +$("#qCount").value;
    startQuiz({ch, type, count});
  };
}

const QUIZ_N = 10;
function startQuiz(opts){
  const N = opts.count || QUIZ_N;
  let pool = WORDS;
  if(opts.ch) pool = pool.filter(w => w.ch === opts.ch);
  if(!pool.length){ alert("沒有符合條件的字詞。"); return; }
  const qs = [];
  const used = new Set();
  let guard = 0;
  while(qs.length < Math.min(N, pool.length) && guard++ < N * 20){
    const t = opts.type === "mix" ? ["A","B","C"][Math.floor(Math.random()*3)] : opts.type;
    let q = null;
    if(t === "A") q = makeQA(pool, used);
    else if(t === "B") q = makeQB(pool, used);
    else q = makeQC(pool, used);
    if(q){ qs.push(q); }
  }
  if(!qs.length){ alert("此範圍沒有可用的題目。"); return; }
  quizState = {qs, i:0, score:0, total:qs.length};
  renderQuizSession();
}

// 干擾項計分：同篇章、同詞性、同分類的字義優先，令選項更難分辨
function scoreDistractor(w, cand){
  let s = 0;
  if(cand.ch === w.ch) s += 2;
  if(cand.pos && cand.pos === w.pos) s += 1;
  if((cand.cats||[]).some(c => (w.cats||[]).includes(c))) s += 1;
  return s;
}
function pickDistractors(w, pool, n, getVal, fallbackPool){
  const val = getVal(w);
  const picked = [];
  const seen = new Set([val]);
  function collect(src){
    const others = (src || []).filter(x => x.id !== w.id);
    const scored = others.map(x => ({x, s: scoreDistractor(w, x), r: Math.random()}));
    scored.sort((a,b) => b.s - a.s || a.r - b.r);
    for(const o of scored){
      if(picked.length >= n) break;
      const v = getVal(o.x);
      if(!v || seen.has(v)) continue;
      seen.add(v);
      picked.push(v);
    }
  }
  collect(pool);
  if(picked.length < n && fallbackPool) collect(fallbackPool);
  return picked;
}
function sortOptionsByLen(opts){
  // 按字數由少至多排列；同一字詞只留一次
  const seen = new Set();
  const uniq = opts.filter(v => { if(seen.has(v)) return false; seen.add(v); return true; });
  return uniq.sort((a,b) => a.length - b.length);
}

function makeQA(pool, used){
  const cand = pool.filter(w => !used.has(w.id) && w.meaning.length <= 50);
  if(!cand.length) return null;
  const w = cand[Math.floor(Math.random()*cand.length)];
  used.add(w.id);
  const opts = sortOptionsByLen([w.meaning, ...pickDistractors(w, pool, 3, x => x.meaning, WORDS)]);
  return {t:"A", w, question:`「${w.term}」在句中解作甚麼？`, opts, answer:w.meaning};
}
function makeQB(pool, used){
  const tj = pool.filter(w => (w.cats||[]).includes("通假字") && !used.has(w.id));
  if(!tj.length) return null;
  const w = tj[Math.floor(Math.random()*tj.length)];
  used.add(w.id);
  const getBen = x => (x.meaning.match(/通「(.+?)」/)||[])[1] || "";
  const ben = getBen(w);
  if(!ben) return null;
  const others = pool.filter(x => (x.cats||[]).includes("通假字") && x.id !== w.id);
  const allTj = WORDS.filter(x => (x.cats||[]).includes("通假字"));
  const opts = sortOptionsByLen([ben, ...pickDistractors(w, others, 3, getBen, allTj)]);
  return {t:"B", w, question:`「${w.term}」是通假字，其本字是？`, opts, answer:ben};
}
function makeQC(pool, used){
  const byTerm = {};
  pool.forEach(w => {
    if(used.has(w.id)) return;
    (byTerm[w.term] = byTerm[w.term] || []).push(w);
  });
  const terms = Object.keys(byTerm).filter(k => byTerm[k].length >= 2 && new Set(byTerm[k].map(x => x.meaning)).size >= 2);
  if(!terms.length) return null;
  const term = terms[Math.floor(Math.random()*terms.length)];
  const group = byTerm[term];
  const w = group[Math.floor(Math.random()*group.length)];
  group.forEach(x => used.add(x.id));
  // 每個不同字義只取 1 個代表例句作為干擾項，排除同義句並限制最多 3 個干擾項（合共最多 4 選項）
  const byDiffMeaning = {};
  shuffle(group.filter(x => x.id !== w.id && x.meaning !== w.meaning && x.context !== w.context)).forEach(x => {
    if(!byDiffMeaning[x.meaning]) byDiffMeaning[x.meaning] = x;
  });
  const distEntries = shuffle(Object.values(byDiffMeaning)).slice(0, 3);
  const optOcc = {[w.context]: w.occ};
  distEntries.forEach(x => { optOcc[x.context] = x.occ; });
  const opts = sortOptionsByLen([w.context, ...distEntries.map(x => x.context)]);
  return {t:"C", w, question:`「${w.term}」解作「${w.meaning}」的是下列哪一句？`, opts, answer:w.context, group, optOcc};
}

function renderQuizSession(){
  const st = quizState;
  if(!st){ renderQuiz(); return; }
  if(st.i >= st.qs.length){
    const acc = Math.round(st.score / st.total * 100);
    app.innerHTML = `
    <div class="card" style="text-align:center; padding:2.5rem">
      <div style="font-size:3rem">${acc >= 80 ? "🏆" : acc >= 50 ? "💪" : "📚"}</div>
      <h1 style="margin:.6rem 0">測驗完成！</h1>
      <p style="font-size:1.2rem">得分：<b class="score-pill">${st.score} / ${st.total}</b>（${acc}%）</p>
      <div class="row" style="justify-content:center; margin-top:1.2rem">
        <button class="btn" id="qAgain">再測一輪</button>
        <button class="btn ghost" id="qHome">回首頁</button>
      </div>
    </div>`;
    $("#qAgain").onclick = () => { quizState = null; go("quiz"); };
    $("#qHome").onclick = () => go("home");
    return;
  }
  const q = st.qs[st.i];
  app.innerHTML = `
  <div class="spread"><h1>✍️ 測驗</h1>
    <span>第 ${st.i+1} / ${st.total} 題・得分 <span class="score-pill">${st.score}</span></span></div>
  <div class="card">
    <div class="sub">${esc(chapterTitle(q.w.ch, q.w.part))}・${catChips(q.w)}</div>
    <div style="font-size:1.15rem; font-weight:600; margin-bottom:.2rem">${esc(q.question)}</div>
    ${q.t !== "C" ? `<div class="sentence" style="margin-bottom:.6rem">${hlTerm(q.w.context, q.w.term, q.w.occ)}</div>` : ""}
    <div id="qOpts"></div>
    <div id="qFb" style="margin-top:.8rem"></div>
  </div>
  <div class="row" id="qNextRow" style="display:none; justify-content:flex-end">
    <button class="btn" id="qNext">下一題 →</button>
  </div>`;
  const box = $("#qOpts");
  let answered = false;
  q.opts.forEach((opt, i) => {
    const b = document.createElement("button");
    b.className = "q-opt";
    b.innerHTML = q.t === "C" ? hlTerm(opt, q.w.term, (q.optOcc||{})[opt]) : esc(opt);
    b.onclick = () => {
      if(answered) return;
      answered = true;
      const ok = opt === q.answer;
      if(ok){ st.score++; markRight(q.w.id); } else { setWordState(q.w.id, 1); }
      b.classList.add(ok ? "correct" : "wrong");
      box.querySelectorAll(".q-opt").forEach(o => {
        if(o !== b){ o.classList.add("dim"); }
      });
      const fb = $("#qFb");
      if(!ok && q.t !== "C"){
        fb.innerHTML = `<div class="hint">正確答案：<b>${esc(q.answer)}</b><br>
          「${esc(q.w.term)}」在此句解作「${esc(q.w.meaning)}」。${q.w.note ? "<br>" + esc(q.w.note) : ""}</div>`;
      } else if(q.t === "C"){
        fb.innerHTML = `<div class="hint">正確句子：${hlTerm(q.answer, q.w.term, q.w.occ)}<br>
          此句出自《${esc(chapterTitle(q.w.ch, q.w.part))}》，「${esc(q.w.term)}」解作「${esc(q.w.meaning)}」。</div>`;
      } else {
        fb.innerHTML = `<div style="color:var(--good); font-weight:700">✔ 答對了！</div>`;
      }
      $("#qNextRow").style.display = "flex";
    };
    box.appendChild(b);
  });
  $("#qNext").onclick = () => { st.i++; renderQuizSession(); };
}

/* ---------- 句式 ---------- */
let patternFilter = {};
function goPatternWith(arg){ patternFilter = arg || {}; go("pattern"); }
function renderPattern(){
  const total = PATTERNS.reduce((a,p)=>a+p.examples.length,0);
  app.innerHTML = `
  <h1>🧩 文言句式練習</h1>
  <p class="sub">${total} 條課文例句・每類先看口訣，再對照例句；倒裝句附正裝對照。</p>
  <div class="card">
    <div class="row" style="margin-bottom:.8rem">
      <button class="btn small ${patternFilter.ch?'ghost':''}" id="pAll">全部例句</button>
      <button class="btn small soft" id="pDrill">🎯 開始判斷練習</button>
      <button class="btn small soft" id="pTrans">📝 語譯自測</button>
    </div>
    <div id="pList"></div>
  </div>`;
  $("#pAll").onclick = () => { patternFilter = {}; renderPattern(); };
  $("#pDrill").onclick = () => startPatternDrill();
  $("#pTrans").onclick = () => startTransDrill();
  $("#pList").innerHTML = PATTERNS.map(p => {
    const inv = p.type === "倒裝句";
    const exs = p.examples.filter(ex => !patternFilter.ch || ex.ch === patternFilter.ch);
    if(!exs.length) return "";
    return `
    <details class="pattern-block" open>
      <summary>
        <span class="pattern-name">${esc(p.type)}・${esc(p.name)}</span>
        <span class="pattern-formula">${esc(p.formula)}</span>
      </summary>
      <div class="pattern-desc">${esc(p.plain)}</div>
      ${p.note ? `<div class="pattern-note">💡 ${esc(p.note)}</div>` : ""}
      <table class="ptable">
        <tr><th>${inv ? "原文（倒裝）" : "課文原文"}</th>${inv ? "<th>正裝語序（對照）</th>" : ""}<th>語譯</th><th>說明</th></tr>
        ${exs.map(ex => `
          <tr>
            <td>${esc(ex.sentence)}<div class="sub">${esc(chapterTitle(ex.ch, ex.part))}</div></td>
            ${inv ? `<td class="restored">${esc(ex.restored || "—")}</td>` : ""}
            <td>${esc(ex.translation)}</td>
            <td>${esc(ex.analysis || "")}</td>
          </tr>
          ${inv && ex.restored ? `
          <tr class="contrast-row"><td colspan="4">
            <div class="contrast">
              <div class="cline"><span class="ctag">倒裝</span><span class="seq">${seqSpans(ex.sentence)}</span></div>
              <div class="carrow">⇄</div>
              <div class="cline"><span class="ctag2">正裝</span><span class="seq">${seqSpans(ex.restored)}</span></div>
            </div>
          </td></tr>` : ""}
        `).join("")}
      </table>
    </details>`;
  }).join("");
}

let drill = null;
function startPatternDrill(){
  const bySentence = {};
  PATTERNS.forEach(p => p.examples.forEach(ex => {
    if(patternFilter.ch && ex.ch !== patternFilter.ch) return;
    if(!bySentence[ex.sentence]){
      bySentence[ex.sentence] = {types:[p.type], ex, analyses:[`【${p.type}】${ex.analysis}`]};
    } else {
      if(!bySentence[ex.sentence].types.includes(p.type)){
        bySentence[ex.sentence].types.push(p.type);
        bySentence[ex.sentence].analyses.push(`【${p.type}】${ex.analysis}`);
      }
    }
  }));
  const items = Object.values(bySentence);
  if(!items.length){ alert("此篇章沒有句式例句。"); return; }
  drill = {items: shuffle(items), i:0, score:0};
  renderDrill();
}
function renderDrill(){
  const types = [...new Set(PATTERNS.map(p => p.type))];
  if(!drill || drill.i >= drill.items.length){
    app.innerHTML = `
    <div class="card" style="text-align:center; padding:2rem">
      <h1>句式練習完成！</h1>
      <p style="font-size:1.2rem; margin:.6rem 0">得分：<b class="score-pill">${drill.score} / ${drill.items.length}</b></p>
      <div class="row" style="justify-content:center">
        <button class="btn" id="dAgain">再練一輪</button>
        <button class="btn ghost" id="dBack">返回句式頁</button>
      </div>
    </div>`;
    $("#dAgain").onclick = () => startPatternDrill();
    $("#dBack").onclick = () => { patternFilter = {}; go("pattern"); };
    return;
  }
  const item = drill.items[drill.i];
  app.innerHTML = `
  <div class="spread"><h1>🎯 句式判斷</h1><span>第 ${drill.i+1} / ${drill.items.length} 題・得分 <span class="score-pill">${drill.score}</span></span></div>
  <div class="card">
    <div class="sub">${esc(chapterTitle(item.ex.ch, item.ex.part))}</div>
    <div class="sentence" style="font-size:1.2rem; margin-bottom:.8rem">${esc(item.ex.sentence)}</div>
    <div style="font-size:.95rem; margin-bottom:.5rem">這句屬於哪種句式？</div>
    <div id="dOpts"></div>
    <div id="dFb" style="margin-top:.8rem"></div>
  </div>
  <div class="row" id="dNextRow" style="display:none; justify-content:flex-end">
    <button class="btn" id="dNext">下一題 →</button>
  </div>`;
  const box = $("#dOpts");
  let answered = false;
  types.forEach(t => {
    const b = document.createElement("button");
    b.className = "q-opt";
    b.textContent = t;
    b.onclick = () => {
      if(answered) return;
      answered = true;
      const ok = item.types.includes(t);
      if(ok) drill.score++;
      b.classList.add(ok ? "correct" : "wrong");
      box.querySelectorAll(".q-opt").forEach(o => { if(o !== b) o.classList.add("dim"); });
      const ansLabel = item.types.join("」或「");
      const analysisHtml = item.analyses.map(a => `<div class="ex-analysis">${esc(a)}</div>`).join("");
      $("#dFb").innerHTML = ok ?
        `<div style="color:var(--good);font-weight:700">✔ 判斷正確！${item.types.length > 1 ? `（此句同時兼具「${esc(item.types.join("」、「"))}」）` : ""}</div>
         ${analysisHtml}
         <div class="ex-trans"><b>語譯：</b>${esc(item.ex.translation)}</div>` :
        `<div class="hint">正確答案是「${esc(ansLabel)}」。</div>
         ${analysisHtml}
         <div class="ex-trans"><b>語譯：</b>${esc(item.ex.translation)}</div>`;
      $("#dNextRow").style.display = "flex";
    };
    box.appendChild(b);
  });
  $("#dNext").onclick = () => { drill.i++; renderDrill(); };
}

/* ---------- 語譯自測 ---------- */
let transDrill = null;
function startTransDrill(){
  let items = [];
  PATTERNS.forEach(p => p.examples.forEach(ex => {
    if(patternFilter.ch && ex.ch !== patternFilter.ch) return;
    items.push({type:p.type, ex});
  }));
  if(!items.length){ alert("此篇章沒有句式例句。"); return; }
  transDrill = {items: shuffle(items), i:0};
  renderTransDrill();
}
function renderTransDrill(){
  const st = transDrill;
  if(!st || st.i >= st.items.length){
    app.innerHTML = `
    <div class="card" style="text-align:center; padding:2rem">
      <h1>語譯自測完成！</h1>
      <div class="row" style="justify-content:center; margin-top:1rem">
        <button class="btn" id="tAgain">再測一輪</button>
        <button class="btn ghost" id="tBack">返回句式頁</button>
      </div>
    </div>`;
    $("#tAgain").onclick = () => startTransDrill();
    $("#tBack").onclick = () => { patternFilter = {}; go("pattern"); };
    return;
  }
  const item = st.items[st.i];
  app.innerHTML = `
  <div class="spread"><h1>📝 語譯自測</h1><span>第 ${st.i+1} / ${st.items.length} 題</span></div>
  <div class="card">
    <div class="sub">${esc(chapterTitle(item.ex.ch, item.ex.part))}</div>
    <div style="font-size:.95rem; margin-bottom:.4rem">請把以下文句譯為語體文（先自行心中翻譯，再揭曉核對）：</div>
    <div class="sentence" style="font-size:1.2rem; margin-bottom:.8rem">${esc(item.ex.sentence)}</div>
    <div id="tAnswer" style="display:none">
      <div class="ex-trans"><b>語譯：</b>${esc(item.ex.translation)}</div>
      <div class="ex-analysis" style="margin-top:.3rem">${esc(item.ex.analysis)}</div>
      <div class="chip cat-xuci">${esc(item.type)}</div>
    </div>
  </div>
  <div class="row" id="tBtnRow">
    <button class="btn" id="tReveal">揭曉答案</button>
  </div>`;
  $("#tReveal").onclick = () => {
    $("#tAnswer").style.display = "block";
    $("#tBtnRow").innerHTML = `<button class="btn" id="tNext">下一題 →</button>`;
    $("#tNext").onclick = () => { st.i++; renderTransDrill(); };
  };
}

/* ---------- 一字多義 ---------- */
function renderDuoyi(){
  const byTerm = {};
  WORDS.forEach(w => { (byTerm[w.term] = byTerm[w.term] || []).push(w); });
  const terms = Object.keys(byTerm)
    .filter(k => byTerm[k].length >= 2 && new Set(byTerm[k].map(x => x.meaning)).size >= 2)
    .sort((a,b) => byTerm[b].length - byTerm[a].length);
  app.innerHTML = `
  <h1>🔁 一字多義總表</h1>
  <p class="sub">同一字詞在不同篇章／語境中的不同解釋。共 ${terms.length} 組。</p>
  <div class="grid g2">
    ${terms.map(t => {
      const g = byTerm[t];
      return `<div class="card">
        <div class="spread"><b style="font-size:1.2rem">${esc(t)}</b></div>
        ${g.map(w => `
          <div class="ex-item">
            <span class="chip">${esc(chapterTitle(w.ch, w.part))}</span>
            <div class="ex-sentence" style="font-size:.95rem">${hlTerm(w.context, w.term, w.occ)}</div>
            <div class="ex-trans"><b>解：</b>${esc(w.meaning)}${w.pos ? `（${esc(w.pos)}）` : ""}</div>
          </div>`).join("")}
      </div>`;
    }).join("")}
  </div>`;
}

/* ---------- 鍵盤快捷鍵（字卡） ---------- */
document.addEventListener("keydown", e => {
  if(view !== "flash") return;
  const tag = (document.activeElement && document.activeElement.tagName) || "";
  if(["INPUT","SELECT","TEXTAREA"].includes(tag)) return;
  const w = document.querySelector("#flashWrap");
  if(e.code === "Space" || e.code === "Enter"){
    if(w){ e.preventDefault(); w.classList.toggle("flipped"); }
  }else if(e.code === "ArrowRight"){
    const b = document.querySelector("#fNext");
    if(b) b.onclick();
  }else if(e.code === "ArrowLeft"){
    const b = document.querySelector("#fPrev");
    if(b) b.onclick();
  }
});

/* ---------- 字體大小 ---------- */
const FONT_KEY = "dse_fontscale";
let fontScale = 1;
try{ fontScale = parseFloat(localStorage.getItem(FONT_KEY)) || 1; }catch(e){}
if(fontScale < .85 || fontScale > 1.4 || isNaN(fontScale)) fontScale = 1;
function applyFontScale(){ document.documentElement.style.fontSize = (fontScale*100) + "%"; }
applyFontScale();
$("#fontPlus").onclick = () => {
  fontScale = Math.min(1.4, fontScale + 0.05);
  applyFontScale();
  try{ localStorage.setItem(FONT_KEY, fontScale); }catch(e){}
};
$("#fontMinus").onclick = () => {
  fontScale = Math.max(0.85, fontScale - 0.05);
  applyFontScale();
  try{ localStorage.setItem(FONT_KEY, fontScale); }catch(e){}
};

/* ---------- 啟動 ---------- */
renderNav();
renderHome();
})();
