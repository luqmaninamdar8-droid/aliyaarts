"use client";

import { useState } from "react";

export type FaqItem = { q: string; a: string };

export default function Faq({ items }: { items: FaqItem[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="grid grid-2 reveal" style={{ gap: 50 }}>
      {items.map((item, index) => {
        const isOpen = open === index;
        return (
          <div className={`faq-item${isOpen ? " open" : ""}`} key={item.q}>
            <button className="faq-q" onClick={() => setOpen(isOpen ? null : index)}>
              <span>{item.q}</span>
              <span>+</span>
            </button>
            <div className="faq-a" style={{ maxHeight: isOpen ? 400 : undefined }}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
