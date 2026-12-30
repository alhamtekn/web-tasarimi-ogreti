// Konu verisi: CSS, JavaScript (DOM), JavaScript (dil), tasarım ilkeleri.
KONULAR.push({
  id: "css", ad: "CSS", etiket: "{ }", ozet: "Seçiciler, öncelik, !important, kutu, menü",
  bolumler: [
    { b: "Kuralın yapısı", i: [
      `<p>Bir CSS kuralı <strong>seçici</strong> ve <strong>bildirim bloğundan</strong> oluşur: [[h2, p { font-style: italic; color: blue; }]]. Bildirim [[özellik: değer]] biçimindedir ve noktalı virgülle ayrılır. Son noktalı virgül zorunlu değildir ama yazılması önerilir; sonradan satır eklenince unutulmaz. CSS yorumu [[/* ... */]] ile yazılır.</p>`,
    ]},
    { b: "Seçiciler", i: [
      `<table><thead><tr><th>Seçici</th><th>Örnek</th><th>Neyi seçer</th></tr></thead><tbody>
       <tr><td>Evrensel</td><td>[[*]]</td><td>Her öğeyi</td></tr>
       <tr><td>Tip</td><td>[[p]]</td><td>Bütün p öğelerini</td></tr>
       <tr><td>Sınıf</td><td>[[.giris]]</td><td>[[class="giris"]] olan her öğeyi</td></tr>
       <tr><td>Öğe + sınıf</td><td>[[p.giris]]</td><td>Yalnız giris sınıflı p'leri</td></tr>
       <tr><td>Kimlik</td><td>[[#adi]]</td><td>[[id="adi"]] olan tek öğeyi</td></tr>
       <tr><td>Gruplama</td><td>[[h1, h2, p]]</td><td>Listedeki hepsini</td></tr></tbody></table>`,
      { b: "Seçicileri dene", demo: `<style>
  h1, p { font-family: Arial, sans-serif; }
  .center { text-align: center; color: red; }
  p.large { font-size: 200%; }
  #ozel { background-color: yellow; }
</style>
<h1 class="center">Başlık</h1>
<p>Düz paragraf</p>
<p class="center large">İki sınıflı paragraf</p>
<p id="ozel">Kimlikli paragraf</p>` },
      `<p>Bir öğe birden çok sınıf alabilir; adlar boşlukla ayrılır: [[class="center large"]].</p>`,
      { not: `Slayttaki ilk id örneğinde kural [[#para1]], öğe ise [[id="param1"]]. Adlar aynı olmadığı için o kural <strong>uygulanmaz</strong>. Seçici ile id harfi harfine eşleşmeli.` },
    ]},
    { b: "CSS nereye yazılır?", i: [
      `<ol><li><strong>Satır içi (inline):</strong> [[<p style="color: blue;">]]. Bakımı zor.</li>
       <li><strong>Dahili (internal):</strong> [[<head>]] içinde [[<style>]].</li>
       <li><strong>Harici (external):</strong> [[<link rel="stylesheet" href="stil.css">]]. Önerilen yol: tekrar kullanılır, önbelleğe alınır.</li></ol>`,
    ]},
    { b: "Basamaklama: çakışınca kim kazanır?", i: [
      `<p>Slayttaki öncelik sırası, yüksekten düşüğe: satır içi stil → sayfadaki [[<style>]] → harici dosya → kullanıcının tarayıcı ayarı → tarayıcı varsayılanı.</p>
       <p>Aynı öğeye farklı seçiciler uyuyorsa: <strong>id > class > tip</strong>. [[!important]] hepsini geçer. İki [[!important]] çakışırsa yine id > class > tip sırası işler. Güç de eşitse sonra yazılan kazanır.</p>`,
      { w: "css" },
      { not: `“Dahili, hariciyi yener” kuralı seçiciler eşit güçteyken ve [[<style>]], [[<link>]]'ten sonra yazıldığında geçerlidir. Harici dosyadaki [[#para1]], sayfadaki [[p]] kuralını yener; slayttaki ornek7 bunu gösterir.` },
    ]},
    { b: "div ve span", i: [
      `<p>İkisi de anlam taşımaz, stil için yer tutar. [[<div>]] blok öğedir, satırı kaplar. [[<span>]] satır içidir, metnin içinde kalır.</p>`,
      { b: "span ile metnin bir parçasını boya", demo: `<style>
  .turuncu { color: darkorange; }
  .beyaz { color: white; }
  .turuncu-zemin { background-color: orange; }
</style>
<div class="turuncu">
  Serpme kahvaltı:
  <span class="beyaz turuncu-zemin">300 TL</span>
</div>` },
    ]},
    { b: "Renk ve ölçü", i: [
      `<ul><li>Renk: ad ([[red]]), HEX ([[#FF0000]]), [[rgb(255, 0, 0)]], [[rgba(255, 0, 0, 0.5)]], [[hsl(0, 100%, 50%)]]. Alfa 0 tam şeffaf, 1 tam opaktır.</li>
       <li>[[rem]] kök yazı boyutuna, [[em]] öğenin kendi yazı boyutuna (font-size için üst öğeye) göredir. Kök 16px ise 2.5rem = 40px.</li>
       <li>[[font-family]] için yedek yazı tipi verilir: [[Arial, Helvetica, sans-serif]].</li>
       <li>Resim taşmasın diye: [[max-width: 100%; height: auto;]].</li></ul>`,
    ]},
    { b: "Kutu modeli, menü ve medya sorgusu", i: [
      { not: `Bu başlık elindeki CSS slaytında yok. İzlencede 11. ve 12. haftada “CSS Menü İşlemleri” ve “Temel CSS3” geçtiği için eklendi.` },
      `<p>İçten dışa: içerik → [[padding]] → [[border]] → [[margin]]. Varsayılanda ([[content-box]]) [[width]] yalnız içeriktir. [[width: 200px; padding: 20px; border: 5px solid]] için görünen genişlik 200 + 40 + 10 = <strong>250px</strong>. [[box-sizing: border-box]] ile 200px kalır.</p>`,
      { b: "Yatay menü", demo: `<style>
  .menu { display: flex; list-style: none; margin: 0; padding: 0; background: #1d3557; }
  .menu a { display: block; padding: 12px 18px; color: white; text-decoration: none; }
  .menu a:hover { background: #457b9d; }
  @media (max-width: 400px) {
    .menu { flex-direction: column; }
  }
</style>
<nav>
  <ul class="menu">
    <li><a href="#">Ana sayfa</a></li>
    <li><a href="#">Ürünler</a></li>
    <li><a href="#">İletişim</a></li>
  </ul>
</nav>` },
      `<p>[[display: none]] öğeyi yerinden de kaldırır; [[visibility: hidden]] gizler ama yeri boş kalır.</p>`,
    ]},
  ],
  gorevler: [
    { id: "css-secici", b: "Doğru seçiciyi yaz", g: `<p>HTML'e dokunmadan: bütün [[p]]'ler lacivert ([[navy]]), [[uyari]] sınıflı öğeler kırmızı ([[red]]), [[id="kampanya"]] olan öğenin zemini sarı ([[yellow]]) olsun.</p>`,
      kod: `<style>

</style>
<p>Birinci paragraf</p>
<p class="uyari">Stok tükeniyor</p>
<span class="uyari">Son gün</span>
<p id="kampanya">Kampanya</p>`,
      cozum: `<style>
  p { color: navy; }
  .uyari { color: red; }
  #kampanya { background-color: yellow; }
</style>
<p>Birinci paragraf</p>
<p class="uyari">Stok tükeniyor</p>
<span class="uyari">Son gün</span>
<p id="kampanya">Kampanya</p>`,
      ipucu: "Sınıf nokta, id kare ile seçilir.",
      t: [
        ["Düz paragraf lacivert", h => h.stil(h.$("p"), "color") === "rgb(0, 0, 128)"],
        ["Uyarı sınıflı p ve span kırmızı", h => h.$$(".uyari").length === 2 && h.$$(".uyari").every(x => h.stil(x, "color") === "rgb(255, 0, 0)")],
        ["Kampanya zemini sarı", h => h.stil(h.$("#kampanya"), "backgroundColor") === "rgb(255, 255, 0)"],
        ["Satır içi stil kullanılmamış", h => h.$$("[style]").length === 0],
      ]},
    { id: "css-oncelik", b: "Önceliği kullan", g: `<p>Paragraf şu an kırmızı. [[!important]] ve satır içi stil kullanmadan, var olan iki kuralı silmeden <strong>yeşil</strong> ([[green]]) yap.</p>`,
      kod: `<style>
  .not { color: red; }
  p { color: black; }

</style>
<p id="sonuc" class="not">Beni yeşil yap</p>`,
      cozum: `<style>
  .not { color: red; }
  p { color: black; }
  #sonuc { color: green; }
</style>
<p id="sonuc" class="not">Beni yeşil yap</p>`,
      ipucu: "Sınıfı yenen seçici hangisi? Öğenin id'si hazır.",
      t: [
        ["Paragraf yeşil", h => h.stil(h.$("p"), "color") === "rgb(0, 128, 0)"],
        ["!important yok", h => !/!\s*important/i.test(h.S)],
        ["Satır içi stil yok", h => !h.$("p").hasAttribute("style")],
        ["Eski kurallar duruyor", h => /\.not\s*\{\s*color:\s*red/.test(h.S) && /\bp\s*\{\s*color:\s*black/.test(h.S)],
      ]},
    { id: "css-tablo", b: "Zebra tablo", g: `<p>Tablo kenarlıkları birleşik olsun; hücrelerde 1px siyah kenarlık ve 8px iç boşluk olsun. Gövdedeki <strong>çift</strong> satırların zemini [[#f2f2f2]] olsun.</p>`,
      kod: `<style>

</style>
<table>
  <thead><tr><th>Ad</th><th>Not</th></tr></thead>
  <tbody>
    <tr><td>Ahmet</td><td>85</td></tr>
    <tr><td>Ayşe</td><td>90</td></tr>
    <tr><td>Mehmet</td><td>78</td></tr>
  </tbody>
</table>`,
      cozum: `<style>
  table { border-collapse: collapse; }
  th, td { border: 1px solid black; padding: 8px; }
  tbody tr:nth-child(even) { background-color: #f2f2f2; }
</style>
<table>
  <thead><tr><th>Ad</th><th>Not</th></tr></thead>
  <tbody>
    <tr><td>Ahmet</td><td>85</td></tr>
    <tr><td>Ayşe</td><td>90</td></tr>
    <tr><td>Mehmet</td><td>78</td></tr>
  </tbody>
</table>`,
      ipucu: "nth-child(even) çift, nth-child(odd) tek satırları seçer.",
      t: [
        ["Kenarlıklar birleşik", h => h.stil(h.$("table"), "borderCollapse") === "collapse"],
        ["th ve td kenarlıklı", h => h.$$("th, td").every(x => h.stil(x, "borderTopStyle") === "solid" && h.stil(x, "borderTopColor") === "rgb(0, 0, 0)")],
        ["İç boşluk 8px", h => h.$$("th, td").every(x => h.stil(x, "paddingTop") === "8px" && h.stil(x, "paddingLeft") === "8px")],
        ["Yalnız ikinci gövde satırı gri", h => { const gri = x => h.stil(x, "backgroundColor") === "rgb(242, 242, 242)"; return h.$$("tbody tr").map(x => gri(x) || [...x.cells].every(gri)).join() === "false,true,false"; }],
      ]},
    { id: "css-kart", b: "Kutu modeli", g: `<p>[[.kart]] için [[width: 200px]], 20px iç boşluk ve 5px kenarlık isteniyor ama kartın toplam genişliği tam <strong>200px</strong> olmalı.</p>`,
      kod: `<style>
  .kart {
    width: 200px;
    background: #eef;
  }
</style>
<div class="kart">Ürün kartı</div>`,
      cozum: `<style>
  .kart {
    width: 200px;
    background: #eef;
    padding: 20px;
    border: 5px solid #336;
    box-sizing: border-box;
  }
</style>
<div class="kart">Ürün kartı</div>`,
      ipucu: "width'i küçültmek yerine box-sizing değerini değiştir.",
      t: [
        ["width bildirimi 200px", h => /width\s*:\s*200px/.test(h.S)],
        ["İç boşluk 20px", h => h.stil(h.$(".kart"), "paddingLeft") === "20px" && h.stil(h.$(".kart"), "paddingTop") === "20px"],
        ["Kenarlık 5px", h => Math.abs(parseFloat(h.stil(h.$(".kart"), "borderLeftWidth")) - 5) < 0.7],
        ["Toplam genişlik 200px", h => Math.round(h.$(".kart").getBoundingClientRect().width) === 200],
      ]},
    { id: "css-menu", b: "Yatay menü", g: `<p>Listeyi yatay menüye çevir: maddeler yan yana, liste işaretleri yok, bağlantıların altı çizgisiz ve en az 10px iç boşluklu.</p>`,
      kod: `<style>

</style>
<nav>
  <ul class="menu">
    <li><a href="#">Ana sayfa</a></li>
    <li><a href="#">Ürünler</a></li>
    <li><a href="#">İletişim</a></li>
  </ul>
</nav>`,
      cozum: `<style>
  .menu { display: flex; list-style: none; padding: 0; margin: 0; }
  .menu a { display: block; padding: 10px 16px; text-decoration: none; }
  .menu a:hover { background: #ddd; }
</style>
<nav>
  <ul class="menu">
    <li><a href="#">Ana sayfa</a></li>
    <li><a href="#">Ürünler</a></li>
    <li><a href="#">İletişim</a></li>
  </ul>
</nav>`,
      ipucu: "display: flex öğeyi değil, çocuklarını yan yana dizer; yani ul'ye yazılır.",
      t: [
        ["Maddeler aynı hizada", h => { const y = h.$$(".menu li").map(x => Math.round(x.getBoundingClientRect().top)); return y.length === 3 && y.every(v => v === y[0]); }],
        ["Liste işareti yok", h => h.stil(h.$(".menu li"), "listStyleType") === "none" || h.stil(h.$(".menu li"), "display") !== "list-item"],
        ["Alt çizgi yok", h => h.$$(".menu a").every(a => h.stil(a, "textDecorationLine") === "none")],
        ["En az 10px iç boşluk", h => h.$$(".menu a").every(a => parseFloat(h.stil(a, "paddingLeft")) >= 10 && parseFloat(h.stil(a, "paddingTop")) >= 10)],
      ]},
  ],
  sorular: [
    { s: "[[p.giris]] seçicisi neyi seçer?", o: ["Bütün p öğelerini", "Sınıfı giris olan bütün öğeleri", "Yalnız sınıfı giris olan p öğelerini", "id'si giris olan p'yi"], d: 2, a: "Öğe adı ve sınıf boşluksuz yazılınca ikisi birden aranır." },
    { s: "id ve class seçicileri hangi karakterlerle başlar?", o: ["id [[.]] · class [[#]]", "id [[#]] · class [[.]]", "id [[*]] · class [[#]]", "id [[@]] · class [[.]]"], d: 1, a: "[[#adi]] kimlik, [[.adi]] sınıftır." },
    { s: "Paragrafın rengi ne olur?", k: `<style> p { color: red; } </style>
<p style="color: black;">Merhaba</p>`, o: ["Kırmızı", "Siyah", "Mavi", "Tarayıcı varsayılanı, stil çakıştığı için"], d: 1, a: "Satır içi stil, [[<style>]] içindeki kuraldan önceliklidir." },
    { s: "Paragrafın zemini hangi renk olur?", k: `#myid    { background-color: blue; }
.myclass { background-color: gray; }
p        { background-color: red !important; }

<p id="myid" class="myclass">Metin</p>`, o: ["Mavi", "Gri", "Kırmızı", "Şeffaf"], d: 2, a: "Tek [[!important]] tip seçicide ama yine de id ve class kurallarını geçer." },
    { s: "Üç kuralda da [[!important]] varsa zemin hangi renk olur?", k: `#myid    { background-color: blue !important; }
.myclass { background-color: gray !important; }
p        { background-color: red !important; }

<p id="myid" class="myclass">Metin</p>`, o: ["Mavi", "Gri", "Kırmızı", "Son yazılan kırmızı kazanır"], d: 0, a: "[[!important]] eşitlenince yine id > class > tip sırası işler." },
    { s: "Satır içi [[green]] zemin ile [[p { background-color: red !important; }]] çakışırsa ne olur?", o: ["Yeşil", "Kırmızı", "İkisi karışır", "Kural geçersiz olur"], d: 1, a: "[[!important]], [[!important]] taşımayan satır içi stili de geçer." },
    { s: "Harici dosyada [[#para1 {color: purple}]], sayfadaki [[<style>]] içinde [[p {color: red}]] var. [[<p id=\"para1\">]] ne renk olur?", o: ["Mor", "Kırmızı", "Siyah", "Mavi"], d: 0, a: "Seçici gücü yerden önce gelir: id, tip seçiciyi yener. Dahili/harici sırası eşit güçte işe yarar." },
    { s: "CSS kurallarının yerlerine göre öncelik sırası (yüksekten düşüğe) hangisidir?", o: ["Harici → dahili → satır içi", "Satır içi → dahili → harici → tarayıcı varsayılanı", "Tarayıcı varsayılanı → satır içi → harici", "Dahili → satır içi → harici"], d: 1, a: "Slayttaki sıra: öğenin style özniteliği, sayfadaki style, harici dosya, kullanıcı ayarı, tarayıcı varsayılanı." },
    { s: "Metnin içindeki tek bir kelimeyi renklendirmek için hangisi uygundur?", o: ["[[<div>]]", "[[<span>]]", "[[<hr>]]", "[[<section>]]"], d: 1, a: "span satır içidir. div blok olduğu için kelimeyi ayrı satıra atar." },
    { s: "[[h1, h2, p { color: red; }]] nedir?", o: ["Gruplama seçici", "Evrensel seçici", "Yalnız h1 içindeki p'yi seçen kural", "Geçersiz kural"], d: 0, a: "Virgül, aynı bildirimi birden çok seçiciye uygular." },
    { s: "Hangisi yarı saydam kırmızıdır?", o: ["[[rgb(255, 0, 0)]]", "[[#FF0000]]", "[[rgba(255, 0, 0, 0.5)]]", "[[rgba(255, 0, 0, 1)]]"], d: 2, a: "Alfa 0.5 yarı saydam, 1 tam opaktır." },
    { s: "Kök yazı boyutu 16px iken [[2.5rem]] kaç px eder?", y: ["40", "40px"], a: "2.5 × 16 = 40." },
    { s: "[[content-box]]'ta görünen toplam genişlik kaç px'tir?", k: `width: 300px;
padding: 10px;
border: 2px solid;`, y: ["324", "324px"], a: "300 + 2·10 + 2·2 = 324." },
    { s: "Bir öğede iki sınıf birden nasıl yazılır?", o: ["[[class=\"a, b\"]]", "[[class=\"a b\"]]", "[[class=\"a\" class=\"b\"]]", "[[class=\"a.b\"]]"], d: 1, a: "Sınıf adları boşlukla ayrılır." },
  ],
});

KONULAR.push({
  id: "js", ad: "JavaScript: sayfa ve olaylar", etiket: "onclick", ozet: "Olaylar, fonksiyon, DOM, innerHTML / outerHTML",
  bolumler: [
    { b: "İlk program", i: [
      `<p>Düğmeye bas, sonra [[outerHTML]]'i [[innerHTML]] yapıp yeniden dene. Fark: [[outerHTML]] etiketin <strong>kendisini de</strong> değiştirir, [[innerHTML]] yalnız içini.</p>`,
      { b: "Merhaba dünya", demo: `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="utf-8">
  <title>Merhaba</title>
  <script>
    function merhabaDe() {
      var msg;
      msg = document.getElementById("mesaj");
      msg.outerHTML = "<h1>Merhaba Dünya!</h1>";
    }
  </script>
</head>
<body>
  <h3 id="mesaj">Selam için düğmeye bas.</h3>
  <input type="button" value="Tıkla" onclick="merhabaDe();">
</body>
</html>` },
      `<ol><li>Tıklama bir <strong>olaydır</strong>. [[onclick]] içindeki kod <strong>olay işleyicisidir</strong>.</li>
       <li>[[getElementById("mesaj")]] o id'ye sahip öğenin nesnesini döndürür.</li>
       <li>[[=]] sağdaki değeri soldaki değişkene ya da özelliğe atar.</li></ol>`,
    ]},
    { b: "Fonksiyon", i: [
      `<p>Tanım: [[function topla(a, b) { return a + b; }]]. Çağrı: [[topla(3, 5)]]. Tanımdaki adlar <strong>parametre</strong> (a, b), çağrıdaki değerler <strong>argümandır</strong> (3, 5).</p>
       <p>Fonksiyon tanımları [[<head>]] içindeki [[<script>]]'e ya da harici dosyaya yazılır: [[<script src="app.js">]].</p>`,
    ]},
    { b: "Değişken ve tanımlayıcı", i: [
      `<ul><li>JavaScript <strong>dinamik tiplidir</strong>: tür yazılmaz, atanan değerden belirlenir.</li>
       <li>Ad; harf, rakam, [[$]] ve [[_]] içerir, <strong>rakamla başlamaz</strong>, ayrılmış sözcük olamaz.</li>
       <li>Büyük/küçük harf duyarlıdır: [[Ad]] ve [[ad]] farklıdır.</li>
       <li>Önerilen yazım camelCase: [[firstName]], [[daysInMonth]].</li></ul>`,
    ]},
    { b: "DOM", i: [
      `<p>DOM (Document Object Model), sayfadaki her şeyi bir <strong>düğüm ağacı</strong> olarak modeller. Düğüm türleri: öğe, metin, nitelik. Kökte [[document]] nesnesi vardır. DOM düğümlerini değiştirerek sayfayı güncellemeye <strong>dinamik HTML</strong> denir.</p>
       <p>Düğüme ulaşmanın üç yolu: kökten ([[document]]) aşağı inmek, kullanıcının etkileştiği düğümden ([[this]]) yola çıkmak, [[getElementById]] ile doğrudan almak.</p>
       <p>Nesnede <strong>özellik</strong> bir niteliktir ([[document.title]]), <strong>yöntem</strong> bir davranıştır ve parantezle çağrılır ([[form.reset()]]).</p>`,
    ]},
    { b: "Form verisini okumak", i: [
      { b: "E-posta adresi oluşturucu", demo: `<script>
function epostaOlustur(form) {
  document.getElementById("email").innerHTML =
    form.elements["ad"].value + "." +
    form.elements["soyad"].value + "@ornek.edu.tr";
  form.reset();
  form.elements["ad"].focus();
}
</script>
<form>
  Ad: <input type="text" id="ad" size="15"><br><br>
  Soyad: <input type="text" id="soyad" size="15"><br><br>
  <input type="button" value="E-posta oluştur"
         onclick="epostaOlustur(this.form);">
</form>
<p id="email"></p>` },
      `<p>[[this.form]] düğmenin içinde bulunduğu formdur. [[value]] alanın içeriğini verir, [[reset()]] formu ilk haline döndürür, [[focus()]] imleci alana koyar.</p>`,
    ]},
    { b: "Fare olayları ve nitelik değiştirme", i: [
      { b: "Işık aç / kapat", demo: `<script>
function acKapa(durum) {
  var lamba = document.getElementById("lamba");
  if (durum == "ac") {
    lamba.style.backgroundColor = "gold";
    lamba.innerHTML = "Açık";
  } else {
    lamba.style.backgroundColor = "gray";
    lamba.innerHTML = "Kapalı";
  }
}
</script>
<p id="lamba" style="background-color:gray; padding:20px; width:80px;"
   onmouseover="this.style.outline='3px solid black';"
   onmouseout="this.style.outline='none';">Kapalı</p>
<button onclick="acKapa('ac')">Işığı aç</button>
<button onclick="acKapa('kapat')">Işığı kapat</button>` },
      `<p>CSS'teki [[background-color]], JavaScript'te [[style.backgroundColor]] olur. Slayttaki örnekte aynı mantık resmin [[src]] niteliğiyle kurulmuş.</p>
       <table><thead><tr><th>Olay</th><th>Ne zaman</th></tr></thead><tbody>
       <tr><td>[[onclick]]</td><td>Tıklanınca</td></tr><tr><td>[[onmouseover]] / [[onmouseout]]</td><td>Fare üstüne gelince / ayrılınca</td></tr>
       <tr><td>[[onload]]</td><td>Sayfa yüklenince</td></tr><tr><td>[[onfocus]]</td><td>Alan odaklanınca</td></tr></tbody></table>`,
      { not: `Slayttaki konum örneğinde [[catch]] bloğu tanımlanmamış [[err]] değişkenini kullanıyor. Doğrusu [[catch (err) { ... }]]. İzin reddi de [[catch]]'e değil, [[getCurrentPosition]]'ın ikinci parametresindeki hata fonksiyonuna düşer.` },
    ]},
  ],
  gorevler: [
    { id: "js-selam", b: "Düğmeye iş ver", g: `<p>Düğmeye basınca [[#mesaj]] öğesinin <strong>içi</strong> “Merhaba Dünya” olsun. Öğenin kendisi [[h3]] olarak kalsın.</p>`,
      kod: `<h3 id="mesaj">Düğmeye bas.</h3>
<button>Selam ver</button>

<script>
function selamVer() {

}
</script>`,
      cozum: `<h3 id="mesaj">Düğmeye bas.</h3>
<button onclick="selamVer();">Selam ver</button>

<script>
function selamVer() {
  document.getElementById("mesaj").innerHTML = "Merhaba Dünya";
}
</script>`,
      ipucu: "İki iş var: düğmeye onclick eklemek ve fonksiyonun içini yazmak.",
      t: [
        ["Tıklamadan önce metin değişmemiş", h => h.$("#mesaj").textContent.trim() === "Düğmeye bas."],
        ["Tıklayınca metin değişiyor", h => { h.$("button").click(); const m = h.$("#mesaj"); return !!m && m.textContent.trim() === "Merhaba Dünya"; }],
        ["Öğe hâlâ h3", h => { const m = h.$("#mesaj"); return !!m && m.tagName === "H3"; }],
      ]},
    { id: "js-sayac", b: "Sayaç", g: `<p>Üç düğme çalışsın: artır, azalt, sıfırla. Sonuç [[#goster]] içinde görünsün. Sayaç 0'dan başlasın ve eksiye inebilsin.</p>`,
      kod: `<div id="goster">0</div>
<button onclick="say('artir')">Artır</button>
<button onclick="say('sifirla')">Sıfırla</button>
<button onclick="say('azalt')">Azalt</button>

<script>
function say(durum) {
  var sayac = 0;

}
</script>`,
      cozum: `<div id="goster">0</div>
<button onclick="say('artir')">Artır</button>
<button onclick="say('sifirla')">Sıfırla</button>
<button onclick="say('azalt')">Azalt</button>

<script>
var sayac = 0;
function say(durum) {
  if (durum == "artir") {
    sayac++;
  } else if (durum == "azalt") {
    sayac--;
  } else {
    sayac = 0;
  }
  document.getElementById("goster").innerHTML = sayac;
}
</script>`,
      ipucu: "sayac fonksiyonun içinde kalırsa her tıklamada yeniden 0 olur. Onu dışarı, global kapsama taşı.",
      t: [
        ["Üç kez artır → 3", h => { const b = h.$$("button"); b[0].click(); b[0].click(); b[0].click(); return h.$("#goster").textContent.trim() === "3"; }],
        ["Bir azalt → 2", h => { h.$$("button")[2].click(); return h.$("#goster").textContent.trim() === "2"; }],
        ["Sıfırla → 0", h => { h.$$("button")[1].click(); return h.$("#goster").textContent.trim() === "0"; }],
        ["Sıfırdan azalt → -1", h => { h.$$("button")[2].click(); return h.$("#goster").textContent.trim() === "-1"; }],
      ]},
    { id: "js-eposta", b: "Formdan e-posta üret", g: `<p>Düğmeye basınca [[#email]] içinde [[ad.soyad@ornek.edu.tr]] yazsın, sonra form temizlensin.</p>`,
      kod: `<form>
  Ad: <input type="text" id="ad">
  Soyad: <input type="text" id="soyad">
  <input type="button" value="Oluştur" onclick="olustur(this.form);">
</form>
<p id="email"></p>

<script>
function olustur(form) {

}
</script>`,
      cozum: `<form>
  Ad: <input type="text" id="ad">
  Soyad: <input type="text" id="soyad">
  <input type="button" value="Oluştur" onclick="olustur(this.form);">
</form>
<p id="email"></p>

<script>
function olustur(form) {
  var ad = form.elements["ad"].value;
  var soyad = form.elements["soyad"].value;
  document.getElementById("email").innerHTML = ad + "." + soyad + "@ornek.edu.tr";
  form.reset();
}
</script>`,
      ipucu: "Metinleri + ile birleştir. Değerleri reset() çağrısından önce oku.",
      t: [
        ["ali + kaya → ali.kaya@ornek.edu.tr", h => { h.yaz("#ad", "ali"); h.yaz("#soyad", "kaya"); h.$('input[type="button"]').click(); return h.$("#email").textContent.trim() === "ali.kaya@ornek.edu.tr"; }],
        ["Form temizleniyor", h => h.$("#ad").value === "" && h.$("#soyad").value === ""],
        ["İkinci denemede yeni adres", h => { h.yaz("#ad", "ece"); h.yaz("#soyad", "ak"); h.$('input[type="button"]').click(); return h.$("#email").textContent.trim() === "ece.ak@ornek.edu.tr"; }],
      ]},
    { id: "js-lamba", b: "Tek düğmeyle aç / kapat", g: `<p>Slayttaki ışık örneğinde iki düğme var. Sen tek düğmeyle yap: her tıklamada [[#lamba]]'nın zemini [[gray]] ile [[gold]] arasında değişsin, düğmenin yazısı da “Işığı aç” / “Işığı kapat” olsun.</p>`,
      kod: `<div id="lamba" style="width:80px; height:80px; background-color:gray;"></div>
<button id="dugme" onclick="degistir()">Işığı aç</button>

<script>
var acik = false;
function degistir() {

}
</script>`,
      cozum: `<div id="lamba" style="width:80px; height:80px; background-color:gray;"></div>
<button id="dugme" onclick="degistir()">Işığı aç</button>

<script>
var acik = false;
function degistir() {
  acik = !acik;
  document.getElementById("lamba").style.backgroundColor = acik ? "gold" : "gray";
  document.getElementById("dugme").innerHTML = acik ? "Işığı kapat" : "Işığı aç";
}
</script>`,
      ipucu: "acik = !acik; durumu tersine çevirir. Sonra if ya da ?: ile rengi seç.",
      t: [
        ["İlk tık: altın rengi", h => { h.$("#dugme").click(); return h.stil(h.$("#lamba"), "backgroundColor") === "rgb(255, 215, 0)"; }],
        ["Düğme “Işığı kapat”", h => h.$("#dugme").textContent.trim() === "Işığı kapat"],
        ["İkinci tık: gri", h => { h.$("#dugme").click(); return h.stil(h.$("#lamba"), "backgroundColor") === "rgb(128, 128, 128)"; }],
        ["Düğme yeniden “Işığı aç”", h => h.$("#dugme").textContent.trim() === "Işığı aç"],
      ]},
    { id: "js-tablo", b: "Lab tarzı: forma satır ekletme", g: `<p>Form gönderilince ad ve not, tabloya yeni satır olarak eklensin. Sayfa yenilenmesin, form temizlensin. Ad boşsa (yalnız boşluk da boş sayılır) ya da not boş veya 0–100 dışındaysa satır eklenmesin.</p>`,
      kod: `<form id="frm" novalidate>
  <input id="ad" placeholder="Ad" aria-label="Ad">
  <input id="not" type="number" placeholder="Not" aria-label="Not">
  <button>Ekle</button>
</form>
<table border="1">
  <thead><tr><th>Ad</th><th>Not</th></tr></thead>
  <tbody id="govde"></tbody>
</table>

<script>
document.getElementById("frm").addEventListener("submit", function (e) {

});
</script>`,
      cozum: `<form id="frm" novalidate>
  <input id="ad" placeholder="Ad" aria-label="Ad">
  <input id="not" type="number" placeholder="Not" aria-label="Not">
  <button>Ekle</button>
</form>
<table border="1">
  <thead><tr><th>Ad</th><th>Not</th></tr></thead>
  <tbody id="govde"></tbody>
</table>

<script>
document.getElementById("frm").addEventListener("submit", function (e) {
  e.preventDefault();
  var ad = document.getElementById("ad").value.trim();
  var puan = document.getElementById("not").value;
  if (ad === "" || puan === "" || puan < 0 || puan > 100) return;

  var tr = document.createElement("tr");
  var td1 = document.createElement("td");
  var td2 = document.createElement("td");
  td1.textContent = ad;
  td2.textContent = puan;
  tr.appendChild(td1);
  tr.appendChild(td2);
  document.getElementById("govde").appendChild(tr);
  this.reset();
});
</script>`,
      ipucu: "Önce preventDefault(). Satırı createElement(\"tr\") ile kur, appendChild ile #govde'ye ekle.",
      t: [
        ["Gönderim durduruluyor", h => { h.yaz("#ad", "Ayşe"); h.yaz("#not", "90"); const g = h.gonder("#frm"); return !!g && g.durduruldu; }],
        ["Satır eklendi: Ayşe, 90", h => { const r = h.$$("#govde tr"); return r.length === 1 && [...r[0].cells].map(c => c.textContent.trim()).join() === "Ayşe,90"; }],
        ["Form temizlendi", h => h.$("#ad").value === "" && h.$("#not").value === ""],
        ["Boş ad eklenmiyor", h => { h.yaz("#ad", " "); h.yaz("#not", "50"); h.gonder("#frm"); return h.$$("#govde tr").length === 1; }],
        ["101 ve boş not eklenmiyor", h => { h.yaz("#ad", "Ali"); h.yaz("#not", "101"); h.gonder("#frm"); h.yaz("#ad", "Ali"); h.yaz("#not", ""); h.gonder("#frm"); return h.$$("#govde tr").length === 1; }],
        ["0 geçerli bir not", h => { h.yaz("#ad", "Can"); h.yaz("#not", "0"); h.gonder("#frm"); return h.$$("#govde tr").length === 2; }],
      ]},
  ],
  sorular: [
    { s: "[[outerHTML]] ile [[innerHTML]] farkı nedir?", o: ["outerHTML öğenin kendi etiketlerini de kapsar", "innerHTML etiketleri de kapsar, outerHTML kapsamaz", "outerHTML yalnız CSS'i verir", "Fark yoktur"], d: 0, a: "innerHTML başlangıç ve bitiş etiketleri arasındaki içeriktir." },
    { s: "Düğmeye tıklandıktan sonra sayfada ne bulunur?", k: `<h3 id="m">Eski</h3>
<script>
  function f() {
    document.getElementById("m").outerHTML = "<h1>Yeni</h1>";
  }
</script>
<button onclick="f()">Bas</button>`, o: ["[[<h3>Yeni</h3>]]", "[[<h1>Yeni</h1>]]", "[[<h3><h1>Yeni</h1></h3>]]", "Hata oluşur"], d: 1, a: "outerHTML atanınca h3 tamamen h1 ile yer değiştirir." },
    { s: "[[topla(3, 5)]] çağrısındaki 3 ve 5'e ne denir?", o: ["Parametre", "Argüman", "Tanımlayıcı", "Olay"], d: 1, a: "Çağrıdaki değer argüman, tanımdaki ad parametredir." },
    { s: "Hangisi geçerli bir değişken adıdır?", o: ["[[123test]]", "[[_123test]]", "[[break]]", "[[ad-soyad]]"], d: 1, a: "Ad rakamla başlamaz, ayrılmış sözcük olmaz, tire içeremez." },
    { s: "JavaScript'in “dinamik tipli” olması ne demektir?", o: ["Değişkenin türü atanan değerle belirlenir", "Türler hiç yoktur", "Tür bildirimi zorunludur", "Değişkenler değiştirilemez"], d: 0, a: "Aynı değişkene farklı zamanlarda farklı türde değer atanabilir (önerilmez)." },
    { s: "DOM ağacının kökünde hangi nesne bulunur?", y: ["document", "belge"], a: "Kök düğüm [[document]] nesnesidir." },
    { s: "[[getElementById]] için hangisi doğrudur?", o: ["Sınıfa göre bütün öğeleri döndürür", "Verilen id'ye sahip öğenin nesnesini döndürür", "Yeni öğe oluşturur", "CSS dosyası yükler"], d: 1, a: "id sayfada benzersiz olduğu için tek öğe döner." },
    { s: "[[background-color]] JavaScript'te nasıl yazılır?", o: ["[[style.background-color]]", "[[style.backgroundColor]]", "[[css.background]]", "[[style.BackgroundColor]]"], d: 1, a: "Tire kalkar, sonraki kelime büyük harfle başlar (camelCase)." },
    { s: "Bu sayaç neden hep 1 gösterir?", k: `function artir() {
  var sayac = 0;
  sayac++;
  document.getElementById("g").innerHTML = sayac;
}`, o: ["sayac her çağrıda yeniden 0 olur", "[[++]] yalnız bir kez çalışır", "innerHTML sayı kabul etmez", "Fonksiyon bir kez çağrılabilir"], d: 0, a: "Yerel değişken her çağrıda baştan oluşur. Global tanımlanırsa değer korunur." },
    { s: "Fare öğenin üstüne geldiğinde çalışan olay hangisidir?", o: ["[[onmouseout]]", "[[onload]]", "[[onmouseover]]", "[[onfocus]]"], d: 2, a: "onmouseout fare ayrılınca çalışır." },
    { s: "[[onclick=\"olustur(this.form)\"]] ifadesinde [[this]] neyi gösterir?", o: ["Pencereyi", "Tıklanan öğeyi", "Belgenin kökünü", "Formun ilk alanını"], d: 1, a: "Olay niteliğinde this, olayın bağlı olduğu öğedir; [[this.form]] onun formudur." },
    { s: "[[<input type=\"button\">]] öğesinde düğmenin yazısını hangi nitelik belirler?", o: ["[[name]]", "[[title]]", "[[value]]", "[[label]]"], d: 2, a: "value yazılmazsa düğmenin etiketi olmaz." },
    { s: "Bir nesnenin yapabildiği işe (ör. [[form.reset()]]) ne denir?", o: ["Özellik", "Yöntem", "Nitelik", "Düğüm"], d: 1, a: "Yöntem davranıştır ve parantezle çağrılır; özellik bir değer tutar." },
  ],
});

KONULAR.push({
  id: "jsdil", ad: "JavaScript: dil kuralları", etiket: "typeof", ozet: "Kapsam, operatörler, typeof, yönlendirme, AJAX",
  bolumler: [
    { b: "Dilin kimliği", i: [
      `<ul><li>Hafif, yorumlanan, dinamik bir dildir; nesne yönelimli yetenekleri vardır.</li>
       <li>1995'te <strong>LiveScript</strong> adıyla Netscape 2.0'da çıktı. Standardı <strong>ECMA-262</strong>'dir.</li>
       <li>Avantajları: daha az sunucu etkileşimi, anında geri bildirim, daha zengin arayüz.</li>
       <li>Slayta göre sınırları: istemci tarafında dosya okuyup yazamaz, ağ uygulaması desteği yoktur, çoklu iş parçacığı yoktur.</li></ul>`,
      { not: `Bu sınırlar tarayıcıdaki eski JavaScript içindir. Aynı slaytta da geçen Node.js ile sunucu uygulaması yazılır; Web Worker'lar ayrı iş parçacığında çalışır.` },
    ]},
    { b: "Yorum ve kapsam", i: [
      `<p>[[// tek satır]], [[/* çok satır */]]. <strong>Global</strong> değişken her yerden, <strong>yerel</strong> değişken yalnız tanımlandığı fonksiyondan görülür. Aynı adlı yerel değişken globali gizler. Fonksiyon parametreleri her zaman yereldir.</p>`,
      { b: "Yerel, globali gizler", demo: `<p id="ic"></p>
<p id="dis"></p>
<script>
  var deger = "global";
  function dene() {
    var deger = "yerel";
    document.getElementById("ic").innerHTML = "İçeride: " + deger;
  }
  dene();
  document.getElementById("dis").innerHTML = "Dışarıda: " + deger;
</script>` },
      { not: `Slayt “yalnızca iki kapsam vardır” diyor. [[var]] için doğru. ES6 (2015) ile gelen [[let]] ve [[const]] ise blok kapsamlıdır: [[{ }]] dışından görülmez.` },
    ]},
    { b: "Operatörler", i: [
      `<p>A ve B değerlerini değiştirip sonuçları izle. Metin için tırnak kullan: [["5"]].</p>`,
      { w: "js" },
      `<ul><li>[[+]] iki sayıyı toplar; işlenenlerden biri metinse <strong>birleştirir</strong>: [["a" + 10]] → [["a10"]]. İşlem soldan sağa gider: [[33 + 10 + "Test"]] → [["43Test"]].</li>
       <li>[[-]], [[*]], [[/]] metni sayıya çevirir: [["5" - 3]] → 2.</li>
       <li>[[++a]] önce artırır sonra değeri verir; [[a++]] önce değeri verir sonra artırır.</li>
       <li>[[==]] türleri dönüştürüp karşılaştırır, [[===]] dönüştürmez.</li>
       <li>[[C += A]], [[C = C + A]] demektir; [[-=]], [[*=]], [[/=]], [[%=]] aynı mantıktadır.</li>
       <li>Koşullu operatör: [[(a > b) ? 100 : 200]].</li></ul>`,
    ]},
    { b: "Bitsel operatörler", i: [
      `<p>A = 2 (ikili 10), B = 3 (ikili 11) için:</p>
       <table><thead><tr><th>İşlem</th><th>Sonuç</th><th>Neden</th></tr></thead><tbody>
       <tr><td>[[A & B]]</td><td>2</td><td>İkisinde de 1 olan bitler</td></tr>
       <tr><td>[[A | B]]</td><td>3</td><td>En az birinde 1 olan bitler</td></tr>
       <tr><td>[[A ^ B]]</td><td>1</td><td>Yalnız birinde 1 olan bitler</td></tr>
       <tr><td>[[~B]]</td><td>-4</td><td>~x = -(x + 1)</td></tr>
       <tr><td>[[A << 1]]</td><td>4</td><td>Her sola kaydırma 2 ile çarpar</td></tr>
       <tr><td>[[A >> 1]]</td><td>1</td><td>Sağa kaydırma 2'ye böler</td></tr>
       <tr><td>[[A >>> 1]]</td><td>1</td><td>Sağa kaydırır, soldan sıfır doldurur</td></tr></tbody></table>`,
    ]},
    { b: "typeof", i: [
      `<p>Türü metin olarak döndürür: [["number"]], [["string"]], [["boolean"]], [["object"]], [["function"]], [["undefined"]]. Tuzak: [[typeof null]] → [["object"]].</p>`,
    ]},
    { b: "Yönlendirme ve zamanlama", i: [
      `<p>[[window.location = "http://kocaeli.edu.tr/";]] sayfayı değiştirir. [[setTimeout(Yonlendir, 4000);]] fonksiyonu 4000 ms = 4 saniye sonra bir kez çalıştırır.</p>`,
      { b: "Trafik ışığı (1 saniyede bir)", demo: `<style>
  .isik { width: 90px; padding: 14px; text-align: center; background: #ddd; }
</style>
<p id="kirmizi" class="isik">DUR</p>
<p id="sari" class="isik">HAZIRLAN</p>
<p id="yesil" class="isik">GEÇ</p>

<script>
var sira = 0;
var idler = ["kirmizi", "sari", "yesil"];
var renkler = ["red", "yellow", "green"];

function degis() {
  for (var i = 0; i < 3; i++) {
    document.getElementById(idler[i]).style.backgroundColor =
      (i == sira) ? renkler[i] : "#ddd";
  }
  sira = (sira + 1) % 3;
  setTimeout(degis, 1000);
}
degis();
</script>` },
      { not: `Slayttaki [[setTimeout(Yonlendir ()', 4000);]] satırı yazım hatalıdır, çalışmaz. Doğrusu fonksiyonun adını <strong>parantezsiz</strong> vermektir: [[setTimeout(Yonlendir, 4000);]]. Parantez koyarsan fonksiyon beklemeden, hemen çalışır.` },
    ]},
    { b: "AJAX", i: [
      `<p>AJAX = Asynchronous JavaScript And XML. <strong>Programlama dili değildir.</strong> Sayfayı yeniden yüklemeden sunucudan veri alıp sayfanın bir bölümünü günceller. Veri XML olmak zorunda değil; düz metin ve JSON da yaygındır.</p>
       <ol><li>Sayfada bir olay olur.</li><li>[[XMLHttpRequest]] nesnesi oluşturulur.</li><li>Sunucuya istek gider.</li><li>Sunucu işler.</li><li>Yanıt döner.</li><li>JavaScript yanıtı okur.</li><li>Sayfa güncellenir.</li></ol>
       <pre class="blok">[[xhttp.onreadystatechange = function () {
  if (this.readyState == 4 && this.status == 200) {
    document.getElementById("demo").innerHTML = this.responseText;
  }
};
xhttp.open("GET", "ajax_info.txt", true);
xhttp.send();]]</pre>
       <table><thead><tr><th>readyState</th><th>Anlamı</th></tr></thead><tbody>
       <tr><td>0</td><td>İstek başlatılmadı</td></tr><tr><td>1</td><td>Sunucu bağlantısı kuruldu</td></tr><tr><td>2</td><td>İstek alındı</td></tr>
       <tr><td>3</td><td>İstek işleniyor</td></tr><tr><td>4</td><td>İstek tamamlandı, yanıt hazır</td></tr></tbody></table>
       <p>Yanıtın kullanılabilmesi için [[readyState == 4]] <strong>ve</strong> [[status == 200]] birlikte gerekir.</p>`,
    ]},
  ],
  gorevler: [
    { id: "jsdil-tek", b: "Tek mi çift mi?", g: `<p>[[tekMi(sayi)]] fonksiyonu tek sayıda [["tek"]], çift sayıda [["çift"]] döndürsün. Koşullu operatör ([[? :]]) kullan.</p>`,
      kod: `<p id="sonuc"></p>
<script>
function tekMi(sayi) {

}
document.getElementById("sonuc").innerHTML = "7 → " + tekMi(7);
</script>`,
      cozum: `<p id="sonuc"></p>
<script>
function tekMi(sayi) {
  return (sayi % 2 == 0) ? "çift" : "tek";
}
document.getElementById("sonuc").innerHTML = "7 → " + tekMi(7);
</script>`,
      ipucu: "% kalanı verir. return yazmazsan fonksiyon undefined döndürür.",
      t: [
        ["7 → tek", () => window.tekMi(7) === "tek"],
        ["10 → çift", () => window.tekMi(10) === "çift"],
        ["0 → çift", () => window.tekMi(0) === "çift"],
        ["-3 → tek", () => window.tekMi(-3) === "tek"],
        ["Koşullu operatör kullanılmış", h => /\?[^:]+:/.test(h.S)],
      ]},
    { id: "jsdil-topla", b: "5 + 3 neden 53 oluyor?", g: `<p>İki alana sayı yazınca toplam yerine birleşik metin çıkıyor. Düzelt. 2.5 gibi ondalıklar da çalışsın.</p>`,
      kod: `<input id="a" value="5"> + <input id="b" value="3">
<button onclick="topla()">=</button>
<output id="sonuc"></output>

<script>
function topla() {
  var a = document.getElementById("a").value;
  var b = document.getElementById("b").value;
  document.getElementById("sonuc").innerHTML = a + b;
}
</script>`,
      cozum: `<input id="a" value="5"> + <input id="b" value="3">
<button onclick="topla()">=</button>
<output id="sonuc"></output>

<script>
function topla() {
  var a = Number(document.getElementById("a").value);
  var b = Number(document.getElementById("b").value);
  document.getElementById("sonuc").innerHTML = a + b;
}
</script>`,
      ipucu: "value her zaman metindir. parseInt ondalığı atar; Number ya da parseFloat kullan.",
      t: [
        ["5 + 3 = 8", h => { h.$("button").click(); return h.$("#sonuc").textContent.trim() === "8"; }],
        ["2.5 + 1 = 3.5", h => { h.yaz("#a", "2.5"); h.yaz("#b", "1"); h.$("button").click(); return h.$("#sonuc").textContent.trim() === "3.5"; }],
        ["-4 + 4 = 0", h => { h.yaz("#a", "-4"); h.yaz("#b", "4"); h.$("button").click(); return h.$("#sonuc").textContent.trim() === "0"; }],
      ]},
    { id: "jsdil-zaman", b: "Gecikmeli mesaj", g: `<p>Düğmeye basınca [[#durum]] hemen “Bekle...” olsun, <strong>yarım saniye</strong> sonra “Hazır” yazsın.</p>`,
      kod: `<button onclick="baslat()">Başlat</button>
<p id="durum"></p>

<script>
function bitir() {
  document.getElementById("durum").innerHTML = "Hazır";
}
function baslat() {

}
</script>`,
      cozum: `<button onclick="baslat()">Başlat</button>
<p id="durum"></p>

<script>
function bitir() {
  document.getElementById("durum").innerHTML = "Hazır";
}
function baslat() {
  document.getElementById("durum").innerHTML = "Bekle...";
  setTimeout(bitir, 500);
}
</script>`,
      ipucu: "setTimeout milisaniye ister. bitir() değil bitir yaz.",
      t: [
        ["Hemen “Bekle...”", h => { h.$("button").click(); return h.$("#durum").textContent.trim() === "Bekle..."; }],
        ["0,2 saniyede hâlâ bekliyor", async h => { await h.bekle(200); return h.$("#durum").textContent.trim() === "Bekle..."; }],
        ["Yarım saniyeden sonra “Hazır”", async h => { await h.bekle(600); return h.$("#durum").textContent.trim() === "Hazır"; }],
      ]},
  ],
  sorular: [
    { s: "Ekrana ne yazılır?", k: `var a = 33, b = 10, c = "Test";
document.write(a + b + c);`, y: ["43Test"], a: "Soldan sağa: 33 + 10 = 43, sonra metinle birleşir: 43Test." },
    { s: "Son satırda ekrana ne yazılır?", k: `var a = 33;
a = ++a;
result = ++a;
document.write(result);`, y: ["35"], a: "İlk ++a ile a 34 olur, ikincisiyle 35." },
    { s: "a'nın son değeri kaçtır?", k: `var a = 33, b = 10;
a = b;
a += b;
a -= b;
a *= b;
a /= b;
a %= b;`, y: ["0"], a: "10 → 20 → 10 → 100 → 10 → 10 % 10 = 0." },
    { s: "[[typeof null]] ne döndürür?", o: ["[[\"null\"]]", "[[\"undefined\"]]", "[[\"object\"]]", "[[\"number\"]]"], d: 2, a: "Dilin bilinen tuhaflığı; slayttaki tabloda da object yazar." },
    { s: "Ekrana ne yazılır?", k: `var deger = "global";
function f() {
  var deger = "yerel";
  document.write(deger);
}
f();`, o: ["global", "yerel", "undefined", "Hata"], d: 1, a: "Fonksiyon içinde aynı adlı yerel değişken globali gizler." },
    { s: "[[5 == \"5\"]] ve [[5 === \"5\"]] sırasıyla ne verir?", o: ["true, true", "true, false", "false, true", "false, false"], d: 1, a: "== türü dönüştürür, === türün de aynı olmasını ister." },
    { s: "a = 10, b = 20 için [[(a > b) ? 100 : 200]] sonucu nedir?", y: ["200"], a: "10 > 20 yanlış olduğu için iki noktadan sonraki değer alınır." },
    { s: "A = 2, B = 3 için [[A ^ B]] kaçtır?", y: ["1"], a: "10 XOR 11 = 01, yani 1." },
    { s: "B = 3 için [[~B]] kaçtır?", y: ["-4"], a: "~x = -(x + 1), yani -4." },
    { s: "Sayfa açıldıktan 4 saniye sonra [[git]] fonksiyonunu çalıştıran satır hangisidir?", o: ["[[setTimeout(git(), 4000);]]", "[[setTimeout(git, 4);]]", "[[setTimeout(git, 4000);]]", "[[setTimeout(4000, git);]]"], d: 2, a: "Süre milisaniyedir. Parantezli yazım fonksiyonu hemen çalıştırır." },
    { s: "AJAX için hangisi <strong>yanlıştır</strong>?", o: ["Bir programlama dilidir", "Sayfa yenilenmeden veri alır", "XMLHttpRequest nesnesini kullanır", "Veriyi JSON olarak taşıyabilir"], d: 0, a: "AJAX bir dil değil, var olan tekniklerin birlikte kullanımıdır." },
    { s: "AJAX yanıtı hangi koşulda hazırdır?", o: ["readyState 0 ve status 200", "readyState 4 ve status 200", "readyState 4 ve status 404", "readyState 1 ve status 200"], d: 1, a: "4 istek tamamlandı, 200 sonuç başarılı demektir." },
    { s: "JavaScript'in ilk adı neydi?", o: ["JScript", "LiveScript", "ECMAScript", "Java"], d: 1, a: "Netscape 2.0'da LiveScript adıyla çıktı. JScript Microsoft'un uygulaması, ECMAScript standarttır." },
    { s: "Kullanıcıyı başka sayfaya yönlendiren satır hangisidir?", o: ["[[window.location = \"http://kocaeli.edu.tr/\";]]", "[[document.write(\"http://kocaeli.edu.tr/\");]]", "[[window.alert(\"http://kocaeli.edu.tr/\");]]", "[[form.reset();]]"], d: 0, a: "[[window.location]]'a adres atamak o sayfayı açar." },
    { s: "[[\"5\" - 3]] ve [[\"5\" + 3]] sırasıyla ne verir?", o: ["2 ve 8", "2 ve \"53\"", "\"53\" ve 2", "Hata ve 8"], d: 1, a: "Çıkarma metni sayıya çevirir, toplama birleştirir." },
  ],
});

KONULAR.push({
  id: "tasarim", ad: "Tasarım ilkeleri", etiket: "4.5:1", ozet: "Hiyerarşi, boşluk, Gestalt, Hick, Fitts, erişilebilirlik",
  bolumler: [
    { b: "İlkeler tek bakışta", i: [
      `<table><thead><tr><th>İlke</th><th>Tek cümle</th></tr></thead><tbody>
       <tr><td>Görsel hiyerarşi</td><td>Önemli olan boyut, renk, kontrast ve boşlukla öne çıkar</td></tr>
       <tr><td>Beyaz boşluk</td><td>Öğeler arasındaki boşluk sayfaya nefes aldırır</td></tr>
       <tr><td>Altın oran</td><td>Doğada da görülen yaklaşık 1:1,618 oranıyla yerleşim</td></tr>
       <tr><td>Üçte bir kuralı</td><td>Görüntüyü 9 eşit parçaya böl, önemli öğeyi çizgilere koy</td></tr>
       <tr><td>Hick yasası</td><td>Seçenek arttıkça karar süresi uzar</td></tr>
       <tr><td>Fitts yasası</td><td>Büyük ve yakın hedefe ulaşmak daha hızlıdır</td></tr>
       <tr><td>Tutarlılık</td><td>Renk, yazı, düğme ve davranış her sayfada aynı</td></tr>
       <tr><td>Kullanıcı deneyimi</td><td>Kararları hedef kitlenin ihtiyacına göre ver</td></tr>
       <tr><td>Izgara düzeni</td><td>Eşit aralıklı sütunlarla hizalı, düzenli içerik</td></tr>
       <tr><td>Duyarlı tasarım</td><td>Site mobil bakışla tasarlanır, her ekranda çalışır</td></tr>
       <tr><td>Kullanılabilirlik</td><td>Gezinmesi, öğrenmesi ve okuması kolay</td></tr></tbody></table>`,
      { not: `Slayt üçte bir kuralını “üç dikey ve iki yatay çizgi” diye anlatıyor. Dokuz eşit parça için <strong>iki dikey ve iki yatay</strong> çizgi gerekir. Slayttaki “Uyum Yasası” da Fitts's Law'un çevirisidir; Fitts bir soyadıdır.` },
    ]},
    { b: "Hick ile Fitts'i karıştırma", i: [
      `<p><strong>Hick:</strong> kaç seçenek var? Menüyü 12 maddeden 5'e indirmek. <br><strong>Fitts:</strong> hedef ne kadar büyük ve yakın? “Satın al” düğmesini büyütmek. Zaten yeterli boyuttaki düğmeyi daha da büyütmek aynı etkiyi yapmaz.</p>`,
    ]},
    { b: "Gestalt'ın altı yasası", i: [
      `<p>İnsan önce bütünü, sonra parçaları algılar (Koffka).</p>
       <table><thead><tr><th>Yasa</th><th>Beyin ne yapar?</th></tr></thead><tbody>
       <tr><td>Yakınlık</td><td>Yakın duranları tek grup sayar</td></tr>
       <tr><td>Benzerlik</td><td>Aynı renk ya da şekildekileri gruplar</td></tr>
       <tr><td>Kapanış</td><td>Eksik şekli tamamlar</td></tr>
       <tr><td>Simetri</td><td>Bir merkez etrafında dengeli görür</td></tr>
       <tr><td>Ortak kader</td><td>Aynı yöne hareket edenleri gruplar</td></tr>
       <tr><td>Süreklilik</td><td>Kesişse bile çizgiyi devam ediyor görür</td></tr></tbody></table>`,
      { w: "gestalt" },
    ]},
    { b: "Erişilebilirlik ve kontrast", i: [
      `<p>W3C üç düzey tanımlar: A, AA, AAA. Slayt en az <strong>AA</strong> öneriyor. AA için metin ile zemin arasındaki kontrast en az <strong>4,5:1</strong> olmalı; metin içerik kaybı olmadan %200 büyütülebilmeli, klavye odağı görünmeli, videolarda altyazı bulunmalı.</p>`,
      { w: "kontrast" },
      { not: `Slayt tek değer olarak 4,5:1 veriyor. WCAG'de bu normal metin içindir; büyük metinde (24px ve üstü ya da kalın 18,66px ve üstü) AA sınırı 3:1'dir.` },
      `<p>Bilgiyi yalnız renkle verme: hatalı alan kırmızıysa yanında ikon ya da metin de olsun.</p>`,
    ]},
    { b: "Mobil uyum listesi", i: [
      `<ul><li>Gereksiz öğeleri gizle, metni kapatan pop-up'ları kaldır.</li><li>Düğmeleri ve yazıyı parmakla kullanılacak kadar büyüt.</li><li>[[<meta name="viewport" content="width=device-width, initial-scale=1.0">]] ekle.</li><li>Sayfa dikey aksın, tasarım basit kalsın.</li></ul>`,
    ]},
  ],
  gorevler: [
    { id: "tasarim-cta", b: "Okunmayan düğme", g: `<p>Düğmenin yazısı zeminde kayboluyor ve hedef çok küçük. Yazı/zemin kontrastını en az 4,5:1 yap, düğmenin yüksekliğini en az 44px'e çıkar. (44px yaygın bir dokunma hedefi önerisidir, slaytta sayı verilmez.)</p>`,
      kod: `<style>
  .cta {
    background-color: #ffd166;
    color: #ffffff;
    border: none;
    font-size: 12px;
    padding: 2px 6px;
  }
</style>
<button class="cta">Hemen kaydol</button>`,
      cozum: `<style>
  .cta {
    background-color: #ffd166;
    color: #1f2933;
    border: none;
    font-size: 18px;
    padding: 14px 24px;
  }
</style>
<button class="cta">Hemen kaydol</button>`,
      ipucu: "Açık zeminde koyu yazı kullan. Yüksekliği padding ile artır.",
      t: [
        ["Kontrast en az 4,5:1", h => { const p = c => c.match(/[\d.]+/g).slice(0, 3).map(Number); const l = c => { const [r, g, b] = p(c).map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); return 0.2126 * r + 0.7152 * g + 0.0722 * b; }; const e = h.$(".cta"); if (["color", "backgroundColor"].some(o => { const m = h.stil(e, o).match(/[\d.]+/g); return m.length > 3 && +m[3] < 1; })) return false; const a = l(h.stil(e, "color")), b = l(h.stil(e, "backgroundColor")); return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5; }],
        ["Yükseklik en az 44px", h => h.$(".cta").getBoundingClientRect().height >= 44],
        ["Düğme hâlâ görünür ve yazılı", h => h.$(".cta").textContent.trim().length > 0 && h.stil(h.$(".cta"), "visibility") === "visible" && h.stil(h.$(".cta"), "opacity") === "1"],
      ]},
    { id: "tasarim-izgara", b: "Izgara düzeni", g: `<p>Altı kartı üç <strong>eşit</strong> sütunda, aralarında 16px boşlukla diz. CSS Grid kullanabilirsin.</p>`,
      kod: `<style>
  .kart { background: #dfe7ec; padding: 20px; }
  .izgara {

  }
</style>
<div class="izgara">
  <div class="kart">1</div><div class="kart">2</div><div class="kart">3</div>
  <div class="kart">4</div><div class="kart">5</div><div class="kart">6</div>
</div>`,
      cozum: `<style>
  .kart { background: #dfe7ec; padding: 20px; }
  .izgara {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
  }
</style>
<div class="izgara">
  <div class="kart">1</div><div class="kart">2</div><div class="kart">3</div>
  <div class="kart">4</div><div class="kart">5</div><div class="kart">6</div>
</div>`,
      ipucu: "grid-template-columns: repeat(3, 1fr) üç eşit sütun verir.",
      t: [
        ["İlk üç kart aynı satırda", h => { const y = h.$$(".kart").map(k => Math.round(k.getBoundingClientRect().top)); return y[0] === y[1] && y[1] === y[2] && y[3] > y[0] && y[3] === y[5]; }],
        ["Sütunlar eşit genişlikte", h => { const w = h.$$(".kart").map(k => k.getBoundingClientRect().width); return w.every(x => Math.abs(x - w[0]) < 1); }],
        ["Aralık 16px", h => { const r = h.$$(".kart").map(k => k.getBoundingClientRect()); return Math.abs(r[1].left - r[0].right - 16) < 1 && Math.abs(r[3].top - r[0].bottom - 16) < 1; }],
      ]},
  ],
  sorular: [
    { s: "Menüdeki seçenek sayısını azaltmak hangi ilkeye dayanır?", o: ["Fitts yasası", "Hick yasası", "Altın oran", "Süreklilik yasası"], d: 1, a: "Hick: seçenek arttıkça karar süresi uzar." },
    { s: "Sık kullanılan düğmeyi büyütüp kullanıcıya yaklaştırmak hangi ilkeye dayanır?", o: ["Fitts yasası", "Hick yasası", "Kapanış yasası", "Üçte bir kuralı"], d: 0, a: "Fitts: ulaşma süresi hedefin uzaklığına ve boyutuna bağlıdır." },
    { s: "AA düzeyinde <strong>normal boyutlu</strong> metin ile zemin arasındaki en düşük kontrast oranı nedir?", o: ["2:1", "3:1", "4,5:1", "7:1"], d: 2, a: "Slaytta AA için 4,5:1 verilir. 3:1 yalnız büyük metin içindir; 7:1, AAA düzeyinin değeridir." },
    { s: "Birbirine yakın duran öğelerin tek grup gibi algılanması hangi Gestalt yasasıdır?", o: ["Benzerlik", "Yakınlık", "Kapanış", "Ortak kader"], d: 1, a: "Benzerlikte ölçüt renk ya da şekil, yakınlıkta mesafedir." },
    { s: "Kenarı yer yer silinmiş bir daireyi yine daire olarak görmemiz hangi yasadır?", o: ["Kapanış", "Simetri", "Süreklilik", "Yakınlık"], d: 0, a: "Zihin eksik parçayı tamamlar." },
    { s: "Aynı yöne hareket eden öğelerin grup sayılması hangi yasadır?", o: ["Simetri", "Benzerlik", "Ortak kader", "Kapanış"], d: 2, a: "Slayttaki örnek: yukarı ok taşıyan daireler bir grup, aşağı ok taşıyanlar başka grup." },
    { s: "Üçte bir kuralında görüntü kaç eşit parçaya bölünür?", y: ["9", "dokuz"], a: "3 × 3 = 9 parça; önemli öğe çizgilere ya da kesişimlere konur." },
    { s: "Beyaz boşluk için hangisi doğrudur?", o: ["Mutlaka beyaz renkte olmalıdır", "Boşa giden alandır, doldurulmalıdır", "Öğeler arasındaki boş alandır ve dikkati yönlendirir", "Yalnız mobilde kullanılır"], d: 2, a: "Negatif boşluk da denir; rengi beyaz olmak zorunda değildir." },
    { s: "Duyarlı tasarım için hangisi <strong>önerilmez</strong>?", o: ["Viewport meta etiketi eklemek", "Metni kapatan pop-up kullanmak", "Düğmeleri büyütmek", "Gereksiz öğeleri gizlemek"], d: 1, a: "Slayt, metni engelleyen reklam ve pop-up'ların kaldırılmasını ister." },
    { s: "Bir CTA düğmesini farklı renk ve boyutla öne çıkarmak hangi ilkedir?", o: ["Görsel hiyerarşi", "Tutarlılık", "Kapanış", "Altın oran"], d: 0, a: "Görsel hiyerarşi önemli öğeye odak noktası oluşturur." },
    { s: "Hatalı form alanını yalnız kırmızı çerçeveyle göstermek neden yetersizdir?", o: ["Renk ayırt edemeyen kullanıcı hatayı fark etmeyebilir", "Kırmızı CSS'te kullanılamaz", "Çerçeve formu yavaşlatır", "Yetersiz değildir"], d: 0, a: "Bilgi yalnız renge dayanmamalı; ikon ya da hata metni de verilmeli." },
    { s: "İçerik ağırlıklı sitelerde düzeni ve hizayı sağlamak için slayt hangi düzeni önerir?", o: ["Izgara tabanlı düzen", "Tek sütun serbest düzen", "Rastgele blok yerleşimi", "Resim haritası"], d: 0, a: "Izgara eşit aralıklı sütun ve kutularla tutarlılık sağlar." },
  ],
});
