export type Fish = {
  id: number;
  name: string;
  category: string;
  description: string;
  image: string;
  tag: string;
  price: string;
  availability: "Enquire" | "Limited" | "Currently unavailable";
};

export const fishCategories = [
  "All fish",
  "Guppies",
  "Bettas",
  "Livebearers",
  "Cichlids",
  "Shrimps",
  "Aquatic plants",
];

export const fishCollection: Fish[] = [
  {
    id: 1,
    name: "Fancy Guppy",
    category: "Guppies",
    description: "A vibrant, graceful livebearer loved for its flowing fins and endless colour variations. Ask us about the strains currently available.",
    image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=900&q=85",
    tag: "Farm favourite",
    price: "Ask for price",
    availability: "Enquire",
  },
  {
    id: 2,
    name: "Betta",
    category: "Bettas",
    description: "A striking centrepiece fish with expressive fins and beautiful colour. Availability and varieties change with each farm batch.",
    image: "https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=900&q=85",
    tag: "Colourful",
    price: "Ask for price",
    availability: "Limited",
  },
  {
    id: 3,
    name: "Platy",
    category: "Livebearers",
    description: "A peaceful, active community fish that brings colour and movement to a well-planned freshwater aquarium.",
    image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=900&q=85",
    tag: "Community fish",
    price: "Ask for price",
    availability: "Enquire",
  },
  {
    id: 4,
    name: "Swordtail",
    category: "Livebearers",
    description: "An energetic livebearer recognised by the elegant extension of the male's tail fin. Contact us for current varieties.",
    image: "https://images.unsplash.com/photo-1546026423-cc4642628d2b?auto=format&fit=crop&w=900&q=85",
    tag: "Popular",
    price: "Ask for price",
    availability: "Enquire",
  },
  {
    id: 5,
    name: "Freshwater Cichlid",
    category: "Cichlids",
    description: "Explore characterful freshwater cichlids. Ask our team about species, tank requirements and current stock.",
    image: "https://images.unsplash.com/photo-1534043464124-3be32fe000c9?auto=format&fit=crop&w=900&q=85",
    tag: "For enthusiasts",
    price: "Ask for price",
    availability: "Enquire",
  },
  {
    id: 6,
    name: "Freshwater Shrimp",
    category: "Shrimps",
    description: "Small, fascinating aquarium invertebrates that add detail and activity to a suitable planted freshwater setup.",
    image: "https://images.unsplash.com/photo-1524704654690-b56c05c78a00?auto=format&fit=crop&w=900&q=85",
    tag: "Aquarium life",
    price: "Ask for price",
    availability: "Limited",
  },
  {
    id: 7,
    name: "Aquatic Plants",
    category: "Aquatic plants",
    description: "Bring a natural feel to your aquarium with aquatic plants. Ask about available varieties and care needs.",
    image: "https://images.unsplash.com/photo-1520052205864-92d242b3a76b?auto=format&fit=crop&w=900&q=85",
    tag: "Natural beauty",
    price: "Ask for price",
    availability: "Enquire",
  },
  {
    id: 8,
    name: "Ornamental Fish Mix",
    category: "Guppies",
    description: "Looking for something special? Tell us your aquarium size and preferences and enquire about suitable fish.",
    image: "https://images.unsplash.com/photo-1504907797015-7554cd315667?auto=format&fit=crop&w=900&q=85",
    tag: "Discover more",
    price: "Ask for price",
    availability: "Enquire",
  },
];