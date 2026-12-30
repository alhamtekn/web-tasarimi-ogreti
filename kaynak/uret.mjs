// kaynak/ içindeki parçaları tek dosyada birleştirir: node kaynak/uret.mjs
import { readFileSync as oku, writeFileSync as yaz } from "node:fs";
const d = new URL(".", import.meta.url), al = f => oku(new URL(f, d), "utf8");
// Satır içi script'i erken kapatacak dizileri kaçır.
const kod = ["veri-1.js", "veri-2.js", "uygulama.js"].map(al).join("\n").replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
const html = al("sablon.html").replace("/*STIL*/", () => al("stil.css")).replace("/*KOD*/", () => kod);
yaz(new URL("../index.html", d), html);
console.log("index.html", html.length, "karakter");
