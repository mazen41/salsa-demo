"use client";
import { useEffect, useMemo, useState } from "react";

const WA = "201147866947";
const WA2 = "01110828337";
const PRODUCTS = [
  { id: 1, img: "/img/p01.jpg", cat: "jackets", price: 2150, old: 2600, sizes: ["M", "L", "XL", "XXL"], tag: { ar: "وصل حديثاً", en: "New drop" },
    name: { ar: "جاكيت بومبر صوف رمادي غامق", en: "Charcoal Fuzzy Zip Bomber" },
    sub: { ar: "سوستة كاملة · ياقة مضلعة", en: "Full zip · ribbed collar" },
    desc: { ar: "بومبر تقيل بخامة صوفية ناعمة ولون رمادي غامق يليق على أي أوتفيت شتوي. من آخر دروبات سالسا.", en: "A heavy fuzzy bomber in deep charcoal that goes with every winter fit. From SALSA's latest drop." } },
  { id: 2, img: "/img/p02.jpg", cat: "jackets", price: 2350, sizes: ["M", "L", "XL", "XXL"], tag: { ar: "الأكثر طلباً", en: "Best seller" },
    name: { ar: "جاكيت يوتيليتي كريمي بياقة سوداء", en: "Cream Utility Jacket, Black Collar" },
    sub: { ar: "جيوب كبيرة · قصة واسعة", en: "Big pockets · relaxed fit" },
    desc: { ar: "جاكيت كريمي بياقة سوداء متباينة وجيوب يوتيليتي كبيرة، ستايل الشارع النضيف اللي بيتباع بسرعة.", en: "Cream utility jacket with a contrast black collar and oversized pockets — the clean street look that moves fast." } },
  { id: 3, img: "/img/p03.jpg", cat: "pants", price: 950, old: 1150, sizes: ["M", "L", "XL", "XXL"],
    name: { ar: "سويت بانتس رمادي فاتح وايد ليج", en: "Light Grey Wide-Leg Sweatpants" },
    sub: { ar: "رباط خصر · قصة واسعة", en: "Drawstring waist · wide leg" },
    desc: { ar: "سويت بانتس رمادي فاتح بقصة وايد ليج وجيوب جانبية، أساس أي أوتفيت ستريت وير.", en: "Light-grey wide-leg sweatpants with side pockets — the base of every streetwear fit." } },
  { id: 4, img: "/img/p04.jpg", cat: "outfits", price: 3450, sizes: ["M", "L", "XL", "XXL"], tag: { ar: "أوتفيت كامل", en: "Full outfit" },
    name: { ar: "أوتفيت جاكيت هودي رمادي + كارجو", en: "Grey Hooded Jacket + Cargo Outfit" },
    sub: { ar: "جاكيت + بنطلون كارجو + سنيكر", en: "Jacket + cargo pants + sneakers" },
    desc: { ar: "اللوك كامل زي ما اتصور عندنا: جاكيت هودي يوتيليتي رمادي، كارجو فاتح، وسنيكر أسود. اطلبه كله مرة واحدة.", en: "The full look as photographed in store: grey hooded utility jacket, light cargo pants and black sneakers, in one order." } },
  { id: 5, img: "/img/p05.jpg", cat: "outfits", price: 3650, sizes: ["M", "L", "XL", "XXL"], tag: { ar: "أوتفيت كامل", en: "Full outfit" },
    name: { ar: "أوتفيت جاكيت أسود + جينز مغسول", en: "Black Jacket + Washed Jeans Outfit" },
    sub: { ar: "جاكيت هودي + جينز + سنيكر", en: "Hooded jacket + jeans + sneakers" },
    desc: { ar: "أسود على أسود: جاكيت هودي، جينز مغسول غامق، وسنيكر أبيض وأسود. اللوك اللي ما بيغلطش.", en: "Black on black: hooded jacket, dark washed jeans and black-white sneakers. The fit that never misses." } },
  { id: 6, img: "/img/p06.jpg", cat: "outfits", price: 2950, old: 3400, sizes: ["M", "L", "XL", "XXL"],
    name: { ar: "أوتفيت كرو نيك كريمي + جينز أسود", en: "Cream Crewneck + Black Jeans Outfit" },
    sub: { ar: "سويت شيرت راجلان + جينز + سنيكر", en: "Raglan sweatshirt + jeans + sneakers" },
    desc: { ar: "كرو نيك كريمي بأكمام رمادي، جينز أسود مستقيم، وسنيكر رمادي فاتح — أوتفيت يومي جاهز.", en: "Cream raglan crewneck, straight black jeans and light-grey sneakers — a ready daily outfit." } },
  { id: 7, img: "/img/p07.jpg", cat: "shoes", price: 2750, sizes: ["41", "42", "43", "44", "45"],
    name: { ar: "سنيكر رانر فضي وأبيض", en: "Silver & White Runner Sneakers" },
    sub: { ar: "شبك خفيف · نعل مريح", en: "Light mesh · cushioned sole" },
    desc: { ar: "رانر فضي وأبيض بخطوط جانبية، خفيف ومريح للمشي طول اليوم وبيليق على البنطلونات الواسعة.", en: "Silver-white runners with side stripes — light, cushioned, and made for wide-leg pants." } },
  { id: 8, img: "/img/p08.jpg", cat: "shoes", price: 3200, sizes: ["41", "42", "43", "44", "45"], tag: { ar: "ترند", en: "Trending" },
    name: { ar: "سنيكر رانر تشانكي نعناعي", en: "Mint Chunky Runner Sneakers" },
    sub: { ar: "نعل سميك · لون مميز", en: "Thick sole · statement color" },
    desc: { ar: "تشانكي رانر بلون نعناعي ونعل سميك، القطعة اللي هتخلي الأوتفيت كله يتكلم.", en: "Chunky mint runners with a thick sole — the piece that makes the whole outfit talk." } },
  { id: 9, img: "/img/p09.jpg", cat: "shoes", price: 2950, sizes: ["41", "42", "43", "44", "45"],
    name: { ar: "سنيكر نيت أبيض", en: "White Knit Runner Sneakers" },
    sub: { ar: "خامة نيت · نعل مرن", en: "Knit upper · flexible sole" },
    desc: { ar: "سنيكر أبيض بخامة نيت ونعل مرن بفتحات، خفيف على الرجل وشكله نضيف مع الأسود.", en: "White knit runners with a flexible cut-out sole — feather-light and clean against black fits." } },
  { id: 10, img: "/img/p10.jpg", cat: "shoes", price: 3050, old: 3500, sizes: ["41", "42", "43", "44", "45"], tag: { ar: "كمية محدودة", en: "Limited" },
    name: { ar: "سنيكر تشانكي رمادي بلمسة أورانج", en: "Grey Chunky Sneakers, Orange Accent" },
    sub: { ar: "نعل ضخم · تفاصيل أورانج", en: "Oversized sole · orange details" },
    desc: { ar: "تشانكي رمادي غامق بنعل ضخم ولمسة أورانج في الكعب، حضوره لوحده كفاية.", en: "Dark-grey chunky sneakers with an oversized sole and an orange heel hit — presence included." } },
  { id: 11, img: "/img/p11.jpg", cat: "shoes", price: 2850, sizes: ["41", "42", "43", "44", "45"],
    name: { ar: "سنيكر ريترو فضي", en: "Silver Retro Runner Sneakers" },
    sub: { ar: "ستايل ريترو · ميتاليك", en: "Retro style · metallic finish" },
    desc: { ar: "ريترو رانر فضي ميتاليك، الستايل اللي رجع بقوة وبيليق على السويت بانتس الرمادي.", en: "Metallic silver retro runners — the comeback style that loves grey sweatpants." } },
  { id: 12, img: "/img/p12.jpg", cat: "shoes", price: 2450, sizes: ["41", "42", "43", "44", "45"],
    name: { ar: "سنيكر كورت أسود بخطوط بيضاء", en: "Black Court Sneakers, White Stripes" },
    sub: { ar: "قصة منخفضة · كلاسيك", en: "Low top · classic" },
    desc: { ar: "كورت سنيكر أسود بخطوط بيضاء ونعل سميك، أساسي في أي دولاب.", en: "Black low-top court sneakers with white stripes and a chunky sole — a wardrobe essential." } },
];
const CATS = [
  { id: "all", ar: "الكل", en: "All" },
  { id: "jackets", ar: "جواكيت", en: "Jackets" },
  { id: "pants", ar: "بنطلونات", en: "Pants" },
  { id: "outfits", ar: "أوتفيتس كاملة", en: "Full outfits" },
  { id: "shoes", ar: "سنيكرز", en: "Sneakers" },
];
const GOVS = ["القاهرة","الجيزة","الإسكندرية","الدقهلية","الشرقية","القليوبية","الغربية","المنوفية","البحيرة","كفر الشيخ","دمياط","بورسعيد","الإسماعيلية","السويس","الفيوم","بني سويف","المنيا","أسيوط","سوهاج","قنا","الأقصر","أسوان","البحر الأحمر","الوادي الجديد","مطروح","شمال سيناء","جنوب سيناء"];
const GOVS_EN = ["Cairo","Giza","Alexandria","Dakahlia","Sharqia","Qalyubia","Gharbia","Monufia","Beheira","Kafr El Sheikh","Damietta","Port Said","Ismailia","Suez","Fayoum","Beni Suef","Minya","Asyut","Sohag","Qena","Luxor","Aswan","Red Sea","New Valley","Matrouh","North Sinai","South Sinai"];

const T = {
  ar: { dir: "rtl", ribbon: "شحن لكل محافظات مصر · الدفع عند الاستلام متاح", demo: "نسخة تجريبية — الأسعار تقديرية",
    heroK: "مصر الجديدة · القاهرة", heroT1: "الستريت", heroT2: "بيبدأ هنا", heroLead: "جواكيت وسويت بانتس وأوتفيتس كاملة وسنيكرز رجالي من سالسا. اختار مقاسك واطلب أونلاين في دقيقة — من غير ما تستنى رد الواتساب.",
    shopNow: "اتسوق الدروب", wa: "واتساب المحل", stats: [["150K", "متابع على إنستجرام"], ["1,328", "بوست دروبات"], ["27", "محافظة بنوصلها"]],
    ticker: ["دروب جديد كل أسبوع", "الدفع عند الاستلام", "شحن مجاني فوق 3,000 ج.م", "المحل: ميدان سفير، مصر الجديدة", "اطلب أونلاين في دقيقة"],
    dropT: "الدروب الحالي", dropSub: "صور حقيقية من المحل — اختار القطعة والمقاس وحطها في السلة.",
    search: "دور على قطعة…", add: "ضيف للسلة", size: "المقاس", qty: "الكمية", egp: "ج.م", est: "سعر تقديري (ديمو)",
    cart: "السلة", empty: "السلة فاضية — الدروب مستنيك.", subtotal: "المجموع الفرعي", checkout: "إتمام الطلب", cont: "كمل تسوق",
    remove: "شيل", freeShip: "شحن مجاني", freeHint: (n) => `ضيف ${n.toLocaleString()} ج.م كمان والشحن يبقى مجاني`,
    coT: "إتمام الطلب", coSub: "املأ بياناتك وهنأكد الطلب على طول. الدفع عند الاستلام أو إنستاباي أو فوري أو كارت.",
    contactT: "بيانات التواصل", name: "الاسم بالكامل", email: "الإيميل", phone: "رقم الموبايل (واتساب)",
    addressT: "عنوان التوصيل", gov: "المحافظة", city: "المدينة / المركز", area: "المنطقة / الحي", street: "الشارع ورقم العمارة والشقة",
    notes: "ملاحظة للمندوب (اختياري) — علامة مميزة، دور، إلخ", payT: "طريقة الدفع",
    cod: "الدفع عند الاستلام", codD: "ادفع كاش للمندوب لما الأوردر يوصلك.",
    instapay: "إنستاباي InstaPay", instapayD: "حوّل على رقم المحل وهنأكد الاستلام قبل الشحن.", instaFrom: "رقمك على إنستاباي",
    fawry: "فوري Fawry", fawryD: "هنبعتلك كود فوري تدفع بيه من أي منفذ قريب منك.",
    card: "كارت بنكي (تجريبي)", cardD: "دفع تجريبي — مش هيتخصم أي مبلغ حقيقي.", cardNo: "رقم الكارت", cardExp: "MM/YY", cardCvv: "CVV", cardName: "الاسم على الكارت",
    summary: "ملخص الطلب", showItems: "عرض القطع", hideItems: "إخفاء القطع", shipping: "الشحن", total: "الإجمالي",
    place: "تأكيد الطلب", back: "رجوع للتسوق", placing: "جاري التأكيد…",
    errName: "اكتب الاسم بالكامل", errEmail: "اكتب إيميل صحيح", errPhone: "رقم موبايل مصري صحيح: 01 وبعده 9 أرقام",
    errGov: "اختار المحافظة", errCity: "اكتب المدينة / المركز", errArea: "اكتب المنطقة / الحي", errStreet: "اكتب الشارع ورقم العمارة",
    errInsta: "اكتب رقم إنستاباي صحيح", errCard: "رقم كارت 16 رقم", errExp: "اكتب تاريخ الانتهاء MM/YY", errCvv: "CVV 3 أرقام",
    doneT: "الطلب اتأكد يا وحش", doneSub: "هنكلمك على الواتساب للتأكيد قبل الشحن. خليك قريب من الموبايل.",
    orderNo: "رقم الطلب", payMethod: "الدفع", deliverTo: "التوصيل إلى", again: "كمل تسوق",
    storeT: "المحل", storeA: "6 شارع فارسكور، متفرع من عثمان بن عفان، ميدان سفير، مصر الجديدة، القاهرة",
    perks: [["الدفع عند الاستلام", "كاش أو إنستاباي أو فوري أو كارت — اختار اللي يريحك."], ["شحن لكل مصر", "القاهرة والجيزة 60 ج.م، باقي المحافظات 90، ومجاني فوق 3,000."], ["صور حقيقية", "كل صورة من تصوير المحل نفسه، اللي تشوفه هو اللي يوصلك."]],
    footerDemo: "نسخة تجريبية (Demo) لعرض فكرة المتجر — الأسعار تقديرية وليست أسعار المحل الرسمية، ولا يتم تنفيذ طلبات حقيقية من هذه الصفحة.",
    follow: "تابعنا على إنستجرام", rights: "SALSA — مصر الجديدة، القاهرة" },
  en: { dir: "ltr", ribbon: "Shipping all over Egypt · Cash on delivery available", demo: "Demo concept — estimated prices",
    heroK: "Heliopolis · Cairo", heroT1: "STREET", heroT2: "STARTS HERE", heroLead: "Men's jackets, sweatpants, full outfits and sneakers from SALSA. Pick your size and order online in a minute — no waiting for a WhatsApp reply.",
    shopNow: "Shop the drop", wa: "Store WhatsApp", stats: [["150K", "Instagram followers"], ["1,328", "drop posts"], ["27", "governorates served"]],
    ticker: ["New drop every week", "Cash on delivery", "Free shipping over EGP 3,000", "Store: Safeer Square, Heliopolis", "Order online in a minute"],
    dropT: "The current drop", dropSub: "Real in-store photos — pick the piece and size, add to cart.",
    search: "Search a piece…", add: "Add to cart", size: "Size", qty: "Qty", egp: "EGP", est: "Estimated demo price",
    cart: "Cart", empty: "Your cart is empty — the drop is waiting.", subtotal: "Subtotal", checkout: "Checkout", cont: "Keep shopping",
    remove: "Remove", freeShip: "FREE", freeHint: (n) => `Add EGP ${n.toLocaleString()} more for free shipping`,
    coT: "Checkout", coSub: "Fill in your details and we confirm right away. Cash, InstaPay, Fawry or card.",
    contactT: "Contact details", name: "Full name", email: "Email", phone: "Mobile number (WhatsApp)",
    addressT: "Delivery address", gov: "Governorate", city: "City / district center", area: "Area / neighbourhood", street: "Street, building & apartment",
    notes: "Note for the courier (optional) — landmark, floor, etc.", payT: "Payment method",
    cod: "Cash on delivery", codD: "Pay cash to the courier when your order arrives.",
    instapay: "InstaPay", instapayD: "Transfer to the store number; we confirm before shipping.", instaFrom: "Your InstaPay number",
    fawry: "Fawry", fawryD: "We send you a Fawry code to pay at any nearby outlet.",
    card: "Bank card (demo)", cardD: "Demo payment — no real amount is charged.", cardNo: "Card number", cardExp: "MM/YY", cardCvv: "CVV", cardName: "Name on card",
    summary: "Order summary", showItems: "Show items", hideItems: "Hide items", shipping: "Shipping", total: "Total",
    place: "Place order", back: "Back to shop", placing: "Confirming…",
    errName: "Enter your full name", errEmail: "Enter a valid email", errPhone: "Valid Egyptian mobile: 01 + 9 digits",
    errGov: "Choose a governorate", errCity: "Enter city / center", errArea: "Enter area / neighbourhood", errStreet: "Enter street & building",
    errInsta: "Enter a valid InstaPay number", errCard: "16-digit card number", errExp: "Expiry MM/YY", errCvv: "3-digit CVV",
    doneT: "Order confirmed", doneSub: "We will message you on WhatsApp to confirm before shipping. Keep your phone close.",
    orderNo: "Order number", payMethod: "Payment", deliverTo: "Deliver to", again: "Keep shopping",
    storeT: "The store", storeA: "6 Faraskour St, off Othman Ibn Affan, Safeer Square, Heliopolis, Cairo",
    perks: [["Cash on delivery", "Cash, InstaPay, Fawry or card — your call."], ["Shipping all over Egypt", "Cairo & Giza EGP 60, other governorates EGP 90, free over EGP 3,000."], ["Real photos", "Every photo is shot in store — what you see is what arrives."]],
    footerDemo: "Demo concept store — prices are estimated, not the store's official prices, and no real orders are fulfilled from this page.",
    follow: "Follow on Instagram", rights: "SALSA — Heliopolis, Cairo" },
};

export default function Page() {
  const [lang, setLang] = useState("ar");
  const t = T[lang];
  const [cat, setCat] = useState("all");
  const [q, setQ] = useState("");
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [view, setView] = useState("shop");
  const [quick, setQuick] = useState(null);
  const [qSize, setQSize] = useState("");
  const [qQty, setQQty] = useState(1);
  const [pay, setPay] = useState("cod");
  const [form, setForm] = useState({ name: "", email: "", phone: "", gov: "", city: "", area: "", street: "", notes: "", insta: "", cardNo: "", cardExp: "", cardCvv: "", cardName: "" });
  const [errs, setErrs] = useState({});
  const [order, setOrder] = useState(null);
  const [showItems, setShowItems] = useState(false);
  const [placing, setPlacing] = useState(false);

  useEffect(() => { document.documentElement.lang = lang; document.documentElement.dir = t.dir; }, [lang, t.dir]);
  useEffect(() => { window.scrollTo(0, 0); }, [view]);

  const money = (n) => n.toLocaleString("en-US");
  const items = useMemo(() => PRODUCTS.filter(p => (cat === "all" || p.cat === cat) &&
    (p.name.ar.includes(q) || p.name.en.toLowerCase().includes(q.toLowerCase()))), [cat, q]);
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const govIdx = GOVS.indexOf(form.gov);
  const shipping = subtotal === 0 ? 0 : subtotal >= 3000 ? 0 : (govIdx === 0 || govIdx === 1 ? 60 : 90);
  const total = subtotal + shipping;

  const add = (p, size, qty) => {
    const s = size || p.sizes[1] || p.sizes[0];
    setCart(c => {
      const k = p.id + "-" + s;
      const ex = c.find(i => i.key === k);
      if (ex) return c.map(i => i.key === k ? { ...i, qty: i.qty + qty } : i);
      return [...c, { key: k, id: p.id, img: p.img, name: p.name, price: p.price, size: s, qty }];
    });
    setQuick(null); setCartOpen(true);
  };
  const setQty = (key, d) => setCart(c => c.map(i => i.key === key ? { ...i, qty: Math.max(1, i.qty + d) } : i));
  const drop = (key) => setCart(c => c.filter(i => i.key !== key));
  const F = (k) => (e) => { setForm(f => ({ ...f, [k]: e.target.value })); setErrs(er => ({ ...er, [k]: "" })); };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = t.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email.trim())) e.email = t.errEmail;
    if (!/^01[0125]\d{8}$/.test(form.phone.replace(/[\s-]/g, ""))) e.phone = t.errPhone;
    if (!form.gov) e.gov = t.errGov;
    if (form.city.trim().length < 2) e.city = t.errCity;
    if (form.area.trim().length < 2) e.area = t.errArea;
    if (form.street.trim().length < 4) e.street = t.errStreet;
    if (pay === "instapay" && !/^01[0125]\d{8}$/.test(form.insta.replace(/[\s-]/g, ""))) e.insta = t.errInsta;
    if (pay === "card") {
      if (form.cardNo.replace(/\s/g, "").length !== 16) e.cardNo = t.errCard;
      if (!/^\d{2}\/\d{2}$/.test(form.cardExp.trim())) e.cardExp = t.errExp;
      if (!/^\d{3}$/.test(form.cardCvv.trim())) e.cardCvv = t.errCvv;
      if (form.cardName.trim().length < 3) e.cardName = t.errName;
    }
    setErrs(e);
    return Object.keys(e).length === 0;
  };
  const place = () => {
    if (!validate()) { const el = document.querySelector(".field .err"); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); return; }
    setPlacing(true);
    setTimeout(() => {
      const no = "SAL-" + Math.floor(100000 + Math.random() * 900000);
      setOrder({ no, total, subtotal, shipping, pay, items: cart, gov: form.gov, city: form.city, area: form.area, name: form.name });
      setCart([]); setPlacing(false); setView("done");
    }, 700);
  };
  const payLabel = { cod: t.cod, instapay: t.instapay, fawry: t.fawry, card: t.card };

  const field = (k, label, props = {}) => (
    <label className="field">
      <span>{label}</span>
      <input value={form[k]} onChange={F(k)} {...props} />
      {errs[k] && <em className="err">{errs[k]}</em>}
    </label>
  );

  return (
    <div className="wrap">
      <div className="ribbon"><span>{t.ribbon}</span><b>{t.demo}</b></div>
      <header className="head">
        <button className="logo" onClick={() => setView("shop")}>SALSA<span>.</span></button>
        <nav className="headNav">
          {CATS.slice(1).map(c => <button key={c.id} onClick={() => { setCat(c.id); setView("shop"); }}>{c[lang]}</button>)}
        </nav>
        <div className="headBtns">
          <button className="langBtn" onClick={() => setLang(lang === "ar" ? "en" : "ar")}>{lang === "ar" ? "EN" : "عربي"}</button>
          <button className="cartBtn" onClick={() => setCartOpen(true)}>{t.cart} <b>{count}</b></button>
        </div>
      </header>

      {view === "shop" && <>
        <section className="hero">
          <div className="heroTxt">
            <p className="kicker">{t.heroK}</p>
            <h1>{t.heroT1}<br /><span>{t.heroT2}</span></h1>
            <p className="lead">{t.heroLead}</p>
            <div className="heroCtas">
              <a className="btnRed" href="#drop">{t.shopNow}</a>
              <a className="btnGhost" href={`https://wa.me/${WA}`} target="_blank" rel="noreferrer">{t.wa}</a>
            </div>
            <div className="stats">{t.stats.map(([n, l]) => <div key={l}><b>{n}</b><small>{l}</small></div>)}</div>
          </div>
          <div className="heroImgs">
            <img className="heroMain" src="/img/p08.jpg" alt="SALSA sneakers on foot" />
            <img className="heroSub" src="/img/p01.jpg" alt="SALSA jacket" />
            <span className="sticker">NEW DROP</span>
          </div>
        </section>

        <div className="ticker" aria-hidden="true"><div className="tickerIn">
          {[...t.ticker, ...t.ticker].map((s, i) => <span key={i}>{s} ✦</span>)}
        </div></div>

        <section className="drop" id="drop">
          <div className="dropHead">
            <div><h2>{t.dropT}</h2><p>{t.dropSub}</p></div>
            <input className="search" placeholder={t.search} value={q} onChange={e => setQ(e.target.value)} />
          </div>
          <div className="rail">
            {CATS.map(c => <button key={c.id} className={cat === c.id ? "chip on" : "chip"} onClick={() => setCat(c.id)}>{c[lang]}</button>)}
          </div>
          <div className="grid">
            {items.map((p, i) => (
              <article key={p.id} className={"card" + (i % 5 === 0 ? " big" : "")}>
                <button className="cardImg" onClick={() => { setQuick(p); setQSize(p.sizes[1] || p.sizes[0]); setQQty(1); }}>
                  <img src={p.img} alt={p.name[lang]} loading="lazy" />
                  {p.tag && <span className="tag">{p.tag[lang]}</span>}
                  {p.old && <span className="off">-{Math.round((1 - p.price / p.old) * 100)}%</span>}
                </button>
                <div className="cardBody">
                  <h3>{p.name[lang]}</h3><p>{p.sub[lang]}</p>
                  <div className="priceRow">
                    <b>{money(p.price)} {t.egp}</b>{p.old && <s>{money(p.old)}</s>}
                  </div>
                  <small className="est">{t.est}</small>
                  <button className="addBtn" onClick={() => { setQuick(p); setQSize(p.sizes[1] || p.sizes[0]); setQQty(1); }}>{t.add} +</button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="perks">
          {t.perks.map(([h, d]) => <div key={h} className="perk"><h3>{h}</h3><p>{d}</p></div>)}
        </section>

        <section className="store">
          <img src="/img/p05.jpg" alt="SALSA outfit" />
          <div>
            <h2>{t.storeT}</h2><p>{t.storeA}</p>
            <p className="phones" dir="ltr">01147866947 · {WA2}</p>
            <a className="btnRed" href="https://www.instagram.com/salsa.egy_/" target="_blank" rel="noreferrer">{t.follow} @salsa.egy_</a>
          </div>
        </section>
      </>}

      {view === "checkout" && (
        <main className="co">
          <button className="backBtn" onClick={() => setView("shop")}>← {t.back}</button>
          <h2 className="coTitle">{t.coT}</h2><p className="coSub">{t.coSub}</p>
          <div className="coGrid">
            <div className="coForm">
              <section className="coCard">
                <h3>1 · {t.contactT}</h3>
                <div className="fGrid">
                  {field("name", t.name, { autoComplete: "name" })}
                  {field("phone", t.phone, { inputMode: "tel", dir: "ltr", placeholder: "01xxxxxxxxx", autoComplete: "tel" })}
                  {field("email", t.email, { inputMode: "email", dir: "ltr", placeholder: "you@mail.com", autoComplete: "email" })}
                </div>
              </section>
              <section className="coCard">
                <h3>2 · {t.addressT}</h3>
                <div className="fGrid">
                  <label className="field"><span>{t.gov}</span>
                    <select value={form.gov} onChange={F("gov")}>
                      <option value="">—</option>
                      {GOVS.map((g, i) => <option key={g} value={g}>{lang === "ar" ? g : GOVS_EN[i]}</option>)}
                    </select>
                    {errs.gov && <em className="err">{errs.gov}</em>}
                  </label>
                  {field("city", t.city)}
                  {field("area", t.area)}
                  {field("street", t.street)}
                  {field("notes", t.notes)}
                </div>
              </section>
              <section className="coCard">
                <h3>3 · {t.payT}</h3>
                {[["cod", t.cod, t.codD], ["instapay", t.instapay, t.instapayD], ["fawry", t.fawry, t.fawryD], ["card", t.card, t.cardD]].map(([id, label, d]) => (
                  <div key={id} className={"payOpt" + (pay === id ? " on" : "")}>
                    <button type="button" className="payHead" onClick={() => setPay(id)}>
                      <span className="radio">{pay === id ? "●" : "○"}</span>
                      <span><b>{label}</b><small>{d}</small></span>
                    </button>
                    {pay === id && id === "instapay" && <div className="payBody">
                      <p dir="ltr" className="instaNo">01147866947</p>
                      {field("insta", t.instaFrom, { inputMode: "tel", dir: "ltr", placeholder: "01xxxxxxxxx" })}
                    </div>}
                    {pay === id && id === "card" && <div className="payBody fGrid">
                      {field("cardNo", t.cardNo, { inputMode: "numeric", dir: "ltr", placeholder: "4242 4242 4242 4242", maxLength: 19 })}
                      {field("cardName", t.cardName)}
                      {field("cardExp", t.cardExp, { inputMode: "numeric", dir: "ltr", placeholder: "MM/YY", maxLength: 5 })}
                      {field("cardCvv", t.cardCvv, { inputMode: "numeric", dir: "ltr", placeholder: "123", maxLength: 3 })}
                    </div>}
                  </div>
                ))}
              </section>
              <button className="placeBtn" disabled={placing || cart.length === 0} onClick={place}>
                {placing ? t.placing : `${t.place} · ${money(total)} ${t.egp}`}
              </button>
            </div>

            <aside className="summary">
              <div className="sumHead"><h3>{t.summary}</h3>
                <button className="sumToggle" onClick={() => setShowItems(!showItems)}>{showItems ? t.hideItems : t.showItems} ({count})</button>
              </div>
              <div className={"sumItems" + (showItems ? " open" : "")}>
                {cart.map(i => (
                  <div key={i.key} className="sumItem">
                    <img src={i.img} alt="" />
                    <div><b>{i.name[lang]}</b><small>{t.size}: {i.size} × {i.qty}</small></div>
                    <span>{money(i.price * i.qty)}</span>
                  </div>
                ))}
              </div>
              <div className="sumRows">
                <p><span>{t.subtotal}</span><b>{money(subtotal)} {t.egp}</b></p>
                <p><span>{t.shipping}</span><b>{shipping === 0 ? t.freeShip : money(shipping) + " " + t.egp}</b></p>
                {subtotal > 0 && subtotal < 3000 && <p className="freeHint">{t.freeHint(3000 - subtotal)}</p>}
                <p className="grand"><span>{t.total}</span><b>{money(total)} {t.egp}</b></p>
              </div>
            </aside>
          </div>
        </main>
      )}

      {view === "done" && order && (
        <main className="done">
          <div className="doneCard">
            <span className="doneMark">✓</span>
            <h2>{t.doneT}</h2><p>{t.doneSub}</p>
            <div className="doneRows">
              <p><span>{t.orderNo}</span><b dir="ltr">{order.no}</b></p>
              <p><span>{t.payMethod}</span><b>{payLabel[order.pay]}</b></p>
              <p><span>{t.deliverTo}</span><b>{order.gov} · {order.city} · {order.area}</b></p>
              <p><span>{t.subtotal}</span><b>{money(order.subtotal)} {t.egp}</b></p>
              <p><span>{t.shipping}</span><b>{order.shipping === 0 ? t.freeShip : money(order.shipping) + " " + t.egp}</b></p>
              <p className="grand"><span>{t.total}</span><b>{money(order.total)} {t.egp}</b></p>
            </div>
            <div className="sumItems open">
              {order.items.map(i => (
                <div key={i.key} className="sumItem"><img src={i.img} alt="" />
                  <div><b>{i.name[lang]}</b><small>{t.size}: {i.size} × {i.qty}</small></div>
                  <span>{money(i.price * i.qty)}</span></div>
              ))}
            </div>
            <button className="btnRed wide" onClick={() => setView("shop")}>{t.again}</button>
          </div>
        </main>
      )}

      <footer className="foot">
        <b className="logo light">SALSA<span>.</span></b>
        <p>{t.storeA}</p>
        <p dir="ltr">01147866947 · {WA2} · @salsa.egy_</p>
        <p className="footDemo">{t.footerDemo}</p>
        <small>{t.rights}</small>
      </footer>

      {view === "shop" && count > 0 && !cartOpen && (
        <button className="mobileBar" onClick={() => setCartOpen(true)}>
          {t.cart} ({count}) · {money(subtotal)} {t.egp} — {t.checkout}
        </button>
      )}

      {quick && (
        <div className="overlay" onClick={() => setQuick(null)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <button className="x" onClick={() => setQuick(null)}>✕</button>
            <img src={quick.img} alt={quick.name[lang]} />
            <div className="modalBody">
              <h3>{quick.name[lang]}</h3><p className="sub">{quick.sub[lang]}</p>
              <p>{quick.desc[lang]}</p>
              <div className="priceRow"><b>{money(quick.price)} {t.egp}</b>{quick.old && <s>{money(quick.old)}</s>}<small className="est">{t.est}</small></div>
              <p className="lbl">{t.size}</p>
              <div className="sizes">{quick.sizes.map(s => <button key={s} className={qSize === s ? "size on" : "size"} onClick={() => setQSize(s)}>{s}</button>)}</div>
              <p className="lbl">{t.qty}</p>
              <div className="qtyRow">
                <button onClick={() => setQQty(Math.max(1, qQty - 1))}>−</button><b>{qQty}</b>
                <button onClick={() => setQQty(qQty + 1)}>+</button>
              </div>
              <button className="btnRed wide" onClick={() => add(quick, qSize, qQty)}>{t.add} · {money(quick.price * qQty)} {t.egp}</button>
            </div>
          </div>
        </div>
      )}

      {cartOpen && (
        <div className="overlay" onClick={() => setCartOpen(false)}>
          <aside className="drawer" onClick={e => e.stopPropagation()}>
            <div className="drawerHead"><h3>{t.cart} ({count})</h3><button className="x static" onClick={() => setCartOpen(false)}>✕</button></div>
            {cart.length === 0 ? <p className="empty">{t.empty}</p> : <>
              <div className="drawerItems">
                {cart.map(i => (
                  <div key={i.key} className="sumItem">
                    <img src={i.img} alt="" />
                    <div><b>{i.name[lang]}</b><small>{t.size}: {i.size}</small>
                      <div className="qtyRow small">
                        <button onClick={() => setQty(i.key, -1)}>−</button><b>{i.qty}</b>
                        <button onClick={() => setQty(i.key, 1)}>+</button>
                        <button className="rm" onClick={() => drop(i.key)}>{t.remove}</button>
                      </div>
                    </div>
                    <span>{money(i.price * i.qty)}</span>
                  </div>
                ))}
              </div>
              {subtotal < 3000 && <p className="freeHint">{t.freeHint(3000 - subtotal)}</p>}
              <p className="grand"><span>{t.subtotal}</span><b>{money(subtotal)} {t.egp}</b></p>
              <button className="btnRed wide" onClick={() => { setCartOpen(false); setView("checkout"); }}>{t.checkout}</button>
              <button className="btnGhost dark wide" onClick={() => setCartOpen(false)}>{t.cont}</button>
            </>}
          </aside>
        </div>
      )}
    </div>
  );
}
