// Çıkmış final biçiminde 3 x 20 özgün test sorusu (çıkmış soru değildir).
// kn: konu adı, t: konu anlatımı, a: sorunun çözümü, n: her şıkkın gerekçesi (o ile aynı sırada),
// c: çalıştırılacak kod (true ise k), l: ilgili konu sayfası, sb: şıklar karıştırılmaz.
KONULAR.unshift(
{
  id: "sinav1", tek: true, sinav: true, ad: "Final testi 1", etiket: "20 soru", ozet: "Çıkmış biçiminde, kodlu sorular karışık",
  giris: `Bir şıkka basınca her şıkkın gerekçesi, sorunun çözümü ve konunun kısa anlatımı açılır. Kodlu sorularda kodu çalıştırıp değiştirebilirsin. Sorular özgündür, çıkmış soru değildir.`,
  bolumler: [], gorevler: [],
  sorular: [
    { s: "Aşağıdaki kodlardan hangisi siteyi <strong>yeni sekmede</strong> açar?", l: "html", kn: "Bağlantılar",
      o: ["[[<a href=\"https://kocaeli.edu.tr\" target=\"_blank\">KOÜ</a>]]", "[[<a src=\"https://kocaeli.edu.tr\" target=\"_blank\">KOÜ</a>]]", "[[<a href=\"https://kocaeli.edu.tr\" target=\"_self\">KOÜ</a>]]", "[[<a href=\"https://kocaeli.edu.tr\" open=\"new\">KOÜ</a>]]"], d: 0,
      n: ["Adres [[href]] ile, yeni sekme [[_blank]] ile verilmiş.", "[[src]] resim ve video içindir; href olmayan [[<a>]] tıklanmaz.", "[[_self]] aynı sekmede açar, zaten varsayılan değerdir.", "[[<a>]] etiketinin [[open]] niteliği yoktur, aynı sekmede açılır."],
      t: "Bağlantı [[<a href=\"adres\">metin</a>]] biçiminde yazılır. Nerede açılacağını [[target]] belirler: [[_self]] aynı sekme, [[_blank]] yeni sekme, [[_parent]] üst çerçeve, [[_top]] bütün çerçevelerin dışı.",
      a: "İki şeyi ara: adres [[href]] içinde mi, hedef [[_blank]] mi? İkisini birden sağlayan tek kod var." },
    { s: "Bu tablo kaç satır ve kaç sütundan oluşur?", k: `<table border="1">
  <tr><td>1</td><td>2</td><td>3</td></tr>
  <tr><td>4</td><td>5</td><td>6</td></tr>
</table>`, c: true, l: "html", kn: "Tablolar",
      o: ["3 satır, 2 sütun", "2 satır, 3 sütun", "2 satır, 6 sütun", "6 satır, 1 sütun"], d: 1,
      n: ["Satır ile sütun yer değiştirmiş.", "2 tane [[<tr>]] var, her birinde 3 [[<td>]].", "6, toplam hücre sayısıdır.", "Hücreler alt alta değil, [[<tr>]] içinde yan yana dizilir."],
      t: "[[<table>]] tabloyu, [[<tr>]] satırı, [[<td>]] veri hücresini, [[<th>]] başlık hücresini oluşturur. Tablo satır satır yazılır; sütun sayısını satırdaki hücreler belirler. [[<col>]] yalnız var olan sütunları biçimlemek içindir.",
      a: "Önce [[<tr>]] say: 2 satır. Sonra bir satırdaki [[<td>]] say: 3 sütun." },
    { s: "Kodun ekran görüntüsü hangisidir?", k: `<ol type="a">
  <li>HTML</li>
  <li>CSS</li>
</ol>`, c: true, l: "html", kn: "Listeler",
      o: ["1. HTML &nbsp; 2. CSS", "A. HTML &nbsp; B. CSS", "a. HTML &nbsp; b. CSS", "• HTML &nbsp; • CSS"], d: 2,
      n: ["[[type]] yazılmasaydı ya da [[\"1\"]] olsaydı böyle görünürdü.", "Bunun için büyük harfle [[type=\"A\"]] gerekir.", "Küçük a, küçük harfle sıralar.", "Nokta işareti sırasız listede, yani [[<ul>]] içinde çıkar."],
      t: "[[<ol>]] sıralı, [[<ul>]] sırasız listedir; maddeler ikisinde de [[<li>]] ile yazılır. [[<ol>]] için [[type]] değerleri: [[1]], [[A]], [[a]], [[I]], [[i]].",
      a: "Liste [[<ol>]] olduğundan nokta elenir. [[type]] değerinde büyük/küçük harf önemlidir: [[a]] → a, b, c." },
    { s: "Bir HTML belgesinin doğru iskeleti hangisidir?", l: "html", kn: "Belge yapısı",
      o: ["[[<html><!DOCTYPE html><head></head><body></body></html>]]", "[[<!DOCTYPE html><html><body></body><head></head></html>]]", "[[<!DOCTYPE html><head><html><body></body></html></head>]]", "[[<!DOCTYPE html><html><head></head><body></body></html>]]"], d: 3,
      n: ["[[<!DOCTYPE html>]] en başta olmalıdır, html içinde değil.", "[[<head>]] her zaman [[<body>]]'den önce gelir.", "[[<html>]] kök öğedir, head'in içine giremez.", "Önce belge türü, sonra html; içinde sırayla head ve body."],
      t: "[[<!DOCTYPE html>]] tarayıcıya belgenin HTML5 olduğunu bildirir. [[<html>]] kök öğedir. [[<head>]] başlık, karakter kümesi ve CSS bağlantısı gibi bilgileri; [[<body>]] sayfada görünen içeriği taşır.",
      a: "Sıra: DOCTYPE → html → head → body. head ve body kardeştir, ikisi de html'in içindedir." },
    { s: "Bu satır tarayıcıda nasıl görünür?", k: `<p>Fiyat: <del>200</del> <ins>150</ins> TL</p>`, c: true, l: "html", kn: "Metin biçimlendirme",
      o: ["200 üstü çizili, 150 altı çizili", "200 altı çizili, 150 üstü çizili", "200 görünmez, 150 kalın", "200 italik, 150 fosforlu"], d: 0,
      n: ["del = silinen (üstü çizili), ins = eklenen (altı çizili).", "İki etiketin görünümü yer değiştirmiş.", "[[<del>]] metni gizlemez; kalın yazı [[<b>]] ya da [[<strong>]] ile olur.", "İtalik [[<i>]] / [[<em>]], fosforlu [[<mark>]] ile olur."],
      t: "[[<del>]] (delete) silinen, [[<ins>]] (insert) eklenen metni gösterir. Diğer biçim etiketleri: [[<b>]] / [[<strong>]] kalın, [[<i>]] / [[<em>]] italik, [[<mark>]] fosforlu, [[<small>]] küçük, [[<sub>]] alt simge, [[<sup>]] üst simge.",
      a: "Eski fiyat 200 silinmiş, yeni fiyat 150 eklenmiş. İki etiket birlikte tipik bir indirim gösterimidir." },
    { s: "[[yok.png]] dosyası sunucuda yoksa resmin yerinde hangi yazı görünür?", k: `<img src="yok.png" alt="Okul logosu" title="Logo" width="200">`, c: true, l: "html", kn: "Resimler",
      o: ["yok.png", "Logo", "Okul logosu", "200"], d: 2,
      n: ["Dosya yolu ziyaretçiye gösterilmez.", "[[title]] yalnız fareyle üzerine gelince ipucu olarak çıkar.", "[[alt]] alternatif metindir; resim açılmazsa görünür.", "[[width]] resmin genişliğidir, yazı değildir."],
      t: "[[<img>]] kapanış etiketi olmayan bir öğedir. [[src]] dosya yolunu, [[alt]] alternatif metni, [[width]] ve [[height]] boyutu verir. [[alt]] metnini ekran okuyucular da seslendirir.",
      a: "“Resim yerine ne yazar?” sorusunun cevabı her zaman [[alt]] değeridir." },
    { s: "Hangisi <strong>satır içi</strong> (inline) bir öğedir?", l: "css", kn: "Blok ve satır içi öğeler",
      o: ["[[<div>]]", "[[<p>]]", "[[<h2>]]", "[[<span>]]"], d: 3,
      n: ["Genel amaçlı blok öğedir.", "Paragraf bloktur, öncesinde ve sonrasında satır atlanır.", "Başlıklar bloktur.", "Metnin içinde kalır, satırı bölmez."],
      t: "Blok öğe yeni satırda başlar ve bulunduğu kabın genişliğini kaplar: div, p, h1–h6, ul, table. Satır içi öğe yalnız içeriği kadar yer kaplar: span, a, b, i, img. div ve span'in kendi anlamı yoktur, CSS uygulamak için kullanılır.",
      a: "Kendine sor: bu öğeyi cümlenin ortasına koyarsam satır bölünür mü? Bölünmeyen tek öğe span." },
    { s: "Fareyle öğenin üzerinde bekleyince küçük bir ipucu kutusu gösteren nitelik hangisidir?", l: "html", kn: "Genel nitelikler",
      o: ["[[alt]]", "[[title]]", "[[placeholder]]", "[[name]]"], d: 1,
      n: ["Resim yüklenemeyince görünen metindir.", "Her öğede kullanılabilir, üzerine gelince ipucu gösterir.", "Boş form kutusunun içindeki soluk örnek metindir.", "Form verisinin sunucuya giden adıdır."],
      t: "Nitelikler açılış etiketine [[ad=\"değer\"]] biçiminde yazılır. Her öğede kullanılabilenlere genel nitelik denir: [[id]] (tekil kimlik), [[class]] (sınıf), [[style]] (satır içi CSS), [[title]] (ipucu), [[lang]] (dil).",
      a: "Karıştırma: [[<title>]] <em>etiketi</em> sekme yazısını, [[title]] <em>niteliği</em> ipucu kutusunu verir." },
    { s: "Form gönderilince adres çubuğunda ne görünür?", k: `<form action="ara.php" method="get">
  <input type="text" id="kutu" name="q" value="web">
  <input type="submit" value="Ara">
</form>`, c: true, l: "form", kn: "GET ile veri gönderme",
      o: ["ara.php?kutu=web", "ara.php?web=q", "ara.php?q=web", "ara.php"], d: 2,
      n: ["[[id]] sunucuya gitmez; CSS, JavaScript ve label içindir.", "Ad ile değer ters yazılmış.", "[[name]] = [[value]] biçiminde gider.", "POST olsaydı böyle olurdu, veri gövdede giderdi."],
      t: "GET, form verisini adresin sonuna ekler: [[sayfa?ad=değer&ad2=değer2]]. Soru işareti verinin başladığını gösterir, [[&]] alanları ayırır. POST veriyi isteğin gövdesinde taşır, adreste görünmez.",
      a: "[[action]] → ara.php, [[name]] → q, [[value]] → web. Sonuç [[ara.php?q=web]]. Gönder düğmesinin [[name]]'i olmadığından o gitmez." },
    { s: "Hangi kodda iki seçenekten <strong>yalnız biri</strong> işaretlenebilir?", l: "form", kn: "Radyo düğmesi ve onay kutusu",
      o: ["[[<input type=\"radio\" name=\"a\"> Evet <input type=\"radio\" name=\"b\"> Hayır]]", "[[<input type=\"radio\" name=\"a\"> Evet <input type=\"radio\" name=\"a\"> Hayır]]", "[[<input type=\"checkbox\" name=\"a\"> Evet <input type=\"checkbox\" name=\"a\"> Hayır]]", "[[<input type=\"radio\" id=\"a\"> Evet <input type=\"radio\" id=\"b\"> Hayır]]"], d: 1,
      n: ["Adlar farklı olduğundan iki ayrı gruptur, ikisi de işaretlenir.", "Aynı [[name]], aynı grup: biri seçilince diğeri kalkar.", "Onay kutuları ad aynı olsa da birlikte işaretlenir.", "Gruplamayı [[id]] değil [[name]] yapar."],
      t: "[[radio]] tek seçim, [[checkbox]] çoklu seçim içindir. Radyo düğmeleri [[name]] değerine göre gruplanır ve her birine ayrı [[value]] verilir; sunucuya seçilenin [[value]] değeri gider.",
      a: "İki koşul birden gerekli: tür [[radio]] olacak ve [[name]] değerleri aynı olacak." },
    { s: "Alan boş bırakılırsa formun gönderilmesini engelleyen nitelik hangisidir?", l: "form", kn: "Form doğrulama",
      o: ["[[placeholder]]", "[[readonly]]", "[[autofocus]]", "[[required]]"], d: 3,
      n: ["Yalnız örnek metin gösterir, denetim yapmaz.", "Alanı değiştirilemez yapar; değer yine gönderilir.", "Sayfa açılınca imleci bu alana koyar.", "Zorunlu alan: boşsa tarayıcı uyarır, göndermez."],
      t: "HTML5 doğrulama nitelikleri: [[required]] zorunlu, [[min]] / [[max]] sayı sınırı, [[minlength]] / [[maxlength]] uzunluk, [[pattern]] kalıp. [[novalidate]] forma yazılırsa bu denetim kapanır. Tarayıcı denetimi atlatılabildiği için sunucuda da denetlenir.",
      a: "required = gerekli. [[<input type=\"text\" name=\"ad\" required>]]" },
    { s: "Paragraf hangi renkte görünür?", k: `<style>
  .a { color: blue; }
  #b { color: red; }
  p  { color: green; }
</style>
<p class="a" id="b">Metin</p>`, c: true, l: "css", kn: "Seçici önceliği",
      o: ["Mavi", "Kırmızı", "Yeşil", "Siyah"], d: 1,
      n: ["Sınıf seçici id'ye yenilir.", "id seçici üçünün en güçlüsüdür.", "En son yazılmış ama tip seçici en zayıfıdır.", "Siyah, hiçbir kural uymasaydı görünürdü."],
      t: "Aynı özelliğe birden çok kural uyarsa güçlü seçici kazanır: [[!important]] > satır içi [[style]] > [[#id]] > [[.class]] > etiket adı. Yazılış sırasına yalnız güçler eşitse bakılır.",
      a: "Üç kural da bu paragrafa uyuyor. id > class > etiket olduğundan kırmızı kazanır. “Son yazılan kazanır” burada geçerli değil, güçler eşit değil." },
    { s: "Aşağıdaki CSS kurallarından hangisi doğru yazılmıştır?", l: "css", kn: "CSS sözdizimi",
      o: ["[[p { color: red; }]]", "[[p { color = red; }]]", "[[p ( color: red; )]]", "[[{ p; color: red }]]"], d: 0,
      n: ["Seçici, süslü ayraç, özellik, iki nokta, değer, noktalı virgül.", "CSS'te eşittir değil iki nokta kullanılır.", "Bildirimler yuvarlak değil süslü ayraç içine yazılır.", "Seçici, ayracın dışında ve önünde olmalıdır."],
      t: "Kuralın yapısı: [[seçici { özellik: değer; }]]. Seçici kime uygulanacağını, bildirim ne yapılacağını söyler. Birden çok bildirim noktalı virgülle ayrılır.",
      a: "Sırayla denetle: seçici dışarıda mı, ayraç süslü mü, arada iki nokta var mı? Üçünü de sağlayan tek kural var." },
    { s: "Bu sayfada hangi öğe mavi <strong>olmaz</strong>?", k: `<style>
  h1, p { color: blue; }
</style>
<h1>Bir</h1>
<h2>İki</h2>
<p>Üç</p>
<p>Dört</p>`, c: true, l: "css", kn: "Gruplama seçicisi",
      o: ["Bir", "İki", "Üç", "Dört"], d: 1, sb: true,
      n: ["[[h1]] seçicide yazıyor.", "[[h2]] listede yok, varsayılan renkte kalır.", "[[p]] seçicide yazıyor.", "Tip seçici sayfadaki <em>bütün</em> p öğelerini seçer."],
      t: "Virgül “ve ayrıca” demektir: [[h1, p { … }]] kuralı h1'lere de p'lere de uygulanır. Aynı bildirimleri tekrar yazmayı önler. Diğer seçiciler: [[*]] hepsi, [[.ad]] sınıf, [[#ad]] id, [[p.ad]] o sınıftaki p'ler.",
      a: "Seçicide yalnız h1 ve p var. h2 yazılmadığı için etkilenmez." },
    { s: "Öğeyi normal yerine göre kaydıran ve eski yerini boş bırakan [[position]] değeri hangisidir?", l: "css", kn: "position özelliği",
      o: ["[[static]]", "[[absolute]]", "[[fixed]]", "[[relative]]"], d: 3,
      n: ["Varsayılandır; [[top]] ve [[left]] etki etmez.", "Akıştan çıkar, eski yeri kapanır.", "Pencereye sabitlenir, akıştan çıkar.", "Kendi yerine göre kayar, yeri korunur."],
      t: "[[static]] normal akış. [[relative]] kendi yerine göre kayar. [[absolute]] konumlandırılmış en yakın üst öğeye göre yerleşir. [[fixed]] pencereye sabittir, kaydırınca da yerinde kalır. [[sticky]] eşiğe kadar kayar, sonra yapışır.",
      a: "“Kendi yerine göre” ve “yeri boş kalır” ifadeleri relative'i anlatır. Çıkmış finalde fixed sorulmuştu, beş değeri birlikte öğren." },
    { s: "Ekrana ne yazılır?", k: `<script>
  var a = 5;
  var b = a++;
  document.write(a + " " + b);
</script>`, c: true, l: "jsdil", kn: "Artırma operatörü",
      o: ["5 5", "5 6", "6 5", "6 6"], d: 2, sb: true,
      n: ["[[a++]] a'yı artırır, 5'te kalmaz.", "Değerler ters: artan a'dır.", "b eski değeri (5) alır, sonra a 6 olur.", "[[b = ++a]] yazılsaydı böyle olurdu."],
      t: "[[a++]] önce değeri verir, sonra artırır. [[++a]] önce artırır, sonra değeri verir. Tek başına bir satırda ikisi aynı işi yapar; fark, değer başka yere atanırken çıkar.",
      a: "[[b = a++]] satırında b'ye 5 yazılır, ardından a 6 olur. Çıktı: [[6 5]]." },
    { s: "Kod çalışınca paragraf öğesi, <strong>kendi etiketleriyle birlikte</strong> ne olur?", k: `<p id="m">Eski</p>
<script>
  document.getElementById("m").innerHTML = "<b>Yeni</b>";
</script>`, c: true, l: "js", kn: "innerHTML ve outerHTML",
      o: ["[[<b>Yeni</b>]]", "[[<p id=\"m\"><b>Yeni</b></p>]]", "[[<p id=\"m\">Eski<b>Yeni</b></p>]]", "[[<p id=\"m\">Yeni</p>]]"], d: 1,
      n: ["[[outerHTML]] kullanılsaydı p de silinir, bu kalırdı.", "p etiketi durur, yalnız içi değişir.", "Atama eskisinin üzerine yazar; eklemek için [[+=]] gerekir.", "innerHTML metindeki etiketleri de işler, b kaybolmaz."],
      t: "[[document.getElementById(\"m\")]] id'si m olan öğeyi bulur. [[innerHTML]] etiketlerin <em>arasındaki</em> içeriktir. [[outerHTML]] öğenin kendi etiketlerini de kapsar.",
      a: "Değişen yer p'nin içi: “Eski” gider, yerine [[<b>Yeni</b>]] gelir, p kalır." },
    { s: "Tıklanınca [[selam]] fonksiyonunu çalıştıran düğme hangisidir?", l: "js", kn: "Olay işleyicileri",
      o: ["[[<button onclick=\"selam\">Bas</button>]]", "[[<button click=\"selam()\">Bas</button>]]", "[[<button onclick=\"selam()\">Bas</button>]]", "[[<button href=\"selam()\">Bas</button>]]"], d: 2,
      n: ["Parantez yok: fonksiyonun yalnız adı yazılmış, çağrılmamış.", "Olay niteliği [[on]] ile başlar: onclick.", "Olay niteliği doğru, fonksiyon parantezle çağrılmış.", "[[href]] bağlantı niteliğidir, düğmede işe yaramaz."],
      t: "Olay niteliğine, olay olunca çalışacak JavaScript yazılır. Sık sorulanlar: [[onclick]] tıklama, [[onmouseover]] üzerine gelme, [[onmouseout]] üzerinden çıkma, [[onload]] yüklenme, [[onfocus]] odaklanma.",
      a: "İki koşul: nitelik [[onclick]] olacak, fonksiyon [[selam()]] diye parantezle çağrılacak." },
    { s: "Hangisi bir web <strong>sunucusu</strong> yazılımıdır?", l: "http", kn: "İstemci ve sunucu",
      o: ["Google Chrome", "Apache", "Safari", "Mozilla Firefox"], d: 1,
      n: ["Tarayıcıdır, istemci tarafındadır.", "İstekleri karşılayıp sayfaları gönderen sunucudur.", "Apple'ın tarayıcısıdır.", "Tarayıcıdır."],
      t: "Web istemci–sunucu düzeniyle çalışır. İstemci (tarayıcı) HTTP isteği gönderir, sunucu (Apache, Nginx, IIS) isteği işler ve HTML, CSS, resim gibi yanıtı döndürür.",
      a: "Üç şık tarayıcı, biri sunucu. Çıkmış sorudaki XAMPP de içinde Apache bulunan bir pakettir." },
    { s: "Açık gri zeminde beyaz yazı kullanmak en çok hangi ilkeye aykırıdır?", l: "tasarim", kn: "Kontrast",
      o: ["Kontrast", "Simetri", "Hick yasası", "Altın oran"], d: 0,
      n: ["Yazı ile zemin yeterince ayrışmıyor, okunmuyor.", "Öğelerin eksene göre dengeli dizilmesidir.", "Seçenek arttıkça karar süresinin uzamasıdır.", "Yaklaşık 1,618 oranıyla bölme ilkesidir."],
      t: "Kontrast, yazı ile zemin arasındaki parlaklık farkıdır. WCAG AA düzeyi normal metinde en az 4,5:1 ister. Yetersiz kontrast özellikle az gören kullanıcıyı ve güneş altında telefona bakanı zorlar.",
      a: "Sorun yerleşimde ya da seçenek sayısında değil, iki rengin birbirine yakınlığında." },
  ],
},
{
  id: "sinav2", tek: true, sinav: true, ad: "Final testi 2", etiket: "20 soru", ozet: "Boşluk doldurma, hatalı satır ve çıktı soruları",
  giris: `Bir şıkka basınca her şıkkın gerekçesi, sorunun çözümü ve konunun kısa anlatımı açılır. Kodlu sorularda kodu çalıştırıp değiştirebilirsin. Sorular özgündür, çıkmış soru değildir.`,
  bolumler: [], gorevler: [],
  sorular: [
    { s: "Aynı sayfadaki bu başlığa götüren bağlantı hangisidir?", k: `<h2 id="iletisim">İletişim</h2>`, l: "html", kn: "Sayfa içi bağlantı",
      o: ["[[<a href=\"iletisim\">Git</a>]]", "[[<a id=\"#iletisim\">Git</a>]]", "[[<a href=\"#iletisim\">Git</a>]]", "[[<a href=\".iletisim\">Git</a>]]"], d: 2,
      n: ["# olmadığı için “iletisim” adlı başka bir dosya aranır.", "[[id]] hedefi adlandırır, götürmez; href yok.", "# işareti “bu sayfadaki id” demektir.", "Nokta CSS'te sınıf seçer, adreste anlamı farklıdır."],
      t: "Sayfa içi bağlantı iki parçadır: hedefte [[id=\"ad\"]], bağlantıda [[href=\"#ad\"]]. Başka sayfadaki bölüm için [[href=\"sayfa.html#ad\"]] yazılır.",
      a: "Hedefin id'si iletisim, öyleyse adres [[#iletisim]]. Hedefte # yazılmaz, yalnız bağlantıda yazılır." },
    { s: "“Toplam” hücresinin iki sütunu kaplaması için boşluğa ne gelmelidir?", k: `<table border="1">
  <tr><th>Ad</th><th>Soyad</th><th>Not</th></tr>
  <tr><td>Ayşe</td><td>Kaya</td><td>90</td></tr>
  <tr><td ____="2">Toplam</td><td>90</td></tr>
</table>`, c: `<table border="1">
  <tr><th>Ad</th><th>Soyad</th><th>Not</th></tr>
  <tr><td>Ayşe</td><td>Kaya</td><td>90</td></tr>
  <tr><td colspan="2">Toplam</td><td>90</td></tr>
</table>`, l: "html", kn: "Hücre birleştirme",
      o: ["colspan", "rowspan", "cellpadding", "width"], d: 0,
      n: ["column span: yan yana sütunları kaplar.", "Hücreyi aşağıya, alt satıra uzatır.", "Eski HTML'de hücrenin iç boşluğudur, birleştirmez.", "Genişliği değiştirir, hücreleri birleştirmez."],
      t: "[[colspan]] hücreyi sağa doğru, [[rowspan]] aşağı doğru uzatır. Birleştirilen hücrelerin yerine ayrıca [[<td>]] yazılmaz. İkisi de [[<td>]] ya da [[<th>]] üzerine yazılan niteliklerdir.",
      a: "Tablo 3 sütunlu, son satırda 2 hücre var. Toplam 2 + 90 için 1 = 3 olmalı, yani Toplam <em>sütun</em> kaplamalı." },
    { s: "<strong>Dıştaki</strong> listede kaç madde vardır?", k: `<ul>
  <li>Diller
    <ul>
      <li>C</li>
      <li>Java</li>
    </ul>
  </li>
  <li>Web</li>
</ul>`, c: true, l: "html", kn: "İç içe liste",
      o: ["1", "2", "3", "4"], d: 1, sb: true,
      n: ["“Web” de dış listenin maddesidir.", "Diller ve Web.", "Dış listede üçüncü bir madde yok.", "4, iki listedeki bütün [[<li>]] sayısıdır."],
      t: "Alt liste, üst maddenin [[<li>]] … [[</li>]] etiketlerinin <em>arasına</em> yazılır. Tarayıcı iç listeyi girintili ve farklı işaretle gösterir.",
      a: "Kapanışları takip et: ilk [[<li>]] iç liste bittikten sonra kapanıyor. C ve Java onun içinde, dış listede Diller ve Web kalıyor." },
    { s: "Hatalı yazılmış satır hangisidir?", k: `1  <h1>Başlık</h1>
2  <img src="a.png" alt="A">
3  <p>Bu <b>önemli</p></b>
4  <br>`, l: "html", kn: "Etiketlerin iç içe yazımı",
      o: ["1. satır", "2. satır", "3. satır", "4. satır"], d: 2, sb: true,
      n: ["Açılış ve kapanış doğru.", "[[<img>]] kapanış etiketi istemez.", "[[<b>]] içeride açılmış, dışarıda kapanmış.", "[[<br>]] kapanış etiketi istemez."],
      t: "En son açılan etiket ilk kapanır: [[<p><b>…</b></p>]]. Kapanışı olmayan (void) öğeler: [[<br>]], [[<hr>]], [[<img>]], [[<input>]], [[<meta>]], [[<link>]].",
      a: "Doğrusu [[<p>Bu <b>önemli</b></p>]]. 2 ve 4. satırda kapanış olmaması hata değildir." },
    { s: "Bu kod tarayıcıda nasıl görünür?", k: `<p>A     B
C</p>`, c: true, l: "html", kn: "Boşluk ve satır sonu",
      o: ["Tek satırda: A B C", "A ile B arası geniş, C alt satırda", "Tek satırda bitişik: ABC", "Üç ayrı satırda: A, B, C"], d: 0,
      n: ["Ardışık boşluklar ve satır sonu tek boşluğa iner.", "Bu görünüm için [[<pre>]] gerekir.", "Boşluklar teke iner ama tamamen silinmez.", "Satır atlamak için [[<br>]] gerekir."],
      t: "HTML, kodda yan yana duran boşlukları ve satır sonlarını tek boşluk sayar. Satır atlamak için [[<br>]], ek boşluk için [[&nbsp;]], yazıldığı gibi göstermek için [[<pre>]] kullanılır.",
      a: "5 boşluk teke iner, C'den önceki satır sonu da tek boşluk olur: A B C." },
    { s: "x² yazan kod hangisidir?", l: "html", kn: "Alt ve üst simge",
      o: ["[[x<sub>2</sub>]]", "[[x<small>2</small>]]", "[[x^2]]", "[[x<sup>2</sup>]]"], d: 3,
      n: ["Alt simge yapar: H₂O gibi.", "Yalnız küçültür, yukarı kaldırmaz.", "HTML'de ^ işaretinin özel anlamı yok, olduğu gibi görünür.", "sup = superscript, üst simge."],
      t: "[[<sup>]] (superscript) üs, derece ve dipnot numarası; [[<sub>]] (subscript) kimya formülü ve indis içindir. Akılda tutmak için: sub, denizaltı (submarine) gibi aşağıdadır.",
      a: "2 yukarıda ve küçük olacak: [[<sup>]]." },
    { s: "Sitenin ana menü bağlantılarını saran semantik etiket hangisidir?", l: "html", kn: "Semantik etiketler",
      o: ["[[<nav>]]", "[[<aside>]]", "[[<footer>]]", "[[<section>]]"], d: 0,
      n: ["navigation: gezinme bağlantıları.", "Ana içerikle dolaylı ilgili yan bölümdür.", "Sayfanın ya da bölümün alt bilgisidir.", "Konuya göre ayrılmış bir bölümdür."],
      t: "Semantik etiket, içeriğin ne olduğunu adıyla söyler: [[<header>]] üst bölüm, [[<nav>]] menü, [[<main>]] ana içerik, [[<article>]] bağımsız yazı, [[<section>]] bölüm, [[<aside>]] yan içerik, [[<footer>]] alt bilgi. Arama motoru ve ekran okuyucu bundan yararlanır.",
      a: "nav = navigation = gezinme. Aynı menü div ile de görünür ama anlam taşımaz." },
    { s: "Hangisi [[<head>]] içinde <strong>bulunmaz</strong>?", l: "html", kn: "head bölümü",
      o: ["[[<title>]]", "[[<meta>]]", "[[<footer>]]", "[[<link>]]"], d: 2,
      n: ["Sekme başlığıdır, head içindedir.", "Karakter kümesi gibi bilgileri verir, head içindedir.", "Görünen içeriktir, body içindedir.", "CSS ve favicon bağlar, head içindedir."],
      t: "[[<head>]] sayfada görünmeyen bilgileri taşır: [[<title>]], [[<meta charset=\"UTF-8\">]], [[<link rel=\"stylesheet\">]], [[<style>]], [[<script>]]. Görünen her şey [[<body>]] içindedir.",
      a: "Adları benzer olduğu için karıştırılır: [[<head>]] belge bilgisi, [[<header>]] ve [[<footer>]] ise body içindeki görünen bölümlerdir." },
    { s: "Sayfaya yatay çizgi çizen etiket hangisidir?", l: "html", kn: "Satır sonu ve çizgi",
      o: ["[[<br>]]", "[[<hr>]]", "[[<line>]]", "[[<u>]]"], d: 1,
      n: ["Alt satıra geçirir, çizgi çizmez.", "horizontal rule: yatay çizgi.", "HTML'de böyle bir etiket yok (SVG'de vardır).", "Yazının altını çizer, sayfayı bölmez."],
      t: "[[<hr>]] konular arasına ayraç koyar, [[<br>]] satır atlatır. İkisinin de kapanış etiketi yoktur. Çizginin genişliği CSS ile verilir: [[hr { width: 50%; }]].",
      a: "h = horizontal (yatay), b = break (kırma)." },
    { s: "Form bu haliyle gönderilirse hangi veri gider?", k: `<form>
  <select name="sehir">
    <option value="41">Kocaeli</option>
    <option value="34" selected>İstanbul</option>
  </select>
  <input type="submit" value="Gönder">
</form>`, c: true, l: "form", kn: "Açılır liste",
      o: ["sehir=İstanbul", "sehir=41", "İstanbul=34", "sehir=34"], d: 3,
      n: ["[[value]] olmasaydı görünen yazı giderdi.", "41, Kocaeli seçilseydi giderdi; seçili olan İstanbul.", "Ad kısmı seçenek yazısı değil, select'in [[name]] değeridir.", "select'in [[name]]'i = seçili option'ın [[value]]'su."],
      t: "[[<select>]] listeyi, [[<option>]] seçenekleri oluşturur. Ad select'ten, değer seçilen option'ın [[value]] niteliğinden gelir. [[selected]] başlangıçta seçili olanı, [[multiple]] çoklu seçimi belirtir.",
      a: "[[selected]] ikinci seçenekte, [[value]]'su 34. Ekranda İstanbul yazar ama sunucuya 34 gider." },
    { s: "Hangi kodda “Kabul” yazısına tıklayınca kutu işaretlenir?", l: "form", kn: "label etiketi",
      o: ["[[<label for=\"k\">Kabul</label> <input type=\"checkbox\" name=\"k\">]]", "[[<label for=\"k\">Kabul</label> <input type=\"checkbox\" id=\"k\">]]", "[[<label id=\"k\">Kabul</label> <input type=\"checkbox\" for=\"k\">]]", "[[<label name=\"k\">Kabul</label> <input type=\"checkbox\" name=\"k\">]]"], d: 1,
      n: ["[[for]], [[name]] ile değil [[id]] ile eşleşir.", "[[for]] değeri ile [[id]] değeri aynı.", "Nitelikler ters yazılmış: for label'a, id input'a yazılır.", "label'da [[for]] yok, bağ kurulmaz."],
      t: "[[<label for=\"x\">]] ile [[id=\"x\"]] eşleşince yazıya tıklamak alanı seçer ve ekran okuyucu alanın adını söyler. İkinci yol, input'u label'ın içine yazmaktır; o zaman for gerekmez.",
      a: "Kural tek satır: label'ın <strong>for</strong>'u = input'un <strong>id</strong>'si." },
    { s: "Girilen değerde @ işareti arayan input türü hangisidir?", l: "form", kn: "Input türleri",
      o: ["[[type=\"text\"]]", "[[type=\"url\"]]", "[[type=\"email\"]]", "[[type=\"tel\"]]"], d: 2,
      n: ["Her metni kabul eder.", "[[https://]] gibi bir adres bekler.", "ad@site biçimini denetler.", "Telefon klavyesi açar, biçim denetlemez."],
      t: "[[type]] hem klavyeyi hem denetimi belirler: [[email]], [[url]], [[tel]], [[number]], [[date]], [[color]], [[range]], [[file]], [[password]]. Tanınmayan bir tür yazılırsa tarayıcı [[text]] gibi davranır.",
      a: "@ yalnız e-posta biçiminde zorunludur. Denetim form gönderilirken yapılır." },
    { s: "Hangisi <strong>satır içi</strong> CSS kullanımıdır?", l: "css", kn: "CSS yazma yerleri",
      o: ["[[<p class=\"color: red;\">Metin</p>]]", "[[<p style=\"color: red;\">Metin</p>]]", "[[<style>p { color: red; }</style>]]", "[[<link rel=\"stylesheet\" href=\"stil.css\">]]"], d: 1,
      n: ["[[class]] içine CSS değil sınıf adı yazılır.", "CSS doğrudan öğenin [[style]] niteliğinde.", "Bu dahili (internal) CSS'tir.", "Bu harici (external) CSS'tir."],
      t: "Üç yer vardır: satır içi ([[style]] niteliği), dahili (head içinde [[<style>]]), harici ([[<link>]] ile .css dosyası). Çok sayfalı sitede harici tercih edilir; tek dosyayı değiştirince bütün sayfalar değişir.",
      a: "“Satır içi” = öğenin kendi satırında, [[style=\"…\"]] ile." },
    { s: "Paragraf hangi renkte görünür?", k: `<style>
  p { color: red; }
  p { color: blue; }
</style>
<p>Merhaba</p>`, c: true, l: "css", kn: "Eşit güçte kurallar",
      o: ["Kırmızı", "Mor", "Siyah", "Mavi"], d: 3,
      n: ["İlk kural, sonradan gelen eşit güçteki kurala yenilir.", "CSS çakışan renkleri karıştırmaz, birini seçer.", "Çakışma kuralları iptal etmez.", "Seçiciler aynı, sonra yazılan kazanır."],
      t: "Basamaklamanın son adımı sıradır: önem ve seçici gücü eşitse <strong>son yazılan</strong> kural geçerlidir. Güçler farklıysa sıraya bakılmaz.",
      a: "İki seçici de [[p]], güçleri eşit. Sıraya bakılır: son kural blue." },
    { s: "Paragraf nasıl görünür?", k: `<style>
  .a { color: red; }
  .b { font-weight: bold; }
</style>
<p class="a b">Metin</p>`, c: true, l: "css", kn: "Birden çok sınıf",
      o: ["Kırmızı ve kalın", "Yalnız kırmızı", "Yalnız kalın", "Hiçbiri uygulanmaz"], d: 0,
      n: ["İki sınıf da uygulanır, özellikler çakışmıyor.", "İkinci sınıf da geçerlidir.", "İlk sınıf da geçerlidir.", "Boşluk iki sınıfı ayırır, geçerli bir yazımdır."],
      t: "[[class]] niteliğine boşlukla ayırarak birden çok sınıf yazılabilir: [[class=\"a b\"]]. Öğe hepsinin kurallarını alır. [[id]] ise tektir ve sayfada bir kez kullanılır.",
      a: "a rengi, b kalınlığı veriyor. Farklı özellikler oldukları için yarışmazlar, toplanırlar." },
    { s: "Kutu modelinde kenarlığın <strong>dışında</strong> kalan boşluk hangisidir?", l: "css", kn: "Kutu modeli",
      o: ["[[padding]]", "[[border]]", "[[margin]]", "[[width]]"], d: 2,
      n: ["Kenarlık ile içerik <em>arasındaki</em> iç boşluktur.", "Kenarlığın kendisidir.", "Kutuyu komşularından ayıran dış boşluktur.", "İçerik alanının genişliğidir."],
      t: "İçten dışa: içerik → [[padding]] → [[border]] → [[margin]]. Arka plan rengi padding'i de boyar, margin saydam kalır.",
      a: "İçerideki boşluk padding, dışarıdaki margin. Ortalamak için sık kullanılan [[margin: 0 auto]] da dış boşluktur." },
    { s: "Ekrana ne yazılır?", k: `<script>
  document.write(2 + 3 + "5");
</script>`, c: true, l: "jsdil", kn: "Toplama ve birleştirme",
      o: ["10", "55", "235", "5"], d: 1,
      n: ["Son 5 tırnaklı, yani metin; toplanmaz.", "Önce 2 + 3 = 5, sonra 5 ile \"5\" birleşir.", "[[\"2\" + 3 + 5]] olsaydı birleştirme baştan başlardı: 235.", "Son işlem de ekrana yansır."],
      t: "[[+]] iki sayıyı toplar; taraflardan biri metinse birleştirir. İşlem soldan sağa yapılır. [[-]], [[*]], [[/]] ise metni sayıya çevirmeyi dener: [[\"5\" - 3]] = 2.",
      a: "Adım 1: 2 + 3 = 5 (sayı). Adım 2: 5 + \"5\" = \"55\" (metin)." },
    { s: "Ekrana ne yazılır?", k: `<script>
  var a = 4;
  a += 3;
  a *= 2;
  document.write(a);
</script>`, c: true, l: "jsdil", kn: "Atama operatörleri",
      o: ["10", "11", "14", "24"], d: 2, sb: true,
      n: ["4 + 3·2 gibi tek işlem sanılmış; satırlar sırayla çalışır.", "4·2 + 3 sırası yanlış.", "4 + 3 = 7, sonra 7 · 2 = 14.", "4 · 3 · 2; ilk işlem çarpma değil toplama."],
      t: "[[a += 3]], [[a = a + 3]] demektir. Aynı biçimde [[-=]], [[*=]], [[/=]], [[%=]]. Her satır a'nın <em>son</em> değerini kullanır.",
      a: "Satır satır yaz: a = 4 → 7 → 14." },
    { s: "Ekrana ne yazılır?", k: `<script>
  function kare(x) {
    return x * x;
  }
  document.write(kare(3) + 1);
</script>`, c: true, l: "js", kn: "Fonksiyon ve return",
      o: ["9", "91", "16", "10"], d: 3,
      n: ["+ 1 unutulmuş.", "return sayı döndürür, metin değil; birleştirme olmaz.", "[[kare(3 + 1)]] olsaydı 16 olurdu, 1 parantezin dışında.", "kare(3) = 9, 9 + 1 = 10."],
      t: "[[function ad(parametre) { return sonuç; }]] tanımlar, [[ad(değer)]] çağırır. [[return]] sonucu çağrının yapıldığı yere döndürür ve fonksiyonu bitirir. Tanımdaki x parametre, çağrıdaki 3 argümandır.",
      a: "Çağrının yerine döndürdüğü değeri koy: [[kare(3) + 1]] → [[9 + 1]] → 10." },
    { s: "İsteğin başarıyla karşılandığını bildiren HTTP durum kodu hangisidir?", l: "http", kn: "Durum kodları",
      o: ["200", "301", "404", "500"], d: 0, sb: true,
      n: ["OK: başarılı.", "Kalıcı olarak taşındı, yönlendirme.", "Kaynak bulunamadı.", "Sunucu içi hata."],
      t: "İlk rakam grubu söyler: 2xx başarılı, 3xx yönlendirme, 4xx istemci hatası (401 giriş gerekli, 403 yasak, 404 yok), 5xx sunucu hatası.",
      a: "Başarı 2 ile başlar: 200 OK. AJAX'ta yanıt beklerken denetlenen [[status == 200]] de budur." },
  ],
},
{
  id: "sinav3", tek: true, sinav: true, ad: "Final testi 3", etiket: "20 soru", ozet: "Kod okuma ağırlıklı, biraz daha tuzaklı",
  giris: `Bir şıkka basınca her şıkkın gerekçesi, sorunun çözümü ve konunun kısa anlatımı açılır. Kodlu sorularda kodu çalıştırıp değiştirebilirsin. Sorular özgündür, çıkmış soru değildir.`,
  bolumler: [], gorevler: [],
  sorular: [
    { s: "Tıklanınca siteyi açan <strong>resim</strong> hangi kodla yapılır?", l: "html", kn: "Resimli bağlantı",
      o: ["[[<img src=\"logo.png\" href=\"https://kocaeli.edu.tr\">]]", "[[<a src=\"logo.png\" href=\"https://kocaeli.edu.tr\"></a>]]", "[[<a href=\"https://kocaeli.edu.tr\"><img src=\"logo.png\" alt=\"KOÜ\"></a>]]", "[[<img src=\"logo.png\"><a href=\"https://kocaeli.edu.tr\"></a>]]"], d: 2,
      n: ["[[<img>]] için [[href]] geçersizdir, resim tıklanmaz.", "[[<a>]] için [[src]] geçersizdir, resim görünmez.", "Resim bağlantının içinde, tıklanabilir.", "Bağlantı resmi sarmıyor ve içi boş."],
      t: "[[<a>]] ile [[</a>]] arasına konan her şey tıklanabilir olur: yazı, resim ya da ikisi. [[href]] yalnız bağlantıya, [[src]] yalnız resme yazılır.",
      a: "Resmi [[<a>]] ile sar. Dışarıda a + href, içeride img + src." },
    { s: "C hücresi tabloda hangi sütunda görünür?", k: `<table border="1">
  <tr><td rowspan="2">A</td><td>B</td></tr>
  <tr><td>C</td></tr>
  <tr><td>D</td><td>E</td></tr>
</table>`, c: true, l: "html", kn: "rowspan",
      o: ["1. sütun", "2. sütun", "3. sütun", "Görünmez"], d: 1, sb: true,
      n: ["1. sütun A tarafından doldurulmuş.", "A aşağı uzadığı için C sağa kayar, B'nin altına gelir.", "Tablo 2 sütunlu.", "Hücre vardır, yalnız yeri kayar."],
      t: "[[rowspan=\"2\"]] hücreyi bir alt satıra uzatır. Alt satırda o sütun dolu sayılır; oradaki ilk [[<td>]] boş kalan ilk sütuna yerleşir. Bu yüzden alt satıra bir hücre eksik yazılır.",
      a: "2. satırın 1. sütununu A kaplıyor. C ilk boş yere, 2. sütuna gider." },
    { s: "Sayfada hangi harfler görünür?", k: `<p>A</p>
<!-- <p>B</p> -->
<p>C</p>`, c: true, l: "html", kn: "HTML yorumu",
      o: ["A, B ve C", "Yalnız B", "Yalnız A", "A ve C"], d: 3,
      n: ["B yorumun içinde kalıyor.", "Tersi: görünmeyen tek harf B.", "Yorum [[-->]] ile biter, C görünür.", "Yorumun dışındaki iki paragraf."],
      t: "[[<!--]] ile [[-->]] arası yorumdur: sayfada görünmez ama “kaynağı görüntüle” ile okunur. Bu yüzden yoruma parola yazılmaz. CSS'te [[/* */]], JavaScript'te [[//]] ve [[/* */]] kullanılır.",
      a: "Yorum B'den önce açılıp B'den sonra kapanıyor. Yalnız B gizlenir." },
    { s: "[[resimler]] klasöründeki [[logo.png]] dosyasını gösteren kod hangisidir?", l: "html", kn: "Dosya yolu",
      o: ["[[<img src=\"resimler/logo.png\" alt=\"Logo\">]]", "[[<img src=\"logo.png/resimler\" alt=\"Logo\">]]", "[[<img src=\"resimler.logo.png\" alt=\"Logo\">]]", "[[<img src=\"#resimler/logo.png\" alt=\"Logo\">]]"], d: 0,
      n: ["Önce klasör, bölü, sonra dosya.", "Sıra ters, dosyanın içinde klasör aranır.", "Nokta klasör ayırmaz; tek bir dosya adı gibi okunur.", "# sayfa içi hedef içindir."],
      t: "Göreli yol, sayfanın bulunduğu klasörden başlar: [[logo.png]] aynı klasör, [[resimler/logo.png]] alt klasör, [[../logo.png]] bir üst klasör. Mutlak yol tam adrestir: [[https://site.com/logo.png]].",
      a: "Klasör → [[/]] → dosya adı → uzantı." },
    { s: "Resim haritasının çalışması için boşluğa ne gelmelidir?", k: `<img src="sehir.png" alt="Şehir" usemap="#harita">
<map ____="harita">
  <area shape="rect" coords="0,0,100,80" href="okul.html" alt="Okul">
</map>`, l: "html", kn: "Resim haritası",
      o: ["for", "name", "usemap", "href"], d: 1,
      n: ["[[for]] label içindir.", "[[usemap=\"#harita\"]], [[name=\"harita\"]] ile eşleşir.", "[[usemap]] resme yazılır, map'e değil.", "[[href]] alanların ([[<area>]]) gideceği adrestir."],
      t: "Resim haritası bir resmin farklı bölgelerini ayrı bağlantı yapar. Resimde [[usemap=\"#ad\"]], haritada [[<map name=\"ad\">]], içinde [[<area>]] bulunur. Şekiller: [[rect]] (sol, üst, sağ, alt), [[circle]] (x, y, yarıçap), [[poly]] (köşeler).",
      a: "# işareti usemap'te var, name'de yok. Sayfa içi bağlantıdaki href–id ilişkisine benzer." },
    { s: "[[<html lang=\"tr\">]] içindeki [[lang]] ne işe yarar?", l: "html", kn: "lang ve charset",
      o: ["Sayfayı Türkçeye çevirir", "Türkçe karakter kodlamasını seçer", "Sayfanın dilinin Türkçe olduğunu bildirir", "Klavyeyi Türkçe yapar"], d: 2,
      n: ["Çeviri yapmaz, yalnız bilgi verir.", "Kodlamayı [[<meta charset=\"UTF-8\">]] belirler.", "Ekran okuyucu, arama motoru ve çeviri aracı bunu kullanır.", "Sayfa klavye düzenini değiştiremez."],
      t: "[[lang]] içeriğin dilini söyler: ekran okuyucu doğru telaffuz eder, tarayıcı çeviri önerir. Ş, ğ, ı gibi harflerin bozulmaması ise [[charset=\"UTF-8\"]] işidir. İkisi ayrı görevdir.",
      a: "Nitelik bildirir, dönüştürmez. Kodlama şıkkı en güçlü tuzak; o meta charset'in işi." },
    { s: "[[<video src=\"ders.mp4\" controls></video>]] kodundaki [[controls]] ne yapar?", l: "html", kn: "Video ve ses",
      o: ["Oynat, duraklat ve ses düğmelerini gösterir", "Videoyu kendiliğinden başlatır", "Videoyu sürekli tekrarlar", "Videonun sesini kapatır"], d: 0,
      n: ["Denetim çubuğunu açar.", "Bunu [[autoplay]] yapar.", "Bunu [[loop]] yapar.", "Bunu [[muted]] yapar."],
      t: "HTML5 [[<video>]] ve [[<audio>]] eklentisiz oynatır. Nitelikler: [[controls]] düğmeler, [[autoplay]] kendiliğinden başlatma, [[loop]] tekrar, [[muted]] sessiz. Değer istemezler, yazılmaları yeter.",
      a: "controls = denetimler. Yazılmazsa video görünür ama ziyaretçinin basacağı düğme olmaz." },
    { s: "Metni <strong>anlam olarak vurgulayan</strong> ve italik gösteren etiket hangisidir?", l: "html", kn: "Anlamlı biçim etiketleri",
      o: ["[[<i>]]", "[[<u>]]", "[[<mark>]]", "[[<em>]]"], d: 3,
      n: ["İtalik görünür ama vurgu anlamı taşımaz.", "Altını çizer.", "Fosforlu kalem gibi işaretler.", "emphasis: vurgu."],
      t: "Aynı görünen iki çift vardır: [[<b>]] yalnız kalın, [[<strong>]] kalın ve önemli; [[<i>]] yalnız italik, [[<em>]] italik ve vurgulu.",
      a: "Soruda “anlam” geçiyorsa [[<strong>]] ya da [[<em>]] ara. İtalik olan em." },
    { s: "Hangisi HTML5 ile gelen bir etikettir?", l: "html", kn: "HTML5 yenilikleri",
      o: ["[[<table>]]", "[[<section>]]", "[[<div>]]", "[[<img>]]"], d: 1,
      n: ["HTML5'ten önce de vardı.", "Semantik bölüm etiketi, HTML5 ile geldi.", "HTML5'ten önce de vardı.", "HTML'in ilk yıllarından beri var."],
      t: "HTML5 ile gelenler: semantik etiketler (header, nav, main, section, article, aside, footer), [[<video>]], [[<audio>]], [[<canvas>]], yeni input türleri (email, date, range, color) ve [[required]] gibi doğrulama nitelikleri.",
      a: "Semantik etiket gördüğünde aklına HTML5 gelsin." },
    { s: "Hangi düğme formu gönderir?", k: `<form action="kayit.php">
  <button type="button">1</button>
  <button type="reset">2</button>
  <button>3</button>
</form>`, c: true, l: "form", kn: "Düğme türleri",
      o: ["Yalnız 1", "Yalnız 2", "Yalnız 3", "Hiçbiri"], d: 2, sb: true,
      n: ["[[button]] kendiliğinden iş yapmaz, JavaScript bekler.", "[[reset]] alanları ilk değerlerine döndürür.", "[[type]] yazılmayan button, form içinde [[submit]] sayılır.", "Türü yazılmamış düğme gönderir."],
      t: "[[<button>]] için üç tür var: [[submit]] gönderir, [[reset]] sıfırlar, [[button]] hiçbir şey yapmaz. Varsayılan [[submit]]'tir. Yalnız JavaScript çalıştıracak düğmeye bu yüzden [[type=\"button\"]] yazılır.",
      a: "Tuzak, 3. düğmede tür yazmaması. Yazmıyorsa varsayılan geçerli: submit." },
    { s: "Bu alana hangi değer yazılırsa form kabul eder?", k: `<input type="number" min="1" max="10" step="3">`, c: `<form>
  <input type="number" name="n" min="1" max="10" step="3" value="5">
  <input type="submit" value="Gönder">
</form>`, l: "form", kn: "min, max, step",
      o: ["3", "5", "7", "9"], d: 2, sb: true,
      n: ["3'ün katları değil, 1'den başlayıp üçer artan sayılar geçerlidir.", "1, 4, 7, 10 dizisinde yok.", "1 + 3 + 3 = 7.", "3'ün katı ama dizide yok."],
      t: "[[min]] alt sınır, [[max]] üst sınır, [[step]] adımdır. Sayım [[min]] değerinden başlar: min, min + step, min + 2·step… [[type=\"range\"]] sürgüsünde de aynı nitelikler kullanılır.",
      a: "Geçerli değerler 1, 4, 7, 10. Şıklarda yalnız 7 var." },
    { s: "İlgili form alanlarını çerçeve içinde gruplayan etiket hangisidir?", l: "form", kn: "fieldset ve legend",
      o: ["[[<fieldset>]]", "[[<legend>]]", "[[<optgroup>]]", "[[<label>]]"], d: 0,
      n: ["Alanları gruplar, çevresine çerçeve çizer.", "Grubun başlığıdır, fieldset'in içine yazılır.", "Açılır listedeki seçenekleri gruplar.", "Tek bir alanın yazısıdır."],
      t: "[[<fieldset>]] grubu, içindeki ilk öğe olan [[<legend>]] grubun başlığını oluşturur. Uzun formu “Kişisel bilgiler”, “Adres” gibi parçalara ayırır ve radyo gruplarını ekran okuyucuya tanıtır.",
      a: "field set = alan kümesi. Başlık sorulsaydı cevap legend olurdu." },
    { s: "A ve B hangi renkte görünür?", k: `<style>
  *  { color: green; }
  h1 { color: red; }
</style>
<h1>A</h1>
<p>B</p>`, c: true, l: "css", kn: "Evrensel seçici",
      o: ["İkisi de yeşil", "İkisi de kırmızı", "A yeşil, B kırmızı", "A kırmızı, B yeşil"], d: 3,
      n: ["h1 seçicisi yıldızdan güçlüdür.", "h1 kuralı p'ye uymaz.", "Renkler ters.", "A'yı h1 kuralı, B'yi yıldız boyar."],
      t: "[[*]] sayfadaki her öğeyi seçer ama en zayıf seçicidir. Genellikle ortak başlangıç ayarı için kullanılır: [[* { margin: 0; box-sizing: border-box; }]].",
      a: "A'ya iki kural uyuyor, güçlü olan h1 kazanıyor. B'ye yalnız yıldız uyuyor." },
    { s: "Ekranda ne görünür?", k: `<div style="color: blue;">
  Merhaba <span style="color: red;">Ali</span>
</div>`, c: true, l: "css", kn: "Kalıtım ve span",
      o: ["Hepsi mavi, tek satır", "Merhaba mavi, Ali kırmızı, tek satır", "Hepsi kırmızı, tek satır", "Merhaba mavi, Ali kırmızı, iki satır"], d: 1,
      n: ["span'in kendi rengi, üstten gelen renge baskındır.", "Renk kalıtımla gelir, span kendininkini kullanır.", "Alt öğenin rengi üst öğeyi değiştirmez.", "span satır içidir, satırı bölmez."],
      t: "[[color]] ve [[font-family]] gibi yazı özellikleri üst öğeden alta geçer (kalıtım). [[border]], [[margin]], [[padding]] geçmez. Öğenin kendi kuralı varsa kalıtımla geleni ezer.",
      a: "div maviyi verir, span kendi kırmızısını kullanır. span yerine div olsaydı Ali alt satıra geçerdi." },
    { s: "[[rgb(0, 0, 255)]] ile aynı renk hangisidir?", l: "css", kn: "Renk kodları",
      o: ["[[#FF0000]]", "[[#00FF00]]", "[[#FFFFFF]]", "[[#0000FF]]"], d: 3,
      n: ["Kırmızı: [[rgb(255, 0, 0)]].", "Yeşil: [[rgb(0, 255, 0)]].", "Beyaz: üçü de 255.", "Mavi: son iki hane FF."],
      t: "Renk kırmızı, yeşil, mavi sırasıyla verilir. [[rgb()]] 0–255 arası onluk, [[#RRGGBB]] aynı sayıların on altılık yazımıdır: 0 → 00, 255 → FF. Siyah [[#000000]], beyaz [[#FFFFFF]]. [[rgba()]] dördüncü değerle saydamlık ekler.",
      a: "Kırmızı 0 → 00, yeşil 0 → 00, mavi 255 → FF. Yan yana: [[#0000FF]]." },
    { s: "[[color: red]] satırının sonunda noktalı virgül unutulmuş. Sonuç ne olur?", k: `<style>
  p {
    color: red
    font-size: 40px;
  }
</style>
<p>Metin</p>`, c: true, l: "css", kn: "Noktalı virgül hatası",
      o: ["Yalnız renk uygulanır", "Yalnız yazı boyutu uygulanır", "İkisi de uygulanır", "İkisi de uygulanmaz"], d: 3,
      n: ["Renk değeri bozulduğu için o da geçersizdir.", "font-size ayrı bir bildirim olarak görülmez.", "Satır sonu bildirimi bitirmez.", "İki satır tek ve geçersiz bir bildirim sayılır."],
      t: "CSS'te bildirimi satır sonu değil noktalı virgül bitirir. Tarayıcı geçersiz bildirimi uyarı vermeden atlar, sonraki noktalı virgülden devam eder. Yalnız son bildirimden sonra noktalı virgül yazmak zorunlu değildir, yine de yazılması önerilir.",
      a: "Tarayıcı şunu okur: [[color: red font-size: 40px;]]. Böyle bir renk değeri yok, bildirimin tamamı atılır." },
    { s: "Ekrana ne yazılır?", k: `<p id="lamba"></p>
<script>
  function acKapa(durum) {
    if (durum == "ac") {
      document.getElementById("lamba").innerHTML = "Açık";
    } else {
      document.getElementById("lamba").innerHTML = "Kapalı";
    }
  }
  acKapa("AC");
</script>`, c: true, l: "js", kn: "if / else ve büyük-küçük harf",
      o: ["Açık", "Kapalı", "AC", "Hiçbir şey"], d: 1,
      n: ["[[\"AC\"]] ile [[\"ac\"]] eşit değildir.", "Koşul yanlış, else çalışır.", "durum ekrana yazdırılmıyor, yalnız karşılaştırılıyor.", "if/else yapısında iki koldan biri mutlaka çalışır."],
      t: "[[if (koşul) { … } else { … }]]: koşul doğruysa ilk, yanlışsa ikinci blok çalışır. JavaScript büyük/küçük harfe duyarlıdır; bu hem metin karşılaştırmasında hem değişken adlarında geçerlidir.",
      a: "[[\"AC\" == \"ac\"]] → false → else → Kapalı. Slayttaki ışık aç/kapa örneğinin tuzaklı hali." },
    { s: "Ekrana ne yazılır?", k: `<script>
  var d = 7;
  document.write(typeof d + typeof "7");
</script>`, c: true, l: "jsdil", kn: "typeof",
      o: ["number7", "77", "numberstring", "numbernumber"], d: 2,
      n: ["İkinci typeof da çalışır, \"7\" değerinin türünü verir.", "typeof değeri değil türün adını döndürür.", "7 sayı, \"7\" metindir.", "Tırnak içindeki 7 sayı değil metindir."],
      t: "[[typeof]] türün adını metin olarak döndürür: [[\"number\"]], [[\"string\"]], [[\"boolean\"]], [[\"undefined\"]], [[\"object\"]], [[\"function\"]]. Özel durum: [[typeof null]] → [[\"object\"]].",
      a: "[[typeof 7]] → number, [[typeof \"7\"]] → string. İki metin + ile boşluksuz birleşir." },
    { s: "Kutularda 4 ve 5 varken ekrana ne yazılır?", k: `<input id="s1" value="4">
<input id="s2" value="5">
<p id="sonuc"></p>
<script>
  var a = document.getElementById("s1").value;
  var b = document.getElementById("s2").value;
  document.getElementById("sonuc").innerHTML = a + b;
</script>`, c: true, l: "js", kn: "Kutudan değer okuma",
      o: ["9", "45", "4 5", "a + b"], d: 1,
      n: ["Toplamak için [[Number(a) + Number(b)]] gerekir.", "[[value]] metindir, + birleştirir.", "Araya boşluk eklenmedi.", "Tırnak olmadığı için değişkenlerin değeri yazılır."],
      t: "[[value]] kutudaki değeri her zaman <strong>metin</strong> olarak verir, kutu [[type=\"number\"]] olsa bile. Hesap yapmadan önce [[Number()]] ya da [[parseInt()]] ile sayıya çevrilir.",
      a: "a = \"4\", b = \"5\". \"4\" + \"5\" = \"45\". Hesap makinesi örneklerindeki en yaygın hata budur." },
    { s: "Sayfanın telefon, tablet ve bilgisayarda ekrana uyum sağlamasına ne denir?", l: "tasarim", kn: "Duyarlı tasarım",
      o: ["Semantik tasarım", "Dinamik HTML", "Duyarlı (responsive) tasarım", "Görsel hiyerarşi"], d: 2,
      n: ["İçeriği anlamına uygun etiketle yazmaktır.", "JavaScript ile sayfa içeriğini değiştirmektir.", "Yerleşim ekran genişliğine göre değişir.", "Önemli öğeyi boyut ve renkle öne çıkarmaktır."],
      t: "Duyarlı tasarımda tek HTML bütün ekranlarda kullanılır. Araçları: [[<meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\">]], yüzde gibi esnek ölçüler, esnek resimler ve CSS medya sorguları.",
      a: "Anahtar söz “ekrana uyum”: responsive." },
  ],
});
