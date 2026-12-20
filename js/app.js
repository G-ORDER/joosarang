/* 화면 동작 — 곡 정보는 data.js에서 수정하세요 */
{
const PARTS = { S: "소프라노", A: "알토", T: "테너", B: "베이스" };
const SEASON = {
  성탄절기: { c: "#f2d27a", en: "Christmas", g: "rgba(230,190,90,.5)" },
  주현절기: { c: "#8fe0a6", en: "Epiphany", g: "rgba(70,180,120,.5)" },
  사순절기: { c: "#c3a6ff", en: "Lent", g: "rgba(120,80,220,.6)" },
  부활절기: { c: "#fff3c4", en: "Easter", g: "rgba(255,230,150,.45)" },
  성령강림절: { c: "#ff8b7a", en: "Pentecost", g: "rgba(230,60,50,.6)" },
  "성령강림 후 절기": { c: "#b9f24a", en: "Ordinary Time", g: "rgba(90,170,70,.5)" },
  대림절기: { c: "#9fb0ff", en: "Advent", g: "rgba(70,70,200,.6)" }
};
const SPECIAL = {
  "12-13": "대림절 셋째 주일", "12-20": "대림절 넷째 주일 (12/25 성탄절)", "12-27": "성탄 후 첫째 주일 · 송년주일",
  "01-03": "신년주일", "01-10": "주님의 수세주일", "02-07": "산상변모주일",
  "02-14": "사순절 첫째 주일 (2/10 재의 수요일)", "02-28": "삼일절 기념주일",
  "03-21": "종려주일 · 고난주간 시작", "03-28": "부활주일",
  "05-02": "어린이주일", "05-09": "어버이주일 · 주님 승천주일",
  "05-16": "성령강림주일", "05-23": "삼위일체주일", "06-20": "6·25 기념주일",
  "07-04": "맥추감사주일", "08-15": "광복절 기념주일", "10-31": "종교개혁주일",
  "11-21": "추수감사주일 · 그리스도 왕 주일", "11-28": "대림절 첫째 주일",
  "12-12": "성서주일", "12-19": "대림절 넷째 주일 (12/25 성탄절)", "12-26": "성탄 후 첫째 주일 · 송년주일"
};
const STARTS = [["2026-11-29", "대림절기"], ["2026-12-25", "성탄절기"], ["2027-01-06", "주현절기"], ["2027-02-10", "사순절기"], ["2027-03-28", "부활절기"],
  ["2027-05-16", "성령강림절"], ["2027-05-17", "성령강림 후 절기"], ["2027-11-28", "대림절기"], ["2027-12-25", "성탄절기"]];

const pad = n => String(n).padStart(2, "0");
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = id => document.getElementById(id);

const weeks = [];
for (let d = new Date(2026, 11, 13); d.getFullYear() <= 2027; d.setDate(d.getDate() + 7)) {
  const k = ymd(d), [start, season] = STARTS.filter(([s]) => s <= k).pop();
  const nth = Math.floor((Date.parse(k) - Date.parse(start)) / 864e5 / 7) + 1; // 절기 시작일부터 몇째 주일
  weeks.push({ k, md: `${d.getMonth() + 1}/${d.getDate()}`, year: d.getFullYear(), season, nth, special: SPECIAL[k.slice(5)] || "" });
}

const thisWeek = () => weeks.find(w => w.k >= ymd(new Date())) || weeks[0];
const fromHash = () => weeks.find(w => "w" + w.k.replaceAll("-", "") === location.hash.slice(1));
let cur = fromHash() || thisWeek();
const LINKS = { ...PARTS, choir: "합창", live: "찬양 영상" };

function go(w) { cur = w; history.replaceState(null, "", "#w" + w.k.replaceAll("-", "")); render(); scrollTo({ top: 0 }); }

function render() {
  const s = SONGS[cur.k] || {}, se = SEASON[cur.season], l = s.links || {};
  const hero = $("hero");
  hero.style.setProperty("--glow", se.g);
  hero.style.setProperty("--sc", se.c);
  $("title").innerHTML = `<span>${cur.year}. ${cur.md} 주일</span>${esc(s.title || "곡 미정")}`;
  $("meta").innerHTML = `<span class="chip">${cur.season} ${cur.nth}주</span>${esc(cur.special || se.en)}${s.composer ? "<br>" + esc(s.composer) : ""}`;
  const i = weeks.indexOf(cur);
  $("prev").disabled = i === 0; $("next").disabled = i === weeks.length - 1;
  $("prev").style.opacity = i === 0 ? .3 : 1; $("next").style.opacity = i === weeks.length - 1 ? .3 : 1;

  // 파트별 연습 링크 + 합창 + 실제 찬양 영상: 누르면 유튜브로 바로 이동
  $("parts").innerHTML = Object.entries(LINKS).map(([k, n]) => l[k]
    ? `<a class="${k}" href="${esc(l[k])}" target="_blank" rel="noopener">${n}<small>▶</small></a>`
    : `<a class="${k} off" aria-disabled="true">${n}<small>준비 중</small></a>`).join("");

  const notes = (s.notes || []).map(n => `<li>${esc(n)}</li>`).join("");
  $("notes").innerHTML = notes ? `<ul class="notes">${notes}</ul>` : `<p class="empty">등록된 주의사항이 없습니다</p>`;

  const tips = s.tips || [];
  $("tips").innerHTML = tips.length ? tips.map(t => `<figure class="tip">
      <span class="chip">${esc(PARTS[t.part] || "전체")}</span>
      ${t.img ? `<a href="${esc(t.img)}" target="_blank"><img src="${esc(t.img)}" alt="${esc(PARTS[t.part] || "전체")} 부르는 팁" loading="lazy"></a>` : ""}
      ${t.text ? `<figcaption>${esc(t.text)}</figcaption>` : ""}</figure>`).join("")
    : `<p class="empty">아직 등록된 팁 사진이 없습니다</p>`;

  const att = { ...DEFAULT_ATTEND, ...s.attend }, max = Math.max(...Object.keys(PARTS).map(k => +att[k] || 0), 1);
  $("att").innerHTML = `<div class="att">${Object.entries(PARTS).map(([k, n]) => `
    <div class="row"><span>${n}</span><div class="track"><div style="width:${(+att[k] || 0) / max * 100}%"></div></div><b>${+att[k] || 0}</b></div>`).join("")}</div>
    <div class="total"><span>예상 합계</span><b>${Object.keys(PARTS).reduce((a, k) => a + (+att[k] || 0), 0)}명</b></div>`;

  const groups = [];
  weeks.forEach(w => { const g = groups.at(-1); g?.season === w.season ? g.ws.push(w) : groups.push({ season: w.season, ws: [w] }); });
  $("mlist").innerHTML = groups.map(g => `<h3><i style="--sc:${SEASON[g.season].c}"></i>${SEASON[g.season].en}</h3>
    <p class="empty" style="margin:0 0 8px">${g.season}</p>
    <div class="wks">${g.ws.map(w => `<button data-k="${w.k}" class="${w === cur ? "on" : ""} ${SONGS[w.k] ? "has" : ""}"><b>${w.year < 2027 ? "'26 " : ""}${w.md}</b>${esc(SONGS[w.k]?.title || w.special || "곡 미정")}</button>`).join("")}</div>`).join("");
}

$("prev").onclick = () => { const i = weeks.indexOf(cur); if (i > 0) go(weeks[i - 1]); };
$("next").onclick = () => { const i = weeks.indexOf(cur); if (i < weeks.length - 1) go(weeks[i + 1]); };
$("today").onclick = () => go(thisWeek());
$("open").onclick = () => { $("menu").classList.add("open"); document.querySelector(".wks .on")?.scrollIntoView({ block: "center" }); };
$("close").onclick = () => $("menu").classList.remove("open");
$("mlist").onclick = e => { const b = e.target.closest("button"); if (b) { $("menu").classList.remove("open"); go(weeks.find(w => w.k === b.dataset.k)); } };
addEventListener("keydown", e => { if (e.key === "Escape") $("menu").classList.remove("open"); });
addEventListener("hashchange", () => { const w = fromHash(); if (w && w !== cur) { cur = w; render(); } });
addEventListener("claude:export", e => e.detail.setRows("#mlist", weeks.map(w => ({ 날짜: w.k, 절기: `${w.season} ${w.nth}주`, 주일: w.special, 곡: SONGS[w.k]?.title || "곡 미정" }))));

render();
}
