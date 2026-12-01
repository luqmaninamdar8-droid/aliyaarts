import Link from "next/link";
import { contact } from "@/lib/contact";

const explore = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Aliya" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

const services = [
  { href: "/services", label: "Bridal Mehendi" },
  { href: "/services", label: "Guest Services" },
  { href: "/services", label: "Portrait Designs" },
  { href: "/services", label: "Party Packages" },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" className="brand" style={{ marginBottom: 18 }}>
              <div className="brand-mark" />
              <div className="brand-text">
                <span className="brand-name">Aliya Art</span>
                <span className="brand-sub">Mehendi · Goa</span>
              </div>
            </Link>
            <p>Hand-drawn henna artistry for brides and celebrations across the beautiful coast of Goa.</p>
            <div className="socials">
              <a href="https://instagram.com" target="_blank" rel="noopener" aria-label="Instagram">IG</a>
              <a href="https://facebook.com" target="_blank" rel="noopener" aria-label="Facebook">FB</a>
              <a href="https://pinterest.com" target="_blank" rel="noopener" aria-label="Pinterest">PN</a>
              <a href={contact.emailHref} aria-label="Email">@</a>
            </div>
          </div>

          <div>
            <h4>Explore</h4>
            <ul>{explore.map((item) => <li key={item.label}><Link href={item.href}>{item.label}</Link></li>)}</ul>
          </div>

          <div>
            <h4>Services</h4>
            <ul>{services.map((item) => <li key={item.label}><Link href={item.href}>{item.label}</Link></li>)}</ul>
          </div>

          <div>
            <h4>Find Me</h4>
            <p>{contact.address}<br />Available for destination events across India &amp; abroad.</p>
            <p>
              <a href={contact.emailHref}>{contact.email}</a><br />
              <a href={contact.phoneHref}>{contact.phoneDisplay}</a>
            </p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Aliya Art. All rights reserved.</span>
          <span>Crafted with henna &amp; heart in Goa ✦</span>
        </div>
      </div>
    </footer>
  );
}
