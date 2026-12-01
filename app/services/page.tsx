import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import Faq, { type FaqItem } from "@/components/Faq";

export const metadata: Metadata = {
  title: "Services & Packages",
  description: "Explore bridal mehendi, guest services and custom henna packages by Aliya Art in Goa.",
};

const faqs: FaqItem[] = [
  { q: "How long does bridal mehendi take?", a: "Anywhere from 3 to 6 hours depending on the intricacy and coverage. We'll plan breaks and timings together so you stay comfortable." },
  { q: "Do you travel outside Goa?", a: "Absolutely! I travel across India and abroad for destination weddings. Travel and accommodation are shared in advance with a clear quote." },
  { q: "Is your henna safe for sensitive skin?", a: "Yes. I use only fresh, 100% natural henna with no chemicals or PPD. I still recommend a small patch test if you have very sensitive skin." },
  { q: "How far in advance should I book?", a: "For bridal dates, 2–4 months is ideal, especially during wedding season. Last-minute requests are welcome if my calendar allows." },
  { q: "What is the advance payment?", a: "A 30% advance confirms your date. The remaining amount is payable on the day of the event." },
  { q: "Can you match my outfit or theme?", a: "Of course! Send me pictures of your outfit, jewellery or decor and I'll weave matching colours and motifs into your design." },
];

const packages = [
  {
    tag: "For the guests", price: "₹1,500", title: "Party & Guest", featured: false,
    items: ["Quick, elegant designs", "Choice from a design menu", "Approx. 10–15 min per hand", "Ideal for sangeet & mehendi parties", "Natural henna included"],
  },
  {
    tag: "Most loved", price: "₹8,000", title: "Bridal Mehendi", featured: true,
    items: ["Full hand & forearm coverage", "Personalized motifs & initials", "Design consultation & sketching", "Couple portrait available", "Colour-setting & aftercare guidance"],
  },
  {
    tag: "Something unique", price: "₹3,500", title: "Custom & Portrait", featured: false,
    items: ["Fully bespoke concept", "Portraits, pet & memory motifs", "Floral & contemporary styles", "Gift packages available", "Take-home design print"],
  },
];

export default function Services() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> / Services</div>
          <span className="eyebrow center">Services &amp; packages</span>
          <h1>Every occasion, <span className="italic">beautifully drawn.</span></h1>
          <p>Thoughtfully designed mehendi experiences for brides, guests and everything in between.</p>
        </div>
      </section>

      <section className="section cream-section">
        <div className="container">
          <SectionHead eyebrow="Choose your package" title={<>Designs for <span className="italic">every moment</span></>}>
            Prices are starting points — every package is tailored to your event, location and style.
          </SectionHead>
          <div className="grid grid-3">
            {packages.map((pkg) => (
              <article className={`card price-card reveal${pkg.featured ? " featured" : ""}`} key={pkg.title}>
                <div className="card-icon small" style={{ marginInline: "auto" }} />
                <span className="tag">{pkg.tag}</span>
                <div className="price">{pkg.price}<small> onwards</small></div>
                <h3>{pkg.title}</h3>
                <ul>{pkg.items.map((item) => <li key={item}>{item}</li>)}</ul>
                <Link href="/contact" className={`btn btn-small btn-full${pkg.featured ? " btn-solid" : ""}`}>
                  {pkg.featured ? "Book Bridal" : pkg.tag === "For the guests" ? "Enquire Now" : "Request Custom"}
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section cream-2-section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Add a little extra</span>
            <h2>Lovely little <span className="italic">extras</span></h2>
            <p className="lead">Make your mehendi ceremony even more memorable with these thoughtful additions.</p>
          </div>
          <div className="grid grid-2 reveal">
            <div className="card"><h3>👣 Foot Mehendi</h3><p>Beautiful mandalas and floral trails for the bride&apos;s feet.</p></div>
            <div className="card"><h3>💑 Couple Portrait</h3><p>A tiny hand-drawn portrait woven into your design.</p></div>
            <div className="card"><h3>🎁 Mehendi Favour Kits</h3><p>Take-home henna cones with personalised tags for guests.</p></div>
            <div className="card"><h3>📸 Design Keepsake</h3><p>A printed record of your design to treasure forever.</p></div>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="mandala-bg a" />
        <div className="container">
          <SectionHead eyebrow="How it works" title={<>From hello to <span className="italic">henna</span></>} />
          <div className="grid grid-4">
            <article className="card reveal"><div className="card-num">01</div><h3>Tell me your story</h3><p>Share your date, venue and the vibe you&apos;re going for.</p></article>
            <article className="card reveal"><div className="card-num">02</div><h3>Design &amp; doodle</h3><p>We chat about motifs, outfit details and your favourite elements.</p></article>
            <article className="card reveal"><div className="card-num">03</div><h3>The big day</h3><p>I arrive on time with fresh, natural henna and a calm, friendly presence.</p></article>
            <article className="card reveal"><div className="card-num">04</div><h3>Glow &amp; keep</h3><p>Aftercare tips so your colour develops deep and lasts long.</p></article>
          </div>
        </div>
      </section>

      <section className="section-tight cream-2-section">
        <div className="container">
          <SectionHead eyebrow="A peek at the process" title={<>Hands at <span className="italic">work</span></>} />
          <div className="grid grid-3">
            <div className="art-frame photo reveal" style={{ aspectRatio: 1 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/mehendi-13.jpg" alt="Mehendi design in progress" loading="lazy" />
            </div>
            <div className="art-frame photo reveal" style={{ aspectRatio: 1 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/mehendi-15.jpg" alt="Finished bridal mehendi" loading="lazy" />
            </div>
            <div className="art-frame photo reveal" style={{ aspectRatio: 1 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/mehendi-17.jpg" alt="Detailed henna pattern" loading="lazy" />
            </div>
          </div>
        </div>
      </section>

      <section className="section cream-section">
        <div className="container">
          <SectionHead eyebrow="Good to know" title={<>Frequently <span className="italic">asked questions</span></>} />
          <Faq items={faqs} />
        </div>
      </section>

      <section className="section cta-band dark-section">
        <div className="mandala-bg b" />
        <div className="container reveal">
          <span className="eyebrow center">Ready when you are</span>
          <h2>Let&apos;s plan your <span className="italic">mehendi moment.</span></h2>
          <p className="lead">Share your date and I&apos;ll get back to you with availability and a custom quote.</p>
          <Link href="/contact" className="btn btn-solid">Get a Quote</Link>
        </div>
      </section>
    </main>
  );
}
