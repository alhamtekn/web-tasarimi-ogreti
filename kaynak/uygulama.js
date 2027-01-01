"use strict";
/* ---------- yardımcılar ---------- */
const $ = (s, k = document) => k.querySelector(s);
const kacis = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const zengin = s => s.replace(/\[\[([\s\S]*?)\]\]/g, (_, k) => "<code>" + kacis(k) + "</code>");
const karistir = d => { d = d.slice(); for (let i = d.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [d[i], d[j]] = [d[j], d[i]]; } return d; };
const oge = (etiket, sinif, ic) => { const e = document.createElement(etiket); if (sinif) e.className = sinif; if (ic !== undefined) e.innerHTML = ic; return e; };
const HUE = { sinav1: 20, sinav2: 265, sinav3: 150, http: 175, html: 40, form: 355, css: 250, js: 85, jsdil: 125, tasarim: 320, final40: 20, cikmis303: 200, cikmis304: 280 };
const DERS = KONULAR.filter(k => !k.tek);
KONULAR.forEach(k => k.sorular.forEach((s, i) => { s.id = k.id + "-" + (i + 1); s.konu = k; }));

/* ---------- kayıt ---------- */
const ANAHTAR = "web-tasarimi-ogreti-1";
let kayit = { test: {}, gorev: {}, kod: {}, deneme: null };
try { const k = JSON.parse(localStorage.getItem(ANAHTAR)); if (k && k.test && k.gorev && k.kod) kayit = k; } catch (e) {}
const sakla = () => { try { localStorage.setItem(ANAHTAR, JSON.stringify(kayit)); } catch (e) {} };

/* ---------- çerçeve içinde çalışan kod ---------- */
function cerceveKodu(kimlik, testler) {
  const bildir = (tur, veri) => parent.postMessage({ ogreti: kimlik, tur: tur, veri: veri }, "*");
  const yazi = x => { try { return typeof x === "object" && x !== null ? JSON.stringify(x) : String(x); } catch (e) { return String(x); } };
  window.addEventListener("error", e => bildir("hata", e.message + (e.lineno ? " (satır " + e.lineno + ")" : "")));
  window.alert = m => bildir("bilgi", "alert: " + yazi(m));
  const eski = console.log;
  console.log = function () { bildir("bilgi", Array.from(arguments).map(yazi).join(" ")); eski.apply(console, arguments); };
  let son = null;
  window.addEventListener("click", e => {
    const a = e.target.closest ? e.target.closest("a[href], area[href]") : null;
    if (!a || e.defaultPrevented) return;
    e.preventDefault();
    const h = a.getAttribute("href");
    if (h.charAt(0) === "#") { const y = h.length > 1 ? document.getElementById(h.slice(1)) : null; if (y) y.scrollIntoView(); else if (h.length > 1) bildir("hata", "id=\"" + h.slice(1) + "\" olan öğe yok."); }
    else bildir("bilgi", "Bağlantı: " + h + (a.target === "_blank" ? " (yeni sekme)" : ""));
  });
  window.addEventListener("submit", e => {
    const f = e.target, d = e.submitter, veri = [];
    son = { durduruldu: e.defaultPrevented };
    if (e.defaultPrevented) { bildir("bilgi", "Gönderim preventDefault() ile durduruldu."); return; }
    e.preventDefault();
    new FormData(f, d).forEach((v, k) => veri.push(k + "=" + (v instanceof File ? "[dosya: " + (v.name || "seçilmedi") + "]" : v)));
    const al = (n, y) => (d && d.getAttribute("form" + n)) || f.getAttribute(n) || y;
    bildir("bilgi", al("method", "get").toUpperCase() + " " + al("action", "(aynı sayfa)") + "\nGiden veri: " + (veri.length ? veri.join(" & ") : "yok (name niteliği var mı?)"));
  });
  if (!testler) return;
  const h = {
    S: testler.kaynak,
    $: s => document.querySelector(s),
    $$: s => Array.from(document.querySelectorAll(s)),
    stil: (e, p) => getComputedStyle(e)[p],
    yaz: (s, v) => { const e = document.querySelector(s); e.value = v; e.dispatchEvent(new Event("input", { bubbles: true })); e.dispatchEvent(new Event("change", { bubbles: true })); },
    gonder: s => { son = null; document.querySelector(s).requestSubmit(); return son; },
    bekle: ms => new Promise(r => setTimeout(r, ms))
  };
  window.addEventListener("load", () => setTimeout(async () => {
    /* Çerçeve boyut almadan ölçüm yapılırsa bütün kutular 0 çıkar. */
    for (let i = 0; i < 60 && !(innerWidth > 0 && document.documentElement.getBoundingClientRect().width > 0); i++) await h.bekle(50);
    const sonuc = [];
    for (const t of testler.t) { let r = false; try { r = (await (0, eval)("(" + t + ")")(h)) === true; } catch (e) {} sonuc.push(r); }
    bildir("sonuc", sonuc);
  }, 60));
}
const CERCEVE = cerceveKodu.toString().replace(/\s*\n\s*/g, " ");
let sayac = 0;
const dinleyen = new Map();
window.addEventListener("message", e => { const d = e.data; if (!d || !d.ogreti) return; const x = dinleyen.get(d.ogreti); if (x && x.pencere() === e.source) x.al(d.tur, d.veri); });

function belge(kimlik, kaynak, testler) {
  const t = testler ? JSON.stringify({ kaynak, t: testler.map(x => x[1].toString()) }).replace(/</g, "\\u003c") : "null";
  return "<script>(" + CERCEVE + ")(" + JSON.stringify(kimlik) + "," + t + ");document.currentScript.remove();<\/script>" + kaynak;
}
function cerceve(baslik) {
  const f = document.createElement("iframe");
  f.setAttribute("sandbox", "allow-scripts allow-forms");
  f.title = baslik;
  return f;
}
function denetle(kaynak, testler) {
  return new Promise(bitti => {
    const kimlik = "t" + (++sayac), f = cerceve("Denetim");
    f.style.cssText = "position:fixed;left:-2000px;top:0;width:800px;height:600px;visibility:hidden";
    f.setAttribute("aria-hidden", "true"); f.tabIndex = -1;
    const son = r => { clearTimeout(z); dinleyen.delete(kimlik); f.remove(); bitti(r); };
    const z = setTimeout(() => son(null), 6000);
    dinleyen.set(kimlik, { pencere: () => f.contentWindow, al: (tur, v) => { if (tur === "sonuc") son(v); } });
    f.srcdoc = belge(kimlik, kaynak, testler);
    document.body.append(f);
  });
}

/* ---------- editör ---------- */
const RENK = /(<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|(?<![:"'\w])\/\/[^\n]*)|("[^"\n]*"|'[^'\n]*')|(<\/?[a-zA-Z][\w-]*|<!doctype|\/?>)|\b(function|var|let|const|if|else|return|new|this|for|document|window)\b|(#[0-9a-fA-F]{3,8}\b|\b\d+(?:\.\d+)?(?:px|rem|em|%)?)/gi;
function boya(s) {
  let c = "", i = 0;
  for (const m of s.matchAll(RENK)) {
    c += kacis(s.slice(i, m.index)) + '<i class="' + (m[1] ? "y-y" : m[2] ? "y-s" : m[3] ? "y-e" : m[4] ? "y-a" : "y-m") + '">' + kacis(m[0]) + "</i>";
    i = m.index + m[0].length;
  }
  return c + kacis(s.slice(i)) + "\n";
}
function editor({ baslik, kod, anahtar, ekDugme }) {
  const e = oge("div", "ed");
  const satir = Math.max(9, Math.min(24, kod.split("\n").length + 2));
  e.style.setProperty("--yuk", satir * 22.4 + 28 + "px");
  e.innerHTML = `<div class="ed-bas"><h3>${kacis(baslik)}</h3><button type="button" class="dugme" data-is="sifirla">Başa al</button><button type="button" class="dugme${ekDugme ? "" : " ana"}" data-is="calistir" title="Ctrl + Enter">Çalıştır</button></div>
    <div class="ed-gov"><div class="ed-kod"><pre aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" aria-label="${kacis(baslik)}: kod. Tab girinti ekler, Esc sonrası Tab kutudan çıkar."></textarea></div><div class="ed-on"><div class="cikti" role="log" aria-label="Çıktı"></div></div></div>`;
  const ta = $("textarea", e), pre = $("pre", e), on = $(".ed-on", e), cikti = $(".cikti", e);
  const ciz = () => { pre.innerHTML = boya(ta.value); kay(); };
  const kay = () => { pre.scrollTop = ta.scrollTop; pre.scrollLeft = ta.scrollLeft; };
  let kimlik = null, cik = false;
  function calistir() {
    if (kimlik) dinleyen.delete(kimlik);
    kimlik = "e" + (++sayac); cikti.textContent = "";
    const eski = $("iframe", on); if (eski) eski.remove();
    const f = cerceve(baslik + ": sonuç");
    dinleyen.set(kimlik, { pencere: () => f.contentWindow, al: (tur, v) => { if (cikti.childElementCount > 40) return; const p = oge("div", tur === "hata" ? "hata" : ""); p.style.whiteSpace = "pre-wrap"; p.textContent = (tur === "hata" ? "Hata: " : "") + v; cikti.append(p); cikti.scrollTop = cikti.scrollHeight; } });
    f.srcdoc = belge(kimlik, ta.value);
    on.prepend(f);
  }
  const ayarla = s => { ta.value = s; ciz(); if (anahtar) { if (s === kod) delete kayit.kod[anahtar]; else kayit.kod[anahtar] = s; sakla(); } };
  const ekle = s => { ta.setRangeText(s, ta.selectionStart, ta.selectionEnd, "end"); ta.dispatchEvent(new Event("input")); };
  ta.addEventListener("input", () => { ciz(); if (anahtar) { kayit.kod[anahtar] = ta.value; sakla(); } });
  ta.addEventListener("scroll", kay);
  ta.addEventListener("blur", () => { cik = false; });
  ta.addEventListener("keydown", ev => {
    if (ev.key === "Escape") { cik = true; return; }
    if (ev.key === "Enter" && (ev.ctrlKey || ev.metaKey)) { ev.preventDefault(); (ekDugme ? $("[data-is=kontrol]", e) : $("[data-is=calistir]", e)).click(); return; }
    if (ev.key === "Tab" && !ev.shiftKey && !cik) { ev.preventDefault(); ekle("  "); return; }
    if (ev.key === "Enter" && !ev.isComposing) { ev.preventDefault(); const once = ta.value.slice(0, ta.selectionStart); ekle("\n" + once.slice(once.lastIndexOf("\n") + 1).match(/^ */)[0]); }
    if (ev.key !== "Shift" && ev.key !== "Tab") cik = false;
  });
  $("[data-is=calistir]", e).addEventListener("click", calistir);
  $("[data-is=sifirla]", e).addEventListener("click", () => { if (ta.value !== kod && !confirm("Yazdığın kod silinip başlangıç hali gelsin mi?")) return; ayarla(kod); calistir(); });
  if (ekDugme) { const b = oge("button", "dugme ana", ekDugme); b.type = "button"; b.dataset.is = "kontrol"; $(".ed-bas", e).append(b); }
  ta.value = (anahtar && kayit.kod[anahtar]) || kod;
  ciz();
  /* Ön izleme görünür olunca ve yalnız başlangıç koduyla açılır; kayıtlı kod kendiliğinden çalışmaz. */
  const g = new IntersectionObserver(k => { if (k.some(x => x.isIntersecting)) { g.disconnect(); if (!kimlik && ta.value === kod) calistir(); else if (!kimlik) cikti.textContent = "Kayıtlı kodun yüklendi. Görmek için Çalıştır'a bas."; } }, { rootMargin: "200px" });
  g.observe(e);
  return { oge: e, calistir, deger: () => ta.value, ayarla };
}

/* ---------- etkileşimli araçlar ---------- */
const ARAC = {
  http() {
    const S = {
      200: ["Sayfa var", "GET", "/index.html", "OK", "Content-Type: text/html\n\n<h1>Merhaba</h1>", "Tarayıcı gövdedeki HTML'i çizer."],
      301: ["Adres değişmiş", "GET", "/eski.html", "Moved Permanently", "Location: /yeni.html", "Tarayıcı Location başlığındaki adrese yeni istek gönderir."],
      401: ["Giriş yapılmamış", "GET", "/notlarim", "Unauthorized", "WWW-Authenticate: Basic", "Sunucu kim olduğunu bilmiyor; önce kimlik doğrulama gerekir."],
      403: ["Yetkin yok", "GET", "/yonetim", "Forbidden", "Content-Type: text/html\n\n<p>Erişim yok</p>", "Kim olduğun biliniyor (çerez gitti) ama bu sayfa sana kapalı."],
      404: ["Sayfa yok", "GET", "/olmayan.html", "Not Found", "Content-Type: text/html\n\n<p>Sayfa bulunamadı</p>", "Sunucu çalışıyor, istenen kaynak yok."],
      500: ["Sunucu hatası", "POST", "/kayit", "Internal Server Error", "Content-Type: text/html\n\n<p>Bir sorun oluştu</p>", "İstek ulaştı, sunucudaki program hata verdi."],
    };
    const e = oge("div", "kutu", `<h3>Bir durum seç, giden isteği ve dönen yanıtı oku</h3><div class="sira"></div><div class="ikili"><div><b>İstek</b><pre class="soru-kod"></pre></div><div><b>Yanıt</b><pre class="soru-kod"></pre></div></div><p style="margin:14px 0 0" aria-live="polite"></p>`);
    const sec = k => { const [, y, u, a, g, n] = S[k], p = e.querySelectorAll("pre");
      p[0].textContent = `${y} ${u} HTTP/1.1\nHost: www.ornek.com\nUser-Agent: Tarayıcı` + (k == 403 ? "\nCookie: oturum=ayse" : "") + (y === "POST" ? "\nContent-Type: application/x-www-form-urlencoded\n\nad=Ali&no=42" : "");
      p[1].textContent = `HTTP/1.1 ${k} ${a}\n${g}`; e.lastElementChild.textContent = k + ": " + n;
      e.querySelectorAll(".sec").forEach(b => b.setAttribute("aria-pressed", b.dataset.k == k)); };
    Object.keys(S).forEach(k => { const b = oge("button", "dugme sec", S[k][0]); b.type = "button"; b.dataset.k = k; b.onclick = () => sec(k); $(".sira", e).append(b); });
    sec(200); return e;
  },
  css() {
    const K = [["p { color: red; }", "tip seçici", 1], [".not { color: blue; }", "sınıf seçici", 2], ["#ozel { color: purple; }", "id seçici", 3], ['style="color: green"', "satır içi stil", 4], ["p { color: chocolate !important; }", "!important", 5]];
    const e = oge("div", "kutu", `<h3>Kuralları aç, kapat; hangisi kazanıyor?</h3><div class="sira" style="flex-direction:column;align-items:flex-start"></div><div class="ornek-metin" style="background:#fff"></div><p style="margin:0" aria-live="polite"></p>`);
    const golge = $(".ornek-metin", e).attachShadow({ mode: "open" });
    K.forEach((k, i) => $(".sira", e).append(oge("label", "", `<input type="checkbox" ${i < 2 ? "checked" : ""}><code>${kacis(k[0])}</code>`)));
    const ciz = () => { const a = [...e.querySelectorAll("input")].map(x => x.checked);
      golge.innerHTML = `<style>p{margin:0;font:700 1.3rem sans-serif;color:#222}${K.filter((k, i) => a[i] && i !== 3).map(k => k[0]).join("")}</style><p id="ozel" class="not"${a[3] ? " " + K[3][0] : ""}>Örnek paragraf</p>`;
      const ac = K.filter((k, i) => a[i]), kz = ac[ac.length - 1];
      e.lastElementChild.innerHTML = !kz ? "Hiç kural yok, varsayılan renk görünüyor." : `Kazanan: <strong>${kz[1]}</strong>. ` + (ac.length > 1 ? "Yendikleri: " + ac.slice(0, -1).map(k => k[1]).join(", ") + "." : "Rakibi yok."); };
    e.addEventListener("change", ciz); ciz(); return e;
  },
  js() {
    const e = oge("div", "kutu", `<h3>Operatör deneme tahtası</h3><div class="sira"><label>A = <input class="alan" style="width:130px" value="10"></label><label>B = <input class="alan" style="width:130px" value="20"></label></div><dl class="izgara"></dl>`);
    const [ia, ib] = e.querySelectorAll("input");
    const oku = s => { s = s.trim(); if (s === "true") return true; if (s === "false") return false; if (s === "null") return null; if (s === "undefined" || s === "") return undefined; const m = s.match(/^(["'])(.*)\1$/); if (m) return m[2]; const n = Number(s); return isNaN(n) ? s : n; };
    const goster = v => typeof v === "string" ? '"' + v + '"' : String(v);
    const ciz = () => { const A = oku(ia.value), B = oku(ib.value);
      const R = [["A + B", A + B], ["A - B", A - B], ["A * B", A * B], ["A / B", A / B], ["A % B", A % B], ["A == B", A == B], ["A === B", A === B], ["A != B", A != B], ["A > B", A > B], ["A <= B", A <= B], ["A && B", A && B], ["A || B", A || B], ["!A", !A], ["A & B", A & B], ["A | B", A | B], ["A ^ B", A ^ B], ["~A", ~A], ["A << 1", A << 1], ["A > B ? 100 : 200", A > B ? 100 : 200], ["typeof A", typeof A], ["typeof B", typeof B]];
      $("dl", e).innerHTML = R.map(([k, v]) => `<div><dt>${kacis(k)}</dt><dd>${kacis(goster(v))}</dd></div>`).join(""); };
    e.addEventListener("input", ciz); ciz(); return e;
  },
  gestalt() {
    const e = oge("div", "kutu", `<h3>Yakınlık ve benzerlik</h3><div class="sira"><label>Aralık <input type="range" min="0" max="60" value="0"></label><label><input type="checkbox"> Rengi değiştir</label></div><div class="gestalt" aria-hidden="true">${"<span></span>".repeat(9)}</div><p style="margin:0" aria-live="polite"></p>`);
    const ciz = () => { const a = +$("[type=range]", e).value, r = $("[type=checkbox]", e).checked;
      e.querySelectorAll(".gestalt span").forEach((s, i) => { s.style.marginRight = i % 3 === 2 && i < 8 ? 6 + a + "px" : ""; s.style.background = r && i % 2 ? "var(--soluk)" : ""; s.style.borderRadius = r && i % 2 ? "4px" : ""; });
      $("p", e).textContent = (a > 18 ? "Üçerli üç grup görüyorsun: yakınlık." : "Tek sıra görüyorsun.") + (r ? " Renk ve şekil farkı ayrıca iki tür algılatıyor: benzerlik." : ""); };
    e.addEventListener("input", ciz); ciz(); return e;
  },
  kontrast() {
    const e = oge("div", "kutu", `<h3>Kontrast ölçer</h3><div class="sira"><label>Metin <input type="color" value="#8a8a8a"></label><label>Zemin <input type="color" value="#ffffff"></label></div><div class="ornek-metin">Bu metni rahat okuyabiliyor musun?</div><p style="margin:0" aria-live="polite"></p>`);
    const [m, z] = e.querySelectorAll("input");
    const L = c => { const [r, g, b] = [1, 3, 5].map(i => { const v = parseInt(c.slice(i, i + 2), 16) / 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; };
    const ciz = () => { const a = L(m.value), b = L(z.value), o = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05), d = $(".ornek-metin", e); d.style.color = m.value; d.style.background = z.value;
      $("p", e).innerHTML = `Oran <strong>${(Math.floor(o * 100) / 100).toFixed(2).replace(".", ",")}:1</strong>. ` + (o >= 4.5 ? "AA için yeterli." : "AA için yetersiz, en az 4,5:1 gerekir."); };
    e.addEventListener("input", ciz); ciz(); return e;
  },
};

/* ---------- görünümler ---------- */
const ana = $("#ana");
const durum = k => ({ g: k.gorevler.filter(g => kayit.gorev[g.id]).length, t: k.sorular.filter(s => kayit.test[s.id]).length, d: k.sorular.filter(s => kayit.test[s.id] && kayit.test[s.id].dogru).length });

function anaSayfa() {
  document.title = "Web Tasarımı: etkileşimli final çalışması";
  ana.append(oge("header", "giris", `<h1>Web Tasarımı final çalışması</h1><p>Final test biçimindeyse üç final testiyle başla; takıldığın konuyu aşağıdaki anlatımdan çalış. Ders slaytlarındaki konular, tarayıcıda çalışan kod kutuları, kendini denetleyen ${KONULAR.reduce((a, k) => a + k.gorevler.length, 0)} kodlama görevi ve açıklamalı ${KONULAR.reduce((a, k) => a + k.sorular.length, 0)} soru.</p>`));
  ana.append(editor({ baslik: "Kodu değiştir, Çalıştır'a bas", kod: `<style>
  h1 { color: darkorange; }
</style>

<h1 id="mesaj">Buradan başla</h1>
<button onclick="selam()">Bas</button>

<script>
  function selam() {
    document.getElementById("mesaj").innerHTML = "Merhaba!";
  }
</script>` }).oge);
  const l = oge("ul", "liste");
  KONULAR.forEach(k => { const d = durum(k), li = oge("li", "", `<a href="#${k.id}"><span class="et">${kacis(k.etiket)}</span><span><strong>${k.ad}</strong><small>${k.ozet}</small></span><span class="ilerleme">${k.gorevler.length ? `Kod ${d.g}/${k.gorevler.length} · ` : ""}Test ${d.t}/${k.sorular.length}</span></a>`); li.style.setProperty("--h", HUE[k.id]); l.append(li); });
  l.append(oge("li", "", `<a href="#deneme"><span class="et">20 soru</span><span><strong>Karışık deneme</strong><small>Bütün konulardan rastgele sorular, sonunda konu dökümü</small></span><span class="ilerleme">${kayit.deneme === null ? "Henüz çözülmedi" : "Son: " + kayit.deneme + "/20"}</span></a>`));
  ana.append(l);
  const dip = oge("p", "dip", `TBL303 Web Tasarımı ders slaytlarına göre hazırlanmış bağımsız bir öğrenci çalışmasıdır, resmî ders materyali değildir. Sorular çıkmış soru değildir. Slayttan ayrılan yerler “Slayta dikkat” notuyla gösterilir. İlerlemen yalnız bu tarayıcıda saklanır. `);
  const b = oge("button", "dugme", "İlerlemeyi sil"); b.type = "button"; b.onclick = () => { if (confirm("Test cevapların, görevlerin ve yazdığın kodlar silinsin mi?")) { kayit = { test: {}, gorev: {}, kod: {}, deneme: null }; sakla(); ciz(); } };
  dip.append(document.createElement("br"), b); ana.append(dip);
}

function metinBlok(s) { const m = oge("div", "metin", zengin(s)); m.querySelectorAll("table").forEach(t => { const w = oge("div", "tablo"); t.replaceWith(w); w.append(t); }); return m; }

function konuSayfasi(k, sekme) {
  document.title = k.ad + " · Web Tasarımı";
  const S = k.tek ? [["test", "Test"]] : [["", "Konu"], ...(k.gorevler.length ? [["kodla", "Kodla"]] : []), ["test", "Test"]];
  if (!S.some(s => s[0] === sekme)) sekme = S[0][0];
  ana.append(oge("header", "konu-bas", `<span class="et">${kacis(k.etiket)}</span><h1>${k.ad}</h1><p>${k.ozet}</p>`));
  ana.append(oge("nav", "sekme", S.map(([y, a]) => `<a href="#${k.id}${y ? "/" + y : ""}" ${y === sekme ? 'aria-current="page"' : ""}>${a}</a>`).join("")));
  $(".sekme", ana).setAttribute("aria-label", "Konu bölümleri");
  if (k.tek) { $(".sekme", ana).remove(); ana.append(oge("p", "not", k.giris)); }
  if (sekme === "kodla") return kodSekmesi(k);
  if (sekme === "test") return testSekmesi(k);
  k.bolumler.forEach(b => {
    const e = oge("section", "bolum", `<h2>${b.b}</h2>`);
    b.i.forEach(x => e.append(typeof x === "string" ? metinBlok(x) : x.demo ? editor({ baslik: x.b, kod: x.demo }).oge : x.w ? ARAC[x.w]() : oge("aside", "not", "<b>Slayta dikkat</b> " + zengin(x.not))));
    ana.append(e);
  });
  const son = S[1]; ana.append(oge("p", "", `<a class="dugme ana" href="#${k.id}/${son[0]}">${son[0] === "kodla" ? "Kodlama görevlerine geç" : "Teste geç"}</a>`));
}

function kodSekmesi(k) {
  k.gorevler.forEach((g, i) => {
    const e = oge("section", "gorev", `<h2>${i + 1}. ${g.b}<span class="bitti">${kayit.gorev[g.id] ? "Tamamlandı" : ""}</span></h2>`);
    e.append(metinBlok(g.g));
    const ed = editor({ baslik: "Çözümün", kod: g.kod, anahtar: g.id, ekDugme: "Kontrol et" });
    const sonuc = oge("ul", "sonuc"); sonuc.setAttribute("aria-live", "polite");
    const kb = $("[data-is=kontrol]", ed.oge);
    kb.onclick = async () => {
      kb.disabled = true; ed.calistir();
      const r = await denetle(ed.deger(), g.t); kb.disabled = false;
      sonuc.innerHTML = r ? g.t.map((t, j) => `<li class="${r[j] ? "d" : "y"}"><b>${r[j] ? "Tamam" : "Eksik"}</b><span>${kacis(t[0])}</span></li>`).join("") : `<li class="y"><b>Denetlenemedi</b><span>Kod yanıt vermedi. Sonsuz döngü ya da kapanmamış bir etiket olabilir.</span></li>`;
      if (r && r.every(Boolean)) { kayit.gorev[g.id] = true; sakla(); $(".bitti", e).textContent = "Tamamlandı"; }
    };
    const ip = oge("details", "", `<summary>İpucu</summary><p style="margin:0 0 8px">${kacis(g.ipucu)}</p>`);
    const co = oge("details", "", `<summary>Örnek çözüm</summary><pre class="blok"><code>${kacis(g.cozum)}</code></pre>`);
    e.append(ed.oge, sonuc, ip, co); ana.append(e);
  });
  ana.append(oge("p", "", `<a class="dugme ana" href="#${k.id}/test">Teste geç</a>`));
}

const sade = s => s.trim().replace(/^["'`]+|["'`]+$/g, "").replace(/\s+/g, " ").replace("−", "-").toLocaleLowerCase("tr");
const dogruMu = (s, c) => s.y ? s.y.some(y => sade(y) === sade(String(c))) : c === s.d;
const dogruMetin = s => s.y ? "<code>" + kacis(s.y[0]) + "</code>" : zengin(s.o[s.d]);
const soruBas = (s, no) => `<legend class="s"><span class="no">${no}</span>${zengin(s.s)}</legend>` + (s.k ? `<pre class="soru-kod">${kacis(s.k)}</pre>` : "");

function testSekmesi(k) {
  let suz = false;
  const kap = oge("div"); ana.append(kap);
  function doldur() {
    kap.textContent = "";
    const d = durum(k), a = oge("div", "arac", `<span class="sayi" aria-live="polite"></span><button type="button" class="dugme" data-a="y">${suz ? "Bütün sorular" : "Yalnız yanlışlarım"}</button><button type="button" class="dugme" data-a="s">Testi sıfırla</button>`);
    const son = oge("section", "sinav-sonu"); son.setAttribute("aria-live", "polite");
    const say = () => { const x = durum(k); $(".sayi", a).textContent = `${x.t} / ${k.sorular.length} cevaplandı, ${x.d} doğru`; if (k.sinav) son.innerHTML = sinavSonu(k); };
    say();
    $("[data-a=y]", a).onclick = () => { suz = !suz; if (suz) k.sorular.forEach(s => { const c = kayit.test[s.id]; if (c && !c.dogru) c.tekrar = true; }); doldur(); };
    $("[data-a=s]", a).onclick = () => { if (d.t + durum(k).t && !confirm("Bu testteki cevapların silinsin mi?")) return; k.sorular.forEach(s => delete kayit.test[s.id]); sakla(); suz = false; doldur(); };
    kap.append(a);
    const L = suz ? k.sorular.filter(s => kayit.test[s.id] && !kayit.test[s.id].dogru) : k.sorular;
    if (!L.length) kap.append(oge("p", "", "Yanlış cevabın yok."));
    L.forEach(s => kap.append(soruKart(s, typeof s.n === "number" ? s.n : k.sorular.indexOf(s) + 1, say)));
    kap.append(son);
  }
  doldur();
}
/* Test bitince puan ve tekrar edilecek konular. */
function sinavSonu(k) {
  const d = durum(k); if (d.t < k.sorular.length) return "";
  const y = k.sorular.filter(s => !kayit.test[s.id].dogru);
  return `<h2>Test bitti</h2><div class="puan">${d.d} / ${d.t}</div>` + (y.length ? `<p>Tekrar edilecek konular:</p><ul>${y.map(s => `<li><a href="#${s.l}" target="_blank">${s.kn}</a></li>`).join("")}</ul>` : "<p>Yanlışın yok.</p>");
}
function konuAnlat(s) {
  const e = oge("section", "konu-anlat", `<h2>Konu: ${s.kn}</h2><p>${zengin(s.t)}</p>`), a = oge("div", "sira");
  if (s.c) {
    const b = oge("button", "dugme ana", "Kodu çalıştır"); b.type = "button";
    b.onclick = () => { b.remove(); const ed = editor({ baslik: "Kodu değiştir ve dene", kod: s.c === true ? s.k : s.c }); e.append(ed.oge); ed.calistir(); $("textarea", ed.oge).focus({ preventScroll: true }); };
    a.append(b);
  }
  a.append(oge("a", "dugme", "Konunun tamamı")); a.lastChild.href = "#" + s.l; a.lastChild.target = "_blank";
  e.append(a); return e;
}
function soruKart(s, no, degisti) {
  const f = oge("fieldset", "soru", soruBas(s, no)), ac = oge("div"); ac.setAttribute("aria-live", "polite");
  const eski = kayit.test[s.id];
  const cevapla = (c, yeni) => {
    const d = dogruMu(s, c);
    if (yeni) { kayit.test[s.id] = { c, dogru: d }; sakla(); degisti(); }
    f.querySelectorAll(".sik").forEach(b => { b.disabled = true; const i = +b.dataset.i; if (i === s.d) { b.classList.add("d"); b.append(oge("span", "isaret", "Doğru")); } else if (i === c) { b.classList.add("y"); b.append(oge("span", "isaret", "Senin cevabın")); } if (s.kn) $("span", b).append(oge("small", "neden", zengin(s.n[i]))); });
    f.querySelectorAll(".yaz *").forEach(x => { x.disabled = true; });
    ac.className = "acik " + (d ? "d" : "y"); ac.innerHTML = `<b>${d ? "Doğru." : "Yanlış."}</b> ${s.y && !d ? "Cevap: " + dogruMetin(s) + ". " : ""}${zengin(s.a)}`;
    if (s.kn) f.append(konuAnlat(s));
  };
  if (s.y) { const y = oge("form", "yaz", `<input aria-label="Cevabın" placeholder="Cevabın" autocomplete="off" autocapitalize="off"><button class="dugme">Cevapla</button>`); y.onsubmit = e => { e.preventDefault(); const v = $("input", y).value; if (v.trim()) cevapla(v, true); }; f.append(y); if (eski && !eski.tekrar) $("input", y).value = eski.c; }
  else (s.konu.sabit || s.sb ? x => x : karistir)(s.o.map((o, i) => [o, i])).forEach(([o, i], j) => { const b = oge("button", "sik", `<b>${(s.h || "ABCD")[j]}</b><span>${zengin(o)}</span>`); b.type = "button"; b.dataset.i = i; b.onclick = () => cevapla(i, true); f.append(b); });
  f.append(ac);
  if (eski && !eski.tekrar) cevapla(eski.c, false); else if (eski) delete eski.tekrar;
  return f;
}

function denemeSayfasi() {
  document.title = "Karışık deneme · Web Tasarımı";
  /* Final test biçiminde: yazarak cevaplanan sorular denemeye girmez. */
  const havuz = DERS.map(k => k.sorular.filter(s => !s.y));
  let sec = havuz.flatMap(h => karistir(h).slice(0, 2));
  sec = karistir(sec.concat(karistir(havuz.flat().filter(s => !sec.includes(s))).slice(0, 20 - sec.length)));
  ana.append(oge("header", "konu-bas", `<h1>Karışık deneme</h1><p>20 çoktan seçmeli soru, her konudan en az 2. Cevaplar sonda açıklanır; süre sınırı yok.</p>`));
  const f = oge("form"); ana.append(f);
  sec.forEach((s, i) => {
    const q = oge("fieldset", "soru", soruBas(s, i + 1));
    if (s.y) q.append(oge("div", "yaz", `<input name="s${i}" aria-label="Cevabın" placeholder="Cevabın" autocomplete="off" autocapitalize="off">`));
    else karistir(s.o.map((o, j) => [o, j])).forEach(([o, j]) => q.append(oge("label", "sik", `<input type="radio" name="s${i}" value="${j}"><span>${zengin(o)}</span>`)));
    f.append(q);
  });
  f.append(oge("button", "dugme ana", "Denemeyi bitir"));
  f.onsubmit = e => {
    e.preventDefault();
    const v = new FormData(f), c = sec.map((s, i) => { const x = v.get("s" + i); return x === null || String(x).trim() === "" ? null : s.y ? x : +x; });
    const bos = c.filter(x => x === null).length;
    if (bos && !confirm(bos + " soru boş. Yine de bitirilsin mi?")) return;
    const d = sec.map((s, i) => c[i] !== null && dogruMu(s, c[i])), n = d.filter(Boolean).length;
    kayit.deneme = n; sakla(); ana.textContent = "";
    ana.append(oge("header", "konu-bas", `<h1>Deneme sonucu</h1><div class="puan">${n} / 20</div><p>${20 - n - bos} yanlış, ${bos} boş</p>`));
    const g = oge("div", "dagilim");
    DERS.forEach(k => { const t = sec.filter(s => s.konu === k).length, m = sec.filter((s, i) => s.konu === k && d[i]).length; const r = oge("div", "r", `<a href="#${k.id}">${k.ad}</a><div class="cubuk"><i style="width:${100 * m / t}%"></i></div><span>${m}/${t}</span>`); r.style.setProperty("--h", HUE[k.id]); g.append(r); });
    ana.append(g);
    const y = oge("button", "dugme ana", "Yeni deneme"); y.type = "button"; y.onclick = ciz; const ar = oge("div", "arac"); ar.append(y); ana.append(ar);
    sec.forEach((s, i) => { const q = oge("fieldset", "soru", soruBas(s, i + 1)); const cevap = c[i] === null ? "Boş bıraktın." : d[i] ? "" : "Senin cevabın: " + (s.y ? "<code>" + kacis(c[i]) + "</code>" : zengin(s.o[c[i]])) + "."; q.append(oge("div", "acik " + (d[i] ? "d" : "y"), `<b>${d[i] ? "Doğru" : c[i] === null ? "Boş" : "Yanlış"}.</b> ${cevap} Doğru cevap: ${dogruMetin(s)}<br>${zengin(s.a)}`)); ana.append(q); });
    window.scrollTo(0, 0); ana.focus({ preventScroll: true });
  };
}

function yanMenu(aktif) {
  const u = $("#menu"); u.textContent = "";
  [...KONULAR.map(k => [k.id, k.etiket, k.ad]), ["deneme", "20 soru", "Karışık deneme"]].forEach(([id, et, ad]) => { const li = oge("li", id === "deneme" ? "ayir" : "", `<a href="#${id}" ${id === aktif ? 'aria-current="true"' : ""}><span class="et">${kacis(et)}</span>${ad}</a>`); if (HUE[id]) li.style.setProperty("--h", HUE[id]); u.append(li); });
  const s = $("[aria-current]", u), y = u.closest(".yan"); if (s && y.scrollWidth > y.clientWidth) y.scrollLeft = s.offsetLeft - 16;
}
let ilk = true;
function ciz() {
  const [id, sekme = ""] = location.hash.slice(1).split("/"), k = KONULAR.find(x => x.id === id);
  dinleyen.clear(); ana.textContent = "";
  document.documentElement.style.setProperty("--h", k ? HUE[id] : 220);
  yanMenu(id);
  if (k) konuSayfasi(k, sekme); else if (id === "deneme") denemeSayfasi(); else anaSayfa();
  window.scrollTo(0, 0); if (!ilk) ana.focus({ preventScroll: true }); ilk = false;
}
window.addEventListener("hashchange", ciz);

const kok = document.documentElement, tema = $("#tema");
const temaYaz = t => { kok.dataset.tema = t; tema.textContent = t === "koyu" ? "Açık tema" : "Koyu tema"; };
let t0 = null; try { t0 = localStorage.getItem(ANAHTAR + "-tema"); } catch (e) {}
temaYaz(t0 || (matchMedia("(prefers-color-scheme: dark)").matches ? "koyu" : "acik"));
tema.onclick = () => { const t = kok.dataset.tema === "koyu" ? "acik" : "koyu"; temaYaz(t); try { localStorage.setItem(ANAHTAR + "-tema", t); } catch (e) {} };
ciz();
