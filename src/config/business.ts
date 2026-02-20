export interface BusinessConfig {
  // Core identity
  name: string;
  tagline: string;
  description: string;
  category: string; // restaurant, contractor, salon, dentist, law-office, auto-shop, etc.

  // Contact
  phone: string;
  email: string;
  address: {
    street: string;
    city: string;
    state: string;
    zip: string;
  };
  hours: Record<string, string>; // e.g. { "Mon-Fri": "9am - 5pm", "Sat": "10am - 2pm", "Sun": "Closed" }

  // Online presence
  website?: string;
  socialLinks?: {
    facebook?: string;
    instagram?: string;
    yelp?: string;
    google?: string;
  };

  // Content
  about: string; // 2-3 paragraph about section
  services: {
    name: string;
    description: string;
    price?: string;
  }[];
  testimonials: {
    name: string;
    text: string;
    rating: number; // 1-5
  }[];

  // Visuals
  theme: "warm" | "modern" | "clean";
  heroImage?: string; // URL or local path
  logo?: string;
  gallery?: string[]; // Additional images

  // SEO
  seoTitle?: string;
  seoDescription?: string;

  // CTA
  ctaText?: string; // e.g. "Book Now", "Get a Quote", "Order Online"
  ctaLink?: string; // phone link, booking URL, etc.
}

export const defaultConfig: BusinessConfig = {
  name: "Business Name",
  tagline: "Your trusted local partner",
  description: "A local business serving the community with excellence.",
  category: "general",
  phone: "(555) 123-4567",
  email: "hello@example.com",
  address: {
    street: "123 Main St",
    city: "Denver",
    state: "CO",
    zip: "80202",
  },
  hours: {
    "Mon-Fri": "9:00 AM - 5:00 PM",
    "Saturday": "10:00 AM - 2:00 PM",
    "Sunday": "Closed",
  },
  about: "",
  services: [],
  testimonials: [],
  theme: "clean",
};
