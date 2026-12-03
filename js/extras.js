
/* ===== v7 patch ===== */
const PH = {"R": "assets/img/336fcb7db3.jpg", "G": "assets/img/dc43631110.jpg", "K": "assets/img/ad2d94207a.jpg", "C": "assets/img/d7fb46186b.jpg"}, PH_GROUP = "assets/img/3e9fcc6077.jpg";
const PHKEY = { regina: "R", fotoKontakRegina: "R", gretchen: "G", karen: "K", cady: "C" };
Object.assign(IDPHOTO, PH);
["R", "G", "K"].forEach(k => { MG_CHARS[k].av = () => PH[k]; });
/* Chat/phone: tanpa frame HP, jadi jendela chat biasa */
phoneHTML = function (inner, cls) { return `<div class="chat-win ${cls || ""}">${inner}</div>`; };
/* Foto di strip Plastics */
const _ps = plasticStripHTML;
plasticStripHTML = function () { let h = _ps(); PLASTICS.forEach(p => { const o = IMAGES[DATA_KARAKTER[p.k].slot]; if (PH[p.k] && o) h = h.split(o).join(PH[p.k]); }); return h; };
/* Polaroid grup di home + polaroid karakter di hasil */
const _home = renderHomeScreen;
renderHomeScreen = function (el) { _home(el); const hc = el.querySelector(".hero-collage"); if (hc) hc.insertAdjacentHTML("afterend", `<figure class="pola wide"><img src="${PH_GROUP}" alt="The Plastics"><figcaption>the Plastics 💗 you can't sit with us</figcaption></figure>`); };
function addPola(el) { let I = null; try { I = resInfo(); } catch (e) {} if (!I || !PH[I.k]) return; el.insertAdjacentHTML("afterbegin", `<figure class="pola"><img src="${PH[I.k]}" alt="${IDN[I.k]}"><figcaption>${IDN[I.k]} ♥</figcaption></figure>`); }
["renderResult1Screen", "renderResult2Screen", "renderResult3Screen"].forEach(n => { const f = window[n]; window[n] = function (el) { f(el); addPola(el); }; });
const hb = (i, n) => `<div class="hb" aria-hidden="true"><i style="width:${Math.round(i / n * 100)}%"></i><span>💖</span></div>`;
const TIPS = ["be honest, no one's watching 👀", "no wrong answers (there are, but still)", "trust your first instinct, babe", "regina is reading over your shoulder"];
const _q1 = renderQuiz1Screen;
renderQuiz1Screen = function (el) { _q1(el); const q = APP_STATE.q1Urutan[APP_STATE.q1Index], k = q && PHKEY[q.avatarSlot], im = el.querySelector(".ym-avatar img"); if (k && im) { im.src = PH[k]; im.classList.add("phot"); } const b = el.querySelector(".ym-chat-box"); if (b) b.insertAdjacentHTML("beforebegin", hb(APP_STATE.q1Index, APP_STATE.q1Urutan.length)); };
const _q3 = renderQuiz3Screen;
renderQuiz3Screen = function (el) { _q3(el); const c = el.querySelector(".mag-quiz-card"); if (c) { c.insertAdjacentHTML("afterbegin", hb(APP_STATE.q3Index, DATA_KUIS_3.length)); c.insertAdjacentHTML("beforeend", `<p class="mag-tip">${TIPS[APP_STATE.q3Index % TIPS.length]}</p>`); } };
/* Kuis Queen Bee: chat Regina yang muncul satu-satu */
const YC_REACT = ["Noted. 📝", "Hm. Interesting.", "ok.", "Cute. Not, but cute.", "I'll remember that.", "Is that your final answer?", "lol. no. ...okay yes"];
renderQuiz2Screen = function (el) {
  const N = DATA_KUIS_2.length; let busy = false;
  el.innerHTML = `<div class="yc"><div class="yc-bar"><span class="yc-av"><img src="${PH.R}" alt="Regina"></span><div><b>Regina_xoxo</b><small id="yc-st">online</small></div><span class="yc-n" id="yc-n"></span></div><div class="yc-feed" id="yc-feed" aria-live="polite"></div><div class="yc-opts" id="yc-opts"></div></div><p class="yc-hint">Pick your reply to Regina. Answer honestly, she can tell. 💅</p>`;
  const feed = el.querySelector("#yc-feed"), opts = el.querySelector("#yc-opts"), st = el.querySelector("#yc-st"), nEl = el.querySelector("#yc-n");
  const sleep = ms => new Promise(r => setTimeout(r, isReducedMotion() ? 40 : ms));
  const down = () => { feed.scrollTop = feed.scrollHeight; };
  const row = (who, html) => { const d = document.createElement("div"); d.className = "yc-row" + (who === "me" ? " me" : ""); d.innerHTML = (who === "me" ? "" : `<span class="yc-av"><img src="${PH.R}" alt=""></span>`) + `<div class="yc-b">${html}</div>`; feed.appendChild(d); down(); return d; };
  const say = async (t, ms) => { st.textContent = "typing…"; const r = row("her", `<span class="typing-dots"><span></span><span></span><span></span></span>`); await sleep(ms || 900); r.querySelector(".yc-b").innerHTML = emoHTML(escapeHTML(t)); st.textContent = "online"; try { SoundFX.chatPing(); } catch (e) {} down(); };
  const choose = async o => {
    if (busy) return; busy = true; try { SoundFX.phoneBeep(); } catch (e) {}
    opts.innerHTML = ""; row("me", emoHTML(escapeHTML(o.teks))); APP_STATE.q2Total += o.poin; await sleep(500);
    if (Math.random() < 0.6) await say(YC_REACT[Math.floor(Math.random() * YC_REACT.length)], 700);
    if (APP_STATE.q2Index + 1 < N) { APP_STATE.q2Index += 1; busy = false; ask(); return; }
    await say("Hold on. Calculating how Queen Bee you are… 👑", 1100);
    const hasil = HASIL_KUIS_2.find(h => APP_STATE.q2Total >= h.min && APP_STATE.q2Total <= h.max) || HASIL_KUIS_2[0];
    APP_STATE.hasilTerakhir = { jenis: "Kuis 2: Seberapa Queen Bee", data: { skor: APP_STATE.q2Total, hasil } };
    navigateWithDiary("result2", "Last_Text_Regina.exe", "👑", () => { spawnConfettiBurst(55, 8000); spawnFlyingBurnBookPages(); });
  };
  const ask = async () => {
    const i = APP_STATE.q2Index, q = DATA_KUIS_2[i]; nEl.textContent = `${i + 1}/${N}`; opts.innerHTML = "";
    if (i === 0 && !feed.children.length) await say("Cady. We need to talk.", 700);
    await say(q.teks, 900 + Math.min(900, q.teks.length * 12));
    q.opsi.forEach((o, idx) => { const b = document.createElement("button"); b.type = "button"; b.className = "yc-opt"; b.style.animationDelay = idx * 90 + "ms"; b.innerHTML = emoHTML(escapeHTML(o.teks)); b.onclick = () => choose(o); opts.appendChild(b); });
    down();
  };
  ask();
};
/* Reaksi di wall Burn Book (online lewat Supabase, lokal lewat localStorage) */
const RX = ["💋", "💅", "🎀", "💖", "👑", "🦄", "🍒", "✨"];
const rxGet = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || "") || d; } catch (e) { return d; } };
const rxSet = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };
function rxKey(card) { const b = card.querySelector("[data-report]"); if (b) return "p" + b.dataset.report; let h = 0; for (const c of card.textContent.trim().slice(0, 200)) h = (h * 31 + c.charCodeAt(0)) | 0; return "l" + h; }
function rxPaint(bar, counts, mine) { bar.innerHTML = RX.map(e => `<button type="button" class="rx-b ${mine.includes(e) ? "on" : ""}" data-e="${e}" aria-pressed="${mine.includes(e)}" aria-label="React ${e}"><span>${e}</span><i>${counts[e] || ""}</i></button>`).join(""); try { emojify(bar); } catch (e) {} }
async function rxEnhance(wall) {
  const cards = [...wall.querySelectorAll(".bb-card")].filter(c => !c.querySelector(".rx-bar")); if (!cards.length) return;
  const online = BB_ONLINE(); let remote = {};
  const ids = cards.map(c => rxKey(c)).filter(k => k[0] === "p").map(k => k.slice(1));
  if (online && ids.length) { try { (await bbFetch(`burnbook_pages?select=id,reaksi&id=in.(${ids.join(",")})`)).forEach(r => { remote["p" + r.id] = r.reaksi || {}; }); } catch (e) {} }
  const local = rxGet("bbRxLocal", {}), mineAll = rxGet("bbRxMine", {});
  cards.forEach(card => {
    const key = rxKey(card), bar = document.createElement("div"); bar.className = "rx-bar";
    let counts = key[0] === "p" ? (remote[key] || {}) : (local[key] || {});
    const mine = () => mineAll[key] || [];
    rxPaint(bar, counts, mine()); card.appendChild(bar);
    bar.onclick = async ev => {
      const b = ev.target.closest(".rx-b"); if (!b) return; const e = b.dataset.e, has = mine().includes(e), d = has ? -1 : 1;
      counts[e] = Math.max(0, (counts[e] || 0) + d); mineAll[key] = has ? mine().filter(x => x !== e) : [...mine(), e]; rxSet("bbRxMine", mineAll);
      if (key[0] === "p" && online) { try { await bbFetch("rpc/reaksi_halaman", { method: "POST", body: JSON.stringify({ p_id: Number(key.slice(1)), p_emoji: e, p_delta: d }) }); } catch (x) { counts[e] = Math.max(0, counts[e] - d); mineAll[key] = has ? [...mine(), e] : mine().filter(y => y !== e); rxSet("bbRxMine", mineAll); } }
      else { local[key] = counts; rxSet("bbRxLocal", local); }
      rxPaint(bar, counts, mine());
      if (d > 0 && !isReducedMotion()) { const r = b.getBoundingClientRect(), f = document.createElement("span"); f.className = "rx-float"; f.textContent = e; f.style.left = r.left + r.width / 2 - 12 + "px"; f.style.top = r.top + "px"; document.body.appendChild(f); setTimeout(() => f.remove(), 950); }
      try { SoundFX.clickGloss(); } catch (x) {}
    };
  });
}
const _bb = renderBurnBookScreen;
renderBurnBookScreen = function (el) { _bb(el); const w = el.querySelector("#bb-wall"); if (w) { new MutationObserver(() => rxEnhance(w)).observe(w, { childList: true }); rxEnhance(w); } };

