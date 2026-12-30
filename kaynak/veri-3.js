// Final tarzında 40 özgün soru. Çıkmış soru değildir; kısa sorulu, dört şıklı biçim örnek alındı.
KONULAR.push({
  id: "final40", tek: true, ad: "Final tarzı 40 soru", etiket: "40 soru", ozet: "Kısa, tek bilgilik, dört şıklı sorular; her biri açıklamalı",
  giris: `Bu 40 soru bu öğreti için yazıldı, çıkmış soru değildir. Ağırlık: HTML 18, form 6, CSS 7, JavaScript 6, internet ve tasarım 3.`,
  bolumler: [], gorevler: [],
  sorular: [
    { s: "Tarayıcı sekmesinde görünen yazı hangi etiketle belirlenir?", o: ["[[<header>]]", "[[<title>]]", "[[<h1>]]", "[[<caption>]]"], d: 1, a: "[[<title>]] head içindedir ve sekmede görünür. [[<header>]] sayfanın üst alanı, [[<h1>]] sayfa içi başlık, [[<caption>]] tablo başlığıdır." },
    { s: "Yeni paragraf açmadan alt satıra geçmek için hangi etiket kullanılır?", o: ["[[<hr>]]", "[[<p>]]", "[[<br>]]", "[[<pre>]]"], d: 2, a: "[[<br>]] satır sonudur ve kapanış etiketi yoktur. [[<hr>]] yatay çizgi çizer." },
    { s: "En büyük başlık etiketi hangisidir?", o: ["[[<h6>]]", "[[<head>]]", "[[<h1>]]", "[[<big>]]"], d: 2, a: "Sayı büyüdükçe başlık küçülür: h1 en büyük, h6 en küçük." },
    { s: "Sonradan eklenen metni altı çizili gösteren etiket hangisidir?", o: ["[[<ins>]]", "[[<del>]]", "[[<mark>]]", "[[<small>]]"], d: 0, a: "[[<ins>]] eklenen (altı çizili), [[<del>]] silinen (üstü çizili) metindir. [[<mark>]] fosforlu gösterir." },
    { s: "H₂O yazarken 2 rakamını aşağıya indiren etiket hangisidir?", o: ["[[<sup>]]", "[[<sub>]]", "[[<small>]]", "[[<down>]]"], d: 1, a: "[[<sub>]] alt simge, [[<sup>]] üst simgedir (x²). [[<down>]] diye bir etiket yoktur." },
    { s: "Tablonun başlık yazısını ekleyen etiket hangisidir?", o: ["[[<title>]]", "[[<thead>]]", "[[<caption>]]", "[[<legend>]]"], d: 2, a: "[[<caption>]] tablonun başlığıdır. [[<thead>]] başlık satırlarını gruplar, [[<legend>]] fieldset başlığıdır." },
    { s: "İçeriği varsayılan olarak kalın ve ortalı gösterilen tablo hücresi hangisidir?", o: ["[[<td>]]", "[[<th>]]", "[[<tr>]]", "[[<tbody>]]"], d: 1, a: "[[<th>]] başlık hücresidir. [[<td>]] veri hücresi, [[<tr>]] satırdır." },
    { s: "Aynı satırda yan yana duran iki hücreyi tek hücre yapmak için ne yazılır?", o: ["[[rowspan=\"2\"]]", "[[colspan=\"2\"]]", "[[cellspacing=\"2\"]]", "[[border=\"2\"]]"], d: 1, a: "Yan yana olan hücreler sütunları kaplar: [[colspan]]. Alt alta hücreler için [[rowspan]] kullanılır." },
    { s: "Hem sıralı hem sırasız listede her maddeyi yazan etiket hangisidir?", o: ["[[<li>]]", "[[<ul>]]", "[[<ol>]]", "[[<dt>]]"], d: 0, a: "[[<ul>]] ve [[<ol>]] listenin kendisidir, maddeler [[<li>]] ile yazılır. [[<dt>]] tanım listesinin terimidir." },
    { s: "Maddeleri I, II, III biçiminde numaralayan kod hangisidir?", o: ["[[<ul type=\"I\">]]", "[[<ol type=\"1\">]]", "[[<ol type=\"I\">]]", "[[<ol type=\"A\">]]"], d: 2, a: "Büyük I, büyük Roma rakamı verir. \"1\" ondalık sayı, \"A\" büyük harf verir. [[<ul>]] numaralamaz." },
    { s: "Aşağıdaki resim ekleme komutlarından hangisi doğrudur?", o: ["[[<img href=\"logo.png\">]]", "[[<image>logo.png</image>]]", "[[<img src=\"logo.png\" alt=\"Logo\">]]", "[[<img alt=\"logo.png\">]]"], d: 2, a: "Dosya yolu [[src]] ile verilir. [[href]] bağlantı niteliğidir, [[alt]] yalnız alternatif metindir." },
    { s: "Tıklanınca dosyanın indirilmesini sağlayan bağlantı niteliği hangisidir?", o: ["[[download]]", "[[target]]", "[[rel]]", "[[src]]"], d: 0, a: "Örnek: [[<a href=\"rapor.pdf\" download>]]. [[target]] nerede açılacağını, [[rel]] ilişkiyi belirtir." },
    { s: "E-posta gönderme bağlantısı hangisidir?", o: ["[[<a href=\"email:info@site.com\">]]", "[[<a href=\"mailto:info@site.com\">]]", "[[<a mail=\"info@site.com\">]]", "[[<a href=\"tel:info@site.com\">]]"], d: 1, a: "Önek [[mailto:]] olur. [[tel:]] telefon içindir, diğerleri geçersizdir." },
    { s: "[[target]] niteliğinin varsayılan değeri hangisidir?", o: ["[[_blank]]", "[[_top]]", "[[_self]]", "[[_parent]]"], d: 2, a: "[[_self]] aynı pencerede açar. [[_blank]] yeni sekme, [[_parent]] üst çerçeve, [[_top]] bütün çerçevelerin dışıdır." },
    { s: "HTML'de yorum satırı nasıl yazılır?", o: ["[[// yorum]]", "[[/* yorum */]]", "[[<!-- yorum -->]]", "[[# yorum]]"], d: 2, a: "[[/* */]] CSS ve JavaScript'te, [[//]] JavaScript'te geçerlidir." },
    { s: "Bir sayfanın içine başka bir web sayfası gömmek için hangi etiket kullanılır?", o: ["[[<iframe>]]", "[[<section>]]", "[[<a>]]", "[[<link>]]"], d: 0, a: "[[<iframe src=\"...\">]] çerçeve içinde başka sayfa gösterir. [[<a>]] o sayfaya götürür, [[<link>]] CSS ve ikon bağlar." },
    { s: "HTML5'te eklenti kullanmadan video oynatan etiket hangisidir?", o: ["[[<media>]]", "[[<movie>]]", "[[<video>]]", "[[<canvas>]]"], d: 2, a: "HTML5 [[<video>]] ve [[<audio>]] etiketlerini getirdi. [[<canvas>]] çizim alanıdır." },
    { s: "Harici stil dosyasını sayfaya bağlayan satır hangisidir?", o: ["[[<style src=\"stil.css\">]]", "[[<link rel=\"stylesheet\" href=\"stil.css\">]]", "[[<script src=\"stil.css\">]]", "[[<css href=\"stil.css\">]]"], d: 1, a: "[[<link>]] head içine yazılır. [[<style>]] dosya bağlamaz, içine CSS yazılır." },
    { s: "Yazılan karakterleri gizleyen input türü hangisidir?", o: ["[[hidden]]", "[[password]]", "[[text]]", "[[secret]]"], d: 1, a: "[[password]] karakterleri nokta gibi gösterir. [[hidden]] alanın kendisini gizler, kullanıcı yazamaz." },
    { s: "Birden fazla seçeneğin birlikte işaretlenebildiği input türü hangisidir?", o: ["[[radio]]", "[[submit]]", "[[checkbox]]", "[[range]]"], d: 2, a: "[[checkbox]] çoklu seçim verir. Aynı adlı [[radio]] düğmelerinden yalnız biri seçilir." },
    { s: "Çok satırlı metin girişi için hangi etiket kullanılır?", o: ["[[<input type=\"text\">]]", "[[<textarea>]]", "[[<select>]]", "[[<label>]]"], d: 1, a: "[[<textarea rows=\"4\" cols=\"50\">]]. [[type=\"text\"]] tek satırdır." },
    { s: "Açılır listedeki her bir seçenek hangi etiketle yazılır?", o: ["[[<option>]]", "[[<li>]]", "[[<select>]]", "[[<item>]]"], d: 0, a: "[[<select>]] listenin kendisi, [[<option>]] seçeneklerdir." },
    { s: "Form verisini adres çubuğunda [[?ad=Ali]] biçiminde gösteren yöntem hangisidir?", o: ["POST", "GET", "PUT", "FTP"], d: 1, a: "GET veriyi URL'ye ekler, bu yüzden parola için uygun değildir. POST veriyi gövdede taşır. FTP bir form yöntemi değil, protokoldür." },
    { s: "Form alanlarını ilk değerlerine döndüren düğme hangisidir?", o: ["[[type=\"submit\"]]", "[[type=\"button\"]]", "[[type=\"reset\"]]", "[[type=\"image\"]]"], d: 2, a: "[[submit]] ve [[image]] formu gönderir. [[button]] kendiliğinden bir iş yapmaz, JavaScript bekler." },
    { s: "CSS'te arka plan rengini veren özellik hangisidir?", o: ["[[color]]", "[[bgcolor]]", "[[background-color]]", "[[font-color]]"], d: 2, a: "[[color]] yazı rengidir. [[bgcolor]] eski bir HTML niteliğidir, CSS özelliği değildir. [[font-color]] yoktur." },
    { s: "CSS'te [[position]] özelliğinin varsayılan değeri hangisidir?", o: ["[[static]]", "[[relative]]", "[[absolute]]", "[[fixed]]"], d: 0, a: "[[static]] normal akıştır. [[relative]] kendi yerine göre, [[absolute]] konumlandırılmış üst öğeye göre, [[fixed]] pencereye göre yerleştirir; [[fixed]] sayfa kaysa da yerinde kalır." },
    { s: "Bağlantının altındaki çizgiyi kaldıran kural hangisidir?", o: ["[[a { underline: none; }]]", "[[a { text-decoration: none; }]]", "[[a { font-style: none; }]]", "[[a { border: none; }]]"], d: 1, a: "Alt çizgi [[text-decoration]] ile yönetilir. [[border]] kenarlıktır, bağlantının varsayılan çizgisi kenarlık değildir." },
    { s: "Öğeyi gizleyen ve sayfada yer de <strong>kaplatmayan</strong> kural hangisidir?", o: ["[[visibility: hidden]]", "[[opacity: 0]]", "[[display: none]]", "[[color: transparent]]"], d: 2, a: "Diğer üçünde öğe (ya da yazısı) görünmez ama yeri boş kalır." },
    { s: "Köşeleri yuvarlatan CSS özelliği hangisidir?", o: ["[[border-radius]]", "[[box-shadow]]", "[[border-collapse]]", "[[corner-style]]"], d: 0, a: "[[box-shadow]] gölge verir, [[border-collapse]] tablo çizgilerini birleştirir. [[corner-style]] geçerli bir özellik değildir." },
    { s: "Fare bağlantının üzerindeyken geçerli olan seçici hangisidir?", o: ["[[a.hover]]", "[[a:hover]]", "[[a#hover]]", "[[a:over]]"], d: 1, a: "İki nokta sözde sınıftır. [[a.hover]] sınıfı hover olan bağlantıyı seçer." },
    { s: "CSS dosyasında yorum nasıl yazılır?", o: ["[[<!-- yorum -->]]", "[[// yorum]]", "[[/* yorum */]]", "[[' yorum]]"], d: 2, a: "CSS'te yalnız [[/* */]] geçerlidir; [[//]] CSS'te yorum değildir." },
    { s: "JavaScript kodu HTML sayfasında hangi etiketin içine yazılır?", o: ["[[<js>]]", "[[<script>]]", "[[<code>]]", "[[<javascript>]]"], d: 1, a: "Harici dosya da aynı etiketle bağlanır: [[<script src=\"app.js\">]]. [[<code>]] kodu çalıştırmaz, yazı olarak gösterir." },
    { s: "id'si [[ad]] olan metin kutusuna yazılanı veren ifade hangisidir?", o: ["[[document.getElementById(\"ad\").innerHTML]]", "[[document.getElementById(\"ad\").value]]", "[[document.ad.text]]", "[[getElement(\"ad\")]]"], d: 1, a: "Form alanlarının içeriği [[value]] ile okunur. [[innerHTML]] etiketlerin arasındaki içeriktir; input'un içi yoktur." },
    { s: "Ekrana ne yazılır?", k: `var a = 10;
var b = 3;
document.write(a % b);`, o: ["3.33", "3", "1", "0"], d: 2, a: "% kalanı verir: 10 = 3·3 + 1." },
    { s: "Ekrana ne yazılır?", k: `var a = "10";
var b = 5;
document.write(a + b);`, o: ["15", "105", "10 5", "Hata"], d: 1, a: "a metindir (tırnaklı), bu yüzden + birleştirir. Toplamak için [[Number(a) + b]] yazılır." },
    { s: "İki koşulun <strong>ikisi de</strong> doğru olsun isteniyorsa hangi operatör kullanılır?", o: ["[[||]]", "[[!]]", "[[&&]]", "[[==]]"], d: 2, a: "[[&&]] VE, [[||]] VEYA, [[!]] DEĞİL demektir. [[==]] eşitlik karşılaştırır." },
    { s: "Ekrana ne yazılır?", k: `var yas = 7;
if (yas > 5 && yas != 7) {
  document.write("A");
} else {
  document.write("B");
}`, o: ["A", "B", "AB", "Hiçbir şey"], d: 1, a: "yas > 5 doğru ama yas != 7 yanlış. VE için ikisi de doğru olmalıydı, bu yüzden else çalışır." },
    { s: "Alan adını (ör. kocaeli.edu.tr) IP adresine çeviren sistem hangisidir?", o: ["DNS", "FTP", "SMTP", "HTML"], d: 0, a: "DNS 53 numaralı portu kullanır. FTP dosya aktarımı, SMTP e-posta gönderimi içindir." },
    { s: "Aşağıdaki uzantı eşleştirmelerinden hangisi <strong>doğrudur</strong>?", o: ["org: Askerî kurumlar", "mil: Askerî kurumlar", "edu: Ticari kurumlar", "gov: Eğitim kurumları"], d: 1, a: "org kâr amacı gütmeyen kuruluşlar, edu eğitim, gov devlet, com ticari kurumlardır." },
    { s: "Logo, menü ve düğmelerin her sayfada aynı yerde ve aynı biçimde olması hangi tasarım ilkesidir?", o: ["Tutarlılık", "Altın oran", "Hick yasası", "Kapanış yasası"], d: 0, a: "Tutarlılık kullanıcının öğrendiği kalıbı her sayfada kullanmasını sağlar. Hick seçenek sayısıyla, kapanış eksik şekli tamamlamakla ilgilidir." },
  ],
});
