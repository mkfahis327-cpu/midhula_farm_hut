export type Fish = {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  /** Additional approved photos for the detail view; leave empty until supplied by the farm. */
  galleryImages?: string[];
  /** True while the catalogue uses a representative image rather than a verified farm photo. */
  imageIsIllustrative: boolean;
  tag: string;
  price: string;
  availability: "Enquire" | "Limited" | "Currently unavailable";
};

export const fishCategories = [
  "All fish",
  "Guppies",
  "Bettas",
  "Livebearers",
  "Shrimps",
  "Crayfish",
];

export const fishCollection: Fish[] = [
  {
    id: 1,
    name: "Pandora Blue Mosaic Guppy",
    category: "Guppies",
    description: "A colourful fancy guppy variety listed by Midhula Farm Hut. The displayed price is a guide; confirm the current batch and pair availability on WhatsApp.",
    image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=640&q=75",
    imageIsIllustrative: true,
    tag: "Farm favourite",
    price: "₹120",
    availability: "Enquire",
  },
  {
    id: 2,
    name: "Chilli Mosaic Dumbo Ear Guppy",
    category: "Guppies",
    description: "A distinctive fancy guppy strain with broad pectoral fins. Ask the farm to confirm current availability and pricing.",
    image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=640&q=75",
    imageIsIllustrative: true,
    tag: "Fancy guppy",
    price: "₹200",
    availability: "Enquire",
  },
  {
    id: 3,
    name: "Peacock Blue Guppy",
    category: "Guppies",
    description: "A bright blue guppy variety from the farm's listed collection. Contact Midhun to confirm the latest batch.",
    image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=640&q=75",
    imageIsIllustrative: true,
    tag: "Farm bred",
    price: "₹120",
    availability: "Enquire",
  },
  {
    id: 4,
    name: "Sri Lankan Snow White Guppy",
    category: "Guppies",
    description: "A pale, elegant fancy guppy variety. Confirm current stock and pair pricing directly with the farm.",
    image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=640&q=75",
    imageIsIllustrative: true,
    tag: "Collector grade",
    price: "₹250",
    availability: "Enquire",
  },
  {
    id: 5,
    name: "Galaxy Multicolour Plakat Betta",
    category: "Bettas",
    description: "A colourful plakat betta listed in the farm's collection. Listed price is ₹500; confirm the available specimen before ordering.",
    image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=640&q=75",
    imageIsIllustrative: true,
    tag: "Show piece",
    price: "₹500",
    availability: "Enquire",
  },
  {
    id: 6,
    name: "Midnight Platy",
    category: "Livebearers",
    description: "A dark-coloured livebearer suitable for a compatible freshwater community aquarium. Ask about current stock.",
    image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=640&q=75",
    imageIsIllustrative: true,
    tag: "Peaceful livebearer",
    price: "₹60",
    availability: "Enquire",
  },
  {
    id: 7,
    name: "Electric Blue Crayfish",
    category: "Crayfish",
    description: "A striking freshwater invertebrate. Confirm current availability, size and suitable housing before purchase.",
    image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=640&q=75",
    imageIsIllustrative: true,
    tag: "Exotic invertebrate",
    price: "Ask for price",
    availability: "Enquire",
  },
  {
    id: 8,
    name: "Red Sakura Shrimp",
    category: "Shrimps",
    description: "A colourful freshwater shrimp for an established, shrimp-friendly aquarium. Contact the farm for current batch details.",
    image: "https://images.unsplash.com/photo-1504907797015-7554cd315667?auto=format&fit=crop&w=640&q=75",
    imageIsIllustrative: true,
    tag: "Planted tank",
    price: "Ask for price",
    availability: "Enquire",
  },
];