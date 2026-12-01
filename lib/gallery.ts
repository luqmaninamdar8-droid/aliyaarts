export type Category = "bridal" | "floral" | "traditional" | "modern";

export type GalleryItem = {
  id: number;
  image: string;
  title: string;
  category: Category;
  label: string;
};

const categories: Category[] = ["bridal", "floral", "traditional", "modern"];

const labels: Record<Category, string> = {
  bridal: "Bridal",
  floral: "Floral",
  traditional: "Traditional",
  modern: "Modern",
};

const titles: Record<Category, string[]> = {
  bridal: ["Bridal Canvas", "Full-Hand Detail", "The Big Day", "Royal Mandala", "Bride & Bloom"],
  floral: ["Floral Trails", "Paisley Bloom", "Garden Lace", "Marigold Whisper", "Soft Petals"],
  traditional: ["Heritage Motifs", "Classic Paisley", "Jharokha Dream", "Temple Border", "Timeless Lines"],
  modern: ["Minimal Trails", "Modern Mandala", "Fine-Line Study", "Moonlight Lace", "Contemporary Curve"],
};

export const galleryItems: GalleryItem[] = Array.from({ length: 17 }, (_, index) => {
  const id = index + 1;
  const num = String(id).padStart(2, "0");
  const category = categories[index % categories.length];
  const title = `${titles[category][Math.floor(index / categories.length) % titles[category].length]} ${num}`;

  return {
    id,
    image: `/assets/images/mehendi-${num}.jpg`,
    title,
    category,
    label: labels[category],
  };
});

export const featuredItems = [galleryItems[0], galleryItems[5], galleryItems[10]];

export const filterOptions: { value: string; label: string }[] = [
  { value: "all", label: "All Designs" },
  { value: "bridal", label: "Bridal" },
  { value: "floral", label: "Floral" },
  { value: "traditional", label: "Traditional" },
  { value: "modern", label: "Modern" },
];
