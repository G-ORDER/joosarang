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
  "12-13": "대림절 셋째 주일", "12-20": "대림절 넷째 주일 (12/25 성탄절)", "12-25": "성탄절", "12-27": "성탄 후 첫째 주일 · 송년주일",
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

// 주일 + data.js에 곡이 있는 주일 아닌 날(성탄절 등)
const days = new Set(Object.keys(SONGS));
for (let d = new Date(2026, 11, 13); d.getFullYear() <= 2027; d.setDate(d.getDate() + 7)) days.add(ymd(d));
const weeks = [...days].filter(k => k >= "2026-12-13" && k <= "2027-12-31").sort().map(k => {
  const d = new Date(k + "T00:00"), [start, season] = STARTS.filter(([s]) => s <= k).pop();
  const nth = Math.floor((Date.parse(k) - Date.parse(start)) / 864e5 / 7) + 1; // 절기 시작일부터 몇째 주
  const dow = "일월화수목금토"[d.getDay()];
  return { k, md: `${d.getMonth() + 1}/${d.getDate()}`, day: dow === "일" ? "주일" : dow + "요일", year: d.getFullYear(), season, nth, special: SPECIAL[k.slice(5)] || "" };
});
// 한 날짜에 곡이 여러 개면 data.js에 배열로 적기
const songsOf = k => [].concat(SONGS[k] || []);

const thisWeek = () => weeks.find(w => w.k >= ymd(new Date())) || weeks[0];
const fromHash = () => weeks.find(w => "w" + w.k.replaceAll("-", "") === location.hash.slice(1));
let cur = fromHash(); if (!cur || cur.k < thisWeek().k) cur = thisWeek(); // 지난 주 링크로 열면 다가올 주로
const LINKS = { ...PARTS, choir: "합창", live: "찬양 영상" };

function go(w) { cur = w; history.replaceState(null, "", "#w" + w.k.replaceAll("-", "")); render(); scrollTo({ top: 0 }); }

function render() {
  const list = songsOf(cur.k), s = list[0] || {}, se = SEASON[cur.season], multi = list.length > 1;
  const hero = $("hero");
  const xmas = cur.k.endsWith("12-25"); // 성탄절만 크리스마스 테마
  document.body.classList.toggle("xmas", xmas);
  document.querySelector(".kick").textContent = xmas ? "Merry Christmas · 주사랑찬양대" : "드림의교회 주사랑찬양대";
  hero.style.setProperty("--glow", se.g);
  hero.style.setProperty("--sc", se.c);
  $("title").innerHTML = `<span>${cur.year}. ${cur.md} ${cur.day}</span>${list.length ? list.map(x => esc(x.title)).join("<br>") : "곡 미정"}`;
  $("meta").innerHTML = `<span class="chip">${cur.season} ${cur.nth}주</span>${esc(cur.special || se.en)}${list.filter(x => x.composer).map(x => "<br>" + esc(x.composer)).join("")}`;
  const i = weeks.indexOf(cur);
  $("prev").disabled = i === 0; $("next").disabled = i === weeks.length - 1;
  $("prev").style.opacity = i === 0 ? .3 : 1; $("next").style.opacity = i === weeks.length - 1 ? .3 : 1;

  // 파트별 연습 링크 + 합창 + 실제 찬양 영상: 누르면 유튜브로 바로 이동
  $("parts").classList.toggle("multi", multi);
  $("parts").innerHTML = (list.length ? list : [{}]).map(x => (multi ? `<p class="sg">${esc(x.title)}</p>` : "") +
    Object.entries(LINKS).map(([k, n]) => x.links?.[k]
      ? `<a class="${k}" href="${esc(x.links[k])}" target="_blank" rel="noopener">${n}<small>▶</small></a>`
      : `<a class="${k} off" aria-disabled="true">${n}<small>준비 중</small></a>`).join("")).join("");

  const notes = [...list.flatMap(x => x.notes || []), ...NOTICE].map(n => `<li>${esc(n)}</li>`).join("");
  $("notes").innerHTML = notes ? `<ul class="notes">${notes}</ul>` : `<p class="empty">등록된 주의사항이 없습니다</p>`;

  const prayers = list.flatMap(x => x.prayers || []).map(n => `<li>${esc(n)}</li>`).join("");
  $("prayers").innerHTML = prayers ? `<ul class="notes pray">${prayers}</ul>` : `<p class="empty">등록된 기도제목이 없습니다</p>`;

  // 파트별 전체 인원 칸 중 참석 인원만큼 색칠
  const att = { ...MEMBERS, ...s.attend }, ks = Object.keys(PARTS), sum = o => ks.reduce((t, k) => t + (+o[k] || 0), 0);
  $("att").innerHTML = `<div class="att" style="--n:${Math.max(...ks.map(k => Math.max(+MEMBERS[k] || 0, +att[k] || 0)))}">${Object.entries(PARTS).map(([k, n]) => {
    const m = +MEMBERS[k] || 0, a = +att[k] || 0;
    return `<div class="row"><span>${n}</span><div class="track">${Array.from({ length: Math.max(m, a) }, (_, j) => `<i class="${j < a ? "on" : ""}"></i>`).join("")}</div><b>${a}<small>/${m}</small></b></div>`;
  }).join("")}</div>
    <div class="total"><span>예상 참석</span><b>${sum(att)}<small> / ${sum(MEMBERS)}명</small></b></div>`;

  // 1년 전체: 날짜 · 절기 · 곡 · 연습 링크
  $("mlist").innerHTML = `<h3>1년 찬양 목록</h3>` + weeks.map(w => {
    const wsl = songsOf(w.k), many = wsl.length > 1;
    const chips = wsl.flatMap(x => Object.entries(LINKS).filter(([k]) => x.links?.[k]).map(([k, n]) => `<a class="${k}" href="${esc(x.links[k])}" target="_blank" rel="noopener">${many ? esc(x.title) + " " : ""}${n}</a>`)).join("");
    const q = [w.k, w.k.replaceAll("-", ""), w.md, `${+w.k.slice(5, 7)}월${+w.k.slice(8)}일`, w.day, w.season, w.special, ...wsl.map(x => x.title)].map(f => f.replace(/\s/g, "")).join("|").toLowerCase(); // 항목끼리 안 붙게 | 로 구분
    return `<div class="yr ${w === cur ? "on" : ""}" data-q="${esc(q)}">
      <button data-k="${w.k}"><b>${w.year < 2027 ? "'26 " : ""}${w.md}${w.day === "주일" ? "" : `<small> (${w.day[0]})</small>`}</b>
        <span class="se"><i style="--sc:${SEASON[w.season].c}"></i>${w.special || `${w.season} ${w.nth}주`}</span>
        <span class="ti">${wsl.length ? wsl.map(x => esc(x.title)).join(" · ") : "곡 미정"}</span></button>
      ${chips ? `<div class="lk">${chips}</div>` : ""}</div>`;
  }).join("");
  filter();
}

// 전체 목록 검색: 제목 · 날짜 · 절기 (띄어쓰기 무시)
function filter() {
  const q = $("q").value.replace(/\s/g, "").toLowerCase();
  let n = 0;
  document.querySelectorAll(".yr").forEach(r => { r.hidden = !!q && !r.dataset.q.includes(q); n += !r.hidden; });
  $("none").hidden = n > 0;
}
$("q").oninput = () => { filter(); $("menu").scrollTop = 0; };

$("prev").onclick = () => { const i = weeks.indexOf(cur); if (i > 0) go(weeks[i - 1]); };
$("next").onclick = () => { const i = weeks.indexOf(cur); if (i < weeks.length - 1) go(weeks[i + 1]); };
$("today").onclick = () => go(thisWeek());
$("open").onclick = () => { $("menu").classList.add("open"); document.querySelector(".yr.on")?.scrollIntoView({ block: "center" }); };
$("close").onclick = () => $("menu").classList.remove("open");
$("mlist").onclick = e => { const b = e.target.closest("button"); if (b) { $("menu").classList.remove("open"); go(weeks.find(w => w.k === b.dataset.k)); } };
addEventListener("keydown", e => { if (e.key === "Escape") $("menu").classList.remove("open"); });
addEventListener("hashchange", () => { const w = fromHash(); if (w && w !== cur) { cur = w; render(); } });
addEventListener("claude:export", e => e.detail.setRows("#mlist", weeks.map(w => ({ 날짜: w.k, 절기: `${w.season} ${w.nth}주`, 주일: w.special, 곡: songsOf(w.k).map(x => x.title).join(" · ") || "곡 미정" }))));

render();
}
