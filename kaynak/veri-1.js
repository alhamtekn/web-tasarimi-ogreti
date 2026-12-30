// Konu verisi: HTTP, HTML, Form. [[...]] içindeki metin kod olarak basılır.
const KONULAR = [];

KONULAR.push({
  id: "http", ad: "Web ve HTTP", etiket: "http://", ozet: "İstek, yanıt, durum kodları, sürümler, portlar",
  bolumler: [
    { b: "HTTP ne yapar?", i: [
      `<p>HTTP (Hyper Text Transfer Protocol), tarayıcı ile web sunucusunun konuşma kuralıdır. Tarayıcı (istemci) <strong>istek</strong> gönderir, sunucu <strong>yanıt</strong> döndürür. Her iki mesaja da HTTP mesajı denir.</p>
       <p>HTTP uygulama katmanındadır ve güvenilir bir taşıma ister. Bu yüzden HTTP/1.1 ve HTTP/2, TCP üzerinde çalışır. HTTPS, aynı protokolün TLS ile şifrelenmiş halidir.</p>`,
      { w: "http" },
    ]},
    { b: "İstek ve yanıtın parçaları", i: [
      `<table><thead><tr><th>İstekte</th><th>Yanıtta</th></tr></thead><tbody>
       <tr><td>Yöntem (GET, POST)</td><td>Durum kodu (200, 404)</td></tr>
       <tr><td>URL ve HTTP sürümü</td><td>HTTP sürümü</td></tr>
       <tr><td>İstek başlıkları (tarayıcı türü, çerez)</td><td>Yanıt başlıkları (sunucu, içerik türü)</td></tr>
       <tr><td>Gövde, isteğe bağlı (form verisi)</td><td>Gövde, isteğe bağlı (HTML, resim)</td></tr></tbody></table>`,
    ]},
    { b: "Durum kodları", i: [
      `<table><thead><tr><th>Kod</th><th>Anlamı</th><th>Akılda tut</th></tr></thead><tbody>
       <tr><td>200</td><td>Tamam</td><td>İstek çalıştı</td></tr>
       <tr><td>301</td><td>Kalıcı olarak taşındı</td><td>URL değişti</td></tr>
       <tr><td>401</td><td>Yetkisiz</td><td>Kim olduğun <strong>bilinmiyor</strong></td></tr>
       <tr><td>403</td><td>Yasak</td><td>Kim olduğun biliniyor, <strong>iznin yok</strong></td></tr>
       <tr><td>404</td><td>Bulunamadı</td><td>Kaynak yok; en sık görülen hata</td></tr>
       <tr><td>500</td><td>Dahili sunucu hatası</td><td>Sorun sunucuda</td></tr></tbody></table>
       <p>İlk rakam sınıfı verir: 2xx başarı, 3xx yönlendirme, 4xx istemci hatası, 5xx sunucu hatası.</p>`,
      { not: `Slaytta “300 Kalıcı Olarak Taşındı” yazıyor. Standarttaki kod <strong>301</strong>'dir. Sınavda şıklarda yalnız 300 varsa slayttaki yazımı düşün.` },
    ]},
    { b: "Durumsuz ama oturumsuz değil", i: [
      `<p>HTTP <strong>durumsuzdur</strong> (stateless): sunucu art arda gelen iki isteği birbirine bağlamaz. Alışveriş sepeti gibi işler için <strong>çerez</strong> (cookie) kullanılır. Çerez her istekle birlikte gider ve sunucu oturumu oradan tanır.</p>
       <p>HTTP'nin slaytta sayılan temel yönleri: basittir, genişletilebilirdir (başlıklar sayesinde), durumsuzdur ama oturumsuz değildir, bağlantı işini taşıma katmanına bırakır.</p>`,
    ]},
    { b: "Sürümler", i: [
      `<table><thead><tr><th>Sürüm</th><th>Yıl</th><th>Yenilik</th></tr></thead><tbody>
       <tr><td>HTTP/0.9</td><td>1991</td><td>Belgelenen ilk sürüm</td></tr>
       <tr><td>HTTP/1.0</td><td>1996</td><td>Başlıklar; her istek için ayrı TCP bağlantısı</td></tr>
       <tr><td>HTTP/1.1</td><td>1997</td><td>Kalıcı bağlantı, daha iyi önbellek, sanal sunucular</td></tr>
       <tr><td>HTTP/2</td><td>2015</td><td>Tek bağlantıda çoğullama, çerçeveler</td></tr>
       <tr><td>HTTP/3</td><td>2020 taslak</td><td>TCP yerine UDP üzerinde QUIC</td></tr></tbody></table>
       <p>HTTP/2'de kaybolan tek bir TCP paketi bütün akışları bekletir (hat başı engelleme). QUIC'te kayıp yalnız kendi akışını etkiler.</p>`,
      { not: `Slayt HTTP/3 için “yakında çıkacak” diyor. HTTP/3, Haziran 2022'de RFC 9114 olarak yayımlandı.` },
    ]},
    { b: "Bilinen portlar", i: [
      `<table><thead><tr><th>Port</th><th>Hizmet</th><th>Port</th><th>Hizmet</th></tr></thead><tbody>
       <tr><td>20 / 21</td><td>FTP veri / komut</td><td>80</td><td>HTTP</td></tr>
       <tr><td>22</td><td>SSH</td><td>110</td><td>POP3</td></tr>
       <tr><td>23</td><td>Telnet (şifresiz)</td><td>143</td><td>IMAP</td></tr>
       <tr><td>25</td><td>SMTP</td><td>161</td><td>SNMP</td></tr>
       <tr><td>53</td><td>DNS</td><td>194</td><td>IRC</td></tr>
       <tr><td>67, 68</td><td>DHCP</td><td>443</td><td>HTTPS</td></tr></tbody></table>
       <p>Ayrıca 119 NNTP, 123 NTP. Port kayıtlarını IANA tutar.</p>`,
    ]},
  ],
  gorevler: [],
  sorular: [
    { s: "HTTP'nin “durumsuz” olması ne demektir?", o: ["Sunucu art arda gelen istekleri birbirine bağlamaz", "Sunucu durum kodu göndermez", "Bağlantı hiç kapanmaz", "İstekler şifrelenmeden gider"], d: 0, a: "Her istek tek başına değerlendirilir. Durum kodu ayrı bir kavramdır; şifreleme HTTPS'in işidir." },
    { s: "Durumsuz HTTP üzerinde oturum bilgisi nasıl korunur?", o: ["Çerezlerle", "404 koduyla", "DNS ile", "QUIC ile"], d: 0, a: "Çerez her isteğe eklenir, sunucu kullanıcıyı oradan tanır." },
    { s: "Kullanıcı giriş yapmış ama sayfaya erişim yetkisi yok. Hangi kod döner?", o: ["401", "403", "404", "500"], d: 1, a: "403'te kimlik bilinir, izin yoktur. 401'de kimlik henüz doğrulanmamıştır." },
    { s: "Sunucu ele alamadığı bir durumla karşılaştı. Hangi kod uygundur?", o: ["200", "301", "404", "500"], d: 3, a: "5xx sınıfı sunucu hatasıdır; 500 dahili sunucu hatasıdır." },
    { s: "HTTPS hangi portu kullanır?", y: ["443"], a: "HTTP 80, HTTPS 443." },
    { s: "HTTP/3'ü HTTP/1.1 ve HTTP/2'den ayıran temel fark nedir?", o: ["UDP üzerinde QUIC kullanması", "Yalnız metin taşıması", "Durum kodlarını kaldırması", "Yalnız yerel ağda çalışması"], d: 0, a: "Önceki sürümler TCP kullanır. QUIC, hat başı engelleme sorununu azaltır." },
    { s: "HTTP/1.1, HTTP/1.0'ın hangi verimsizliğini azalttı?", o: ["Her istek için yeni TCP bağlantısı açılmasını", "URL'lerin uzun olmasını", "Sunucunun yanıt vermesini", "HTML'in metin olmasını"], d: 0, a: "Kalıcı bağlantı sayesinde aynı TCP bağlantısından birden çok dosya indirilir." },
    { s: "Aşağıdakilerden hangisi HTTP <strong>yanıtında</strong> bulunur, istekte bulunmaz?", o: ["Yöntem (GET)", "Durum kodu", "Başlıklar", "Gövde"], d: 1, a: "Başlık ve gövde ikisinde de olabilir. Yöntem istekte, durum kodu yanıttadır." },
    { s: "HTTP neden UDP yerine TCP'ye dayandırılmıştır?", o: ["TCP güvenilirdir, mesaj kaybını yönetir", "TCP her zaman şifrelidir", "UDP web'de yasaktır", "TCP bağlantı kurmaz"], d: 0, a: "HTTP güvenilir bir taşıma ister. TCP bağlantı tabanlı ve güvenilirdir; şifreleme TLS ile gelir." },
    { s: "DNS hizmetinin port numarası kaçtır?", o: ["21", "25", "53", "110"], d: 2, a: "21 FTP komut, 25 SMTP, 110 POP3, 53 DNS." },
    { s: "HTTP akışında doğru sıra hangisidir?", o: ["TCP bağlantısı aç → mesaj gönder → yanıtı oku", "Mesaj gönder → yanıtı oku → TCP bağlantısı aç", "Yanıtı oku → mesaj gönder → bağlantı aç", "DNS'i kapat → yanıtı oku → mesaj gönder"], d: 0, a: "Önce bağlantı kurulur, sonra istek gider, en son yanıt okunur." },
    { s: "404 yanıtı neyi anlatır?", o: ["Kaynak bulunamadı", "Sunucu çöktü", "Kimlik doğrulanmadı", "Sayfa kalıcı taşındı"], d: 0, a: "URL tanınmıyor ya da o konumda kaynak yok." },
  ],
});

KONULAR.push({
  id: "html", ad: "HTML temelleri", etiket: "<html>", ozet: "İskelet, metin, bağlantı, resim, liste, tablo, semantik",
  bolumler: [
    { b: "HTML, CSS ve JavaScript'in işi", i: [
      `<p>HTML <strong>programlama dili değil, işaretleme dilidir</strong>. İçeriğin ne olduğunu söyler: bu bir başlık, bu bir paragraf. CSS görünümü, JavaScript davranışı üstlenir.</p>
       <p>Aşağıdaki kodu değiştirip <em>Çalıştır</em>'a bas. Bu sayfadaki bütün kod kutuları böyle çalışır.</p>`,
      { b: "Belge iskeleti", demo: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>İlk sayfam</title>
</head>
<body>
  <h1>Merhaba</h1>
  <p>Bu metni değiştir.</p>
</body>
</html>` },
      `<table><thead><tr><th>Satır</th><th>Görevi</th></tr></thead><tbody>
       <tr><td>[[<!DOCTYPE html>]]</td><td>Etiket değildir; belgenin HTML5 olduğunu bildirir</td></tr>
       <tr><td>[[<html lang="tr">]]</td><td>Kök öğe ve sayfa dili (erişilebilirlik, SEO)</td></tr>
       <tr><td>[[<head>]]</td><td>Sayfada görünmeyen üst bilgiler</td></tr>
       <tr><td>[[<meta charset="UTF-8">]]</td><td>Türkçe karakterlerin doğru görünmesi</td></tr>
       <tr><td>[[<meta name="viewport">]]</td><td>Mobil uyum</td></tr>
       <tr><td>[[<title>]]</td><td>Sekmede ve arama sonucunda görünen başlık</td></tr>
       <tr><td>[[<body>]]</td><td>Kullanıcının gördüğü her şey</td></tr></tbody></table>`,
    ]},
    { b: "Etiket, öğe, nitelik", i: [
      `<ul><li><strong>Etiket:</strong> [[<p>]] ya da [[</p>]].</li>
       <li><strong>Öğe:</strong> açılış etiketi + içerik + kapanış etiketi.</li>
       <li><strong>Nitelik:</strong> açılış etiketinin içinde [[isim="değer"]] biçiminde ek bilgi.</li>
       <li><strong>Boş (void) öğe:</strong> içeriği ve kapanışı yoktur: [[<img>]], [[<br>]], [[<hr>]], [[<input>]].</li>
       <li><strong>Yorum:</strong> [[<!-- görünmez ama kaynak kodda okunur -->]].</li></ul>`,
    ]},
    { b: "Başlık ve metin", i: [
      `<p>[[<h1>]] en üst, [[<h6>]] en alt düzeydir. Sayfada tek [[<h1>]] olur, düzey atlanmaz. Yazıyı büyütmek için başlık kullanılmaz; o iş CSS'indir.</p>
       <table><thead><tr><th>Yalnız görünüm</th><th>Anlam taşıyan karşılığı</th><th>Görünüş</th></tr></thead><tbody>
       <tr><td>[[<b>]]</td><td>[[<strong>]]</td><td>Kalın</td></tr>
       <tr><td>[[<i>]]</td><td>[[<em>]]</td><td>İtalik</td></tr></tbody></table>`,
      { b: "Biçimlendirme etiketleri", demo: `<p><strong>Dikkat:</strong> bu gerçekten <em>önemli</em>.</p>
<p>Fiyat: <del>200 TL</del> <ins>150 TL</ins></p>
<p>H<sub>2</sub>O ve E=mc<sup>2</sup></p>
<p><mark>Final sınavı</mark> <small>küçük not</small></p>
<hr>
<p>Adres:<br>Atatürk Bulvarı<br>Ankara</p>
<pre>pre   boşlukları
      korur</pre>` },
    ]},
    { b: "Bağlantılar", i: [
      `<table><thead><tr><th>Tür</th><th>Yazımı</th></tr></thead><tbody>
       <tr><td>Dış</td><td>[[<a href="https://www.wikipedia.org">]]</td></tr>
       <tr><td>İç (aynı site)</td><td>[[<a href="hakkimizda.html">]]</td></tr>
       <tr><td>Sayfa içi</td><td>[[<a href="#iletisim">]] ve hedefte [[id="iletisim"]]</td></tr>
       <tr><td>E-posta / telefon</td><td>[[href="mailto:info@site.com"]] / [[href="tel:+905551112233"]]</td></tr>
       <tr><td>İndirme</td><td>[[<a href="rapor.pdf" download>]]</td></tr></tbody></table>
       <p>[[target="_self"]] varsayılandır, [[target="_blank"]] yeni sekme açar. Dış bağlantıda [[rel="noopener noreferrer"]] eklenir. Bağlantı metni “buraya tıkla” değil, “Araştırma raporunu indir” gibi açıklayıcı olmalı.</p>`,
    ]},
    { b: "Resim, resim haritası, favicon", i: [
      `<p>[[<img src="kedi.jpg" alt="Siyah beyaz kedi">]]: [[src]] dosya yolu, [[alt]] resim yüklenmezse gösterilen ve ekran okuyucunun okuduğu metindir. Yalnız süs olan resimde [[alt=""]] yazılır. [[loading="lazy"]] resmi görünmesine yakın yükler.</p>
       <p><strong>Resim haritası:</strong> [[<img usemap="#sehir">]] ile [[<map name="sehir">]] eşleşir. [[<area>]] içindeki [[shape]] değeri [[rect]], [[circle]] ya da [[poly]] olur. Dairede [[coords]] = merkez x, merkez y, yarıçap.</p>
       <p><strong>Favicon:</strong> sekme ikonu. [[<head>]] içine [[<link rel="icon" href="favicon.png" type="image/png">]].</p>`,
    ]},
    { b: "Listeler", i: [
      { b: "Üç liste türü", demo: `<ul>
  <li>Diller
    <ul>
      <li>Python</li>
      <li>JavaScript</li>
    </ul>
  </li>
</ul>

<ol type="A">
  <li>HTML öğren</li>
  <li>CSS öğren</li>
</ol>

<dl>
  <dt>HTML</dt>
  <dd>İşaretleme dili</dd>
</dl>` },
      `<p>[[<ul>]] sırasız, [[<ol>]] sıralı, [[<dl>]] tanım listesidir ([[<dt>]] terim, [[<dd>]] açıklama). İç içe listede alt liste üstteki [[<li>]]'nin <strong>içine</strong> yazılır.</p>`,
    ]},
    { b: "Tablolar", i: [
      `<p>[[<tr>]] satır, [[<td>]] veri hücresi, [[<th>]] başlık hücresi. [[<caption>]] tablo başlığı; [[<thead>]], [[<tbody>]], [[<tfoot>]] bölümlerdir. [[colspan]] sütunları (yatay), [[rowspan]] satırları (dikey) birleştirir.</p>`,
      { b: "Birleştirilmiş hücreler", demo: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid black; padding: 8px; }
</style>
<table>
  <caption>Notlar</caption>
  <tr><th colspan="2">Ders</th><th>Not</th></tr>
  <tr><td rowspan="2">Web</td><td>Lab</td><td>90</td></tr>
  <tr><td>Final</td><td>80</td></tr>
</table>` },
      `<p>Hesap yolu: her satırda hücre genişlikleri ile yukarıdan sarkan [[rowspan]] hücrelerinin toplamı aynı olmalı. Üçüncü satırda “Web” yukarıdan geldiği için yalnız iki [[<td>]] yazılır.</p>`,
    ]},
    { b: "Semantik etiketler", i: [
      `<table><thead><tr><th>Etiket</th><th>Ne zaman</th></tr></thead><tbody>
       <tr><td>[[<header>]]</td><td>Logo, başlık, tanıtıcı alan</td></tr>
       <tr><td>[[<nav>]]</td><td>Ana gezinti menüsü</td></tr>
       <tr><td>[[<main>]]</td><td>Ana içerik; sayfada <strong>bir tane</strong></td></tr>
       <tr><td>[[<section>]]</td><td>Tematik bölüm</td></tr>
       <tr><td>[[<article>]]</td><td>Tek başına anlamlı içerik (haber, blog yazısı)</td></tr>
       <tr><td>[[<aside>]]</td><td>Dolaylı içerik, kenar çubuğu</td></tr>
       <tr><td>[[<footer>]]</td><td>Alt bilgi</td></tr></tbody></table>
       <p>Üç gerekçe: erişilebilirlik, SEO, bakım kolaylığı. [[<div>]] ve [[<span>]] anlam taşımaz; yalnız stil vermek için kullanılır.</p>
       <p>HTML5 (2014) ayrıca [[<audio>]], [[<video>]], [[<canvas>]], [[<svg>]], yeni input türleri, [[localStorage]] ve çevrimdışı çalışmayı getirdi. Standart bugün WHATWG'nin sürdürdüğü “Living Standard”dır.</p>`,
    ]},
  ],
  gorevler: [
    { id: "html-iskelet", b: "Eksik iskeleti tamamla", g: `<p>Kod görünüyor ama eksik. Şunları ekle: DOCTYPE, sayfa dili [[tr]], [[UTF-8]] karakter kodlaması, viewport etiketi ve boş olmayan bir [[<title>]].</p>`,
      kod: `<html>
<head>

</head>
<body>
  <h1>Şükrü'nün Sayfası</h1>
</body>
</html>`,
      cozum: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Şükrü'nün Sayfası</title>
</head>
<body>
  <h1>Şükrü'nün Sayfası</h1>
</body>
</html>`,
      ipucu: "DOCTYPE en üst satıra gelir. charset ve viewport iki ayrı meta etiketidir ve head içindedir.",
      t: [
        ["İlk satır DOCTYPE", h => /^\s*<!doctype html>/i.test(h.S)],
        ["html etiketinde lang=\"tr\"", h => document.documentElement.lang === "tr"],
        ["charset UTF-8", h => { const m = h.$("meta[charset]"); return !!m && m.getAttribute("charset").toLowerCase() === "utf-8"; }],
        ["viewport meta etiketi", h => { const m = h.$('meta[name="viewport"]'); return !!m && /width\s*=\s*device-width/.test(m.content); }],
        ["title dolu", h => document.title.trim().length > 0],
      ]},
    { id: "html-baglanti", b: "Üç tür bağlantı", g: `<ol><li>Wikipedia'ya [[https]] ile giden, yeni sekmede açılan ve [[rel="noopener noreferrer"]] taşıyan bağlantı</li><li>Sayfadaki “İletişim” başlığına inen bağlantı (başlığa [[id]] vermen gerekir)</li><li>[[info@site.com]] adresine e-posta bağlantısı</li></ol>`,
      kod: `<h1>Bağlantılar</h1>
<!-- üç bağlantıyı buraya yaz -->


<h2>İletişim</h2>
<p>Üniversite Kampüsü</p>`,
      cozum: `<h1>Bağlantılar</h1>
<p><a href="https://www.wikipedia.org" target="_blank" rel="noopener noreferrer">Wikipedia'ya git</a></p>
<p><a href="#iletisim">İletişim bölümüne git</a></p>
<p><a href="mailto:info@site.com">E-posta gönder</a></p>

<h2 id="iletisim">İletişim</h2>
<p>Üniversite Kampüsü</p>`,
      ipucu: "Sayfa içi bağlantıda href # ile başlar; hedefin id değerinde # olmaz.",
      t: [
        ["Wikipedia bağlantısı https ile", h => !!h.$('a[href^="https://"][href*="wikipedia.org"]')],
        ["Yeni sekmede açılıyor", h => { const a = h.$('a[href*="wikipedia.org"]'); return !!a && a.target === "_blank"; }],
        ["rel güvenlik değerleri", h => { const a = h.$('a[href*="wikipedia.org"]'); return !!a && a.relList.contains("noopener") && a.relList.contains("noreferrer"); }],
        ["Sayfa içi bağlantı h2'yi hedefliyor", h => { const k = h.$("h2"); return !!k && !!k.id && h.$$("a").some(a => a.getAttribute("href") === "#" + k.id); }],
        ["mailto bağlantısı", h => !!h.$('a[href^="mailto:info@site.com"]')],
      ]},
    { id: "html-tablo", b: "Hücre birleştirme", g: `<p>Şu tabloyu kur: ilk satırda iki sütunu kaplayan <strong>Ders</strong> başlığı ve <strong>Not</strong> başlığı. Altında iki satır boyunca uzanan <strong>Web</strong> hücresi; yanında önce Lab / 90, sonra Final / 80.</p>`,
      kod: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid black; padding: 8px; }
</style>
<table>
  <tr><th>Ders</th><th>Not</th></tr>

</table>`,
      cozum: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid black; padding: 8px; }
</style>
<table>
  <tr><th colspan="2">Ders</th><th>Not</th></tr>
  <tr><td rowspan="2">Web</td><td>Lab</td><td>90</td></tr>
  <tr><td>Final</td><td>80</td></tr>
</table>`,
      ipucu: "Üçüncü satırda Web hücresini yeniden yazma; rowspan onu zaten aşağı uzatır.",
      t: [
        ["Üç satır var", h => h.$$("tr").length === 3],
        ["Ders başlığı iki sütun kaplıyor", h => { const x = h.$$("th").find(e => e.textContent.trim() === "Ders"); return !!x && x.colSpan === 2; }],
        ["Web hücresi iki satır kaplıyor", h => { const x = h.$$("td, th").find(e => e.textContent.trim() === "Web"); return !!x && x.rowSpan === 2; }],
        ["Son satırda yalnız iki hücre: Final, 80", h => { const r = h.$$("tr")[2]; return !!r && [...r.cells].map(c => c.textContent.trim()).join("|") === "Final|80"; }],
      ]},
    { id: "html-semantik", b: "div çorbasını düzelt", g: `<p>Sayfa yalnız [[<div>]] ile yazılmış. Her [[div]]'i anlamına uyan etiketle değiştir: üst alan, menü, ana içerik, haber, alt bilgi. Sonunda hiç [[<div>]] kalmasın.</p>`,
      kod: `<div>
  <h1>Kampüs Gazetesi</h1>
  <div><a href="index.html">Ana sayfa</a></div>
</div>
<div>
  <div>
    <h2>Kütüphane 7/24 açık</h2>
    <p>Final haftasında kütüphane kapanmayacak.</p>
  </div>
</div>
<div>© 2026 Kampüs Gazetesi</div>`,
      cozum: `<header>
  <h1>Kampüs Gazetesi</h1>
  <nav><a href="index.html">Ana sayfa</a></nav>
</header>
<main>
  <article>
    <h2>Kütüphane 7/24 açık</h2>
    <p>Final haftasında kütüphane kapanmayacak.</p>
  </article>
</main>
<footer>© 2026 Kampüs Gazetesi</footer>`,
      ipucu: "Haber tek başına anlamlıdır, yani article. Onu saran ana alan main olur.",
      t: [
        ["h1 header içinde", h => !!h.$("header h1")],
        ["Bağlantı nav içinde", h => !!h.$("nav a")],
        ["Tek bir main var", h => h.$$("main").length === 1],
        ["Haber main içinde bir article", h => !!h.$("main article h2")],
        ["Alt bilgi footer", h => { const f = h.$("footer"); return !!f && f.textContent.includes("2026"); }],
        ["div kalmadı", h => h.$$("div").length === 0],
      ]},
    { id: "html-hata", b: "Sınav tipi: hatalı kodu düzelt", g: `<p>Bu kodda kapanmamış etiketler ve eksik nitelikler var. Tarayıcı hataları sessizce onarmaya çalışır; sen kaynağı düzelt. Sayfada bir ana başlık, açıklamalı bir resim ve [[#iletisim]]'e giden bir bağlantı olmalı. Bağlantının hedefi olan alt başlığa [[id]] ver ve düzeyini düzelt (h1'den sonra düzey atlanmaz).</p>`,
      kod: `<h1>Başlık<h1>
<img src="logo.png">
<p>Satır
<a href=#iletisim>İletişim
<h4>İletişim</h4>`,
      cozum: `<h1>Başlık</h1>
<img src="logo.png" alt="Şirket logosu">
<p>Satır</p>
<a href="#iletisim">İletişim</a>
<h2 id="iletisim">İletişim</h2>`,
      ipucu: "Beş düzeltme: h1 kapanışı, alt, p kapanışı, a kapanışı ve tırnak, h1'den sonra h4 yerine h2 (id ile).",
      t: [
        ["Tek h1 var ve kapanmış", h => h.$$("h1").length === 1 && /<\/h1>/i.test(h.S)],
        ["Resimde dolu alt", h => { const i = h.$("img"); return !!i && (i.getAttribute("alt") || "").trim().length > 0; }],
        ["p ve a kapanmış", h => /<\/p>/i.test(h.S) && /<\/a>/i.test(h.S)],
        ["href tırnak içinde", h => /href\s*=\s*["']#iletisim["']/i.test(h.S)],
        ["h2 kullanılmış ve id=\"iletisim\"", h => !!h.$("h2#iletisim")],
      ]},
  ],
  sorular: [
    { s: "HTML için hangisi doğrudur?", o: ["İşaretleme dilidir", "Programlama dilidir", "Veritabanı dilidir", "Stil dilidir"], d: 0, a: "HTML içeriğin yapısını tanımlar. Stil CSS'in, davranış JavaScript'in işidir." },
    { s: "[[<!DOCTYPE html>]] nedir?", o: ["Tarayıcıya belge türünü bildiren bir talimat", "Kök öğe", "Sayfa başlığı", "Bir yorum satırı"], d: 0, a: "Etiket değildir. Kök öğe [[<html>]]'dir." },
    { s: "Hangisi boş (void) öğedir?", o: ["[[<p>]]", "[[<br>]]", "[[<li>]]", "[[<span>]]"], d: 1, a: "[[<br>]], [[<hr>]], [[<img>]] ve [[<input>]] içerik ve kapanış etiketi almaz." },
    { s: "Türkçe karakterlerin doğru görünmesi için ne gerekir?", o: ["[[<meta charset=\"UTF-8\">]]", "[[<title>]]", "[[<meta name=\"viewport\">]]", "[[<link rel=\"icon\">]]"], d: 0, a: "[[charset]] karakter kodlamasını belirler. [[viewport]] mobil görünümle ilgilidir." },
    { s: "Metnin <strong>önemli olduğunu</strong> anlam olarak belirten etiket hangisidir?", o: ["[[<b>]]", "[[<strong>]]", "[[<small>]]", "[[<i>]]"], d: 1, a: "[[<b>]] yalnız kalın gösterir. [[<strong>]] önem bilgisi de taşır." },
    { s: "Bir resim yalnız süs amaçlıysa ne yapılır?", o: ["[[alt]] tamamen silinir", "[[alt=\"\"]] yazılır", "[[alt=\"resim\"]] yazılır", "[[title]] eklenir"], d: 1, a: "Boş [[alt]] verildiğinde ekran okuyucu resmi atlar." },
    { s: "Bu bağlantı ne yapar?", k: `<a href="#bolum1">Bölüm 1</a>`, o: ["Sınıfı bolum1 olan öğeye gider", "id'si bolum1 olan öğeye gider", "bolum1.html sayfasını açar", "Bir dosya indirir"], d: 1, a: "[[#]] sayfa içi hedefi gösterir ve [[id]] ile eşleşir." },
    { s: "[[<td colspan=\"3\">]] ne yapar?", o: ["Hücreyi 3 satır boyunca uzatır", "Hücreyi 3 sütun boyunca uzatır", "3 yeni hücre ekler", "Tabloyu 3 parçaya böler"], d: 1, a: "col sütundur, yani yatay birleşme. Dikey birleşme [[rowspan]] ile olur." },
    { s: "Aşağıdaki tabloda ikinci satıra kaç [[<td>]] yazılmalı?", k: `<table>
  <tr><td rowspan="2">A</td><td>B</td><td>C</td></tr>
  <tr> ? </tr>
</table>`, y: ["2", "iki"], a: "Tablo 3 sütunlu. A hücresi ikinci satıra sarktığı için geriye 2 hücre kalır." },
    { s: "[[<dl>]] içinde terim ve açıklama hangi etiketlerle yazılır?", o: ["[[<dt>]] ve [[<dd>]]", "[[<li>]] ve [[<p>]]", "[[<th>]] ve [[<td>]]", "[[<ul>]] ve [[<ol>]]"], d: 0, a: "dt terimi, dd açıklamayı tutar." },
    { s: "Sayfada yalnız bir tane bulunması gereken semantik etiket hangisidir?", o: ["[[<section>]]", "[[<article>]]", "[[<main>]]", "[[<nav>]]"], d: 2, a: "[[<main>]] sayfanın benzersiz ana içeriğidir." },
    { s: "Bağımsız paylaşılabilen bir blog yazısı için en uygun etiket hangisidir?", o: ["[[<aside>]]", "[[<article>]]", "[[<div>]]", "[[<footer>]]"], d: 1, a: "[[<article>]] başka yerde de tek başına kullanılabilen içeriktir." },
    { s: "Aşağıdaki başlık sıralarından hangisi doğrudur?", o: ["h1 → h4 → h2", "h1 → h2 → h3", "h1 → h1 → h3", "h2 → h1 → h5"], d: 1, a: "Tek h1 olur ve düzey atlanmaz." },
    { s: "Resim haritasında [[<area shape=\"circle\" coords=\"300,200,50\">]] için 50 nedir?", o: ["Genişlik", "Yarıçap", "Sağ alt x", "Kenar sayısı"], d: 1, a: "Dairede coords sırası merkez x, merkez y, yarıçaptır." },
    { s: "Boşlukları ve satır sonlarını yazıldığı gibi gösteren etiket hangisidir? (yalnız adını yaz)", y: ["pre", "<pre>"], a: "[[<pre>]] metni sabit genişlikli yazı tipiyle, olduğu gibi gösterir." },
    { s: "Favicon hangi etiketle eklenir?", o: ["[[<img>]] ile body içine", "[[<link rel=\"icon\">]] ile head içine", "[[<icon>]] ile body içine", "[[<meta>]] ile footer içine"], d: 1, a: "Favicon üst bilgidir, [[<head>]] içindeki [[<link>]] ile bağlanır." },
  ],
});

KONULAR.push({
  id: "form", ad: "Formlar", etiket: "<form>", ozet: "Form nitelikleri, input türleri, doğrulama",
  bolumler: [
    { b: "Form nasıl veri gönderir?", i: [
      `<p>Aşağıdaki formu doldurup gönder. Kutunun altında sunucuya gidecek veri görünür. Sonra bir alanın [[name]] niteliğini sil ve yeniden dene: o alan listeden düşer.</p>`,
      { b: "Gönderilen veriyi gör", demo: `<form action="/kayit" method="post">
  <label for="ad">Ad:</label>
  <input type="text" id="ad" name="ad" value="Ayşe" required><br><br>

  <label for="no">Üye no (readonly):</label>
  <input type="text" id="no" name="uyeNo" value="1042" readonly><br><br>

  <label for="kod">Kod (disabled):</label>
  <input type="text" id="kod" name="kod" value="GIZLI" disabled><br><br>

  <button type="submit">Gönder</button>
  <button type="reset">Sıfırla</button>
</form>` },
      `<table><thead><tr><th></th><th>Kullanıcı değiştirebilir mi?</th><th>Sunucuya gider mi?</th></tr></thead><tbody>
       <tr><td>[[readonly]]</td><td>Hayır</td><td><strong>Evet</strong></td></tr>
       <tr><td>[[disabled]]</td><td>Hayır</td><td><strong>Hayır</strong></td></tr>
       <tr><td>[[name]] yok</td><td>Evet</td><td><strong>Hayır</strong></td></tr></tbody></table>`,
    ]},
    { b: "form etiketinin nitelikleri", i: [
      `<table><thead><tr><th>Nitelik</th><th>Anlamı</th></tr></thead><tbody>
       <tr><td>[[action]]</td><td>Verinin gideceği URL; yazılmazsa aynı sayfa</td></tr>
       <tr><td>[[method]]</td><td>GET: veri URL'de, kısa ve hassas olmayan. POST: veri gövdede, büyük ya da hassas</td></tr>
       <tr><td>[[target]]</td><td>[[_self]], [[_blank]], [[_parent]], [[_top]]</td></tr>
       <tr><td>[[autocomplete]]</td><td>Tarayıcının otomatik doldurması: [[on]] / [[off]]</td></tr>
       <tr><td>[[novalidate]]</td><td>HTML5 doğrulamasını kapatır</td></tr>
       <tr><td>[[enctype]]</td><td>Dosya yüklemede [[multipart/form-data]] <strong>zorunlu</strong></td></tr></tbody></table>
       <p>Gönder düğmesi bunları kendisi için değiştirebilir: [[formaction]], [[formmethod]], [[formenctype]], [[formtarget]], [[formnovalidate]]. Formun dışındaki bir input ise [[form="formId"]] ile forma bağlanır.</p>`,
    ]},
    { b: "Form elemanları", i: [
      `<ul><li>[[<label for="x">]] ile [[id="x"]] eşleşir; etikete tıklayınca alan odaklanır.</li>
       <li>[[<textarea>]] çok satırlı metin, [[<select>]] + [[<option>]] açılır liste, [[<optgroup label="...">]] seçenek grubu.</li>
       <li>[[<fieldset>]] alanları gruplar, [[<legend>]] gruba başlık verir.</li>
       <li>[[<datalist>]] öneri sunar ama elle yazmaya izin verir; [[<input list="...">]] ile bağlanır.</li>
       <li>[[<output>]] hesap sonucunu gösterir.</li></ul>`,
      { b: "Seçim elemanları", demo: `<form>
  <fieldset>
    <legend>Tercihler</legend>
    <p>
      <input type="radio" id="g" name="ogretim" value="gunduz"> <label for="g">Gündüz</label>
      <input type="radio" id="i" name="ogretim" value="ikinci"> <label for="i">İkinci</label>
    </p>
    <p>
      <input type="checkbox" id="s" name="hobi" value="spor"> <label for="s">Spor</label>
      <input type="checkbox" id="m" name="hobi" value="muzik"> <label for="m">Müzik</label>
    </p>
    <label for="sehir">Şehir:</label>
    <input list="sehirler" id="sehir" name="sehir">
    <datalist id="sehirler">
      <option value="İstanbul"><option value="Kocaeli">
    </datalist>
  </fieldset>
  <button>Gönder</button>
</form>` },
      `<p>Radyo düğmelerinde tek seçim, <strong>aynı [[name]]</strong> sayesinde olur. Farklı [[name]] verirsen ikisi birden seçilir.</p>`,
    ]},
    { b: "Input türleri", i: [
      `<table><thead><tr><th>Grup</th><th>type değerleri</th></tr></thead><tbody>
       <tr><td>Metin</td><td>text, password, email, url, tel, search</td></tr>
       <tr><td>Sayı</td><td>number, range (kaydırıcı)</td></tr>
       <tr><td>Tarih ve saat</td><td>date, time, datetime-local, month, week</td></tr>
       <tr><td>Seçim</td><td>checkbox (çoklu), radio (tek), color</td></tr>
       <tr><td>Dosya</td><td>file; [[accept]] tür sınırlar, [[multiple]] çoklu seçim verir</td></tr>
       <tr><td>Düğme</td><td>submit, reset, button, image</td></tr>
       <tr><td>Gizli</td><td>hidden: görünmez ama gönderilir</td></tr></tbody></table>
       <p>[[type="button"]] formu göndermez. [[<button>]] etiketine [[type]] yazmazsan form içinde [[submit]] gibi davranır.</p>`,
    ]},
    { b: "Doğrulama", i: [
      `<p>HTML ile: [[required]], [[pattern]] (regex), [[min]], [[max]], [[step]], [[maxlength]] ve [[email]], [[url]], [[number]] türlerinin kendi denetimi. [[title]], [[pattern]] hatasını açıklar.</p>
       <p>Kendi kuralın için JavaScript: [[submit]] olayını dinle, veri hatalıysa [[event.preventDefault()]] ile gönderimi durdur. Sunucu tarafında doğrulama <strong>her durumda</strong> gerekir.</p>`,
      { b: "JavaScript ile özel doğrulama", demo: `<form id="form1">
  <label for="kullanici">Kullanıcı adı:</label>
  <input type="text" id="kullanici" name="kullanici" required>
  <button type="submit">Gönder</button>
</form>
<p id="hata" style="color:#b00020"></p>

<script>
document.getElementById("form1").addEventListener("submit", function (event) {
  const alan = document.getElementById("kullanici");
  const hata = document.getElementById("hata");
  hata.textContent = "";
  if (alan.value.length < 5) {
    hata.textContent = "En az 5 karakter yaz.";
    event.preventDefault(); // gönderimi durdurur
  }
});
</script>` },
      { not: `Slayttaki bir örnekte telefon alanı [[pattern="[0-9]{10}"]] iken ipucu metni 11 haneli ([[05331234567]]). İpucunu aynen yazan kullanıcı doğrulamadan geçemez.` },
    ]},
  ],
  gorevler: [
    { id: "form-temel", b: "Etiketli kayıt formu", g: `<p>[[/kayit]] adresine POST ile giden bir form yaz: zorunlu <strong>ad</strong> alanı (metin), zorunlu <strong>e-posta</strong> alanı (doğru input türüyle) ve gönder düğmesi. Alanların [[name]] değerleri [[ad]] ve [[eposta]] olsun; her alanın eşleşen bir [[<label>]]'ı olsun.</p>`,
      kod: `<form>

</form>`,
      cozum: `<form action="/kayit" method="post">
  <label for="ad">Ad:</label>
  <input type="text" id="ad" name="ad" required>

  <label for="eposta">E-posta:</label>
  <input type="email" id="eposta" name="eposta" required>

  <button type="submit">Gönder</button>
</form>`,
      ipucu: "label'ın for değeri input'un id değeriyle aynı olmalı; name ise sunucuya giden addır.",
      t: [
        ["action ve method doğru", h => { const f = h.$("form"); return !!f && f.getAttribute("action") === "/kayit" && f.method === "post"; }],
        ["ad alanı zorunlu", h => { const x = h.$('[name="ad"]'); return !!x && x.required; }],
        ["eposta alanı email türünde ve zorunlu", h => { const x = h.$('[name="eposta"]'); return !!x && x.type === "email" && x.required; }],
        ["Her alanın label'ı var", h => ["ad", "eposta"].every(n => { const x = h.$('[name="' + n + '"]'); return !!x && x.labels.length > 0; })],
        ["Gönder düğmesi", h => !!h.$('form button:not([type]), form button[type="submit"], form input[type="submit"]')],
      ]},
    { id: "form-radyo", b: "Çalışmayan radyo düğmeleri", g: `<p>Bu formda iki seçenek aynı anda işaretlenebiliyor ve seçim sunucuya gitmiyor. İkisini [[name="ogretim"]] ile grupla, [[value]] değerlerini [[gunduz]] ve [[ikinci]] yap, <strong>Gündüz</strong> baştan işaretli gelsin.</p>`,
      kod: `<form>
  <input type="radio" id="g"> <label for="g">Gündüz</label>
  <input type="radio" id="i"> <label for="i">İkinci öğretim</label>
  <button>Gönder</button>
</form>`,
      cozum: `<form>
  <input type="radio" id="g" name="ogretim" value="gunduz" checked> <label for="g">Gündüz</label>
  <input type="radio" id="i" name="ogretim" value="ikinci"> <label for="i">İkinci öğretim</label>
  <button>Gönder</button>
</form>`,
      ipucu: "Ön seçim için checked niteliği yeter.",
      t: [
        ["İki radyo da name=\"ogretim\"", h => h.$$('input[type="radio"][name="ogretim"]').length === 2],
        ["value değerleri doğru", h => h.$$('input[type="radio"]').map(x => x.value).join() === "gunduz,ikinci"],
        ["Gündüz baştan işaretli", h => { const x = h.$("#g"); return !!x && x.defaultChecked && x.checked; }],
        ["İkinciyi seçince Gündüz kalkıyor", h => { h.$("#i").click(); return !h.$("#g").checked && h.$("#i").checked; }],
      ]},
    { id: "form-dosya", b: "Dosya yükleme formu", g: `<p>Form dosyanın içeriğini göndermiyor. Yöntemi ve [[enctype]]'ı düzelt. Dosya alanı yalnız PNG ve JPEG kabul etsin, birden çok dosya seçilebilsin.</p>`,
      kod: `<form action="/upload">
  <label for="resim">Resimler:</label>
  <input type="file" id="resim" name="resim">
  <button type="submit">Yükle</button>
</form>`,
      cozum: `<form action="/upload" method="post" enctype="multipart/form-data">
  <label for="resim">Resimler:</label>
  <input type="file" id="resim" name="resim" accept="image/png, image/jpeg" multiple>
  <button type="submit">Yükle</button>
</form>`,
      ipucu: "GET ile dosya gitmez. accept değerinde türler virgülle ayrılır.",
      t: [
        ["method post", h => h.$("form").method === "post"],
        ["enctype multipart/form-data", h => h.$("form").enctype === "multipart/form-data"],
        ["accept yalnız PNG ve JPEG", h => { const a = h.$('input[type="file"]').accept.toLowerCase(); const d = a.split(",").map(x => x.trim()).filter(Boolean); return /png/.test(a) && /jpe?g/.test(a) && d.every(x => ["image/png", "image/jpeg", ".png", ".jpg", ".jpeg"].includes(x)); }],
        ["multiple var", h => h.$('input[type="file"]').multiple],
      ]},
    { id: "form-sinir", b: "HTML ile doğrulama", g: `<p>JavaScript yazmadan şu kuralları koy: <strong>yas</strong> 18 ile 99 arasında sayı; <strong>kullanici</strong> en az 5 karakter, yalnız harf ve rakam. İkisi de zorunlu.</p>`,
      kod: `<form>
  <label for="yas">Yaş:</label>
  <input id="yas" name="yas">

  <label for="kullanici">Kullanıcı adı:</label>
  <input id="kullanici" name="kullanici">

  <button>Gönder</button>
</form>`,
      cozum: `<form>
  <label for="yas">Yaş:</label>
  <input type="number" id="yas" name="yas" min="18" max="99" required>

  <label for="kullanici">Kullanıcı adı:</label>
  <input type="text" id="kullanici" name="kullanici" pattern="[A-Za-z0-9]{5,}"
         title="En az 5 harf veya rakam" required>

  <button>Gönder</button>
</form>`,
      ipucu: "Regex: [A-Za-z0-9]{5,} beş ya da daha çok harf/rakam demektir.",
      t: [
        ["Boş form geçersiz", h => { h.yaz("#yas", ""); h.yaz("#kullanici", ""); return !h.$("#yas").validity.valid && !h.$("#kullanici").validity.valid; }],
        ["17 reddediliyor, 18 kabul", h => { h.yaz("#yas", "17"); const a = h.$("#yas").validity.valid; h.yaz("#yas", "18"); return !a && h.$("#yas").validity.valid; }],
        ["100 reddediliyor, 99 kabul", h => { h.yaz("#yas", "100"); const a = h.$("#yas").validity.valid; h.yaz("#yas", "99"); return !a && h.$("#yas").validity.valid; }],
        ["ali1 kısa, ali12 geçerli", h => { h.yaz("#kullanici", "ali1"); const e = h.$("#kullanici"), a = e.validity.valid && !(e.minLength > 4); h.yaz("#kullanici", "ali12"); return !a && h.$("#kullanici").validity.valid; }],
        ["ali_12 reddediliyor", h => { h.yaz("#kullanici", "ali_12"); return !h.$("#kullanici").validity.valid; }],
      ]},
    { id: "form-js", b: "Gönderimi JavaScript ile durdur", g: `<p>Ad 3 karakterden kısaysa form gönderilmesin ve [[#hata]] içinde bir uyarı görünsün. 3 karakter ve üstünde uyarı silinsin, form normal gönderilsin. Baştaki ve sondaki boşluklar sayılmasın.</p>`,
      kod: `<form id="frm">
  <label for="ad">Ad:</label>
  <input id="ad" name="ad">
  <button>Gönder</button>
</form>
<p id="hata"></p>

<script>
document.getElementById("frm").addEventListener("submit", function (event) {
  // kodunu buraya yaz
});
</script>`,
      cozum: `<form id="frm">
  <label for="ad">Ad:</label>
  <input id="ad" name="ad">
  <button>Gönder</button>
</form>
<p id="hata"></p>

<script>
document.getElementById("frm").addEventListener("submit", function (event) {
  const ad = document.getElementById("ad").value.trim();
  const hata = document.getElementById("hata");
  if (ad.length < 3) {
    hata.textContent = "Ad en az 3 karakter olmalı.";
    event.preventDefault();
  } else {
    hata.textContent = "";
  }
});
</script>`,
      ipucu: "value.trim() boşlukları atar. Durdurmak için event.preventDefault() çağır.",
      t: [
        ["“Al” gönderilmiyor", h => { h.yaz("#ad", "Al"); const g = h.gonder("#frm"); return !!g && g.durduruldu; }],
        ["Uyarı yazıyor", h => { h.yaz("#ad", "Al"); h.gonder("#frm"); return h.$("#hata").textContent.trim().length > 0; }],
        ["Yalnız boşluk gönderilmiyor", h => { h.yaz("#ad", "     "); const g = h.gonder("#frm"); return !!g && g.durduruldu; }],
        ["“Ali” gönderiliyor ve uyarı siliniyor", h => { h.yaz("#ad", "Ali"); const g = h.gonder("#frm"); return !!g && !g.durduruldu && h.$("#hata").textContent.trim() === ""; }],
      ]},
  ],
  sorular: [
    { s: "[[readonly]] ile [[disabled]] arasındaki temel fark nedir?", o: ["readonly gönderilir, disabled gönderilmez", "disabled gönderilir, readonly gönderilmez", "İkisi de gönderilmez", "Fark yalnız renktedir"], d: 0, a: "İkisi de değiştirilemez; ayrım form gönderiminde ortaya çıkar." },
    { s: "Sunucuya gidecek verinin adını hangi nitelik belirler?", o: ["[[id]]", "[[name]]", "[[class]]", "[[for]]"], d: 1, a: "[[name]] yoksa alan gönderilmez. [[id]] label ve JavaScript içindir." },
    { s: "Radyo düğmelerinden yalnız birinin seçilebilmesi için ne gerekir?", o: ["Aynı [[id]]", "Aynı [[value]]", "Aynı [[name]]", "Aynı [[class]]"], d: 2, a: "Gruplama [[name]] ile yapılır. [[id]] sayfada benzersiz olmalıdır." },
    { s: "Dosya yükleyen form için doğru ikili hangisidir?", o: ["get + text/plain", "post + multipart/form-data", "get + multipart/form-data", "post + application/x-www-form-urlencoded"], d: 1, a: "Dosya içeriği gövdede, multipart biçiminde taşınır." },
    { s: "Parola gönderen bir formda neden POST seçilir?", o: ["Veri URL'de görünmez, gövdede gider", "POST veriyi kendiliğinden şifreler", "GET form göndermez", "POST doğrulamayı kapatır"], d: 0, a: "POST şifreleme yapmaz; şifreleme HTTPS ile olur. Farkı, verinin adres çubuğunda ve geçmişte görünmemesidir." },
    { s: "Bu form gönderilince hangi veri gider?", k: `<form>
  <input name="a" value="1">
  <input id="b" value="2">
  <input name="c" value="3" disabled>
</form>`, o: ["a=1", "a=1&b=2", "a=1&c=3", "a=1&b=2&c=3"], d: 0, a: "b'nin [[name]] niteliği yok, c ise [[disabled]]. İkisi de gönderilmez." },
    { s: "[[<label for=\"mail\">]] hangi alanla eşleşir?", o: ["[[name=\"mail\"]] olanla", "[[id=\"mail\"]] olanla", "[[class=\"mail\"]] olanla", "[[type=\"mail\"]] olanla"], d: 1, a: "[[for]] değeri [[id]] ile eşleşir." },
    { s: "Kullanıcıya öneri sunan ama serbest yazmaya da izin veren eleman hangisidir?", o: ["[[<select>]]", "[[<datalist>]]", "[[<fieldset>]]", "[[<output>]]"], d: 1, a: "[[<select>]] yalnız listedekilerden seçtirir." },
    { s: "[[placeholder]] için hangisi doğrudur?", o: ["label yerine geçer", "Form gönderilince sunucuya gider", "İpucudur, label'ın yerini tutmaz", "Alanı zorunlu yapar"], d: 2, a: "Yazmaya başlayınca kaybolur ve gönderilmez; bu yüzden label ayrıca gerekir." },
    { s: "HTML5 doğrulamasını bütün form için kapatan nitelik hangisidir?", y: ["novalidate"], a: "[[<form novalidate>]]. Tek düğme için olanı [[formnovalidate]]'tir." },
    { s: "[[submit]] olayında gönderimi durduran çağrı hangisidir?", o: ["[[event.stop()]]", "[[event.preventDefault()]]", "[[form.reset()]]", "[[return form]]"], d: 1, a: "[[preventDefault()]] tarayıcının varsayılan davranışını, yani gönderimi engeller." },
    { s: "[[pattern=\"[A-Za-z]{3,}\"]] hangi değeri kabul eder?", o: ["ab", "abc1", "Web", "12345"], d: 2, a: "En az 3 karakter ve yalnız harf. ab kısa, diğer ikisinde rakam var." },
    { s: "Formun dışındaki bir gönder düğmesi [[id=\"f1\"]] olan forma nasıl bağlanır?", o: ["[[form=\"f1\"]]", "[[for=\"f1\"]]", "[[action=\"f1\"]]", "[[list=\"f1\"]]"], d: 0, a: "[[form]] niteliği form id'sini alır. [[for]] label'a, [[list]] datalist'e aittir." },
    { s: "HTML5 doğrulaması varken sunucuda yeniden doğrulamak neden gerekir?", o: ["Tarayıcı denetimi atlatılabilir", "HTML5 doğrulaması yalnız mobilde çalışır", "Sunucu HTML okuyamaz", "Gerekmez"], d: 0, a: "Kullanıcı kodu değiştirebilir ya da isteği doğrudan gönderebilir." },
  ],
});
