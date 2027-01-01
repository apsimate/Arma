{
const $ = id => document.getElementById(id);
const SIRA = GRUPLAR.flatMap(g => g.parcalar);
const kod = id => id.replace("_", "-");
const git = id => { location.hash = "p-" + kod(id); };
const oku = (k, y) => { try { return JSON.parse(localStorage.getItem(k)) ?? y; } catch { return y; } };
const yaz = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const gorulen = new Set(oku("arma-kesif", []).filter(i => PARCALAR[i]));

/* ---------- arma sahnesi ---------- */
$("arma").innerHTML = ARMA.map(p => {
  const [x, y, w, h] = KUTU[p.id];
  return `<g class="p" data-id="${p.id}" tabindex="0" role="button" aria-label="${PARCALAR[p.id].ad}"><image href="parca/${p.id}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>` +
    p.hit.map(q => `<polygon class="hit" points="${q}"/>`).join("") + `</g>`;
}).join("");
Promise.race([Promise.all(ARMA.map(p => { const i = new Image(); i.src = `parca/${p.id}.webp`; return i.decode().catch(() => {}); })), new Promise(r => setTimeout(r, 6000))]).then(() => requestAnimationFrame(() => $("arma").classList.add("hazir")));
const G = Object.fromEntries([...$("arma").children].map(g => [g.dataset.id, g]));
const ORTA = [661, 800], UZAK = { tugra: [0, -70], hilal: [0, 40], gunes: [0, -190], tac: [0, -30], kalkan: [0, 10], boru: [0, 60], kaide: [0, 190], gulle: [130, 60], tomar: [150, 40], iftihar: [0, 290] };
let acik = false, secili = null;
function yerlestir() {
  for (const p of ARMA) {
    const [x, y, w, h] = p.box, cx = x + w / 2, cy = y + h / 2, g = G[p.id];
    let tx = 0, ty = 0, s = 1;
    if (acik) { [tx, ty] = UZAK[p.id] || [(cx - ORTA[0]) * .42, (cy - ORTA[1]) * .42]; tx = (cx + tx - ORTA[0]) * .74 + ORTA[0] - cx; ty = (cy + ty - ORTA[1]) * .74 + ORTA[1] - cy; s = .74; }
    if (p.id === secili) s *= Math.min(1.35, 1 + 60 / Math.max(w, h));
    g.style.transform = `translate(${tx + cx * (1 - s)}px,${ty + cy * (1 - s)}px) scale(${s})`;
  }
}
$("ayir").onclick = () => { acik = !acik; $("ayir").setAttribute("aria-pressed", acik); $("ayir").textContent = acik ? "Birleştir" : "Parçalara ayır"; yerlestir(); };

function sayac() {
  $("sayac").innerHTML = gorulen.size === SIRA.length ? "<b>36</b> parçanın hepsini keşfettiniz" : `<b>${gorulen.size}</b> / ${SIRA.length} parça keşfedildi`;
  $("dolu").style.width = gorulen.size / SIRA.length * 100 + "%";
  document.querySelectorAll("#gruplar [data-id],#sorular [data-id]").forEach(b => b.classList.toggle("goruldu", gorulen.has(b.dataset.id)));
}
$("sorular").innerHTML = SORULAR.map(([s, i]) => `<button data-id="${i}">${s}</button>`).join("");
$("gruplar").innerHTML = GRUPLAR.map(g => `<section><h3>${g.ad}</h3><div>` + g.parcalar.map(i => `<button data-id="${i}">${PARCALAR[i].ad}</button>`).join("") + `</div></section>`).join("");
$("metin").innerHTML = TARIFNAME.map(([o, a]) => `<div class="satir"><p>${o}</p><p>${a}</p></div>`).join("");
for (const k of ["sorular", "gruplar"]) $(k).onclick = e => { const b = e.target.closest("button"); if (b) git(b.dataset.id); };

const yorumlar = p => p.yorum.map(([t, k]) => `<p>${t} <span class="kaynak">(${k})</span></p>`).join("");
function cekmece(id) {
  const p = PARCALAR[id], m = MODELLER.find(q => q[2] === id);
  $("cekmece").innerHTML = `<button class="kapat">Kapat</button><img src="parca/${id}.webp" alt=""><h2>${p.ad}</h2>
    <div class="belge"><h3>1905 tarifnamesindeki okunuşu</h3>` + (p.okunus ? `<p class="okunus">${p.okunus}</p>` : `<p>Tarifnamede adı geçmez.</p>`) +
    `<h3 style="margin-top:12px!important">Açık Türkçesi</h3><p>${p.acik}</p>` + (p.tarifname ? `<h3 style="margin-top:12px!important">Tarifnamenin verdiği anlam</h3><p>${p.tarifname}</p>` : "") + `</div>` +
    (p.yorum ? `<h3>Sonradan yüklenen anlam</h3>` + yorumlar(p) : "") +
    (!p.tarifname && p.okunus ? `<p class="kaynak" style="margin-top:8px">Tarifname bu parçaya bir anlam yüklemez.</p>` : "") + (p.not ? `<p class="not">${p.not}</p>` : "") +
    `<div class="dugmeler"><button class="dg" data-y="-1">Önceki</button><button class="dg dolu" data-y="1">Sonraki</button>${m ? `<a class="dg" href="#b-${m[0]}">3B çevir</a>` : ""}</div>`;
  $("cekmece").scrollTop = 0;
}
const komsu = y => git(SIRA[(SIRA.indexOf(secili) + y + SIRA.length) % SIRA.length]);
$("cekmece").onclick = e => { const b = e.target.closest("button"); if (!b) return; b.dataset.y ? komsu(+b.dataset.y) : location.hash = "arma-sayfa"; };

const et = $("etiket");
$("arma").addEventListener("pointermove", e => {
  const g = e.target.closest(".p"), r = $("alan").getBoundingClientRect();
  if (!g || e.pointerType !== "mouse" || oyun) return et.style.opacity = 0;
  et.textContent = PARCALAR[g.dataset.id].ad; et.style.opacity = 1;
  et.style.left = Math.min(e.clientX - r.left + 16, r.width - et.offsetWidth) + "px"; et.style.top = e.clientY - r.top - 40 + "px";
});
$("arma").addEventListener("pointerleave", () => et.style.opacity = 0);
const dokun = g => { if (oyun) oyunCevap(g); else git(g.dataset.id); };
$("arma").addEventListener("click", e => { const g = e.target.closest(".p"); if (g) dokun(g); else if (secili) location.hash = "arma-sayfa"; });
$("arma").addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); dokun(e.target.closest(".p")); } });

/* ---------- parçayı bul ---------- */
let oyun = null, bekle = 0;
function oyunBasla(tur) {
  oyun = { tur, n: 0, puan: 0, hata: 0, s: [...OYUN[tur]].map(q => [Math.random(), q]).sort((a, b) => a[0] - b[0]).slice(0, 6).map(q => q[1]) };
  $("merak").hidden = true; $("oyun").hidden = false; document.body.classList.add("oynuyor"); oyunSor();
}
function oyunSor(mesaj = "") {
  const { s, n, puan, tur } = oyun;
  $("oyun").innerHTML = n < s.length
    ? `<p>${n + 1} / ${s.length}</p><h2>${tur === "cocuk" ? s[n][0] : "“" + s[n][0] + "”"}</h2><p role="status">${mesaj || (tur === "cocuk" ? "Armada bu parçaya dokun." : "Tarifnamenin sözü bu. Armada bu parçaya dokunun.")}</p><div class="dugmeler"><button class="dg" data-o="bitir">Oyunu bitir</button></div>`
    : `<h2>${s.length} parçadan ${puan} tanesi ilk denemede bulundu</h2><p role="status">${mesaj}</p><div class="dugmeler"><button class="dg" data-o="yine">Yeniden oyna</button><button class="dg" data-o="bitir">Bitir</button></div>`;
}
function oyunBitir() { clearTimeout(bekle); oyun = null; document.body.classList.remove("oynuyor"); $("oyun").hidden = true; $("merak").hidden = false; for (const i in G) G[i].classList.remove("dogru", "yanlis"); }
function oyunCevap(g) {
  if (bekle || oyun.n >= oyun.s.length) return;
  const d = oyun.s[oyun.n][1], id = g.dataset.id, ad = PARCALAR[id].ad;
  if (id === d) {
    if (!oyun.hata) oyun.puan++;
    g.classList.add("dogru"); gorulen.add(id); yaz("arma-kesif", [...gorulen]); sayac();
    $("oyun").querySelector("[role=status]").textContent = `Doğru: ${ad}.`;
    bekle = setTimeout(() => { bekle = 0; if (!oyun) return; g.classList.remove("dogru"); oyun.n++; oyun.hata = 0; oyunSor(oyun.n < oyun.s.length ? "" : `Doğru: ${ad}.`); }, 1300);
  } else {
    oyun.hata++; g.classList.remove("yanlis"); void g.getBoundingClientRect(); g.classList.add("yanlis");
    if (oyun.hata >= 3) { G[d].classList.add("dogru"); bekle = setTimeout(() => { bekle = 0; G[d].classList.remove("dogru"); }, 1500); }
    $("oyun").querySelector("[role=status]").textContent = oyun.hata >= 3 ? "İpucu: parlayan parçaya bakın." : `Bu parça: ${ad}. Bir daha deneyin.`;
  }
}
$("oyna").onclick = () => oyunBasla("yetiskin");
$("oyun").onclick = e => { const o = e.target.dataset.o; if (o === "yine") oyunBasla(oyun.tur); if (o === "bitir") { const c = oyun.tur === "cocuk"; oyunBitir(); if (c) location.hash = "cocuk"; } };

/* ---------- belge ile yorum ---------- */
function karsilastir(id) {
  const p = PARCALAR[id];
  $("k-sec").innerHTML = KARSILASTIR.map(i => `<button data-id="${i}" class="${i === id ? "on" : ""}">${PARCALAR[i].ad}</button>`).join("");
  $("k-kutu").innerHTML = `<img src="parca/${id}.webp" alt=""><div><h3>Tarifname, 1905</h3><p class="okunus">${p.okunus}</p><p>${p.tarifname || "Bir anlam yüklemez, yalnız parçayı ve yerini söyler."}</p></div><div><h3>Sonraki yayınlar</h3>${yorumlar(p)}</div>`;
}
$("k-sec").onclick = e => { if (e.target.dataset.id) karsilastir(e.target.dataset.id); };
karsilastir("cicek");

/* ---------- serüven ---------- */
$("yillar").innerHTML = ZAMAN.map((z, i) => `<button data-i="${i}">${z.yil}</button>`).join("");
function durak(i) {
  const z = ZAMAN[i];
  [...$("yillar").children].forEach((b, k) => b.classList.toggle("on", k === i));
  $("durak").className = z.resim ? "" : "tek";
  $("durak").innerHTML = `<div><p class="yil">${z.yil}</p><h2>${z.baslik}</h2><p class="m">${z.metin}</p><p class="kaynak-s">Kaynak: ${z.kaynak}</p><div class="dugmeler">${i ? `<button class="dg" data-i="${i - 1}">Önceki</button>` : ""}${i < ZAMAN.length - 1 ? `<button class="dg dolu" data-i="${i + 1}">Sonraki</button>` : ""}</div></div>` + (z.resim ? `<img src="belge/${z.resim}" alt="${z.baslik}, ${z.yil}">` : "");
}
$("yillar").onclick = $("durak").onclick = e => {
  if (e.target.dataset.i) { durak(+e.target.dataset.i); $("yillar").children[e.target.dataset.i].scrollIntoView({ block: "nearest", inline: "center" }); }
  else if (e.target.tagName === "IMG") e.target.classList.toggle("buyuk");
};
durak(0);
$("t-liste").innerHTML = TAHMIN.map(([s], i) => `<div><label for="t${i}">${s}</label><input id="t${i}" type="range" min="0" max="100" value="50"><div class="t-son"><button class="dg" data-t="${i}">Tahminim yüzde 50</button></div></div>`).join("");
$("t-liste").oninput = e => { const b = e.target.parentNode.querySelector("button"); if (b) b.textContent = `Tahminim yüzde ${e.target.value}`; };
$("t-liste").onclick = e => {
  const i = e.target.dataset.t; if (i === undefined) return;
  const [, d, a] = TAHMIN[i], g = $("t" + i), v = +g.value, k = e.target.parentNode; g.disabled = true;
  k.innerHTML = `<div class="olcek"><i></i><u style="left:${v}%"></u></div><p><b>Yüzde ${String(d).replace(".", ",")}</b></p><p>Siz yüzde ${v} dediniz. ${a}</p>`;
  requestAnimationFrame(() => requestAnimationFrame(() => k.querySelector("i").style.width = d + "%"));
};

/* ---------- boyama ---------- */
const RENKLER = ["#b3142b", "#e8743b", "#f2b632", "#f7e3a1", "#1f7a48", "#0b6e6e", "#3b7dd8", "#8a4fbf", "#e77fa8", "#7a4526", "#8d959b", "#ffffff"];
const BELGE = { gunes: 2, tugra: 5, hilal: 0, tac: 0, kalkan: 3, kirmizi: 0, yesil: 4, kaide: 2, cicek: 4, kitap: 5, terazi: 2, top: 2, zirh: 5, mizrak: 9, kargi: 9, tufek: 9, tekteber_sag: 10, tekteber_sol: 10, cifteber: 10, revolver: 9, seyf: 2, asiret: 0, asa: 9, capa: 10, gulle: 10, tomar: 9, boru: 2, okluk: 0, mesale: 1, ok: 5, yay: 2, sefkat: 4, osmani: 2, iftihar: 2, mecidi: 10, imtiyaz: 2 };
let renk = 0, boyali = oku("arma-boya", {});
$("palet").innerHTML = RENKLER.map((r, i) => `<button data-r="${i}" style="background:${r}" aria-label="${["Kırmızı", "Turuncu", "Sarı", "Krem", "Yeşil", "Çam yeşili", "Mavi", "Mor", "Pembe", "Kahverengi", "Gri", "Beyaz"][i]}"></button>`).join("");
function boyaKur() {
  if ($("boya").firstChild) return;
  $("boya").innerHTML = `<defs>${RENKLER.map((r, i) => `<filter id="f${i}" x="0" y="0" width="1" height="1"><feComponentTransfer in="SourceAlpha"><feFuncA type="linear" slope="6" intercept="-4"/></feComponentTransfer><feComposite in2="SourceAlpha" operator="in" result="m"/><feFlood flood-color="${r}"/><feComposite in2="m" operator="in"/></filter>`).join("")}</defs>` +
    ARMA.map(p => { const [x, y, w, h] = KUTU[p.id]; return `<g class="b" data-id="${p.id}"><image href="parca/${p.id}.webp" x="${x}" y="${y}" width="${w}" height="${h}" filter="url(#f11)"/><g class="cizgi" transform="scale(.5)"><path d="${p.a}" opacity=".35"/><path d="${p.b}"/></g>${p.hit.map(q => `<polygon class="hit" points="${q}"/>`).join("")}</g>`; }).join("");
  boyaCiz();
}
function boyaCiz() { for (const g of $("boya").querySelectorAll(".b")) g.querySelector("image").setAttribute("filter", `url(#f${boyali[g.dataset.id] ?? 11})`); [...$("palet").children].forEach((b, i) => b.classList.toggle("on", i === renk)); yaz("arma-boya", boyali); }
$("palet").onclick = e => { if (e.target.dataset.r) { renk = +e.target.dataset.r; boyaCiz(); } };
$("boya").onclick = e => { const g = e.target.closest(".b"); if (g) { boyali[g.dataset.id] = renk; boyaCiz(); $("b-not").textContent = PARCALAR[g.dataset.id].ad + " boyandı."; } };
$("b-belge").onclick = () => { boyali = { ...BELGE }; boyaCiz(); $("b-not").textContent = "Kırmızı ve yeşil sancak ile altın ışınlar tarifnamede yazar. Diğer renkler 1908 kartpostalına yakındır."; };
$("b-sil").onclick = () => { boyali = {}; boyaCiz(); $("b-not").textContent = ""; };

/* ---------- üç boyutlu bölümler, yalnız açılınca yüklenir ---------- */
let uc = null, gor = null, sal = null, salSoz = null, model = "terazi";
const ucYukle = () => uc ??= new Promise((r, h) => { const s = document.createElement("script"); s.src = "uc/uc-paket.js"; s.onload = () => r(window.ArmaUc); s.onerror = () => { s.remove(); uc = null; h(new Error("uc-paket.js yüklenemedi")); }; document.head.append(s); });
const uMesaj = m => { $("u-mesaj").innerHTML = m; $("u-mesaj").hidden = !m; };
$("u-liste").innerHTML = MODELLER.map(m => `<button data-m="${m[0]}">${m[1]}</button>`).join("");
$("u-liste").onclick = e => { if (e.target.dataset.m) { location.hash = "b-" + e.target.dataset.m; if (matchMedia("(max-width:800px)").matches) $("u-tuval").scrollIntoView({ block: "center", behavior: "smooth" }); } };
$("u-stl").innerHTML = STL_ADRES ? `<a class="dg dolu" href="${STL_ADRES}">STL dosyalarını indir</a>` : `Bu parçaların STL dosyaları ücretsiz paylaşılacak. İndirme bağlantısı burada yer alacak.`;
async function modelGoster() {
  const m = MODELLER.find(q => q[0] === model);
  $("u-ad").innerHTML = `<b>${m[1]}</b><a href="#p-${kod(m[2])}">Belgede ne yazıyor?</a>`;
  [...$("u-liste").children].forEach(b => b.classList.toggle("on", b.dataset.m === model));
  const istek = model;
  if (!gor?.var?.(istek)) uMesaj("Parça yükleniyor…");
  try {
    const u = await ucYukle(); gor ??= u.goruntuleyici($("u-tuval")); gor.calis(document.body.dataset.v === "parca3b");
    await gor.goster(istek); if (istek === model) uMesaj("");
  } catch (h) {
    console.error(h); if (istek !== model) return;
    // Üç boyut açılamazsa parçanın resmi gösterilir, ekran boş kalmaz
    uMesaj(`<img src="parca/${m[2]}.webp" alt="${m[1]}"><span>Üç boyutlu görüntü açılamadı. Parçanın çizimi gösteriliyor.</span><button class="dg" id="u-yine">Yeniden dene</button>`);
    $("u-yine").onclick = modelGoster;
  }
}
async function salonGoster() {
  try { const u = await ucYukle(); sal = await (salSoz ??= u.salon($("salon"), { durum: $("s-durum"), bilgi: $("s-bilgi"), vr: $("s-vr"), ayir: $("s-ayir") })); sal.calis(document.body.dataset.v === "salon"); }
  catch (h) { console.error(h); salSoz = null; $("s-durum").textContent = "Salon bu cihazda açılamadı. Üç boyut desteği olan bir tarayıcı deneyin."; }
}
$("s-geri").onclick = () => sal?.git(-1); $("s-ileri").onclick = () => sal?.git(1); $("s-ayir").onclick = () => sal?.ayir(); $("s-vr").onclick = () => sal?.vr();

/* ---------- VR yolculuğu ---------- */
const betikYukle = a => new Promise((r, h) => { const b = document.createElement("script"); b.src = a; b.onload = r; b.onerror = () => { b.remove(); h(new Error(a + " yüklenemedi")); }; document.head.append(b); });
let yol = null, yolSoz = null, yolAcik = false;
const MUZIKLER = [["0_yolculuk_karisik", "Yolculuk müziği", "her sahneye ayrı parça"], ["1_ceddin_deden", "Ceddin Deden", "Kaptanzâde Ali Rıza Bey"], ["2_gafil_ne_bilir", "Gafil Ne Bilir", "Muallim İsmail Hakkı Bey"], ["3_tuna_nehri_plevne", "Tuna Nehri (Plevne)", "anonim"], ["4_estergon_kalesi", "Estergon Kalesi", "anonim"], ["5_mehter_havasi_17yy", "Eski mehter havası", "Zurnazen Dağî Ahmed Çelebi"], ["6_sefer_ozgun", "Sefer", "bu yolculuk için üretildi"]];
$("y-muzik").innerHTML = MUZIKLER.map((m, i) => `<label><input type="radio" name="y-m" id="y-m${i}" value="${i}"${i ? "" : " checked"}> ${m[1]} <small>${m[2]}</small></label>`).join("");
const yolDurum = m => { $("y-durum").textContent = m; };
async function yolGoster() {
  fonSustur(true); if (yolAcik) return;
  try {
    yolSoz ??= betikYukle("yolculuk/yolculuk.js").then(() => location.protocol === "file:" ? betikYukle("uc/resimler.js") : 0).then(() => Yolculuk.kur($("yol"), { yol: "yolculuk/", kutu: KUTU, sira: ARMA.map(p => p.id), resim: a => window.RESIM_VERI?.[a] ?? a }));
    yolDurum("Sahne hazırlanıyor"); yol = await yolSoz; yolDurum("");
    yol.bolum = i => { $("y-ad").textContent = yol.BOLUM[i][1]; }; yol.cikti = yolBitir;
    if (document.body.dataset.v === "yolculuk" && !yolAcik) yol.kapakta();
    const gozluk = /OculusBrowser|Quest|Pico|Vision/i.test(navigator.userAgent), yok = m => { if (gozluk) yolDurum(m); };
    if (!navigator.xr) yok("Bu tarayıcı VR modunu desteklemiyor."); else navigator.xr.isSessionSupported("immersive-vr").then(o => { $("y-vr").hidden = !o; $("y-ekran").classList.toggle("dolu", !o); if (!o) yok("VR modu bu gözlükte bulunamadı."); }).catch(() => yok("Bu adres VR moduna izin vermiyor."));
  } catch (h) { console.error(h); yolSoz = null; yolDurum("Yolculuk bu cihazda açılamadı. Üç boyut desteği olan bir tarayıcı deneyin."); }
}
async function yolBasla(vr) {
  if (!yol) return; yolDurum("Sesler yükleniyor"); const sec = a => +document.querySelector(`input[name=${a}]:checked`).value;
  try { yolAcik = true; if (!vr) yolArayuz(true); await yol.basla({ vr, muzik: sec("y-m"), rahat: !!sec("y-h"), ilerle: o => yolDurum(`Sesler yükleniyor, yüzde ${Math.round(o * 100)}`) }); yolArayuz(true); yolDurum(""); if (document.body.dataset.v !== "yolculuk") yolKapat(); }
  catch (h) { console.error(h); yolAcik = false; yolArayuz(false); yolDurum(vr ? "VR modu açılamadı. Gözlüğün izin sorusunu onaylayıp yeniden deneyin." : "Yolculuk başlatılamadı. Sayfayı yenileyin."); }
}
function yolArayuz(a) { $("y-giris").hidden = a; $("y-alt").hidden = !a; $("y-dur").textContent = "Duraklat"; $("y-dur").setAttribute("aria-pressed", false); }
function yolBitir() { if (!yolAcik) return; yolAcik = false; yol.dur(); yolArayuz(false); if (document.body.dataset.v === "yolculuk") yol.kapakta(); }
function yolKapat() { fonSustur(false); if (!yol) return; if (yolAcik) { yolAcik = false; yol.dur(); yolArayuz(false); } yol.kapakDur(); }
$("y-vr").onclick = () => yolBasla(true); $("y-ekran").onclick = () => yolBasla(false); $("y-cik").onclick = yolBitir;
$("y-geri").onclick = () => yol?.atla(-1); $("y-ileri").onclick = () => yol?.atla(1);
$("y-dur").onclick = e => { const a = e.target.getAttribute("aria-pressed") !== "true"; e.target.setAttribute("aria-pressed", a); e.target.textContent = a ? "Sürdür" : "Duraklat"; yol?.duraklat(a); };

/* ---------- sabit fon müziği: ilk tıklamayla başlar ---------- */
const fon = new Audio(); fon.loop = true; fon.volume = .3; fon.preload = "none";
let fonIstek = oku("fon", 1) !== 0, fonParca = Math.min(6, Math.max(1, +oku("fon-parca", 1) || 1)), fonSus = false;
const fonYaz = () => { const a = !fon.paused; $("fon-ac").textContent = a ? "Müzik açık" : "Müzik kapalı"; $("fon-ac").setAttribute("aria-pressed", a); };
const fonSec = () => { fon.src = `yolculuk/muzik/${MUZIKLER[fonParca][0]}.mp3`; };
function fonCal() { if (!fonIstek || fonSus || [...document.querySelectorAll("video")].some(f => !f.paused)) return; if (!fon.src) fonSec(); fon.play().catch(() => {}); }
function fonSustur(a) { fonSus = a; $("fon").hidden = a; if (a) { fon.pause(); $("fon-liste").hidden = true; } else fonCal(); }
fon.onplay = fon.onpause = fonYaz;
$("fon-sec").innerHTML = MUZIKLER.slice(1).map((m, i) => `<button data-i="${i + 1}"><b>${m[1]}</b><span>${m[2]}</span></button>`).join("");
const fonIsaret = () => $("fon-sec").querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", +b.dataset.i === fonParca)); fonIsaret();
$("fon-sec").onclick = e => { const b = e.target.closest("button"); if (!b) return; fonParca = +b.dataset.i; yaz("fon-parca", fonParca); fonIstek = true; yaz("fon", 1); fonSec(); fonCal(); fonIsaret(); };
$("fon-ac").onclick = () => { fonIstek = fon.paused; yaz("fon", fonIstek ? 1 : 0); fonIstek ? fonCal() : fon.pause(); };
$("fon-menu").onclick = () => { const a = $("fon-liste").hidden; $("fon-liste").hidden = !a; $("fon-menu").setAttribute("aria-expanded", a); };
addEventListener("click", e => { if (!e.target.closest("#fon")) fonCal(); }, { once: true });
document.querySelectorAll("video").forEach(f => { f.addEventListener("play", () => fon.pause()); f.addEventListener("pause", () => setTimeout(fonCal, 300)); f.addEventListener("ended", fonCal); });
document.addEventListener("visibilitychange", () => document.hidden ? fon.pause() : fonBasladi && fonCal()); let fonBasladi = false; fon.addEventListener("play", () => fonBasladi = true);

/* ---------- yönlendirme ---------- */
const SAYFA = { "arma-sayfa": "arma", bulmaca: "arma", seruven: "seruven", salon: "salon", yolculuk: "yolculuk", "parcalar-3b": "parca3b", film: "film", cocuk: "cocuk", "cizgi-film": "cizgi", animasyon: "cizgi", boyama: "boyama" };
function goster() {
  const h = location.hash.slice(1), eski = document.body.dataset.v;
  secili = h.startsWith("p-") ? SIRA.find(i => kod(i) === h.slice(2)) : null;
  const mo = h.startsWith("b-") && MODELLER.find(m => m[0] === h.slice(2));
  const v = secili ? "arma" : mo ? "parca3b" : SAYFA[h] || "giris";
  document.body.dataset.v = v; document.body.classList.toggle("sec", !!secili);
  $("sahne").hidden = v !== "giris" && v !== "arma";
  $("giris").hidden = v !== "giris"; $("arac").hidden = v !== "arma";
  for (const i of ["karsi", "liste", "belge"]) $(i).hidden = v !== "arma";
  $("alt").hidden = v !== "arma";
  for (const [i, k] of [["seruven", "seruven"], ["salon-sayfa", "salon"], ["yolculuk-sayfa", "yolculuk"], ["parca3b", "parca3b"], ["film-sayfa", "film"], ["cocuk", "cocuk"], ["cizgi", "cizgi"], ["boya-sayfa", "boyama"]]) $(i).hidden = v !== k;
  if (eski !== v) document.querySelectorAll("video").forEach(f => f.pause());
  const n = { arma: "arma-sayfa", parca3b: "arma-sayfa", cizgi: "cocuk", boyama: "cocuk" }[v] || v;
  document.querySelectorAll("nav a").forEach(a => a.hash === "#" + (h === "bulmaca" ? "cocuk" : n) ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  for (const i in G) G[i].classList.toggle("on", i === secili);
  if (h === "bulmaca") oyunBasla("cocuk"); else if (oyun && h !== "arma-sayfa") oyunBitir();
  $("cekmece").inert = !secili;
  if (secili) { gorulen.add(secili); yaz("arma-kesif", [...gorulen]); cekmece(secili); }
  sayac(); yerlestir(); et.style.opacity = 0;
  if (v === "boyama") boyaKur();
  if (mo) model = mo[0];
  if (v === "parca3b") modelGoster(); else gor?.calis(false);
  if (v === "yolculuk") yolGoster(); else yolKapat();
  if (v === "salon") salonGoster(); else sal?.calis(false);
  if (eski !== v || secili) scrollTo(0, 0);
}
addEventListener("keydown", e => {
  if (!secili) return;
  if (e.key === "Escape") location.hash = "arma-sayfa";
  if (e.key === "ArrowRight") komsu(1);
  if (e.key === "ArrowLeft") komsu(-1);
});
addEventListener("hashchange", goster);
goster();
}
