const $ = s => document.querySelector(s);
const el = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstElementChild; };
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches || navigator.connection?.saveData;
const shot = w => `<button class="shot" type="button" data-id="${w.id}" aria-label="${w.name} を再生（${w.len}）"><img src="img/${w.id}.jpg" alt="" ${w.layout === "lead" ? "" : 'loading="lazy"'}><span class="play">${w.len}</span></button>`;
const role = w => `${w.notice ? `<p class="w-notice"><b>${w.notice}</b>${w.noticeText}</p>` : ""}${w.stat ? `<p class="w-stat">${w.stat}</p>` : ""}${w.made ? `<p class="w-tool">${w.made}</p>` : ""}<p class="w-role">${w.role}${w.tool ? `<wbr><span class="nb">（${w.tool}）</span>` : ""}</p>${w.date ? `<p class="w-date">${w.date}</p>` : ""}`;
const sound = w => w.insta ? `<a href="${w.insta}" target="_blank" rel="noopener">Instagramで音ありを見る</a>` : w.tiktok ? `<a href="${w.tiktok}" target="_blank" rel="noopener">TikTokで見る</a>` : "";
const ig = w => w.insta ? `<p><a href="${w.insta}" target="_blank" rel="noopener">${w.silent ? "Instagramで音ありを見る" : "Instagramで見る"}</a></p>` : "";

// Claude上では動画の部分読み込みができずスマホで再生できないことがあるため、丸ごと取得してから再生する（ほかの公開先では直接再生）
const onClaude = /claude/.test(location.hostname);
const got = {};
const load = (url, tick) => got[url] ||= (async () => {
  const r = await fetch(url); if (!r.ok) throw new Error(r.status);
  const total = +r.headers.get("content-length") || 0, rd = r.body.getReader(), parts = []; let n = 0;
  for (;;) { const { done, value } = await rd.read(); if (done) break; parts.push(value); n += value.length; tick?.(n, total); }
  return URL.createObjectURL(new Blob(parts, { type: "video/mp4" }));
})().catch(e => { delete got[url]; throw e; });

for (const w of WORKS) {
  if (w.layout === "lead") $("#lead").append(el(`<article class="lead">${shot(w)}<div class="lead-txt"><div><p class="screen">${w.head}</p><h3 class="w-name">${w.name}</h3>${role(w)}</div><div><p>${w.desc}</p><ul>${w.note.map(n => `<li>${n}</li>`).join("")}</ul></div></div></article>`));
  if (w.layout === "wide") $("#wide").append(el(`<article class="wide">${shot(w)}<div><h3 class="w-name">${w.name}</h3>${role(w)}<p>${w.desc}</p>${ig(w)}</div></article>`));
  if (w.layout === "tall") $("#tall").append(el(`<article class="tall">${shot(w)}<h4 class="w-name">${w.name}</h4>${role(w)}${w.desc ? `<p class="t-desc">${w.desc}</p>` : ""}</article>`));
}

$("#total").textContent = MADE.reduce((a, m) => a + m.n, 0);
$("#band").innerHTML = MADE.map((m, i) => `<i class="c${i}" style="--n:${m.n}"></i>`).join("");
$("#list").innerHTML = MADE.map((m, i) => `<div><span class="key c${i}"></span><dt>${m.name}</dt><dd class="d">${m.desc}</dd><dd class="num">${m.n}本</dd></div>`).join("");

// 先頭のCMだけ、画面に入ったら無音で流す
const lead = $(".lead .shot");
if (lead && !calm) {
  const v = Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, preload: "none", poster: `img/${lead.dataset.id}.jpg` });
  const src = WORKS.find(w => w.id === lead.dataset.id).loop || `media/${lead.dataset.id}.mp4`;
  if (onClaude) load(src).then(u => { v.src = u; if (seen && !dlg.open) v.play().catch(() => {}); }).catch(() => {}); else v.src = src;
  let seen = false;
  v.setAttribute("aria-hidden", "true"); v.tabIndex = -1;
  lead.querySelector("img").replaceWith(v);
  new IntersectionObserver(([e]) => (seen = e.isIntersecting) && !dlg.open ? v.play().catch(() => {}) : v.pause(), { threshold: .4 }).observe(lead);
}

const dlg = $("#player"), pv = dlg.querySelector("video");
document.addEventListener("click", e => {
  const b = e.target.closest(".shot"); if (!b) return;
  const w = WORKS.find(x => x.id === b.dataset.id);
  $(".lead video")?.pause();
  pv.poster = `img/${w.id}.jpg`;
  const file = `media/${w.id}.mp4`; pv.dataset.id = w.id;
  $("#p-name").textContent = `${w.notice ? `【${w.notice}】` : ""}${w.name}　${w.role}`;
  $("#p-note").innerHTML = w.silent ? `音声は入っていません。${sound(w)}` : "";
  dlg.showModal();
  const say = $("#p-load"); say.textContent = "";
  if (!onClaude) { pv.src = file; pv.play().catch(() => {}); return; }
  const mine = () => dlg.open && pv.dataset.id === w.id;
  say.textContent = "動画を読み込んでいます…";
  load(file, (n, t) => { if (mine()) say.textContent = `動画を読み込んでいます… ${t ? Math.min(99, Math.round(n / t * 100)) + "%" : (n / 1e6).toFixed(1) + "MB"}`; })
    .then(u => { if (!mine()) return; say.textContent = ""; pv.src = u; pv.play().catch(() => {}); })
    .catch(() => { if (mine()) say.textContent = "読み込めませんでした。閉じて、もう一度お試しください。"; });
});
dlg.querySelector(".close").onclick = () => dlg.close();
dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => { pv.pause(); pv.removeAttribute("src"); pv.load(); if (!calm) $(".lead video")?.play().catch(() => {}); });

const bar = () => $("#bar").classList.toggle("on", scrollY > $(".hero").offsetHeight * .88);
addEventListener("scroll", bar, { passive: true }); addEventListener("resize", bar); bar();

// メールアプリが開かない環境でも連絡できるように、押したら別の方法も出す
$("#mail-btn").addEventListener("click", () => { $("#mail-help").hidden = false; });
$("#mail-copy").addEventListener("click", async e => {
  const b = e.currentTarget, addr = "06rem90@gmail.com";
  try { await navigator.clipboard.writeText(addr); }
  catch { const t = document.createElement("textarea"); t.value = addr; document.body.append(t); t.select(); document.execCommand("copy"); t.remove(); }
  b.textContent = "コピーしました"; setTimeout(() => b.textContent = "アドレスをコピー", 2500);
});
