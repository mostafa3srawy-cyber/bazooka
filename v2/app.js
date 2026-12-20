/* Stride — plant protein bars. One travelling 3D bar (three.js 0.160, vendored for the CSP). */
import * as THREE from "./three.module.min.js";
import { RoomEnvironment } from "./RoomEnvironment.js";

const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
const SHEET = "a/hf_20261116_132032_30242d8c-5062-4d60-8a3d-238f0a2ff788.webp";
const SW = 2688, SH = 1520;
const FL = [
  { name: "وجبة بازوكا ٩قطع", bzk: 29, pr: 719, box: [98, 145, 403, 849], col: "#FECD00", bit: 1, ing: "٩ قطع فرايد تشيكن من غير أجنحة، بطاطس عائلية، ٤ كول سلو وسط، لتر مشروب، ٤ خبز." },
  { name: "بوكس فلاش السعادة", bzk: 225, pr: 280, box: [620, 145, 402, 849], col: "#FECD00", bit: 0, ing: "٢ ساندوتش سنجل تشيكن أو برجر، ٢ فرايز. يكفي فردين." },
  { name: "بازوكا جولدن سنايبر بوكس", bzk: 39, pr: 265, box: [1137, 145, 402, 849], col: "#FECD00", bit: 2, ing: "٣ قطع فرايد تشيكن من غير أجنحة، باكيت فرايز، كول سلو وسط، مشروب، خبز." },
  { name: "كومبو دبل", bzk: 128, pr: 250, box: [1661, 145, 402, 849], col: "#FECD00", bit: 3, ing: "ساندوتش دبل تشيكن أو بيف، فرايز وسط، مشروب." },
  { name: "دويتو ٢ (٦ قطع)", bzk: 136, pr: 340, box: [2184, 145, 403, 849], col: "#FECD00", bit: 4, ing: "٦ قطع دجاج، ٢ خبز، ٢ كول سلو." },
];
/* ---------- shop config: the one place to change the order number ---------- */
const SHOP = {
  // ← رقم واتساب الطلبات: بالصيغة الدولية بدون + (مثال 201012345678). اتركه فاضي ورسالة الطلب هتفتح واتساب على اختيار المحادثة.
  whatsapp: "",
  hotline: "16455",
  // ← المنيو: false = بيظهر كزرار والزائر بيفتحه. true = المنيو بيفتح لوحده أول ما الصفحة تحمّل.
  menuAutoOpen: false
};
/* الفروع الرسمية من bazookaegy.com/ar/our_branches (٦٥ فرع) */
const BRANCHES = [
  {s:"bazooka-el-hijaz", n:"الحجاز", a:"مصر الجديدة(ميدان الحجاز)", d:"١٦٥ ش النزهة (سانت فاتيما)"},
  {s:"bazooka-faisal", n:"فيصل", a:"الجيزة (فيصل)", d:"12 King Faisal St"},
  {s:"bazooka-fifth-settlement", n:"التجمع الخامس", a:"التجمع الخامس ( التسعين الشمالي )", d:"Chill Out Meador North 90th"},
  {s:"bazooka-nasr-city-makram-ebied", n:"مدينة نصر (مكرم عبيد)", a:"مدينه نصر (مكرم عبيد)", d:"20 شارع سمير عبدالرؤوف - امتداد مكرم عبيد"},
  {s:"bazooka-shoubra", n:"شبرا", a:"شبرا", d:"104ش شبرا امام محطه مترو روض الفرج"},
  {s:"bazooka-el-shiekh-zayed", n:"الشيخ زايد", a:"الجيزة (الشيخ زايد)", d:"شل اوت الخمايل"},
  {s:"bazooka-el-mokatam", n:"المقطم", a:"المقطم", d:"شارع 9 المقطم امام بنك عودة"},
  {s:"bazooka-el-haram", n:"الهرم", a:"الجيزة (الهرم)", d:"234 الهرم بجوار سنترال الهرم"},
  {s:"bazooka-alexandria-el-raml", n:"الاسكندرية (الرمل)", a:"الاسكندرية(محطه الرمل)", d:"محطة الرمل بجوار كافية اتنيوس"},
  {s:"bazooka-el-mohandseen", n:"المهندسين", a:"الجيزة (المهندسين)", d:"28شارع سوريا بجوار توينكي امام دانكن دونتس المهندسين"},
  {s:"bazooka-maadi-9-street", n:"المعادى شارع 9", a:"معادى ش 9", d:"شارع 9 أمام محطة ثكنات المعادي"},
  {s:"bazooka-el-rehab", n:"الرحاب", a:"الرحاب دليفري 1", d:"افينيو مول الرحاب بجوار ستار باكس"},
  {s:"bazooka-el-manial", n:"المنيل", a:"الجيزة (المنيل)", d:"47 شارع المنيل"},
  {s:"bazooka-saraya-el-quba", n:"سرايا القبة", a:"مصر الجديدة(سراى القبه)", d:"منتزه الطاهرة بجوار سنترال القبه - محطه مترو سراي القبه"},
  {s:"bazooka-mansoura-1", n:"المنصورة 1", a:"منصورة(الجيش)", d:"شارع الجيش أمام استاد المنصوره شيل اوت"},
  {s:"bazooka-roxy", n:"روكسي", a:"مصر الجديدة (روكسي )", d:"ميدان الخليفة المأمون - chill out - روكسي"},
  {s:"bazooka-el-obour", n:"العبور", a:"العبور", d:"golf cite"},
  {s:"bazooka-october-el-husary", n:"اكتوبر الحصري", a:"الجيزة ( اكتوبر الحصري )", d:"مول زمزم بجوار اتصالات ميدان الحصرى امام مكتبه 6اكتوبر"},
  {s:"bazooka-el-dokki", n:"الدقي", a:"الجيزة (دقى )", d:"ش وزارة الزراعة تشيل اوت الدقي"},
  {s:"bazooka-hadayek-al-ahram", n:"حدائق الاهرام", a:"الجيزة (حدايق الاهرام)", d:"بنزينه chill out حدائق الاهرام بعد البوابه ال ٤ طريق الواحات"},
  {s:"bazooka-asyut", n:"اسيوط", a:"اسيوط", d:"شارع الجمهورية برج المروه بجوار التجنيد"},
  {s:"bazooka-alexandria-asafra", n:"الاسكندرية (العصافرة)", a:"الاسكندرية(عصافرة)", d:"كورنيش الاسكندرية- بجوار فندق ريچنسى"},
  {s:"bazooka-sheraton", n:"شيراتون", a:"مصر الجديدة(شيراتون)", d:"الكلية الحربيه chill out بنزينه"},
  {s:"bazooka-helwan", n:"حلوان", a:"حلوان.", d:"شارع راغب امام خير زمان"},
  {s:"bazooka-down-town", n:"وسط البلد", a:"طلعت حرب.", d:"مول طلعت حرب - شارع طلعت حرب وسط البلد - قسم قصر النيل - محافظة القاهرة"},
  {s:"bazooka-zagazig", n:"الزقازيق", a:"الزقازيق", d:"برج النور الطبي-اخر شارع طلبه عويضه-بجوار هايبر ابو السعود"},
  {s:"bazooka-the-first-settlement", n:"التجمع الاول", a:"التجمع الاول", d:"Chill out Police Academy intersection of Sadat Axis with Mostafa Kamel"},
  {s:"bazooka-el-sherouk", n:"الشروق", a:"الشروق", d:"بازوكا مدينة الشروق اوريوم مول بجوار محطة شل اوت واما الجامعه الفرنسية وبجوار مدارس النيل الدوليه"},
  {s:"bazooka-mansoura-2", n:"المنصورة 2", a:"منصورة(الجامعه)", d:"شارع الجمهورية /امام مركز طب وجراحة العيون / جامعة المنصورة"},
  {s:"bazooka-ismailia", n:"الاسماعليه", a:"الاسماعليه", d:"201 ش الحرية امام مكتب البريد الرئيسي"},
  {s:"bazooka-alexandria-smouha", n:"الاسكندرية (سموحة)", a:"الاسكندرية(سموحة)", d:"ابراج القطن شارع 14 مايو امام بوابة نادى الجياد، بجوار مديرية الامن"},
  {s:"bazooka-suez", n:"السويس", a:".السويس.", d:"السويس *٣٥ شارع الجيش بجوار بنك القاهره"},
  {s:"bazooka-alexandria-al-iqbal", n:"الاسكندرية (الاقبال)", a:"الاسكندرية (لوران)", d:"شارع الإقبال بجوار بنك الاسكندريه"},
  {s:"bazooka-abbas-el-akkad", n:"عباس عقاد", a:"مدينه نصر(عباس العقاد)", d:"17 عباس العقاد"},
  {s:"bazooka-the-tenth-district", n:"الحي العاشر", a:"مدينه نصر (الحي العاشر )", d:"الحي العاشر بنزينة شيل أوت بجوار موقف العاشر القديم"},
  {s:"bazooka-nasr-city-tayran", n:"مدينه نصر الطيران", a:"مدينه نصر (طيران)", d:"شارع عبد الله العربى امتداد الطيران تقاطع الطيران مع مصطفى النحاس بنزينة شل اوت الطيران"},
  {s:"bazooka-madinaty", n:"مدينه مدينتي", a:"مدينتى", d:"مدينتي - داخل ساوث بارك، المطافئ، طريق طلعت مصطفى، ثاني القاهرة الجديدة، محافظة القاهرة"},
  {s:"bazooka-dahshur", n:"دهشور", a:"الجيزة (وصله دهشور)", d:"الممشى السياحى وصلة دهشور مدخل زايد 4 - مول زايد جت"},
  {s:"bazooka-golden-square", n:"جولدن اسكوير", a:"التجمع الخامس(جولدن سكوير)", d:"مول جولدن سكوير بجانب نادي رويال الرياضي"},
  {s:"bazooka-maadi-zahraa", n:"زهراء المعادي", a:"معادى زهراء", d:"شارع الخمسين بداخل بنزينه توتال"},
  {s:"bazooka-tanta", n:"طنطا", a:"طنطا", d:"42شارع البحر اسفل مبني دلتا سيتي مول /بجوار بنك Qnb"},
  {s:"bazooka-silver-star", n:"سيلفر ستار", a:"التجمع الخامس(سيلفر ستار)", d:"مول تاون سكوير بجوار مول سلفر ستار واما محطه موبيل"},
  {s:"bazooka-almahalah-alkubraa", n:"المحله الكبرى", a:"المحله الكبري", d:"شارع محب مول الشيشيني"},
  {s:"bazooka-hadayek-al-ahram-2", n:"حدائق الاهرام 2", a:"الجيزة (حدايق الاهرام 2)", d:"البوابة التانيه الجديدة اهرام مول امام نادى حدائق الاهرام"},
  {s:"bazooka-giza-faisal-almatbaea", n:"الجيزة (فيصل المطبعه)", a:"الجيزة (فيصل المطبعه)", d:"277 الملك فيصل محطه المطبعة بجانب كشري التحرير"},
  {s:"bazooka-shebin-el-kom", n:"شبين الكوم", a:"شبين اكوم", d:"برج مكانى 3 شارع صبرى ابو علم بجوار قاعه سونستا امام سبيس مول"},
  {s:"bazooka-al-rehab-chillout", n:"الرحاب شيل اوت", a:"الرحاب شيل اوت دليفري 1", d:"شيل اوت الرحاب محور محمد نجيب مع يوسف السباعى"},
  {s:"bazooka-alghardaquh", n:"الغردقه", a:"الغردقه", d:"ش الشيراتون بعد سنترال الغردقه السياحي اما فندق سي جل"},
  {s:"bazooka-ain-shams", n:"عين شمس", a:"عين شمس.", d:"99 شارع عين شمس بجوار التوحيد والنور - النعام"},
  {s:"bazooka-misr-w-alsuwdan", n:"مصر والسودان", a:"مصر الجديدة(مصر والسودان)", d:"84 شارع مصر والسودان داخل بنزينة التعاون حدائق القبة"},
  {s:"bazooka-marina", n:"مارينا", a:"مارينا", d:"مارينا 4 الفود كورت"},
  {s:"bazooka-imbaba", n:"امبابه", a:"امبابه", d:"شارع الوحدة امام مستشفى زمزم"},
  {s:"bazooka-alalfii", n:"الألفي", a:"وسط البلد (الألفي)", d:"3شارع الألفي --وسط البلد"},
  {s:"bazooka-alminya", n:"المنيا", a:"المنيا", d:"سور نادي المنيا الرياضي كورنيش النيل بجوار أسماك الخليل"},
  {s:"bazooka-kafr-el-sheikh", n:"كفر الشيخ", a:"كفر الشيخ", d:"مول داون تاون امام كليه الطب البيطرى طريق مبارك"},
  {s:"bazooka-el-obour2", n:"العبور 2", a:"العبور 2 دليفري", d:"تقاطع محور العبور مع محور السادات سور نادى العبور الرياضى"},
  {s:"bazooka-10th-of-ramadan", n:"العاشر من رمضان", a:"العاشر من رمضان", d:"شيل أوت الحي السابع أمام سنترال المصرية للاتصالات"},
  {s:"bazooka-banha", n:"بنها", a:"بنها", d:"بنها ـ حي الفلل بالعقار رقم / 16 شارع كورنيش النيل ( حسني مبارك ) بجوار مبني المحافظة ـ بنها الجديده"},
  {s:"bazooka-el-korba-heliopolis", n:"مصر الجديدة - الكوربة", a:"El Korba", d:"31 Al Ahram Street - Heliopolis"},
  {s:"bazooka-damietta-el-gadeeda", n:"دمياط الجديده", a:"دمياط الجديده", d:"شارع البشبيشي"},
  {s:"bazooka-el-shorouk-2", n:"الشروق ٢", a:"EL shrouk 2", d:"الشروق شارع جمال عبد الناصر بجوار بنزينة بترومين و ملاهي نيو سندباد"},
  {s:"bazooka-october-vodafone-square", n:"اكتوبر (ميدان فودافون)", a:"October (Vodafone Square)", d:"اكتوبر ميدان فودفون بجوار محلات رسلان"},
  {s:"bazooka-badr-city", n:"مدينة بدر", a:"مدينة بدر", d:"مول داون تاون ميدان الحرية طريق سعد زغلول - بالقرب من دار مصر"},
  {s:"bazooka-maadi-nasr-street", n:"المعادى شارع النصر", a:"المعادى شارع النصر", d:"شارع النصر المعادي بجانب قبانى للاثاث"},
  {s:"bazooka-hadayek-october", n:"حدائق اكتوبر", a:"Giza-(Hadayek October)", d:"شارع زويل الرئيسي مول جي يارد بجوار مول أبو طالب"},
];
const REALIMG = ["hd/p1.webp?v=215","hd/p2.webp?v=215","hd/p3.webp?v=215","hd/p4.webp?v=215","hd/p5.webp?v=215"];
const BITS = [[650, 1090, 340, 305], [110, 1125, 280, 255], [1175, 1110, 320, 285], [1680, 1085, 380, 305], [2280, 1095, 250, 295]];
const BH = (849 + 8) / (403 + 8);
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
const lerp = (a, b, t) => a + (b - a) * t;
const eio = (t) => (t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const bez = (x1, y1, x2, y2) => (x) => {
  if (x <= 0) return 0; if (x >= 1) return 1;
  const c = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  let lo = 0, hi = 1, t = x; for (let i = 0; i < 24; i++) { t = (lo + hi) / 2; if (c(x1, x2, t) < x) lo = t; else hi = t; }
  return c(y1, y2, t);
};
const glide = bez(.25, .75, .2, 1), entry = bez(.16, 1, .3, 1);
const mod = (n, m) => ((n % m) + m) % m;

/* ---------- CSS sprite crops ---------- */
const REAL = {
  "98,145,403,849": "hd/p1.webp?v=215",
  "620,145,402,849": "hd/p2.webp?v=215",
  "1137,145,402,849": "hd/p3.webp?v=215",
  "1661,145,402,849": "hd/p4.webp?v=215",
  "2184,145,403,849": "hd/p5.webp?v=215"
};
function spr(el, [x, y, w, h], pad = 0) {
  const real = REAL[[x, y, w, h].join(",")];
  if (real) {
    el.classList.add("spr");
    el.style.backgroundImage = `url(${real})`;
    el.style.backgroundSize = "contain";
    el.style.backgroundPosition = "50% 50%";
    el.style.backgroundRepeat = "no-repeat";
    return;
  }
  x -= pad; y -= pad; w += 2 * pad; h += 2 * pad;
  el.classList.add("spr");
  el.style.backgroundSize = `${(SW / w) * 100}% ${(SH / h) * 100}%`;
  el.style.backgroundPosition = `${(x / (SW - w)) * 100}% ${(y / (SH - h)) * 100}%`;
}

/* ---------- three.js setup ---------- */
const canvas = $("#gl");
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.NoToneMapping;
renderer.setClearColor(0, 0);
const scene = new THREE.Scene();
const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture;
scene.add(new THREE.AmbientLight(0xffffff, .55));
const key = new THREE.DirectionalLight(0xffffff, 1.1); key.position.set(-.6, .9, 1.4); scene.add(key);
const camera = new THREE.PerspectiveCamera(30, 1, 10, 1000);
let VW = innerWidth, VH = innerHeight, phone = VW < 820;
function resize() {
  VW = innerWidth; VH = innerHeight; phone = VW < 820;
  renderer.setPixelRatio(Math.min(devicePixelRatio, phone ? 1.75 : 2));
  renderer.setSize(VW, VH, false);
  canvas.style.height = VH + "px";
  const D = clamp(1500 * Math.min(VW / 1440, VH / 900), 1000, 2200);
  camera.position.set(0, 0, D); camera.fov = 2 * Math.atan(VH / 2 / D) * 180 / Math.PI;
  camera.aspect = VW / VH; camera.near = 10; camera.far = 4 * D; camera.updateProjectionMatrix();
  const k = phone ? Math.min(VW / 390, VH / 780) : Math.min(VW / 1440, VH / 900);
  $("#inBack").style.setProperty("--k", k); $("#inFrontFrame").style.setProperty("--k", k);
  fitTitle(); layoutBits();
}

/* pillow wrapper geometry, shared by every bar */
function pillow(back) {
  const g = new THREE.PlaneGeometry(1, BH, 30, 64), p = g.attributes.position, uv = g.attributes.uv, CR = .062;
  for (let i = 0; i < p.count; i++) {
    const u = uv.getX(i), v = uv.getY(i), ex = Math.abs(2 * u - 1), ev = Math.min(v, 1 - v);
    let z;
    if (ev < CR) z = .006 + .006 * Math.abs(Math.sin(u * Math.PI * 34));
    else {
      const across = Math.pow(Math.max(0, 1 - Math.pow(ex, 2.6)), .62), along = Math.pow(clamp((ev - CR) / .11), .7);
      z = .012 + .118 * across * along + .004 * Math.sin(23 * u + 31 * v) * across;
    }
    p.setZ(i, back ? -z : z);
    if (back) uv.setX(i, 1 - u);
  }
  if (back) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; } }
  g.computeVertexNormals(); return g;
}
const GF = pillow(false), GB = pillow(true);
const shadowTex = (() => { const c = document.createElement("canvas"); c.width = c.height = 128; const x = c.getContext("2d"); const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(30,18,40,.55)"); g.addColorStop(1, "rgba(30,18,40,0)"); x.fillStyle = g; x.fillRect(0, 0, 128, 128); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
const SG = new THREE.PlaneGeometry(1.25, 1.04 * BH);
const TEX = []; // [front, back] per flavour

function mixHex(a, b, t) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(",")})`; }
function rgba(h, a) { const n = parseInt(h.slice(1), 16); return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`; }
function makeTextures(img, f, fi) {
  const s = img.naturalWidth / SW, [x, y, w, h] = f.box;
  const W = Math.round((w + 8) * 1.5 * .75), H = Math.round(W * BH);
  const src = [(x - 4) * s, (y - 4) * s, (w + 8) * s, (h + 8) * s];
  const fc = document.createElement("canvas"); fc.width = W; fc.height = H;
  fc.getContext("2d").drawImage(img, ...src, 0, 0, W, H);
  const bc = document.createElement("canvas"); bc.width = W; bc.height = H; const c = bc.getContext("2d");
  c.save(); c.translate(W, 0); c.scale(-1, 1); c.drawImage(img, ...src, 0, 0, W, H); c.restore();
  c.globalCompositeOperation = "source-atop";
  c.fillStyle = rgba(f.col, .9); c.fillRect(0, H * .075, W, H * .85);
  c.fillStyle = rgba(f.col, .35); c.fillRect(0, 0, W, H * .075); c.fillRect(0, H * .925, W, H * .075);
  const sh = c.createLinearGradient(0, 0, W, 0);
  [[0, "rgba(0,0,0,.10)"], [.28, "rgba(255,255,255,.14)"], [.5, "rgba(255,255,255,0)"], [.8, "rgba(0,0,0,.04)"], [1, "rgba(0,0,0,.14)"]].forEach(([o, cl]) => sh.addColorStop(o, cl));
  c.fillStyle = sh; c.fillRect(0, H * .075, W, H * .85);
  const ink = mixHex(f.col, "#7A0C22", .78);
  c.fillStyle = ink; c.textAlign = "center"; c.textBaseline = "alphabetic";
  c.font = `${W * .085}px "Archivo Black"`; c.fillText("بازوكا", W / 2, H * .15);
  c.font = `500 ${W * .042}px "DM Mono"`; c.fillText(`${f.name.toUpperCase()} · 50 G`, W / 2, H * .185);
  const rr = (x0, y0, w0, h0, r) => { c.beginPath(); c.roundRect(x0, y0, w0, h0, r); c.fill(); };
  c.fillStyle = "rgba(255,255,255,.92)"; rr(W * .15, H * .215, W * .7, H * .36, W * .03);
  c.fillStyle = "#7A0C22"; c.textAlign = "left";
  const L = W * .19, R = W * .81;
  c.font = `${W * .058}px "Archivo Black"`; c.fillText("NUTRITION", L, H * .255);
  c.font = `400 ${W * .032}px "DM Mono"`; c.fillText("Serving size 1 bar (50 g)", L, H * .278);
  c.fillRect(L, H * .287, R - L, Math.max(2, W * .008));
  const rows = [["Calories", "210"], ["Protein", "12 g"], ["Total fat", "9 g"], ["Carbohydrate", "22 g"], ["Fibre", "6 g"], ["Sugars", "8 g"], ["Salt", "0.2 g"]];
  rows.forEach(([a, b], i) => {
    const yy = H * (.315 + i * .034);
    c.font = `${i < 2 ? 500 : 400} ${W * .036}px "DM Mono"`; c.textAlign = "left"; c.fillText(a, L, yy); c.textAlign = "right"; c.fillText(b, R, yy);
    c.fillRect(L, yy + H * .009, R - L, 1);
  });
  c.fillStyle = ink; c.textAlign = "center";
  c.font = `500 ${W * .038}px "DM Mono"`; c.fillText("المكونات", W / 2, H * .62);
  c.font = `400 ${W * .034}px "DM Mono"`;
  const words = f.ing.split(" "); let line = "", ly = H * .645;
  for (const wd of words) { const t = line ? line + " " + wd : wd; if (c.measureText(t).width > W * .7) { c.fillText(line, W / 2, ly); line = wd; ly += H * .022; } else line = t; }
  c.fillText(line, W / 2, ly);
  c.fillStyle = "#fff"; rr(W * .3, H * .735, W * .4, H * .11, W * .02);
  c.fillStyle = "#7A0C22"; let bx = W * .33, seed = fi * 97 + 13;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  while (bx < W * .67) { const bw = 1 + Math.floor(rnd() * 3) * W * .006; c.fillRect(bx, H * .748, bw, H * .068); bx += bw + W * (.004 + rnd() * .008); }
  c.font = `400 ${W * .026}px "DM Mono"`; c.fillText(`0 81${fi}42 31${fi}7 ${fi}`, W / 2, H * .834);
  c.fillStyle = ink; c.font = `500 ${W * .038}px "DM Mono"`; c.fillText("بيتقلي طازة", W / 2, H * .885);
  const mk = (cv) => { const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  TEX[fi] = [mk(fc), mk(bc)];
  const rsrc = REALIMG[fi];
  if (rsrc) {
    const cw = 768, ch = 1024, cv = document.createElement("canvas");
    cv.width = cw; cv.height = ch;
    const g2 = cv.getContext("2d");
    const im = new Image();
    im.onload = () => {
      const r = Math.min((cw * .96) / im.width, (ch * .96) / im.height);
      const dw = im.width * r, dh = im.height * r;
      g2.clearRect(0, 0, cw, ch);
      g2.drawImage(im, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
      if (TEX[fi]) { TEX[fi][0].needsUpdate = true; TEX[fi][1].needsUpdate = true; }
    };
    im.src = rsrc;
    const t = mk(cv);
    TEX[fi] = [t, t];
  }
}

class Bar {
  constructor() {
    const m = () => new THREE.MeshBasicMaterial({ transparent: true, alphaTest: .5 });
    this.mf = m(); this.mb = m();
    this.g = new THREE.Group(); this.g.rotation.order = "ZYX";
    this.front = new THREE.Mesh(GF, this.mf); this.back = new THREE.Mesh(GB, this.mb);
    this.front.userData.bar = this.back.userData.bar = this;
    this.g.add(this.front, this.back); scene.add(this.g);
    this.sm = new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false });
    this.sh = new THREE.Mesh(SG, this.sm); this.sh.renderOrder = -1; scene.add(this.sh);
    this.fl = -1; this.k = 0; this.hide();
  }
  setFl(f) { if (f === this.fl || !TEX[f]) return; this.fl = f; this.mf.map = TEX[f][0]; this.mb.map = TEX[f][1]; this.mf.needsUpdate = this.mb.needsUpdate = true; }
  hide() { this.g.visible = this.sh.visible = false; }
  place(s) {
    if (!(s.op > .01)) { this.hide(); return; }
    this.g.visible = this.sh.visible = true;
    const sc = s.h / BH, D2R = Math.PI / 180;
    const halfW = s.h * .2398, lim = phone ? Infinity : Math.max(0, VW / 2 - halfW - 6);
    const px = Math.max(-lim, Math.min(lim, s.x - VW / 2));
    this.g.position.set(px, VH / 2 - s.y, s.z || 0);
    this.g.scale.set(sc * (s.sx || 1), sc * (s.sy || 1), sc);
    this.g.rotation.set((s.rx || 0) * D2R, (s.ry || 0) * D2R, -(s.rz || 0) * D2R);
    const op = Math.min(1, s.op);
    for (const m of [this.mf, this.mb]) { m.opacity = op; m.alphaTest = Math.max(.002, .5 * op); }
    this.sh.position.set(px, VH / 2 - s.y - .05 * s.h, (s.z || 0) - .32 * s.h);
    this.sh.rotation.z = -(s.rz || 0) * D2R;
    this.sh.scale.set(sc * Math.max(.3, Math.abs(Math.cos((s.ry || 0) * D2R))), sc, 1);
    this.sm.opacity = .5 * op * (s.shadow ?? 1);
  }
}

/* ---------- state ---------- */
const hero = $("#flavors"), inside = $("#inside"), shop = $("#shop"), range = $("#range");
let ready = false, pos = -2.6, target = 1, shownFl = 1, tw = null;
const pool = Array.from({ length: 11 }, () => null), bars = [];
let trav = null;
let lastInteract = performance.now(), autoOn = !RM, dragging = false;
const heroU = () => phone ? Math.min(VW / 560, hero.offsetHeight / 980) : Math.min(VW / 1440, hero.offsetHeight / 900);
const SL = [[0, 0, 430, 0, 0], [245, 24, 330, 4, 16], [452, 44, 312, 8, 26], [660, 80, 296, 12, 34], [860, 118, 280, 15, 40]];
function arcCentre() { const r = hero.getBoundingClientRect(), u = heroU(); return [r.left + VW / 2, r.top + (phone ? r.height * .4 : r.height / 2 - 78 * u), u]; }
function arcState(k, j, now) {
  const [cx, cy, u] = arcCentre(), a = Math.min(Math.abs(k), 4), i = Math.min(3, Math.floor(a)), f = a - i, sg = Math.sign(k) || 1;
  const A = SL[i], B = SL[Math.min(4, i + 1)], L = (n) => lerp(A[n], B[n], f), spread = phone ? 1.02 : .84, HS = phone ? 1.34 : 1.36;
  const s = { x: cx + sg * L(0) * u * spread, y: cy + L(1) * u, h: L(2) * u * HS, rz: sg * L(3), ry: sg * L(4), rx: 0, z: -a * 34 * u, op: a <= 3.3 ? 1 : clamp(1 - (a - 3.3) / .6), shadow: 1 };
  if (!RM) { const b = Math.sin(now / 4600 * 2 * Math.PI + 1.37 * j); s.y -= (.5 * b + .5) * 9 * u; s.rz += .4 * b; }
  return s;
}

/* ---------- hero title / counter / reveal ---------- */
const titleEl = $("#title"), countEl = $("#count");
const mcv = document.createElement("canvas").getContext("2d");
const mw = (t) => { mcv.font = '900 100px Alexandria, sans-serif'; return mcv.measureText(t).width; };
function fitTitle() {
  const name = FL[shownFl].name;
  if (phone) { const whole = mw(name); titleEl.style.fontSize = Math.min(clamp(VW * .125, 40, 64), (VW - 28) * 100 / Math.max(whole, 1)) + "px"; }
  else { const u = Math.min(VW / 1440, VH / 900); titleEl.style.fontSize = Math.min(96 * u, 760 * u * 100 / mw(name)) + "px"; }
}
function buildTitle(name) {
  /* Arabic: the title must stay one joined string — no per-letter or per-word spans. */
  const t = (name || "").trim();
  titleEl.textContent = t || (FL[shownFl] && FL[shownFl].name) || "";
}
function swapTitle(name, dir) {
  /* Arabic titles: rebuild as one joined string, then a single slide-in. No fill-forwards,
     so the title can never be left stuck at opacity 0. */
  buildTitle(name); fitTitle();
  if (RM) return;
  const d = dir >= 0 ? 1 : -1;
  titleEl.animate([{ transform: `translateY(${46 * d}%)`, opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.22,1,.36,1)", fill: "none" });
}
function softSwap(el, apply, o = { out: 220, gap: 60, inn: 380 }) {
  if (RM) { apply(); return; }
  el.animate([{ translate: "0 0", opacity: 1 }, { translate: "0 -10px", opacity: 0 }], { duration: o.out, easing: "cubic-bezier(.5,0,.75,0)", fill: "forwards" });
  setTimeout(() => { apply(); el.animate([{ translate: "0 14px", opacity: 0 }, { translate: "0 0", opacity: 1 }], { duration: o.inn, easing: "cubic-bezier(.22,1,.36,1)", fill: "forwards" }); }, o.out + o.gap);
}
let reveal = null;
const revealEl = $("#reveal");
function finishReveal() { if (!reveal) return; document.documentElement.style.setProperty("--flav", reveal.col); revealEl.style.setProperty("--rv", "transparent"); revealEl.style.maskImage = revealEl.style.webkitMaskImage = ""; reveal = null; }
function flavourChange(f, dir) {
  if (f === shownFl) return;
  shownFl = f;
  finishReveal();
  if (RM) document.documentElement.style.setProperty("--flav", FL[f].col);
  else { reveal = { col: FL[f].col, t0: performance.now() }; revealEl.style.setProperty("--rv", FL[f].col); revealEl.style.maskImage = revealEl.style.webkitMaskImage = "radial-gradient(circle,#000 0,transparent 0)"; }
  swapTitle(FL[f].name, dir);
  softSwap(countEl, () => (countEl.textContent = "0" + (f + 1)));
  $$(".card").forEach((c, i) => c.classList.toggle("live", i === f));
  if (step === 3) softSwap(inHead, () => setHead(3), { out: 240, gap: 40, inn: 460 });
}
function goTo(to, dur) {
  lastInteract = performance.now();
  const from = pos, dist = Math.abs(to - from);
  target = to;
  const fl = mod(to, 5), dir = Math.sign(to - from);
  if (RM) { pos = to; tw = null; flavourChange(fl, dir); return; }
  const d = dur ?? 650 + 160 * Math.max(0, Math.round(dist) - 1);
  tw = { from, to, t0: performance.now(), d, ease: glide, fired: false, fl, dir };
}

/* ---------- hero input ---------- */
const arcEl = $("#arc"), ray = new THREE.Raycaster();
function pickBar(cx, cy) {
  const v = new THREE.Vector2(cx / VW * 2 - 1, -(cy / VH) * 2 + 1); ray.setFromCamera(v, camera);
  const objs = []; for (const b of [...pool, trav]) if (b && b.g.visible) objs.push(b.front, b.back);
  const hit = ray.intersectObjects(objs, false)[0]; return hit ? hit.object.userData.bar : null;
}
let pd = null;
arcEl.addEventListener("pointerdown", (e) => { if (e.button !== 0 || !ready) return; pd = { x: e.clientX, y: e.clientY, pos0: pos, id: e.pointerId, moved: false, v: 0, lx: e.clientX, lt: performance.now() }; });
arcEl.addEventListener("pointermove", (e) => {
  if (e.pointerType === "mouse" && !pd) { arcEl.style.cursor = pickBar(e.clientX, e.clientY) ? "pointer" : "grab"; }
  if (!pd) return;
  const dx = e.clientX - pd.x;
  if (!pd.moved) { if (Math.abs(dx) <= 6) return; pd.moved = true; dragging = true; tw = null; arcEl.setPointerCapture(e.pointerId); document.body.classList.add("dragging"); pd.x = e.clientX; pd.pos0 = pos; }
  const slotPx = 245 * heroU() * (phone ? 1.02 : 1), now = performance.now();
  pos = pd.pos0 - (e.clientX - pd.x) / slotPx;
  const dt = Math.max(1, now - pd.lt), v = -(e.clientX - pd.lx) / slotPx / dt;
  pd.v = lerp(pd.v, v, .4); pd.lx = e.clientX; pd.lt = now; lastInteract = now;
});
function release(cancel) {
  if (!pd) return;
  const p = pd; pd = null; dragging = false; document.body.classList.remove("dragging");
  if (!p.moved) {
    if (cancel) return;
    const b = pickBar(p.x, p.y); if (b && b !== trav) goTo(target + b.k); return;
  }
  if (cancel && Math.abs(pos - Math.round(pos)) < .02) { pos = Math.round(pos); target = pos; flavourChange(mod(target, 5), 0); return; }
  const to = Math.round(pos + clamp(p.v * 220, -2, 2));
  goTo(to, Math.max(380, 650 * Math.min(1, Math.abs(to - pos) + .35)));
}
arcEl.addEventListener("pointerup", () => release(false));
arcEl.addEventListener("pointercancel", () => release(true));
$("#play").addEventListener("click", () => goTo(target + 1));
const autoBtn = $("#auto");
function setAuto(v) { autoOn = v; autoBtn.setAttribute("aria-pressed", v); $("#autoIco").innerHTML = v ? '<rect x="2" y="1.5" width="2.2" height="7" rx="1"/><rect x="5.8" y="1.5" width="2.2" height="7" rx="1"/>' : '<path d="M2.5 1.2v7.6L8.8 5z"/>'; lastInteract = performance.now(); }
autoBtn.addEventListener("click", () => setAuto(!autoOn));
setAuto(autoOn);
const heroVis = () => { const r = hero.getBoundingClientRect(); return clamp((Math.min(r.bottom, VH) - Math.max(r.top, 0)) / r.height); };
addEventListener("keydown", (e) => {
  if ((e.key === "ArrowRight" || e.key === "ArrowLeft") && heroVis() >= .5 && ready) { e.preventDefault(); goTo(target + (e.key === "ArrowRight" ? 1 : -1)); }
  stopSmooth();
});
setInterval(() => {
  const now = performance.now();
  if (!ready || !autoOn || dragging || document.hidden || tw || now - lastInteract < 3200 || heroVis() < .6) return;
  goTo(target + 1);
}, 200);

/* ---------- floating bits ---------- */
const BITPOS = [[.12, .2, 120, -18, 0], [.86, .18, 96, 22, 2], [.07, .74, 84, 12, 3], [.655, .15, 78, -10, 4], [.205, .885, 70, 30, 1]];
const bitEls = BITPOS.map(([, , , , b]) => { const e = document.createElement("i"); e.className = "bit"; spr(e, BITS[b]); $("#bits").appendChild(e); return e; });
function layoutBits() {
  const u = Math.min(VW / 1440, VH / 900);
  bitEls.forEach((e, i) => {
    const [x, y, s, r, b] = BITPOS[i], [, , w, h] = BITS[b], sz = s * u * (phone ? 1.3 : 1);
    Object.assign(e.style, { left: x * 100 + "%", top: y * 100 + "%", width: sz + "px", height: sz * h / w + "px", rotate: r + "deg", display: phone && [1, 3, 4].includes(i) ? "none" : "" });
  });
}
function startBits() {
  bitEls.forEach((e, i) => {
    if (RM) { e.style.opacity = .55; return; }
    e.animate([{ opacity: 0 }, { opacity: .6 }], { duration: 900, delay: 300 + 90 * i, fill: "forwards" });
    const sx = i % 2 ? 13 : -12;
    e.animate([{ transform: "translate(0,0) rotate(0deg)" }, { transform: `translate(${sx}px,${-(22 + 3 * i)}px) rotate(${i % 2 ? 11 : -10}deg)` }, { transform: "translate(0,0) rotate(0deg)" }], { duration: 7000 + 900 * i, iterations: Infinity, easing: "ease-in-out", composite: "add" });
  });
}

/* ---------- section 2 ---------- */
const STEPS = [
  ["دجاج طازة|كل يوم", "بيتتبل ويتغطى في كورن فليكس|ويتقلي في نفس اليوم.", 0],
  ["مفيش|تجميد", "مكونات حقيقية.|طعم حقيقي.", 180],
  ["بيتعمل|في نفس اليوم", "من المطبخ للسلة|في دقايق.", 360],
  [null, "٩ قطع في البوكس.|مفيش حاجة ناقصة.", 720],
];
const ICONS = ['<path d="M5 19C5 10 11 5 20 4c0 9-5 15-14 15zM5 19l8-8"/>', '<path d="M8 4v6M12 4v6M16 4v6M8 14v6M12 14v6M16 14v6"/>', '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>', '<path d="M13 3 5 14h6l-1 7 8-11h-6z"/>'];
const inHead = $("#inHead"), inCap = $("#inCap"), inNum = $("#inNum"), inIcons = $("#inIcons"), inFront = $("#inFront"), inDark = $("#inDark"), inBar = $("#inBar");
ICONS.forEach((p, i) => { const b = document.createElement("button"); b.setAttribute("aria-label", "خطوة 0" + (i + 1)); b.innerHTML = `<svg viewBox="0 0 24 24">${p}</svg>`; b.onclick = () => { const r = inside.getBoundingClientRect(), span = inside.offsetHeight - VH; smoothTo(scrollY + r.top + span * (i * .19 + .095)); }; inIcons.appendChild(b); });
function setHead(s) {
  if (s === 3) inHead.innerHTML = FL[shownFl].name.toUpperCase().split(" ").map((w) => (w.length > 9 ? `<span style="font-size:.72em">${w}</span>` : w)).join("<br>");
  else inHead.innerHTML = STEPS[s][0].replace("|", "<br>");
}
function setStepText(s) { setHead(s); inCap.innerHTML = STEPS[s][1].replace("|", "<br>"); inNum.textContent = "0" + (s + 1); $$("button", inIcons).forEach((b, i) => b.classList.toggle("on", i === s)); }
let step = 0, flip = 0, flipTw = null;
setStepText(0);
function changeStep(s) {
  if (s === step) return;
  step = s; const to = STEPS[s][2];
  if (RM) { flip = to; setStepText(s); return; }
  const half = Math.abs(to - flip) / 180, d = 720 * clamp(half, .4, 2);
  flipTw = { from: flip, to, t0: performance.now(), d };
  setTimeout(() => { for (const el of [inHead, inNum, inCap]) softSwap(el, () => setStepText(step), { out: 240, gap: 40, inn: 460 }); $$("button", inIcons).forEach((b, i) => b.classList.toggle("on", i === step)); }, .38 * Math.min(d, 720));
}
/* storm pieces */
const storm = $("#storm");
let sseed = 7; const srnd = () => ((sseed = (sseed * 16807) % 2147483647) / 2147483647);
const pieces = Array.from({ length: 20 }, (_, i) => {
  const e = document.createElement("i"); e.className = "piece"; storm.appendChild(e);
  return { e, a: srnd() * Math.PI * 2, ph: i / 20 + srnd() * .03, spin: (srnd() < .5 ? -1 : 1) * 360, size: .7 + srnd() * .7, own: srnd() < .7, rb: Math.floor(srnd() * 5), b: -1 };
});

/* ---------- shop ---------- */
const cardsEl = $("#cards");
const SPLIT = ["بازوكا<br>٩ قطع", "فلاش<br>السعادة", "جولدن<br>سنايبر", "كومبو<br>دبل", "دويتو<br>٦ قطع"];
const cardState = FL.map(() => ({ tx: 0, ty: 0, poke: -1e9 }));
const cards = FL.map((f, i) => {
  const code = "bzk" + String(f.bzk).padStart(3, "0");
  const c = document.createElement("div"); c.className = "card" + (i === shownFl ? " live" : ""); c.dataset.id = code;
  c.innerHTML = `<div class="nm disp">${SPLIT[i]}</div><div class="prc">${f.pr} ج.م</div><i class="sp"></i><i class="pk"></i><button class="add" aria-label="ضيف ${f.name} للسلة"><svg viewBox="0 0 16 16"><path d="M8 3v10M3 8h10"/></svg></button>`;
  const vd = document.createElement("video");
  vd.className = "vd"; vd.muted = true; vd.defaultMuted = true; vd.loop = true; vd.autoplay = true;
  vd.playsInline = true; vd.preload = "metadata"; vd.poster = "vid/" + code + ".webp";
  vd.setAttribute("muted", ""); vd.setAttribute("playsinline", ""); vd.setAttribute("webkit-playsinline", "");
  vd.setAttribute("aria-hidden", "true"); vd.tabIndex = -1;
  vd.src = "vid/" + code + ".mp4";
  c.appendChild(vd);
  const pk = $(".pk", c); spr(pk, f.box, 4);
  const NA = {29:"na29",225:"na225",39:"na39",128:"na128",136:"na136"};
  if (NA[f.bzk]) {
    const base = { img: pk.style.backgroundImage, size: pk.style.backgroundSize, pos: pk.style.backgroundPosition, rep: pk.style.backgroundRepeat };
    const alt = `url(a/${NA[f.bzk]}.webp)`;
    pk.style.transition = "opacity .5s ease";
    let flip = false;
    const sw = () => {
      pk.style.opacity = "0";
      setTimeout(() => {
        flip = !flip;
        if (flip) { pk.style.backgroundImage = alt; pk.style.backgroundSize = "contain"; pk.style.backgroundPosition = "center bottom"; pk.style.backgroundRepeat = "no-repeat"; }
        else { pk.style.backgroundImage = base.img; pk.style.backgroundSize = base.size; pk.style.backgroundPosition = base.pos; pk.style.backgroundRepeat = base.rep; }
        pk.style.opacity = "1";
      }, 520);
    };
    setTimeout(() => { setInterval(sw, 7000 + i * 900); }, 4200 + i * 900);
  }
  c.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
    cardState[i].tx = x; cardState[i].ty = y; c.classList.add("tilt");
    c.style.setProperty("--mx", ((x + .5) * 100).toFixed(1) + "%"); c.style.setProperty("--my", ((y + .5) * 100).toFixed(1) + "%");
    c.style.transform = `translateY(-8px) rotateX(${-y * 12}deg) rotateY(${x * 12}deg)${c.dataset.down ? " scale(.97)" : ""}`; c.style.boxShadow = (c.classList.contains("live") ? "0 0 0 2px #FECD00," : "") + "0 24px 40px -18px rgba(40,30,20,.35)";
  });
  c.addEventListener("pointerleave", () => { cardState[i].tx = cardState[i].ty = 0; c.classList.remove("tilt"); c.style.transform = c.style.boxShadow = ""; delete c.dataset.down; });
  c.addEventListener("pointerdown", () => { c.dataset.down = 1; c.style.scale = ".97"; });
  c.addEventListener("pointerup", () => { delete c.dataset.down; c.style.scale = ""; });
  pk.addEventListener("click", () => poke(i));
  c.addEventListener("click", (e) => { if (e.target.closest(".add")) return; location.href = "item.html?id=" + code; });
  $(".add", c).addEventListener("click", (e) => { e.stopPropagation(); flyToCart([pk], 1); });
  cardsEl.appendChild(c); return c;
});
/* meal videos: autoplay the ones on screen only, so the page stays light */
const mealVids = $$(".card .vd");
if (mealVids.length) {
  if (RM) mealVids.forEach((v) => { v.autoplay = false; v.removeAttribute("autoplay"); try { v.pause(); } catch (e) {} });
  else {
    const vio = new IntersectionObserver((es) => es.forEach((e) => {
      const v = e.target;
      if (e.isIntersecting) { if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } }
      else if (!v.paused) v.pause();
    }), { threshold: .3 });
    mealVids.forEach((v) => vio.observe(v));
    document.addEventListener("visibilitychange", () => { if (document.hidden) mealVids.forEach((v) => v.pause()); });
  }
}
function poke(i) {
  cardState[i].poke = performance.now();
  if (!cards[i].classList.contains("live") && !RM) $(".pk", cards[i]).animate([{ scale: "1 1" }, { scale: "1.06 .93", offset: .3 }, { scale: ".97 1.04", offset: .6 }, { scale: "1 1" }], { duration: 500 });
}
function pokeScale(i, now) {
  const t = (now - cardState[i].poke) / 500; if (t < 0 || t >= 1) return [1, 1];
  const K = [[0, 1, 1], [.3, 1.06, .93], [.6, .97, 1.04], [1, 1, 1]];
  for (let k = 1; k < K.length; k++) if (t <= K[k][0]) { const f = (t - K[k - 1][0]) / (K[k][0] - K[k - 1][0]); return [lerp(K[k - 1][1], K[k][1], f), lerp(K[k - 1][2], K[k][2], f)]; }
  return [1, 1];
}

/* ---------- cart ---------- */
let cartN = 0;
const badge = $("#badge"), basket = $("#basket");
function bumpBadge() {
  const n = (typeof bagCount === "function" && typeof BAG !== "undefined") ? bagCount() : cartN;
  const changed = n !== cartN;
  cartN = n; badge.textContent = cartN;
  if (RM || !changed) { badge.style.transform = "scale(1)"; return; }
  badge.animate([{ transform: badge.style.transform || "scale(0)" }, { transform: "scale(1.5)" }, { transform: "scale(1)" }], { duration: 350, fill: "forwards" });
  badge.style.transform = "scale(1)";
}
function flyToCart(srcs, items) {
  if (RM) { bumpBadge(); return; }
  const br = basket.getBoundingClientRect(), bx = br.left + br.width / 2, by = br.top + br.height / 2;
  let left = srcs.length;
  srcs.forEach((s, i) => {
    const r = s.getBoundingClientRect(), cs = getComputedStyle(s), f = document.createElement("i");
    f.className = "flyer";
    Object.assign(f.style, { left: r.left + "px", top: r.top + "px", width: r.width + "px", height: r.height + "px", backgroundSize: cs.backgroundSize, backgroundPosition: cs.backgroundPosition });
    document.body.appendChild(f);
    const dx = bx - (r.left + r.width / 2), dy = by - (r.top + r.height / 2), k = Math.min(.2, 30 / r.height), lift = Math.min(160, .35 * Math.abs(dy) + 60);
    f.animate([{ transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 }, { transform: `translate(${dx * .4}px,${dy * .4 - lift}px) scale(${.45 + k}) rotate(-10deg)`, opacity: 1, offset: .45 }, { transform: `translate(${dx}px,${dy}px) scale(${k}) rotate(-18deg)`, opacity: .15 }],
      { duration: 900, delay: i * 120, easing: "cubic-bezier(.5,0,.2,1)", fill: "both" }).finished.then(() => {
      f.remove(); basket.animate([{ scale: 1 }, { scale: 1.18 }, { scale: 1 }], { duration: 320 });
      if (--left === 0) { bumpBadge(); }
    });
  });
}

/* ---------- builder ---------- */
const glow = $("#glow"), thumbsEl = $("#thumbs"), buy = $("#buy"), buyLbl = $("#buyLbl");
const SLOTPOS = [[50.2, 37], [34.8, 59.3], [64.8, 59.3]];
const pack = [null, null, null]; let touched = false;
const slotEls = SLOTPOS.map(([x, y], i) => {
  const s = document.createElement("div"); s.className = "slot"; s.style.left = x + "%"; s.style.top = y + "%";
  const b = document.createElement("button"); b.className = "x"; b.setAttribute("aria-label", "Remove bar"); b.innerHTML = '<svg viewBox="0 0 16 16"><path d="M4 4l8 8M12 4l-8 8"/></svg>';
  b.onclick = () => { if (pack[i] == null) return; touched = true; pack[i] = null; renderPack(); };
  s.appendChild(b); glow.appendChild(s); return s;
});
const thumbEls = FL.map((f, i) => {
  const t = document.createElement("button"); t.className = "thumb";
  t.innerHTML = `<span class="sq" style="background:${f.col}"><i></i></span><span class="tl">${f.name}<span class="rg"></span></span>`;
  spr($("i", t), f.box, 4);
  t.onclick = () => { const e = pack.indexOf(null); if (e < 0) return; touched = true; pack[e] = i; renderPack(e); };
  thumbsEl.appendChild(t); return t;
});
function renderPack(added = -1) {
  slotEls.forEach((s, i) => {
    const f = pack[i]; let bar = $(".bar", s);
    s.classList.toggle("full", f != null);
    if (f == null) { bar?.remove(); return; }
    if (!bar || +bar.dataset.f !== f || i === added) { bar?.remove(); bar = document.createElement("i"); bar.className = "bar"; bar.dataset.f = f; spr(bar, FL[f].box, 4); s.prepend(bar); }
  });
  thumbEls.forEach((t, i) => { const n = pack.filter((p) => p === i).length, r = $(".rg", t); r.classList.toggle("on", n > 0); r.textContent = n === 0 ? "" : n === 1 ? "✓" : n; });
  const need = pack.filter((p) => p == null).length;
  if (!buy.classList.contains("done")) { buy.disabled = need > 0; buyLbl.textContent = need ? `اختار ${need} كمان` : "ضيف للسلة"; }
  if (added >= 0) { glow.style.setProperty("--g", rgba(FL[pack[added]].col, .72)); glow.classList.remove("pulse"); void glow.offsetWidth; glow.classList.add("pulse"); }
}
buy.onclick = () => {
  if (pack.includes(null)) return;
  touched = true;
  flyToCart($$(".slot .bar", glow), 1);
  setTimeout(() => {
    pack.fill(null); renderPack(); buy.classList.add("done"); buy.disabled = false; buyLbl.textContent = "اتضاف للسلة ✓";
    setTimeout(() => { buy.classList.remove("done"); renderPack(); }, 1600);
  }, 60);
};
renderPack();
new IntersectionObserver((es, o) => es.forEach((e) => {
  if (!e.isIntersecting) return; o.disconnect();
  if (touched) return;
  [0, 1, 2].forEach((k) => setTimeout(() => { if (touched) return; pack[k] = mod(shownFl + k, 5); renderPack(k); }, 250 + 160 * k));
}), { threshold: .3 }).observe(range);

/* reveals */
new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("shown"); o.unobserve(e.target); } }), { threshold: .18 }).observe($("#shopHead"));
new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { $("#shopCap").classList.add("shown"); cards.forEach((c, i) => setTimeout(() => c.classList.add("vis"), RM ? 0 : i * 80)); o.disconnect(); } }), { threshold: .15 }).observe(shop);
new IntersectionObserver((es, o) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("shown"); o.unobserve(e.target); } }), { threshold: .18 }).observe($("#rangeHead"));

/* ---------- nav ---------- */
const nav = $("#nav"), pill = $("#pill"), hl = $(".hl", pill), links = $$("a", pill);
let activeLink = -1;
function updateNav() {
  const secs = [hero, inside, shop, range];
  let a = 0; secs.forEach((s, i) => { if (s.getBoundingClientRect().top <= VH * .35) a = i; });
  if (a !== activeLink) {
    activeLink = a; links.forEach((l, i) => l.classList.toggle("on", i === a));
    const l = links[a]; hl.style.left = l.offsetLeft + "px"; hl.style.width = l.offsetWidth + "px";
  }
  nav.classList.toggle("dark", a === 3); pill.classList.toggle("light", a === 2);
  const brSec = document.getElementById("branches");
  const overLight = !!brSec && brSec.getBoundingClientRect().top <= 58 && brSec.getBoundingClientRect().bottom > 58;
  nav.classList.toggle("light", overLight);
}
links.forEach((l) => l.addEventListener("click", (e) => { e.preventDefault(); const t = document.getElementById(l.dataset.s); smoothTo(scrollY + t.getBoundingClientRect().top); }));
$(".dibs").addEventListener("click", (e) => { e.preventDefault(); smoothTo(scrollY + range.getBoundingClientRect().top); });
$(".brand").addEventListener("click", (e) => { e.preventDefault(); smoothTo(0); });

/* ---------- smooth wheel scroll ---------- */
const fine = matchMedia("(pointer: fine)").matches;
let sTarget = null, sCur = scrollY, sLast = 0;
const maxScroll = () => document.documentElement.scrollHeight - VH;
function smoothTo(y) { y = clamp(y, 0, maxScroll()); if (RM || !fine) { scrollTo(0, y); return; } if (sTarget == null) sCur = scrollY; sTarget = y; }
function stopSmooth() { sTarget = null; }
addEventListener("wheel", (e) => {
  if (!fine || RM || e.ctrlKey || document.body.classList.contains("locked") || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
  e.preventDefault();
  const m = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? VH : 1;
  if (sTarget == null) sCur = scrollY;
  sTarget = clamp((sTarget ?? scrollY) + e.deltaY * m, 0, maxScroll());
}, { passive: false });
addEventListener("pointerdown", stopSmooth);

/* ---------- frame loop ---------- */
let lastT = performance.now();
function frame(now) {
  const dt = Math.min(64, now - lastT); lastT = now;
  if (sTarget != null) { sCur += (sTarget - sCur) * (1 - Math.exp(-dt / 120)); if (Math.abs(sTarget - sCur) < .5) { sCur = sTarget; sTarget = null; } scrollTo(0, sCur); }
  if (tw) {
    const t = clamp((now - tw.t0) / tw.d); pos = lerp(tw.from, tw.to, tw.ease(t));
    if (!tw.fired && t >= .55 && tw.ease === glide) { tw.fired = true; flavourChange(tw.fl, tw.dir); }
    if (t >= 1) { if (!tw.fired && tw.ease === glide) { tw.fired = true; flavourChange(tw.fl, tw.dir); } pos = tw.to; tw = null; }
  }
  if (reveal) {
    const t = clamp((now - reveal.t0) / 420), [cx, cy] = arcCentre(), hr = hero.getBoundingClientRect(), lx = cx - hr.left, ly = cy - hr.top;
    const R = 1.45 * Math.max(...[[0, 0], [hr.width, 0], [0, hr.height], [hr.width, hr.height]].map(([a, b]) => Math.hypot(a - lx, b - ly)));
    const r = R * glide(t), f = Math.max(60, .35 * r);
    revealEl.style.maskImage = revealEl.style.webkitMaskImage = `radial-gradient(circle at ${lx}px ${ly}px,#000 ${Math.max(0, r - f)}px,transparent ${r}px)`;
    if (t >= 1) finishReveal();
  }
  updateNav();
  if (ready) render(now);
  requestAnimationFrame(frame);
}

let phoneScrolled = false;
function render(now) {
  /* section 2 */
  const ir = inside.getBoundingClientRect(), span = ir.height - VH, p = clamp(-ir.top / span);
  const s = ir.top > 0 ? 0 : Math.floor(Math.min(p, .759) / .19);
  changeStep(clamp(s, 0, 3));
  if (flipTw) { const t = clamp((now - flipTw.t0) / flipTw.d), e = -(Math.cos(Math.PI * t) - 1) / 2; flip = lerp(flipTw.from, flipTw.to, e); if (t >= 1) { flip = flipTw.to; flipTw = null; } }
  const q = clamp((p - .76) / .24);
  const vis = ir.top < VH && ir.bottom > 0;
  inFront.style.visibility = vis ? "visible" : "hidden";
  const pinY = ir.top > 0 ? ir.top : ir.bottom < VH ? ir.bottom - VH : 0;
  inFront.style.transform = `translateY(${pinY}px)`;
  $("#inFrontFrame").style.opacity = 1 - clamp(4 * q); inNum.style.opacity = 1 - clamp(4 * q);
  inDark.style.opacity = clamp(3.5 * q) * .42;
  const R = .55 * Math.hypot(VW, VH), base = .085 * Math.min(VW, VH);
  pieces.forEach((pc) => {
    const sv = clamp((q - .45 * pc.ph) / .55);
    if (RM || q <= 0 || q >= 1 || sv <= 0 || sv >= 1) { pc.e.style.display = "none"; return; }
    const b = pc.own ? FL[shownFl].bit : pc.rb;
    if (b !== pc.b) { pc.b = b; spr(pc.e, BITS[b]); const [, , w, h] = BITS[b]; pc.e.style.width = base + "px"; pc.e.style.height = base * h / w + "px"; }
    const rad = (.06 + sv ** 1.5 * .95) * R, x = VW / 2 + Math.cos(pc.a) * rad, y = VH / 2 + Math.sin(pc.a) * rad * .8;
    pc.e.style.display = "block";
    pc.e.style.transform = `translate(${x - base / 2}px,${y - base / 2}px) scale(${(.2 + 1.7 * sv) * pc.size}) rotate(${pc.spin * sv}deg)`;
    pc.e.style.opacity = Math.sin(Math.PI * sv) * clamp(5 * q) * clamp(6 * (1 - q));
  });

  /* traveller + pool */
  const jT = Math.round(target), p1 = clamp(1 - ir.top / VH), sr = shop.getBoundingClientRect(), p3 = clamp((VH - sr.top) / (.7 * VH));
  const others = 1 - clamp(1.6 * p1), base0 = Math.floor(pos);
  let n = 0;
  for (let j = base0 - 5; j <= base0 + 5; j++) {
    if (j === jT) continue;
    const b = pool[n++]; b.k = j - pos; b.setFl(mod(j, 5));
    const st = arcState(j - pos, j, now); st.op *= others; b.place(st);
  }
  while (n < pool.length) pool[n++].hide();
  const fl = mod(jT, 5); trav.setFl(fl); trav.k = jT - pos;
  let st = arcState(jT - pos, jT, now);
  if (p1 > 0) {
    const r = inBar.getBoundingClientRect();
    const B = { x: r.left + r.width / 2, y: r.top + r.height / 2 + (RM ? 0 : Math.sin(now / 2600 * 2 * Math.PI) * 6), h: r.height, rz: 14, ry: flip + (RM ? 0 : 720 * q), rx: 0, z: 0, op: 1, shadow: 1 };
    st = mix(st, B, eio(p1));
    if (p3 > 0) {
      if (phone && !phoneScrolled) { phoneScrolled = true; cards[fl].scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" }); }
      const pk = $(".pk", cards[fl]).getBoundingClientRect(), cs = cardState[fl];
      const C = { x: pk.left + pk.width / 2, y: pk.top + pk.height / 2, h: pk.height, rz: 0, ry: Math.round(B.ry / 360) * 360 + cs.tx * 14, rx: -cs.ty * 14, z: 30, op: 0, shadow: .7 };
      st = mix(st, C, eio(p3));
      const [sx, sy] = pokeScale(fl, now); st.sx = lerp(1, sx, eio(p3)); st.sy = lerp(1, sy, eio(p3));
    }
  }
  trav.place(st);
  renderer.render(scene, camera);
}
function mix(a, b, t) { const o = {}; for (const k of ["x", "y", "h", "rz", "ry", "rx", "z", "op", "shadow"]) o[k] = lerp(a[k] ?? 0, b[k] ?? 0, t); return o; }

/* ---------- boot (no template intro: the splash is the only opening) ---------- */
let entered = false;
function enterHero() {
  if (entered) return; entered = true;
  document.body.classList.remove("locked");
  nav.classList.add("in"); $("#rings")?.classList.add("in");
  [["#play", 500], ["#count", 620], ["#auto", 740]].forEach(([s, d]) => { const e = $(s); if (!e) return; if (RM) e.style.opacity = 1; else e.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, delay: d, fill: "forwards" }); });
  startBits();
  lastInteract = performance.now();
  if (RM) { pos = 1; target = 1; }
  else { pos = -2.6; target = 1; tw = { from: -2.6, to: 1, t0: performance.now(), d: 1700, ease: entry, fired: true }; }
}
document.addEventListener("splash:done", enterHero);
const splashEl = document.getElementById("splash");
if (!splashEl || splashEl.classList.contains("hide")) enterHero();
setTimeout(() => { if (!entered) enterHero(); }, 9000);

buildTitle(FL[shownFl].name);
addEventListener("resize", resize);
resize();
requestAnimationFrame(frame);
(async () => {
  const img = new Image(); img.crossOrigin = "anonymous";
  const loaded = new Promise((r, j) => { img.onload = r; img.onerror = j; });
  img.src = SHEET;
  await Promise.all([loaded, document.fonts.load('400 40px "Archivo Black"'), document.fonts.load('400 20px "DM Mono"'), document.fonts.load('500 20px "DM Mono"'), document.fonts.load('700 20px Inter')]).catch(() => {});
  FL.forEach((f, i) => makeTextures(img, f, i));
  for (let i = 0; i < 11; i++) pool[i] = new Bar();
  trav = new Bar(); bars.push(...pool, trav);
  document.body.classList.add("gl");
  fitTitle(); ready = true;
})();

/* boot safety: make sure the flavour name is on screen even if the first swap was skipped */
setTimeout(() => {
  try {
    if (titleEl && !titleEl.children.length) { buildTitle(FL[shownFl].name); fitTitle(); }
  } catch (e) {}
}, 2400);

/* ---------- bag drawer ---------- */
const BAG = [];
const K_BAG = "bzk_bag_v2", K_CO = "bzk_co_v1";
try { const raw = localStorage.getItem(K_BAG); if (raw) { JSON.parse(raw).forEach((x) => { if (x && x.n && x.q > 0) BAG.push({ n: String(x.n), p: +x.p || 0, s: String(x.s || ""), img: String(x.img || ""), q: Math.min(99, x.q | 0) }); }); } } catch (e) {}
cartN = BAG.reduce((a, x) => a + x.q, 0); badge.textContent = cartN;
function saveBag() { try { localStorage.setItem(K_BAG, JSON.stringify(BAG.map((x) => ({ n: x.n, p: x.p, s: x.s, img: x.img, q: x.q })))); } catch (e) {} }
const bagCSS = document.createElement("style");
bagCSS.textContent = `
#bagbd{position:fixed;inset:0;background:rgba(43,33,31,.55);opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:120}
#bagp{position:fixed;left:0;right:0;bottom:0;z-index:121;background:#2B211F;color:#2B211F;border-radius:22px 22px 0 0;
 max-height:76svh;display:flex;flex-direction:column;transform:translateY(101%);transition:transform .42s cubic-bezier(.22,1,.36,1);
 box-shadow:0 -18px 60px rgba(43,33,31,.4);font-family:"IBM Plex Sans Arabic",system-ui,sans-serif}
body.bagopen #bagbd{opacity:1;pointer-events:auto}
body.bagopen #bagp{transform:translateY(0)}
.bagh{display:flex;align-items:center;gap:10px;padding:18px 20px 12px;border-bottom:1px solid rgba(43,33,31,.12)}
.bagh b{font:700 20px/1 "IBM Plex Sans Arabic",sans-serif;color:#7A0C22}
.bagh span{background:#7A0C22;color:#FECD00;border-radius:999px;font:700 12px/1 "IBM Plex Sans Arabic",sans-serif;padding:5px 9px}
.bagx{margin-inline-start:auto;width:34px;height:34px;border-radius:50%;border:1.5px solid rgba(43,33,31,.22);background:transparent;
 color:#2B211F;font-size:15px;display:grid;place-items:center;cursor:pointer}
.bagl{padding:8px 20px;overflow-y:auto;flex:1}
.bagr{display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid rgba(43,33,31,.1)}
.bagr img{width:54px;height:54px;object-fit:contain;background:rgba(43,33,31,.9);border:1px solid rgba(43,33,31,.08);border-radius:12px;flex:none}
.bagnm{font:600 14.5px/1.3 "IBM Plex Sans Arabic",sans-serif;flex:1;color:#2B211F}
.bagq{display:flex;align-items:center;gap:8px}
.bagq button{width:30px;height:30px;border-radius:50%;border:0;background:#7A0C22;color:#FECD00;font-size:16px;line-height:1;cursor:pointer}
.bagq b{font:700 14px/1 "IBM Plex Sans Arabic",sans-serif;min-width:14px;text-align:center;color:#2B211F}
.bagrm{border:0;background:transparent;color:rgba(43,33,31,.55);font-size:12px;cursor:pointer;text-decoration:underline;padding:0 2px}
.card .sp{position:absolute;inset:0;border-radius:inherit;pointer-events:none;transform:translateZ(3px);opacity:0;transition:opacity .4s;background:radial-gradient(46% 42% at var(--mx,50%) var(--my,32%),rgba(43,33,31,.14),rgba(254,205,0,.05) 45%,transparent 72%)}
.card.tilt .sp{opacity:1}
.card .prc{position:absolute;left:0;right:0;top:calc(100 * var(--w));text-align:center;
 font:700 calc(17 * var(--w))/1 "IBM Plex Sans Arabic",sans-serif;color:#FECD00;opacity:.95;pointer-events:none}
@media (max-width:819px){.card .prc{top:88px;font-size:14px}}
.bagpr{display:block;font:500 12px/1.3 "IBM Plex Sans Arabic",sans-serif;color:rgba(43,33,31,.62);margin-top:3px}
.bagtot{display:flex;justify-content:space-between;align-items:baseline;font:700 16px/1.2 "IBM Plex Sans Arabic",sans-serif;color:#7A0C22}
.bagtot span{font-size:12.5px;font-weight:400;color:rgba(43,33,31,.62)}
.bagempty{padding:34px 4px;text-align:center;color:rgba(43,33,31,.55);font:400 14px/1.5 "IBM Plex Sans Arabic",sans-serif}
.bagf{padding:14px 20px calc(18px + env(safe-area-inset-bottom));border-top:1px solid rgba(43,33,31,.12);display:flex;flex-direction:column;gap:10px}
.bagt{font:400 12.5px/1.4 "IBM Plex Sans Arabic",sans-serif;color:rgba(43,33,31,.62);text-align:center}
.bagw{display:block;text-align:center;background:#FECD00;color:#2B211F;border-radius:999px;padding:16px;text-decoration:none;
 font:700 15px/1 "IBM Plex Sans Arabic",sans-serif;transition:transform .2s cubic-bezier(.22,1,.36,1)}
.bagw:active{transform:scale(.975)}
`;
document.head.appendChild(bagCSS);
const bagWrap = document.createElement("div");
bagWrap.innerHTML = '<div id="bagbd"></div><div id="bagp" role="dialog" aria-modal="true" aria-label="السلة">'
 + '<div class="bagh"><b>السلة</b><span id="bagN">0</span><button class="bagx" id="bagX" aria-label="إغلاق">✕</button></div>'
 + '<div class="bagl" id="bagL"></div>'
 + '<div class="bagf"><div class="bagtot" id="bagT"></div><div class="bagt">الإجمالي النهائي بيتأكد على واتساب.</div><a class="bagw" id="bagW" href="#" target="_blank" rel="noopener">كمّل الطلب</a></div>'
 + '</div>';
document.body.appendChild(bagWrap);
const bagL = document.getElementById("bagL"), bagN = document.getElementById("bagN"), bagW = document.getElementById("bagW");
function bagCount() { return BAG.reduce((a, x) => a + x.q, 0); }
function bagTotal() { return BAG.reduce((a, x) => a + x.p * x.q, 0); }
function itemLabel(x) { return x.s ? x.n + " (" + x.s + ")" : x.n; }
function bagOrder() {
  const lines = BAG.map((x) => "• " + itemLabel(x) + " ×" + x.q + " = " + (x.p * x.q) + " ج.م").join("\n");
  return "طلب من موقع بازوكا:\n" + lines + "\n\nالإجمالي: " + bagTotal() + " ج.م (بيتأكد على واتساب).";
}
function bagRender() {
  bagN.textContent = bagCount();
  const bagT = document.getElementById("bagT");
  if (bagT) bagT.innerHTML = bagCount() ? "<b>الإجمالي " + bagTotal() + " ج.م</b><span>" + bagCount() + " صنف</span>" : "<b>السلة فاضية</b><span>—</span>";
  bagL.innerHTML = "";
  if (!BAG.length) { bagL.innerHTML = '<div class="bagempty">السلة فاضية. دوس + على أي كومبو.</div>'; }
  BAG.forEach((it, n) => {
    const r = document.createElement("div"); r.className = "bagr";
    const im = document.createElement("img"); im.src = it.img || REALIMG[0]; im.alt = it.n;
    const nm = document.createElement("div"); nm.className = "bagnm"; nm.textContent = itemLabel(it);
    const up = document.createElement("span"); up.className = "bagpr"; up.textContent = it.p + " ج.م × " + it.q + " = " + (it.p * it.q) + " ج.م"; nm.append(up);
    const q = document.createElement("div"); q.className = "bagq";
    const mi = document.createElement("button"); mi.textContent = "−"; mi.setAttribute("aria-label", "أقل");
    const qb = document.createElement("b"); qb.textContent = it.q;
    const pl = document.createElement("button"); pl.textContent = "+"; pl.setAttribute("aria-label", "أكتر");
    mi.onclick = () => { it.q--; if (it.q <= 0) BAG.splice(n, 1); bagRender(); };
    pl.onclick = () => { it.q++; bagRender(); };
    q.append(mi, qb, pl);
    const rm = document.createElement("button"); rm.className = "bagrm"; rm.textContent = "شيل"; rm.onclick = () => { BAG.splice(n, 1); bagRender(); };
    r.append(im, nm, q, rm); bagL.appendChild(r);
  });
  bagW.href = "#"; saveBag(); bumpBadge();
}
function bagOpen(on) { document.body.classList.toggle("bagopen", on); }
function addItem(o) {
  const q = Math.min(99, o.q || 1), key = o.n + "|" + (o.s || "");
  const f = BAG.find((x) => x.n + "|" + x.s === key);
  if (f) f.q = Math.min(99, f.q + q); else BAG.push({ n: o.n, p: +o.p || 0, s: o.s || "", img: o.img || "", q });
  bagRender();
}
function bagAdd(i, n = 1) { const f = FL[i]; if (f) addItem({ n: f.name, p: f.pr, s: "", img: REALIMG[i], q: n }); }
bagRender();
basket.addEventListener("click", (e) => { e.preventDefault(); bagOpen(!document.body.classList.contains("bagopen")); });
if (location.search.indexOf("bag=1") > -1) setTimeout(() => bagOpen(true), 500);
document.getElementById("bagX").onclick = () => bagOpen(false);
document.getElementById("bagbd").onclick = () => bagOpen(false);
addEventListener("keydown", (e) => { if (e.key === "Escape") bagOpen(false); });
$$(".card").forEach((c, i) => { const a = $(".add", c); if (a) a.addEventListener("click", () => bagAdd(i)); });
if (buy) buy.addEventListener("click", () => { pack.forEach((p) => { if (p != null) bagAdd(p); }); });
const capEl = $("#shopCap");
addEventListener("scroll", () => { if (capEl) capEl.style.opacity = capEl.getBoundingClientRect().bottom < 104 ? "0" : ""; }, { passive: true });

/* ---------- checkout ---------- */
let CO = { branch: "", mode: "delivery", name: "", phone: "", addr: "", notes: "" };
try { const raw = localStorage.getItem(K_CO); if (raw) CO = Object.assign(CO, JSON.parse(raw)); } catch (e) {}
function saveCO() { try { localStorage.setItem(K_CO, JSON.stringify(CO)); } catch (e) {} }
const coCSS = document.createElement("style");
coCSS.textContent = `
#cobd{position:fixed;inset:0;background:rgba(43,33,31,.6);opacity:0;pointer-events:none;transition:opacity .3s ease;z-index:140}
#cop{position:fixed;left:0;right:0;bottom:0;z-index:141;background:#2B211F;color:#2B211F;border-radius:22px 22px 0 0;
 max-height:92svh;display:flex;flex-direction:column;transform:translateY(101%);transition:transform .42s cubic-bezier(.22,1,.36,1);
 box-shadow:0 -18px 60px rgba(43,33,31,.4);font-family:"IBM Plex Sans Arabic",system-ui,sans-serif}
body.coopen #cobd{opacity:1;pointer-events:auto}
body.coopen #cop{transform:translateY(0)}
.coh{display:flex;align-items:center;padding:18px 20px 12px;border-bottom:1px solid rgba(43,33,31,.12)}
.coh b{font:700 20px/1 "IBM Plex Sans Arabic",sans-serif;color:#7A0C22}
.cox{margin-inline-start:auto;width:34px;height:34px;border-radius:50%;border:1.5px solid rgba(43,33,31,.22);background:transparent;color:#2B211F;font-size:15px;cursor:pointer}
.cob{padding:14px 20px 4px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:12px}
.col{display:flex;flex-direction:column;gap:6px;font:600 13px/1 "IBM Plex Sans Arabic",sans-serif;color:#7A0C22}
.col input,.col select,.col textarea{border:1.5px solid rgba(43,33,31,.18);background:#fff;border-radius:12px;padding:12px 14px;
 font:500 15px/1.35 "IBM Plex Sans Arabic",sans-serif;color:#2B211F;width:100%;box-sizing:border-box}
.col textarea{resize:vertical}
.col input::placeholder,.col textarea::placeholder{color:rgba(43,33,31,.4)}
.col input:focus,.col select:focus,.col textarea:focus{outline:none;border-color:#7A0C22;box-shadow:0 0 0 3px rgba(254,205,0,.35)}
.comode{display:flex;gap:8px}
.comode button{flex:1;border:1.5px solid rgba(43,33,31,.18);background:#fff;color:#2B211F;border-radius:12px;padding:12px 8px;
 font:600 13.5px/1 "IBM Plex Sans Arabic",sans-serif;cursor:pointer;min-height:44px}
.comode button.on{background:#7A0C22;color:#FECD00;border-color:#7A0C22}
.cosum{border-top:1px dashed rgba(43,33,31,.25);padding-top:12px;font:400 13.5px/1.6 "IBM Plex Sans Arabic",sans-serif;color:rgba(43,33,31,.85)}
.cosum b{font-weight:700;color:#7A0C22}
.cosum .sline{display:flex;justify-content:space-between;gap:10px}
.cosum .stot{display:flex;justify-content:space-between;font:700 16px/1.4 "IBM Plex Sans Arabic",sans-serif;margin-top:8px;color:#7A0C22}
.coerr{color:#B3261E;font:600 12.5px/1.5 "IBM Plex Sans Arabic",sans-serif;min-height:18px}
.cof{padding:12px 20px calc(16px + env(safe-area-inset-bottom));border-top:1px solid rgba(43,33,31,.12)}
.cobtn{width:100%;border:0;border-radius:999px;background:#FECD00;color:#2B211F;padding:17px;font:700 16px/1 "IBM Plex Sans Arabic",sans-serif;cursor:pointer}
.cobtn:disabled{opacity:.45}
`;
document.head.appendChild(coCSS);
const coWrap = document.createElement("div");
coWrap.innerHTML = '<div id="cobd"></div><div id="cop" role="dialog" aria-modal="true" aria-label="إتمام الطلب">'
 + '<div class="coh"><b>إتمام الطلب</b><button class="cox" id="coX" aria-label="إغلاق">✕</button></div>'
 + '<div class="cob">'
 + '<label class="col">الفرع<select id="coBranch"></select></label>'
 + '<div class="comode"><button type="button" data-m="delivery" class="on">توصيل</button><button type="button" data-m="pickup">استلام من الفرع</button></div>'
 + '<label class="col">الاسم<input id="coName" type="text" autocomplete="name" placeholder="اسمك"></label>'
 + '<label class="col">التليفون<input id="coPhone" type="tel" inputmode="tel" autocomplete="tel" placeholder="01xxxxxxxxx"></label>'
 + '<label class="col" id="coAddrWrap">العنوان<textarea id="coAddr" rows="2" placeholder="المنطقة، الشارع، رقم العمارة، الدور"></textarea></label>'
 + '<label class="col">ملاحظات (اختياري)<textarea id="coNotes" rows="2" placeholder="مثلاً: من غير بصل، أو جرس العمارة"></textarea></label>'
 + '<div class="cosum" id="coSum"></div><div class="coerr" id="coErr"></div></div>'
 + '<div class="cof"><button id="coSend" class="cobtn">ابعت الطلب على واتساب</button></div></div>';
document.body.appendChild(coWrap);

const coB = document.getElementById("coBranch"), coN = document.getElementById("coName"),
      coP = document.getElementById("coPhone"), coA = document.getElementById("coAddr"),
      coNo = document.getElementById("coNotes"), coSum = document.getElementById("coSum"),
      coErr = document.getElementById("coErr"), coSend = document.getElementById("coSend"),
      coAW = document.getElementById("coAddrWrap");
BRANCHES.slice().sort((a, b) => a.n.localeCompare(b.n, "ar")).forEach((b) => {
  const o = document.createElement("option"); o.value = b.s; o.textContent = b.n + " — " + (b.d || b.a); coB.appendChild(o);
});
coB.value = CO.branch || ""; coN.value = CO.name || ""; coP.value = CO.phone || ""; coA.value = CO.addr || ""; coNo.value = CO.notes || "";
function coMode(m) { CO.mode = m; document.querySelectorAll(".comode button").forEach((x) => x.classList.toggle("on", x.dataset.m === m)); coAW.style.display = m === "pickup" ? "none" : ""; saveCO(); }
document.querySelectorAll(".comode button").forEach((b) => b.addEventListener("click", () => coMode(b.dataset.m)));
function coSummary() {
  if (!BAG.length) { coSum.innerHTML = '<span style="color:#7a7a7a">السلة فاضية.</span>'; coSend.disabled = true; return; }
  coSend.disabled = false;
  const lines = BAG.map((x) => '<div class="sline"><span>' + itemLabel(x) + ' ×' + x.q + '</span><b>' + (x.p * x.q) + ' ج.م</b></div>').join("");
  coSum.innerHTML = lines + '<div class="stot"><span>الإجمالي</span><b>' + bagTotal() + ' ج.م</b></div>'
    + (CO.mode === "delivery" ? '<div class="sline" style="color:#7a7a7a;margin-top:6px"><span>رسوم التوصيل</span><span>بتتأكد على واتساب</span></div>' : "");
}
function coOpen(on) {
  document.body.classList.toggle("coopen", on);
  if (on) { lastId = ""; coMode(CO.mode); coSummary(); coErr.textContent = ""; }
}
function coMessage() {
  const b = BRANCHES.find((x) => x.s === CO.branch);
  const lines = BAG.map((x) => "• " + itemLabel(x) + " ×" + x.q + " = " + (x.p * x.q) + " ج.م").join("\n");
  let t = "طلب من موقع بازوكا\n";
  t += "الفرع: " + (b ? b.n + " — " + (b.d || b.a) : "غير محدد") + "\n";
  t += "الاستلام: " + (CO.mode === "pickup" ? "استلام من الفرع" : "توصيل") + "\n";
  t += "الاسم: " + CO.name + "\n";
  t += "التليفون: " + CO.phone + "\n";
  if (CO.mode === "delivery") t += "العنوان: " + CO.addr + "\n";
  t += "\nالأصناف:\n" + lines + "\n\nالإجمالي: " + bagTotal() + " ج.م";
  if (CO.mode === "delivery") t += "\nرسوم التوصيل: بتتأكد على واتساب";
  if (CO.notes) t += "\nملاحظات: " + CO.notes;
  return t;
}
function waURL() {
  const n = (SHOP.whatsapp || "").replace(/[^0-9]/g, "");
  const t = encodeURIComponent(coMessage());
  return n ? "https://wa.me/" + n + "?text=" + t : "https://wa.me/?text=" + t;
}
function validPhone(v) { const d = (v || "").replace(/[^0-9]/g, ""); return /^01[0-9]{9}$/.test(d) || /^201[0-9]{9}$/.test(d); }
coSend.addEventListener("click", () => {
  CO.branch = coB.value; CO.name = coN.value.trim(); CO.phone = coP.value.trim(); CO.addr = coA.value.trim(); CO.notes = coNo.value.trim();
  saveCO();
  if (!BAG.length) { coErr.textContent = "السلة فاضية."; return; }
  if (!CO.branch) { coErr.textContent = "اختار الفرع."; coB.focus(); return; }
  if (CO.name.length < 2) { coErr.textContent = "اكتب الاسم."; coN.focus(); return; }
  if (!validPhone(CO.phone)) { coErr.textContent = "رقم التليفون لازم يكون ١١ رقم ويبدأ بـ 01."; coP.focus(); return; }
  if (CO.mode === "delivery" && CO.addr.length < 6) { coErr.textContent = "اكتب العنوان بالتفصيل."; coA.focus(); return; }
  coErr.textContent = "";
  showDone();
  try { window.open(waURL(), "_blank", "noopener"); } catch (e) {}
});

/* ---------- order confirmation ---------- */
const doneEl = document.createElement("div");
doneEl.id = "done"; doneEl.setAttribute("aria-hidden", "true");
document.body.appendChild(doneEl);
let lastId = "";
const esc = (v) => String(v == null ? "" : v).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function newOrderId() {
  const d = new Date(), p = (n) => String(n).padStart(2, "0");
  return "BZK-" + p(d.getDate()) + p(d.getMonth() + 1) + "-" + Math.random().toString(36).slice(2, 6).toUpperCase();
}
function showDone() {
  const b = BRANCHES.find((x) => x.s === CO.branch);
  if (!lastId) lastId = newOrderId();
  const lines = BAG.map((x) => '<div class="l"><span>' + esc(itemLabel(x)) + ' ×' + x.q + '</span><b>' + (x.p * x.q) + ' ج.م</b></div>').join("");
  doneEl.innerHTML = '<div class="dncard">'
    + '<div class="dnck">✓</div><h2>تم تجهيز طلبك</h2>'
    + '<p class="dnid">رقم الطلب <b>' + lastId + '</b></p>'
    + '<div class="dnlines">' + lines + '</div>'
    + '<div class="dntot"><span>الإجمالي</span><b>' + bagTotal() + ' ج.م</b></div>'
    + '<p class="dnmeta"><b>الفرع:</b> ' + esc(b ? b.n + " — " + (b.d || b.a) : "—")
    + '<br><b>الاستلام:</b> ' + (CO.mode === "pickup" ? "استلام من الفرع" : "توصيل — " + esc(CO.addr))
    + '<br><b>الاسم:</b> ' + esc(CO.name) + ' · <span dir="ltr">' + esc(CO.phone) + '</span></p>'
    + '<p class="dnnote">الإجمالي النهائي ورسوم التوصيل بيتأكدوا على واتساب.</p>'
    + '<a class="dnwa" href="' + waURL() + '" target="_blank" rel="noopener">افتح واتساب تاني</a>'
    + '<button class="dnback" type="button">رجوع للموقع</button></div>';
  document.body.classList.add("doneopen");
  doneEl.setAttribute("aria-hidden", "false");
  doneEl.querySelector(".dnback").onclick = () => { document.body.classList.remove("doneopen"); doneEl.setAttribute("aria-hidden", "true"); };
}
addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("doneopen")) { document.body.classList.remove("doneopen"); doneEl.setAttribute("aria-hidden", "true"); } });
[coB, coN, coP, coA, coNo].forEach((el) => el.addEventListener("input", () => {
  CO.branch = coB.value; CO.name = coN.value.trim(); CO.phone = coP.value.trim(); CO.addr = coA.value.trim(); CO.notes = coNo.value.trim(); saveCO(); coSummary();
}));
document.getElementById("coX").onclick = () => coOpen(false);
document.getElementById("cobd").onclick = () => coOpen(false);
bagW.addEventListener("click", (e) => { e.preventDefault(); bagOpen(false); coOpen(true); });
$$(".card .add").forEach((a) => a.addEventListener("click", () => { if (document.body.classList.contains("coopen")) coSummary(); }));

/* ---------- full menu (128 items, 9 sections) ---------- */
const mnChips = document.getElementById("mnChips"), mnBody = document.getElementById("mnBody");
if (mnChips && mnBody && window.MENU) {
  const ARN = (n) => Number(n).toLocaleString("ar-EG");
  const secEls = [];
  window.MENU.forEach((sec, si) => {
    const wrap = document.createElement("div"); wrap.className = "mnsec"; wrap.id = "mns" + si;
    const h = document.createElement("h3"); h.textContent = sec.t; wrap.appendChild(h);
    const list = document.createElement("div"); list.className = "mnlist";
    sec.items.forEach((it) => {
      const row = document.createElement("div"); row.className = "mnrow";
      const nm = document.createElement("div"); nm.className = "mnnm"; nm.textContent = it.n;
      const pc = document.createElement("div"); pc.className = "mnpr";
      const pv = document.createElement("b");
      const add = document.createElement("button"); add.className = "mnadd"; add.type = "button"; add.textContent = "+";
      add.setAttribute("aria-label", "ضيف " + it.n + " للسلة");
      pc.append(pv, add);
      let chosen = Math.max(0, it.sz.findIndex((x) => x.p != null));
      const priceText = () => { const z = it.sz[chosen]; pv.textContent = (!z || z.p == null) ? "اسأل عن السعر" : ARN(z.p) + " ج.م"; add.disabled = !z || z.p == null; };
      add.onclick = () => {
        const z = it.sz[chosen]; if (!z || z.p == null) return;
        addItem({ n: it.n, p: z.p, s: z.l || "", img: "", q: 1 });
        add.animate([{ transform: "scale(1)" }, { transform: "scale(.82)" }, { transform: "scale(1)" }], { duration: 240 });
      };
      row.append(nm, pc);
      if (it.d) { const ds = document.createElement("div"); ds.className = "mnds"; ds.textContent = it.d; row.append(ds); }
      if (it.sz.length > 1) {
        const sz = document.createElement("div"); sz.className = "mnsz";
        it.sz.forEach((z, k) => {
          const b = document.createElement("button"); b.type = "button"; b.className = k === chosen ? "on" : "";
          b.textContent = (z.l || "عادي") + (z.p != null ? " · " + ARN(z.p) : "");
          b.onclick = () => { chosen = k; sz.querySelectorAll("button").forEach((x, j) => x.classList.toggle("on", j === k)); priceText(); };
          sz.appendChild(b);
        });
        row.append(sz);
      }
      priceText();
      list.appendChild(row);
    });
    wrap.appendChild(list); mnBody.appendChild(wrap); secEls.push(wrap);
  });
  const chips = window.MENU.map((sec, si) => {
    const b = document.createElement("button"); b.type = "button"; b.className = "mnchip" + (si === 0 ? " on" : "");
    b.textContent = sec.t;
    b.onclick = () => { setChip(si); scrollTo({ top: secEls[si].getBoundingClientRect().top + scrollY - 110, behavior: "smooth" }); };
    mnChips.appendChild(b); return b;
  });
  let chipOn = 0;
  function setChip(i) { if (i === chipOn) return; chipOn = i; chips.forEach((c, j) => c.classList.toggle("on", j === i)); chips[i].scrollIntoView({ block: "nearest", inline: "center" }); }
  addEventListener("scroll", () => {
    if (!document.body.classList.contains("mnopen")) return;
    let a = 0;
    secEls.forEach((el, i) => { if (el.getBoundingClientRect().top <= 150) a = i; });
    setChip(a);
  }, { passive: true });
  const mnSheet = document.getElementById("mnSheet"), mnOpenBtn = document.getElementById("mnOpen");
  function menuOpen(on) {
    document.body.classList.toggle("mnopen", on);
    if (mnSheet) mnSheet.setAttribute("aria-hidden", on ? "false" : "true");
    if (mnOpenBtn) { const sp = mnOpenBtn.querySelector("span"), b = mnOpenBtn.querySelector("b"); if (sp) sp.textContent = on ? "اقفل المنيو" : "افتح المنيو الكامل"; if (b) b.textContent = on ? "١٢٨ صنف · ٩ أقسام" : "١٢٨ صنف · ٩ أقسام"; }
    if (on) setTimeout(() => { const y = mnSheet.getBoundingClientRect().top + scrollY - 64; scrollTo({ top: y, behavior: "smooth" }); }, 60);
  }
  if (mnOpenBtn) mnOpenBtn.onclick = () => menuOpen(!document.body.classList.contains("mnopen"));
  if (SHOP.menuAutoOpen) setTimeout(() => menuOpen(true), 1200);
}

/* ---------- branches block ---------- */
const brList = document.getElementById("brList"), brq = document.getElementById("brq");
function brRender() {
  if (!brList) return;
  const q = (brq.value || "").trim();
  const rows = BRANCHES.filter((b) => !q || (b.n + " " + b.a + " " + b.d).includes(q));
  brList.innerHTML = "";
  if (!rows.length) { brList.innerHTML = '<div style="padding:18px;color:#777;font:400 14px/1.5 \'IBM Plex Sans Arabic\',sans-serif">مفيش فرع بالاسم ده. جرّب اسم تاني أو اسأل على الخط الساخن 16455.</div>'; return; }
  rows.forEach((b) => {
    const r = document.createElement("div"); r.className = "brrow" + (CO.branch === b.s ? " on" : "");
    const bits = []; if (b.a && b.a !== b.n) bits.push(b.a); if (b.d) bits.push(b.d);
    const q2 = encodeURIComponent("بازوكا " + b.n + " " + (b.d || b.a || ""));
    r.innerHTML = '<div class="bri"><b>' + b.n + '</b><span dir="auto">' + bits.join(" — ") + '</span>'
      + '<a class="brmap" href="https://www.google.com/maps/search/?api=1&query=' + q2 + '" target="_blank" rel="noopener">الخريطة ↗</a></div>';
    const btn = document.createElement("button"); btn.className = "brpick"; btn.type = "button";
    btn.textContent = CO.branch === b.s ? "مختار" : "اختار";
    btn.onclick = () => { CO.branch = b.s; saveCO(); coB.value = b.s; brRender(); };
    r.appendChild(btn); brList.appendChild(r);
  });
}
if (brq) { brq.addEventListener("input", brRender); brRender(); }
