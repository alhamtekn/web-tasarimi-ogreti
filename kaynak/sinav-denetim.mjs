// Final testlerinin cevap anahtarını kodları Chrome'da çalıştırarak denetler: node kaynak/sinav-denetim.mjs
import { readFileSync, mkdtempSync } from "node:fs";
import { spawn } from "node:child_process";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
const CHROME = process.env.CHROME || "C:/Program Files/Google/Chrome/Application/chrome.exe";

// Bu fonksiyon tarayıcıda, üretilen index.html'in içinde çalışır.
function denet() {
  // [kod, deney]: null = sorunun kodu, "o" = dört şık data-i ile sarılır, "bos" = deney kendi öğesini kurar.
  // h.d doğru şık, h.o şıklar, h.kod(i) şıkkın kodu, h.tek(liste) yalnız doğru şık true ise geçer.
  const T = {
    "sinav1-1": ["o", h => h.sec(e => { const a = e.querySelector("a"); return !!a.href && a.target === "_blank"; })],
    "sinav1-2": [null, h => h.$$("tr").length === 2 && h.$("tr").cells.length === 3 && h.d === 1],
    "sinav1-3": [null, h => h.$("ol").type === "a" && h.stil(h.$("ol"), "listStyleType") === "lower-alpha" && h.d === 2],
    "sinav1-5": [null, h => h.stil(h.$("del"), "textDecorationLine") === "line-through" && h.stil(h.$("ins"), "textDecorationLine") === "underline" && h.d === 0],
    "sinav1-7": ["o", h => h.sec(e => h.stil(e.firstElementChild, "display") === "inline")],
    "sinav1-9": [null, h => { const f = h.$("form"); return f.getAttribute("action") + "?" + new URLSearchParams(new FormData(f, h.$("[type=submit]"))) === h.o[h.d]; }],
    "sinav1-10": ["o", h => h.sec(e => { const i = e.querySelectorAll("input"); i[0].click(); i[1].click(); return !i[0].checked && i[1].checked; })],
    "sinav1-12": [null, h => h.stil(h.$("p"), "color") === "rgb(255, 0, 0)" && h.d === 1],
    "sinav1-13": ["bos", h => h.tek(h.o.map((o, i) => { const s = document.createElement("style"); s.textContent = h.kod(i); document.head.append(s); const r = s.sheet.cssRules; return r.length === 1 && r[0].style.color === "red" && r[0].selectorText === "p"; }))],
    "sinav1-14": [null, h => h.tek(h.$$("h1,h2,p").map(e => h.stil(e, "color") !== "rgb(0, 0, 255)"))],
    "sinav1-16": [null, h => h.yazi() === h.o[h.d]],
    "sinav1-17": [null, h => h.$("#m").outerHTML === h.kod(h.d)],
    "sinav1-18": ["o", h => { window.selam = () => { window.n = 1; }; return h.sec(e => { window.n = 0; e.querySelector("button").click(); return window.n === 1; }); }],
    "sinav2-1": ["o", h => h.sec(e => e.querySelector("a").getAttribute("href") === "#iletisim")],
    "sinav2-2": [null, h => { const r = h.$("table").rows, k = r[2].cells; return k[0].colSpan === 2 && h.hiza(k[1], r[1].cells[2]) && h.d === 0; }],
    "sinav2-3": [null, h => String(h.$("ul").children.length) === h.o[h.d]],
    "sinav2-5": [null, h => h.$("p").innerText === "A B C" && h.d === 0],
    "sinav2-6": ["o", h => h.sec(e => { const c = e.firstElementChild; return !!c && h.stil(c, "verticalAlign") === "super"; })],
    "sinav2-10": [null, h => String(new URLSearchParams(new FormData(h.$("form")))) === h.o[h.d]],
    "sinav2-11": ["bos", h => h.tek(h.o.map((o, i) => { const e = h.$("p"); e.innerHTML = h.kod(i); e.querySelector("label").click(); return e.querySelector("input").checked; }))],
    "sinav2-12": ["bos", h => h.tek(h.o.map(o => { const e = document.createElement("input"); e.type = o.match(/"(.*)"/)[1]; e.value = "https://site"; const a = e.checkValidity(); e.value = "a@b.co"; return !a && e.checkValidity(); }))],
    "sinav2-14": [null, h => h.stil(h.$("p"), "color") === "rgb(0, 0, 255)" && h.d === 3],
    "sinav2-15": [null, h => h.stil(h.$("p"), "color") === "rgb(255, 0, 0)" && h.stil(h.$("p"), "fontWeight") === "700" && h.d === 0],
    "sinav2-17": [null, h => h.yazi() === h.o[h.d]],
    "sinav2-18": [null, h => h.yazi() === h.o[h.d]],
    "sinav2-19": [null, h => h.yazi() === h.o[h.d]],
    "sinav3-1": ["o", h => h.sec(e => { const i = e.querySelector("img"); return !!i && !!i.closest("a[href]"); })],
    "sinav3-2": [null, h => { const r = h.$("table").rows; return h.hiza(r[1].cells[0], r[0].cells[1]) && h.d === 1; }],
    "sinav3-3": [null, h => h.yazi().replace(/\s+/g, "") === "AC" && h.d === 3],
    "sinav3-10": [null, h => h.tek(h.$$("button").map(b => b.type === "submit"))],
    "sinav3-11": [null, h => { const e = h.$("[type=number]"); return h.tek(h.o.map(o => { e.value = o; return e.checkValidity(); })); }],
    "sinav3-13": [null, h => h.stil(h.$("h1"), "color") === "rgb(255, 0, 0)" && h.stil(h.$("p"), "color") === "rgb(0, 128, 0)" && h.d === 3],
    "sinav3-14": [null, h => h.stil(h.$("div"), "color") === "rgb(0, 0, 255)" && h.stil(h.$("span"), "color") === "rgb(255, 0, 0)" && h.$("div").innerText.trim() === "Merhaba Ali" && h.d === 1],
    "sinav3-15": ["bos", h => h.tek(h.o.map((o, i) => { const e = h.$("p"); e.style.color = h.kod(i); return h.stil(e, "color") === "rgb(0, 0, 255)"; }))],
    "sinav3-16": [null, h => h.stil(h.$("p"), "color") === "rgb(0, 0, 0)" && h.stil(h.$("p"), "fontSize") === "16px" && h.d === 3],
    "sinav3-17": [null, h => h.$("#lamba").innerText === h.o[h.d]],
    "sinav3-18": [null, h => h.yazi() === h.o[h.d]],
    "sinav3-19": [null, h => h.$("#sonuc").innerText === h.o[h.d]],
  };
  const sok = s => s.replace(/\[\[|\]\]/g, "");
  const ek = (h, d, o) => Object.assign(h, {
    d, o, kod: i => o[i].replace(/\[\[|\]\]/g, ""),
    tek: l => l.every((x, i) => x === (i === d)),
    sec: f => h.tek(h.$$("[data-i]").map(f)),
    yazi: () => document.body.innerText.trim(),
    hiza: (a, b) => Math.abs(a.getBoundingClientRect().left - b.getBoundingClientRect().left) < 1,
  });
  const Q = KONULAR.filter(k => k.sinav).flatMap(k => k.sorular), hata = [];
  for (const s of Q) {
    const y = m => hata.push(s.id + ": " + m);
    if (s.o.length !== 4 || s.n.length !== 4 || new Set(s.o).size !== 4) y("şık ya da gerekçe sayısı");
    if (!(s.d >= 0 && s.d < 4) || !s.kn || !s.t || !s.a || !s.s) y("eksik alan");
    if (!KONULAR.some(k => k.id === s.l)) y("konu bağlantısı " + s.l);
    if (s.c === true && !s.k) y("kod yok");
    for (const m of [s.s, s.t, s.a, ...s.o, ...s.n]) {
      const g = new DOMParser().parseFromString(zengin(m), "text/html").body.textContent;
      if (/\[\[|\]\]/.test(g)) y("işlenmemiş ayraç: " + m);
    }
  }
  (async () => {
    let n = 0;
    const adlar = Object.keys(T);
    const bir = async id => {
      const s = Q.find(x => x.id === id);
      if (!s) { hata.push(id + ": soru yok"); return; }
      const [tur, f] = T[id];
      const kod = tur === "o" ? s.o.map((o, i) => `<div data-i="${i}">${sok(o)}</div>`).join("") : tur === "bos" ? "<p></p>" : s.c === true ? s.k : s.c;
      const metin = `h => (${f})((${ek})(h, ${s.d}, ${JSON.stringify(s.o)}))`;
      const r = await denetle(kod, [["", { toString: () => metin }]]);
      if (r && r[0] === true) n++; else hata.push(id + (r ? ": cevap anahtarı deneyle uyuşmuyor" : ": zaman aşımı, denetlenemedi"));
    };
    for (let i = 0; i < adlar.length; i += 6) await Promise.all(adlar.slice(i, i + 6).map(bir));
    const ozet = `soru ${Q.length}, çalıştırılarak doğrulanan ${n}/${adlar.length}, hata ${hata.length}`;
    fetch("/rapor", { method: "POST", body: JSON.stringify({ ozet, hata }) });
  })();
}

const kod = denet.toString().replace(/<\/script/gi, "<\\/script");
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8").replace(/<link[^>]+(googleapis|gstatic)[^>]*>/g, "");
const son = html.lastIndexOf("</body>"); // ilk </body> soru metinlerinin içinde geçiyor
const sayfa = html.slice(0, son) + `<script>(${kod})()</script>` + html.slice(son);

// Çerçeveler ayrı süreçte yüklendiği için sanal zaman yerine gerçek zamanda çalışır; sayfa raporu buraya yollar.
let tarayici;
const bitir = (metin, kodu) => { console.log(metin); process.exitCode = kodu; clearTimeout(sure); tarayici.kill(); sunucu.close(); sunucu.closeAllConnections(); };
const sunucu = createServer((istek, yanit) => {
  if (istek.method !== "POST") { yanit.setHeader("Content-Type", "text/html; charset=utf-8"); yanit.end(istek.url === "/" ? sayfa : ""); return; }
  let g = ""; istek.setEncoding("utf8"); istek.on("data", x => { g += x; }); istek.on("end", () => { yanit.end(); const r = JSON.parse(g); bitir([r.ozet, ...r.hata].join("\n"), r.hata.length ? 1 : 0); });
});
const sure = setTimeout(() => bitir("Rapor gelmedi", 1), 55000);
sunucu.listen(0, "127.0.0.1", () => {
  tarayici = spawn(CHROME, ["--headless=new", "--disable-gpu", "--no-first-run", "--user-data-dir=" + mkdtempSync(join(tmpdir(), "sinav-")), `http://127.0.0.1:${sunucu.address().port}/`], { stdio: "ignore" });
});
