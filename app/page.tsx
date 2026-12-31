"use client";

import { useEffect, useMemo, useState } from "react";

const products = [
  { id: 1, name: "Horizon", category: "Rahbar stollari", price: 3895000, old: 4997000, tag: "Bestseller", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85", detail: "Minimalistik dizayn, keng ish yuzasi va kundalik foydalanish uchun mustahkam konstruksiya." },
  { id: 2, name: "Connect", category: "Ish stollari", price: 4197000, old: 4997000, tag: "−16%", image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1000&q=85", detail: "Zamonaviy ofislar uchun ergonomik va ixcham ish stoli." },
  { id: 3, name: "Monarch", category: "Rahbar stollari", price: 5999000, old: 6898000, tag: "Premium", image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85", detail: "Rahbar kabineti uchun premium ko‘rinish va sifatli materiallar." },
  { id: 4, name: "Cluster 4", category: "Bench-sistemalar", price: 7480000, old: 11223000, tag: "−33%", image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85", detail: "Jamoaviy ishlash uchun to‘rt kishilik zamonaviy workstation." },
  { id: 5, name: "Loft Shelf", category: "Stellajlar", price: 1890000, old: 2290000, tag: "Yangi", image: "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=1000&q=85", detail: "Ochiq saqlash tizimi va loft uslubidagi metall karkas." },
  { id: 6, name: "Lounge", category: "Yumshoq mebel", price: 3290000, old: 3790000, tag: "−13%", image: "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&w=1000&q=85", detail: "Kutish zonalari va uchrashuv xonalari uchun qulay yumshoq mebel." },
];
const categories = ["Barchasi", "Rahbar stollari", "Ish stollari", "Bench-sistemalar", "Stellajlar", "Yumshoq mebel"];
const money = (n: number) => new Intl.NumberFormat("uz-UZ").format(n) + " so‘m";

export default function Home() {
  const [category, setCategory] = useState("Barchasi");
  const [query, setQuery] = useState("");
  const [cart, setCart] = useState<number[]>([]);
  const [selected, setSelected] = useState<(typeof products)[number] | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);
  useEffect(() => {
    const items = document.querySelectorAll(".scroll-reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(item => item.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -45px 0px" });
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);
  const visible = useMemo(() => products.filter(p => (category === "Barchasi" || p.category === category) && p.name.toLowerCase().includes(query.toLowerCase())), [category, query]);
  const addToCart = (id: number) => setCart(old => [...old, id]);
  return (
    <main>
      <div className="topline"><span>Toshkent bo‘ylab bepul yetkazib berish</span><span>24 oygacha 0% muddatli to‘lov</span><a href="tel:+998947772272">+998 (94) 777-22-72</a></div>
      <header className="header">
        <a className="logo" href="#home"><span className="logo-mark">T</span><span>TRIADA FURNITURE<small>FURNITURE & INTERIOR</small></span></a>
        <button className="mobile-menu" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menyuni ochish">☰</button>
        <nav className={menuOpen ? "nav open" : "nav"}>
          <a href="#catalog" onClick={() => setMenuOpen(false)}>Katalog</a><a href="#projects" onClick={() => setMenuOpen(false)}>Loyihalar</a><a href="#about" onClick={() => setMenuOpen(false)}>Biz haqimizda</a><a href="#reviews" onClick={() => setMenuOpen(false)}>Sharhlar</a><a href="#contacts" onClick={() => setMenuOpen(false)}>Kontaktlar</a>
        </nav>
        <div className="header-actions"><a className="phone" href="tel:+998947772272">+998 94 777 22 72</a><button className="cart-button" onClick={() => document.getElementById("cart-panel")?.scrollIntoView({behavior:"smooth"})}>Savat <span>{cart.length}</span></button></div>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content reveal"><div className="eyebrow light">OFIS VA UY UCHUN MEBEL</div><h1>Makoningizga<br/><em>xarakter</em> bering.</h1><p>Zamonaviy ofis mebellari. Puxta dizayn, qulaylik va sifat — bitta makonda.</p><div className="hero-buttons"><a className="btn btn-light" href="#catalog">Katalogni ko‘rish <span>↗</span></a><a className="hero-link" href="#projects">Loyihalarimiz <span>→</span></a></div></div>
        <div className="hero-bottom"><span>01 / 03</span><span className="hero-line"/><span>DESIGN THAT WORKS</span></div>
        <div className="hero-note"><b>01</b><span>Funksional dizayn<br/>har bir detalda</span></div>
      </section>

      <section className="benefits scroll-reveal"><div><b>01</b><span><strong>Bepul yetkazib berish</strong><small>Toshkent shahri bo‘ylab</small></span></div><div><b>02</b><span><strong>0% muddatli to‘lov</strong><small>24 oygacha qulay to‘lov</small></span></div><div><b>03</b><span><strong>Buyurtma asosida</strong><small>Sizning makoningizga mos</small></span></div><div><b>04</b><span><strong>Kafolat va servis</strong><small>Sotuvdan keyingi yordam</small></span></div></section>

      <section className="catalog section scroll-reveal" id="catalog">
        <div className="section-head"><div><div className="eyebrow">TANLANGAN MAHSULOTLAR</div><h2>Har bir makon uchun<br/><em>to‘g‘ri yechim.</em></h2></div><p>Ofis mebellarining zamonaviy kolleksiyasi bilan tanishing. Sifat va qulaylik uyg‘unligi.</p></div>
        <div className="catalog-tools"><div className="filters">{categories.map(c=><button key={c} className={category===c?"filter active":"filter"} onClick={()=>setCategory(c)}>{c}</button>)}</div><input className="search" placeholder="Mahsulot qidirish..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
        <div className="product-grid">{visible.map((p,i)=><article className="product-card scroll-reveal" key={p.id} style={{animationDelay:(i*70)+"ms"}}><button className="product-image" onClick={()=>setSelected(p)}><img src={p.image} alt={p.name}/><span className="product-tag">{p.tag}</span><span className="quick-view">Ko‘rish ↗</span></button><div className="product-meta"><span>{p.category}</span><span>№ 0{p.id}</span></div><div className="product-title"><h3>{p.name}</h3><button onClick={()=>setSelected(p)} aria-label={p.name+" haqida"}>↗</button></div><div className="prices"><strong>{money(p.price)}</strong><del>{money(p.old)}</del></div><button className="add-button" onClick={()=>addToCart(p.id)}>Savatga qo‘shish <span>＋</span></button></article>)}</div>
        {visible.length===0 && <div className="no-results">Bu so‘rov bo‘yicha mahsulot topilmadi.</div>}
        <div className="center"><a className="btn btn-outline" href="#contacts">Barcha mahsulotlar haqida so‘rash ↗</a></div>
      </section>

      <section className="statement scroll-reveal" id="about"><div className="statement-image"><img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1400&q=85" alt="Zamonaviy ofis interyeri"/></div><div className="statement-copy"><div className="eyebrow light">TRIADA FURNITURE HAQIDA</div><h2>Biz shunchaki<br/>mebel emas,<br/><em>muhit yaratamiz.</em></h2><p>Har bir loyiha — mijozning ish uslubi, jamoasi va maqsadlariga mos alohida yechim. Biz g‘oyadan tayyor makongacha birga ishlaymiz.</p><a className="text-link light-link" href="#projects">Bizning yondashuvimiz <span>↗</span></a><div className="statement-stats"><div><strong>150+</strong><small>jihozlangan makon</small></div><div><strong>10+</strong><small>yillik tajriba</small></div><div><strong>100%</strong><small>individual yondashuv</small></div></div></div></section>

      <section className="projects section scroll-reveal" id="projects"><div className="section-head"><div><div className="eyebrow">BIZNING ISHLAR</div><h2>G‘oyadan — <em>natijagacha.</em></h2></div><p>Biz amalga oshirgan loyihalar. Har bir makon ortida alohida hikoya va puxta reja bor.</p></div><div className="project-grid"><article className="project large"><img src="https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1300&q=85" alt="Zamonaviy kompaniya ofisi"/><div className="project-overlay"><span>01 / KORPORATIV OFIS</span><h3>ALGO GROUP</h3><p>680 m² · 150 ish o‘rni</p></div></article><article className="project"><img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=85" alt="Ofis uchrashuv zonasi"/><div className="project-overlay"><span>02 / ISH MAKONI</span><h3>Vazzaro</h3><p>160 m² · Maxsus loyiha</p></div></article><article className="project"><img src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85" alt="Ochiq reja ofis"/><div className="project-overlay"><span>03 / BIZNES MARKAZ</span><h3>MEDIHUB</h3><p>254 m² · Kompleks jihozlash</p></div></article></div></section>

      <section className="process scroll-reveal"><div className="eyebrow light">QANDAY ISHLAYMIZ</div><h2>Oddiy jarayon.<br/><em>Katta natija.</em></h2><div className="process-grid"><div><b>01</b><h3>Maslahat</h3><p>Talablaringiz va makon imkoniyatlarini o‘rganamiz.</p></div><div><b>02</b><h3>Loyiha</h3><p>O‘lchov, dizayn va mos mebel yechimini tayyorlaymiz.</p></div><div><b>03</b><h3>Ishlab chiqarish</h3><p>Kelishilgan material va standartlarda tayyorlaymiz.</p></div><div><b>04</b><h3>Yetkazish</h3><p>Mebelni olib boramiz va joylashtirishga yordam beramiz.</p></div></div></section>

      <section className="reviews section scroll-reveal" id="reviews"><div className="section-head"><div><div className="eyebrow">MIJOZLAR FIKRI</div><h2>Ishonch — eng katta<br/><em>natijamiz.</em></h2></div><div className="review-score"><strong>4.9<span>/5</span></strong><small>Mijozlar bahosi</small></div></div><div className="review-grid"><blockquote><div className="stars">★★★★★</div><p>“Ofisimiz uchun mebel tanlashda boshidan oxirigacha yordam berishdi. Natija juda chiroyli va qulay bo‘ldi.”</p><footer><b>Biznes mijoz</b><span>Toshkent</span></footer></blockquote><blockquote><div className="stars">★★★★★</div><p>“Sifat, xizmat va yetkazib berish bo‘yicha kutganimizdan ham yaxshi. Jamoaga rahmat.”</p><footer><b>Korporativ mijoz</b><span>Toshkent</span></footer></blockquote><blockquote><div className="stars">★★★★★</div><p>“Buyurtma asosida tayyorlangan mebellar makonimizga juda mos tushdi. Yana hamkorlik qilamiz.”</p><footer><b>Doimiy mijoz</b><span>O‘zbekiston</span></footer></blockquote></div></section>

      <section className="cta scroll-reveal" id="contacts"><div><div className="eyebrow light">LOYIHANGIZNI BOSHLAYMIZMI?</div><h2>Makonni birga<br/><em>yaratamiz.</em></h2><p>Mutaxassislarimiz siz bilan bog‘lanib, loyihangiz uchun yechim taklif qiladi.</p></div><form className="contact-form" onSubmit={e=>{e.preventDefault();setSent(true)}}><label>Ismingiz<input required placeholder="Ismingizni kiriting"/></label><label>Telefon raqamingiz<input required type="tel" placeholder="+998 __ ___ __ __"/></label><button className="btn btn-light" type="submit">{sent?"So‘rov qabul qilindi ✓":"Qayta qo‘ng‘iroq qilish ↗"}</button><small>Ma’lumotlaringiz faqat bog‘lanish uchun ishlatiladi.</small></form></section>

      <section className="cart-strip scroll-reveal" id="cart-panel"><div><span className="eyebrow">SIZNING TANLOVINGIZ</span><h2>Savat <em>({cart.length})</em></h2></div><div className="cart-items">{cart.length?cart.map((id,i)=><span key={i}>{products.find(p=>p.id===id)?.name} <button onClick={()=>setCart(old=>old.filter((_,j)=>j!==i))}>×</button></span>):<p>Hozircha savat bo‘sh. Katalogdan mahsulot tanlang.</p>}</div><a href="tel:+998947772272" className="btn btn-dark">Buyurtmani muhokama qilish ↗</a></section>

      <footer className="footer"><div className="footer-top"><a className="logo footer-logo" href="#home"><span className="logo-mark">T</span><span>TRIADA FURNITURE<small>FURNITURE & INTERIOR</small></span></a><p>Yaxshi makon — yaxshi ishlarning boshlanishi.</p><a href="https://t.me/" target="_blank" rel="noreferrer">Telegram ↗</a></div><div className="footer-bottom"><span>© 2026 TRIADA FURNITURE. Barcha huquqlar himoyalangan.</span><span>Toshkent, Yangi Olmazor ko‘chasi, 16V</span><a href="tel:+998947772272">+998 (94) 777-22-72</a></div></footer>

      {selected && <div className="modal-backdrop" onClick={()=>setSelected(null)}><div className="product-modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setSelected(null)}>×</button><img src={selected.image} alt={selected.name}/><div><span className="eyebrow">{selected.category}</span><h2>{selected.name}</h2><p>{selected.detail}</p><strong>{money(selected.price)}</strong><button className="btn btn-dark" onClick={()=>{addToCart(selected.id);setSelected(null)}}>Savatga qo‘shish ＋</button></div></div></div>}
    </main>
  );
}
