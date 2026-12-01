import Link from "next/link";
import SectionHead from "@/components/SectionHead";
import PhotoGallery from "@/components/PhotoGallery";
import { featuredItems } from "@/lib/gallery";

export default function Home() {
  return (
    <main>
      {/* HERO */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Mehendi Artist · Goa</span>
            <h1>
              <span className="line">Stories written</span>
              <span className="line accent">in henna.</span>
            </h1>
            <p className="lead">
              Hello, I&apos;m Aliya. I turn your most cherished moments into intricate, hand-drawn
              mehendi — blending timeless tradition with the easy, sunlit spirit of Goa.
            </p>
            <div className="hero-actions">
              <Link href="/contact" className="btn btn-solid">Book Your Mehendi</Link>
              <Link href="/gallery" className="btn btn-light">Explore Designs</Link>
            </div>
            <div className="hero-meta">
              <div><strong>12+</strong><span>Years of craft</span></div>
              <div><strong>850+</strong><span>Happy hands</span></div>
              <div><strong>Goa</strong><span> &amp; beyond</span></div>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-frame float">
              <div className="inside-art">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/assets/images/mehendi-01.jpg" alt="Intricate mehendi design by Aliya Art" />
              </div>
            </div>
            <div className="hero-orbit" />
            <div className="hero-stamp"><span>Drawn with<br />love &amp; patience</span></div>
          </div>
        </div>
        <div className="scroll-cue">Scroll <i /></div>
      </section>

      {/* INTRO */}
      <section className="section cream-section">
        <div className="mandala-bg a" />
        <div className="container split">
          <div className="art-frame photo reveal">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/images/mehendi-04.jpg" alt="Close-up of a hand-drawn henna pattern" />
            <div className="badge">Every curve<br />tells a story</div>
          </div>
          <div className="reveal">
            <span className="eyebrow">The art of Aliya</span>
            <h2>Where tradition meets <span className="italic">your</span> story.</h2>
            <p className="lead">
              No two hands are alike, and no two designs should be. Every pattern I create is imagined
              for the person wearing it — inspired by your outfit, your vibe, and the celebration
              you&apos;re dreaming of.
            </p>
            <p>
              From delicate minimal trails to grand bridal canvases filled with florals, peacocks and
              paisleys, each stroke is applied by hand with natural, skin-safe henna. The result? Art
              that feels as beautiful as the moment it marks.
            </p>
            <div className="grid grid-2" style={{ marginTop: 32 }}>
              <div>
                <h3 style={{ fontSize: "2rem", color: "var(--gold)" }}>100%</h3>
                <p style={{ fontSize: ".82rem", opacity: .7, margin: 0 }}>Natural &amp; skin-friendly henna</p>
              </div>
              <div>
                <h3 style={{ fontSize: "2rem", color: "var(--gold)" }}>1:1</h3>
                <p style={{ fontSize: ".82rem", opacity: .7, margin: 0 }}>Personal design consultation</p>
              </div>
            </div>
            <Link href="/about" className="btn btn-small" style={{ marginTop: 34 }}>More About Me</Link>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="section cream-2-section">
        <div className="container">
          <SectionHead eyebrow="What I offer" title={<>Made for every kind of <span className="italic">celebration</span></>}>
            Whatever the occasion, there&apos;s a design that feels just right.
          </SectionHead>
          <div className="grid grid-3">
            <article className="card reveal">
              <div className="card-icon" />
              <div className="card-num">01</div>
              <h3>Bridal Mehendi</h3>
              <p>
                Elaborate, full-hand and forearm compositions with personalized motifs, portraits and
                hiding games — crafted to be the highlight of your big day.
              </p>
            </article>
            <article className="card reveal">
              <div className="card-icon" />
              <div className="card-num">02</div>
              <h3>Guest &amp; Party</h3>
              <p>
                Quick, elegant designs for mehendi parties, sangeets and destination weddings.
                Beautiful henna for every guest, without the long wait.
              </p>
            </article>
            <article className="card reveal">
              <div className="card-icon" />
              <div className="card-num">03</div>
              <h3>Portrait &amp; Custom</h3>
              <p>
                Have something specific in mind? From couple portraits to initials and favourite
                florals, your idea becomes a one-of-a-kind henna story.
              </p>
            </article>
          </div>
          <div style={{ textAlign: "center", marginTop: 46 }}><Link href="/services" className="btn">View All Services</Link></div>
        </div>
      </section>

      {/* GALLERY PREVIEW */}
      <section className="section dark-section">
        <div className="mandala-bg b" />
        <div className="container">
          <SectionHead eyebrow="Recent work" title={<>Ink, patterns &amp; <span className="italic">a little magic</span></>}>
            A glimpse of the designs that have travelled across Goa and beyond.
          </SectionHead>
          <PhotoGallery items={featuredItems} showFilters={false} />
          <div style={{ textAlign: "center", marginTop: 48 }}><Link href="/gallery" className="btn btn-light">See the Full Gallery</Link></div>
        </div>
      </section>

      {/* VIDEO REEL */}
      <section className="section cream-2-section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">A little movement</span>
            <h2>Watch the art <span className="italic">come alive.</span></h2>
            <p className="lead">
              The quiet focus, the steady hand, and that moment when the design finally comes
              together — here&apos;s a peek into my process.
            </p>
            <p>
              Every piece begins with a blank canvas and ends with something completely yours. Let me
              bring that same care to your celebration.
            </p>
            <Link href="/contact" className="btn btn-small" style={{ marginTop: 24 }}>Book Your Date</Link>
          </div>
          <div className="reel-frame reveal">
            <video
              src="/assets/video/aliya-art-reel.mp4"
              autoPlay
              muted
              loop
              playsInline
              controls
              aria-label="Aliya Art mehendi reel"
            />
          </div>
        </div>
      </section>

      {/* FEATURE ROW */}
      <section className="section-tight cream-section">
        <div className="container">
          <div className="feature-row reveal">
            <div><i /><strong>Natural Henna</strong><span>Safe on all skin</span></div>
            <div><i /><strong>Custom Designs</strong><span>Made just for you</span></div>
            <div><i /><strong>Pan-India Travel</strong><span>Destination friendly</span></div>
            <div><i /><strong>On-Time, Always</strong><span>Punct &amp; professional</span></div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="section cream-2-section">
        <div className="container">
          <SectionHead eyebrow="Kind words" title={<>Loved by <span className="italic">brides &amp; friends</span></>} />
          <div className="grid grid-3">
            <article className="card quote-card reveal">
              <div className="quote-mark">“</div>
              <blockquote>
                Aliya made my mehendi feel so personal — she wove little details from our story into
                it. It was stunning, and it lasted beautifully.
              </blockquote>
              <div className="who">— Ananya, Bride · Candolim</div>
            </article>
            <article className="card quote-card reveal">
              <div className="quote-mark">“</div>
              <blockquote>
                So calm, so talented and so quick with a crowd of 40 guests. Everyone wanted her back
                for their own parties!
              </blockquote>
              <div className="who">— Rhea &amp; Vikram · Panaji</div>
            </article>
            <article className="card quote-card reveal">
              <div className="quote-mark">“</div>
              <blockquote>
                The finest lines I&apos;ve ever seen. My mother and I still talk about how gorgeous our
                matching designs turned out.
              </blockquote>
              <div className="who">— Fatima · Margao</div>
            </article>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-band dark-section">
        <div className="mandala-bg a" />
        <div className="container reveal">
          <div className="divider"><span /></div>
          <span className="eyebrow center">Let&apos;s make something beautiful</span>
          <h2>Your story is waiting <span className="italic">to be drawn.</span></h2>
          <p className="lead">Dates fill fast, especially during wedding season. Secure your spot with Aliya Art today.</p>
          <Link href="/contact" className="btn btn-solid">Check Availability</Link>
        </div>
      </section>
    </main>
  );
}
