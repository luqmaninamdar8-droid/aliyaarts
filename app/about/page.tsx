import type { Metadata } from "next";
import Link from "next/link";
import SectionHead from "@/components/SectionHead";

export const metadata: Metadata = {
  title: "About",
  description: "Meet Aliya, the artist behind Aliya Art — a passionate mehendi artist in Goa creating bespoke henna designs since 2014.",
};

export default function About() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> / About</div>
          <span className="eyebrow center">The artist behind the art</span>
          <h1>Meet <span className="italic">Aliya</span></h1>
          <p>A lover of intricate lines, quiet moments and the magic of henna on skin.</p>
        </div>
      </section>

      <section className="section cream-section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">A little about me</span>
            <h2>It started with a <span className="italic">mehendi cone</span> and a lot of curiosity.</h2>
            <p className="lead">
              I&apos;m Aliya — a self-taught mehendi artist based in Goa. What began as doodling
              patterns on paper during college slowly became a lifelong love affair with henna.
            </p>
            <p>
              In 2014, I picked up a cone professionally for the first time. Since then, I&apos;ve had
              the joy of being part of hundreds of celebrations — from intimate beachside ceremonies
              in Anjuna to grand destination weddings in the hills.
            </p>
            <p>
              My style is a blend of traditional Indian motifs and free-flowing, contemporary lines.
              I believe mehendi isn&apos;t just decoration; it&apos;s a little ritual of calm, laughter
              and connection before the big day.
            </p>
            <Link href="/contact" className="btn btn-small" style={{ marginTop: 26 }}>Work With Me</Link>
          </div>
          <div className="art-frame photo reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/images/mehendi-07.jpg" alt="Mehendi artwork by Aliya" />
            <div className="badge">12 years<br />of beautiful hands</div>
          </div>
        </div>
      </section>

      <section className="section-tight cream-2-section">
        <div className="container">
          <div className="stats reveal">
            <div><strong>2014</strong><span>Started my journey</span></div>
            <div><strong>850+</strong><span>Hands adorned</span></div>
            <div><strong>120+</strong><span>Weddings &amp; events</span></div>
            <div><strong>8</strong><span>States travelled</span></div>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="mandala-bg b" />
        <div className="container">
          <SectionHead eyebrow="My journey" title={<>Every step, <span className="italic">a new pattern</span></>} />
          <div className="grid grid-2" style={{ gap: 70, alignItems: "center" }}>
            <div className="timeline reveal">
              <div className="timeline-item"><h3>2014 · The first cone</h3><p>Started practicing every evening after college, filling notebooks with mandalas and paisleys.</p></div>
              <div className="timeline-item"><h3>2017 · Going professional</h3><p>Booked my first bridal mehendi in Panaji — and never looked back.</p></div>
              <div className="timeline-item"><h3>2020 · Aliya Art is born</h3><p>Launched my studio, bringing a personal, curated experience to every celebration.</p></div>
              <div className="timeline-item"><h3>Today · Across India &amp; beyond</h3><p>Travelling for destination weddings while keeping the same love for tiny, perfect details.</p></div>
            </div>
            <div className="art-frame photo reveal">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/mehendi-12.jpg" alt="Detailed mehendi pattern" />
              <div className="badge">Still learning,<br />still in love</div>
            </div>
          </div>
        </div>
      </section>

      <section className="section cream-section">
        <div className="container">
          <SectionHead eyebrow="What I believe in" title={<>Three things I never <span className="italic">compromise on</span></>} />
          <div className="grid grid-3">
            <article className="card reveal"><div className="card-icon small" /><h3>Safety first</h3><p>Only 100% natural, fresh henna — no chemicals, no shortcuts. Gentle on skin, rich in colour.</p></article>
            <article className="card reveal"><div className="card-icon small" /><h3>Personal attention</h3><p>Every design is discussed, doodled and refined with you before a single cone touches your skin.</p></article>
            <article className="card reveal"><div className="card-icon small" /><h3>Patience &amp; precision</h3><p>Great mehendi takes time. I never rush a line, especially the ones that make you smile.</p></article>
          </div>
        </div>
      </section>

      <section className="section-tight cream-2-section" style={{ textAlign: "center" }}>
        <div className="container reveal">
          <div className="quote-mark" style={{ fontFamily: "var(--serif)", fontSize: "5rem", color: "var(--gold)", lineHeight: .6 }}>“</div>
          <h2 style={{ fontStyle: "italic", maxWidth: 800, margin: "20px auto 16px" }}>
            Henna is a conversation between the artist and the person wearing it — I&apos;m just lucky to be part of it.
          </h2>
          <span className="who" style={{ fontSize: ".7rem", letterSpacing: ".2em", textTransform: "uppercase", color: "var(--gold)" }}>— Aliya</span>
        </div>
      </section>

      <section className="section cta-band dark-section">
        <div className="mandala-bg a" />
        <div className="container reveal">
          <span className="eyebrow center">Let&apos;s create together</span>
          <h2>I&apos;d love to be part of <span className="italic">your celebration.</span></h2>
          <p className="lead">Tell me about your event and the designs you&apos;re dreaming of.</p>
          <Link href="/contact" className="btn btn-solid">Say Hello</Link>
        </div>
      </section>
    </main>
  );
}
