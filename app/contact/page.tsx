import type { Metadata } from "next";
import Link from "next/link";
import BookingForm from "@/components/BookingForm";
import Faq, { type FaqItem } from "@/components/Faq";
import { contact } from "@/lib/contact";

export const metadata: Metadata = {
  title: "Contact & Booking",
  description: "Book Aliya Art for your mehendi ceremony in Goa or anywhere in India. Send your event details and get a custom quote.",
};

const faqs: FaqItem[] = [
  { q: "Do I need to pay in advance?", a: "A 30% advance confirms your booking. The balance is due on the event day." },
  { q: "Can you come to my hotel or villa?", a: "Yes! I frequently travel to hotels, villas and venues across Goa. Travel costs are included in your quote." },
  { q: "How early should I book?", a: "Bride bookings are best made 2–4 months ahead. For guest services, a couple of weeks is usually enough." },
  { q: "What should I do before the mehendi?", a: "Avoid applying oils or creams on the day, wear dark or light clothing that won't stain, and come relaxed — I'll take care of the rest." },
];

export default function Contact() {
  return (
    <main>
      <section className="page-hero">
        <div className="container">
          <div className="breadcrumb"><Link href="/">Home</Link> / Contact</div>
          <span className="eyebrow center">Let&apos;s talk henna</span>
          <h1>Book your <span className="italic">date.</span></h1>
          <p>Tell me a little about your celebration and I&apos;ll be in touch with availability and a quote.</p>
        </div>
      </section>

      <section className="section cream-section">
        <div className="container split">
          <div className="reveal">
            <span className="eyebrow">Get in touch</span>
            <h2>I&apos;m just a <span className="italic">message away.</span></h2>
            <p className="lead">Whether you have a date, a design idea, or just a question — I&apos;d love to hear from you.</p>

            <div className="contact-item"><div className="ico">@</div><div><h3>Email</h3><p><a href={contact.emailHref}>{contact.email}</a></p></div></div>
            <div className="contact-item"><div className="ico">✆</div><div><h3>Phone / WhatsApp</h3><p><a href={contact.phoneHref}>{contact.phoneDisplay}</a></p></div></div>
            <div className="contact-item"><div className="ico">⌖</div><div><h3>Studio</h3><p>{contact.address} — available for destination events worldwide.</p></div></div>
            <div className="contact-item"><div className="ico">◷</div><div><h3>Response time</h3><p>Usually within 24 hours, Monday to Saturday.</p></div></div>

            <div className="art-frame photo" style={{ width: "100%", aspectRatio: 2.1, marginTop: 30 }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/images/mehendi-09.jpg" alt="Aliya Art mehendi work" />
            </div>
          </div>

          <BookingForm />
        </div>
      </section>

      <section className="section cream-2-section">
        <div className="container">
          <div className="section-head reveal">
            <span className="eyebrow center">Before you ask</span>
            <h2>Quick <span className="italic">answers</span></h2>
          </div>
          <Faq items={faqs} />
        </div>
      </section>

      <section className="section cta-band dark-section">
        <div className="mandala-bg b" />
        <div className="container reveal">
          <span className="eyebrow center">Prefer a quick chat?</span>
          <h2>Just <span className="italic">WhatsApp me.</span></h2>
          <p className="lead">Share your date and a few details — I&apos;ll reply as soon as I can.</p>
          <a href={contact.whatsappHref} target="_blank" rel="noopener" className="btn btn-solid">Chat on WhatsApp</a>
        </div>
      </section>
    </main>
  );
}
