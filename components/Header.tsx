"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header className={`site-header${scrolled ? " scrolled" : ""}`} id="header">
      <div className="container nav-wrap">
        <Link href="/" className="brand" aria-label="Aliya Art home">
          <div className="brand-mark" />
          <div className="brand-text">
            <span className="brand-name">Aliya Art</span>
            <span className="brand-sub">Mehendi · Goa</span>
          </div>
        </Link>

        <button
          className="nav-toggle"
          id="navToggle"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          <span /><span /><span />
        </button>

        <div className={`nav-menu${open ? " open" : ""}`} id="navMenu">
          <ul className="nav-links">
            {links.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={pathname === link.href ? "active" : undefined}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="nav-cta">
            <Link href="/contact" className="btn btn-small btn-solid">Book a Date</Link>
          </div>
        </div>
      </div>
    </header>
  );
}
