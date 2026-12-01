/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useState } from "react";
import { filterOptions, type GalleryItem } from "@/lib/gallery";

type Props = {
  items: GalleryItem[];
  showFilters?: boolean;
};

export default function PhotoGallery({ items, showFilters = true }: Props) {
  const [filter, setFilter] = useState("all");
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const visible = items.filter((item) => filter === "all" || item.category === filter);

  useEffect(() => {
    if (!selected) return;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelected(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [selected]);

  return (
    <>
      {showFilters ? (
        <div className="filter-bar reveal" id="filterBar">
          {filterOptions.map((option) => (
            <button
              key={option.value}
              type="button"
              className={`filter-btn${filter === option.value ? " active" : ""}`}
              onClick={() => setFilter(option.value)}
            >
              {option.label}
            </button>
          ))}
        </div>
      ) : null}

      <div className="gallery-grid" id="galleryGrid">
        {visible.map((item, index) => (
          <div
            key={item.id}
            className="gallery-item"
            role="button"
            tabIndex={0}
            data-title={item.title}
            data-image={item.image}
            style={{ animationDelay: `${Math.min(index, 12) * 35}ms` }}
            onClick={() => setSelected(item)}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                setSelected(item);
              }
            }}
          >
            <img className="art-photo" src={item.image} alt={`${item.title} by Aliya Art`} loading="lazy" />
            <div className="info">
              <span>{item.label}</span>
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>

      <div
        className={`lightbox${selected ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-label="Design preview"
        onClick={(event) => {
          if (event.target === event.currentTarget) setSelected(null);
        }}
      >
        <button className="lb-close" aria-label="Close" onClick={() => setSelected(null)}>&times;</button>
        <img
          className="lb-art"
          id="lbArt"
          src={selected?.image || undefined}
          alt={selected?.title || "Mehendi design"}
        />
        <div className="lb-caption">
          <h3>{selected?.title || "Mehendi Design"}</h3>
          <span>Aliya Art · Goa</span>
        </div>
      </div>
    </>
  );
}
