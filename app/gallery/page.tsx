import type { Metadata } from "next";
import Link from "next/link";
import PhotoGallery from "@/components/PhotoGallery";
import { galleryItems } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Design Gallery",
  description: "Browse beautiful mehendi designs by Aliya Art — bridal mandalas, florals, paisleys and portrait henna from Goa.",
};

export default function GalleryPage() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> / Gallery</div>
          <span className="eyebrow center">A little inspiration</span>
          <h1>The <span className="italic">design</span> diary</h1>
          <p>From delicate florals to elaborate bridal canvases — explore the patterns I love to draw.</p>
        </div>
      </section>

      <section className="section cream-section">
        <div className="container">
          <PhotoGallery items={galleryItems} showFilters />
          <div style={{ textAlign: "center", marginTop: 50 }}>
            <Link href="/contact" className="btn">Request a Custom Design</Link>
          </div>
        </div>
      </section>

      <section className="section-tight cream-2-section">
        <div className="container">
          <div className="feature-row reveal">
            <div><i /><strong>Bridal</strong><span>Full hand &amp; forearm</span></div>
            <div><i /><strong>Floral</strong><span>Soft &amp; romantic</span></div>
            <div><i /><strong>Traditional</strong><span>Classic Indian motifs</span></div>
            <div><i /><strong>Modern</strong><span>Minimal &amp; chic</span></div>
          </div>
        </div>
      </section>

      <section className="section cta-band dark-section">
        <div className="mandala-bg a" />
        <div className="container reveal">
          <span className="eyebrow center">Your design, next</span>
          <h2>See something you <span className="italic">love?</span></h2>
          <p className="lead">Let&apos;s create a design that&apos;s entirely yours — inspired by you and your celebration.</p>
          <Link href="/contact" className="btn btn-solid">Start Your Design</Link>
        </div>
      </section>
    </main>
  );
}
