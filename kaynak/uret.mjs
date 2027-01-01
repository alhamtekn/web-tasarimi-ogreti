// kaynak/ içindeki parçaları tek dosyada birleştirir: node kaynak/uret.mjs
import { readFileSync as oku, writeFileSync as yaz, existsSync as varMi } from "node:fs";
const d = new URL(".", import.meta.url), al = f => oku(new URL(f, d), "utf8");
// Satır içi script'i erken kapatacak dizileri kaçır.
const kacir = s => s.replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
function uret(hedef, ekler) {
  const kod = kacir([...["veri-1.js", "veri-2.js", "veri-3.js", "veri-4.js"], ...ekler, "uygulama.js"].map(al).join("\n"));
  const html = al("sablon.html").replace("/*STIL*/", () => al("stil.css")).replace("/*KOD*/", () => kod);
  yaz(new URL("../" + hedef, d), html);
  console.log(hedef, html.length, "karakter");
}
uret("index.html", []);
// Çıkmış sorular yalnız yerelde durur; ozel/ depoya girmez.
if (varMi(new URL("../ozel/cikmis.js", d))) uret("cikmis-sorular.yerel.html", ["../ozel/cikmis.js"]);
