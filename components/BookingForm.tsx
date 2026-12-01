"use client";

import { useEffect, useRef, useState } from "react";
import { contact } from "@/lib/contact";

export default function BookingForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [success, setSuccess] = useState(false);
  const [minDate, setMinDate] = useState("");

  useEffect(() => {
    setMinDate(new Date().toISOString().split("T")[0]);
  }, []);

  const clearError = (event: React.FormEvent<HTMLFormElement>) => {
    (event.target as HTMLElement).closest(".field")?.classList.remove("invalid");
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = formRef.current;
    if (!form) return;

    let valid = true;
    const required = Array.from(form.querySelectorAll<HTMLInputElement | HTMLSelectElement>("[required]"));

    required.forEach((input) => {
      let ok = input.value.trim() !== "";
      if (ok && input.type === "email") ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim());
      if (ok && input.type === "tel") ok = /[0-9]{7,}/.test(input.value.replace(/\D/g, ""));
      input.closest(".field")?.classList.toggle("invalid", !ok);
      if (!ok) valid = false;
    });

    if (!valid) {
      form.querySelector<HTMLElement>(".invalid input, .invalid select")?.focus();
      return;
    }

    setSuccess(true);
    form.reset();
    document.getElementById("formSuccess")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="form-card reveal">
      <h3 style={{ marginBottom: 8 }}>Tell me about your event</h3>
      <p style={{ fontSize: ".88rem", opacity: .7, marginBottom: 28 }}>The more details, the better I can prepare for you.</p>

      <form id="bookingForm" ref={formRef} onSubmit={handleSubmit} onInput={clearError} noValidate>
        <div className="form-row">
          <div className="field">
            <label htmlFor="name">Your Name *</label>
            <input type="text" id="name" name="name" placeholder="e.g. Ananya" required />
            <span className="error">Please enter your name.</span>
          </div>
          <div className="field">
            <label htmlFor="email">Email *</label>
            <input type="email" id="email" name="email" placeholder="you@example.com" required />
            <span className="error">Please enter a valid email.</span>
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="phone">Phone / WhatsApp *</label>
            <input type="tel" id="phone" name="phone" placeholder="+91 82757 99701" required />
            <span className="error">Please enter your phone number.</span>
          </div>
          <div className="field">
            <label htmlFor="date">Event Date *</label>
            <input type="date" id="date" name="date" min={minDate} required />
            <span className="error">Please choose a date.</span>
          </div>
        </div>

        <div className="form-row">
          <div className="field">
            <label htmlFor="service">Service *</label>
            <select id="service" name="service" defaultValue="" required>
              <option value="">Select a service</option>
              <option>Bridal Mehendi</option>
              <option>Party &amp; Guest</option>
              <option>Custom &amp; Portrait</option>
              <option>Foot Mehendi</option>
              <option>Not sure yet</option>
            </select>
            <span className="error">Please select a service.</span>
          </div>
          <div className="field">
            <label htmlFor="guests">No. of Guests</label>
            <input type="number" id="guests" name="guests" min={1} placeholder="e.g. 30" />
          </div>
        </div>

        <div className="field">
          <label htmlFor="venue">Venue / City</label>
          <input type="text" id="venue" name="venue" placeholder="e.g. Candolim, Goa" />
        </div>

        <div className="field">
          <label htmlFor="message">Your Dream Design</label>
          <textarea id="message" name="message" placeholder="Tell me about your outfit, theme, favourite motifs, or anything else I should know..." />
        </div>

        <button type="submit" className="btn btn-solid btn-full">Send Enquiry</button>
        <p className="form-note">* Required fields. I&apos;ll never share your details with anyone.</p>
        <div className={`form-success${success ? " show" : ""}`} id="formSuccess">
          ✨ Thank you! Your enquiry has been noted. I&apos;ll get back to you within 24 hours. For urgent bookings, WhatsApp me at {contact.phoneDisplay}.
        </div>
      </form>
    </div>
  );
}
