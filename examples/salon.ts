import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Bloom Hair Studio",
  tagline: "Where color comes alive",
  description:
    "Bloom Hair Studio is a boutique salon in Denver specializing in custom color, balayage, and precision cuts. We create hair that feels authentically you.",
  category: "salon",

  phone: "(720) 555-0334",
  email: "book@bloomhairstudio.com",
  address: {
    street: "2314 E 3rd Ave",
    city: "Denver",
    state: "CO",
    zip: "80206",
  },
  hours: {
    "Tuesday - Friday": "10:00 AM - 7:00 PM",
    Saturday: "9:00 AM - 5:00 PM",
    "Sunday - Monday": "Closed",
  },

  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
  },

  about:
    "Bloom Hair Studio was founded by master colorist Jamie Park after 12 years at top salons in New York and Los Angeles. When she moved to Denver in 2019, she wanted to create a space that felt more like a friend's living room than a salon.\n\nOur team of five stylists specializes in lived-in color, balayage, and precision cutting. We believe great hair starts with a genuine conversation about your lifestyle, your routine, and what makes you feel like you. No cookie-cutter looks here.\n\nWe use exclusively clean, sustainable products from Davines and Oribe, and our studio is designed to be a calm, welcoming escape from the everyday.",

  services: [
    {
      name: "Custom Color",
      description:
        "Full color, root touch-up, or color correction. Personalized formulas mixed fresh for every client.",
      price: "From $150",
    },
    {
      name: "Balayage & Highlights",
      description:
        "Hand-painted, sun-kissed dimension. Our signature technique creates natural, lived-in color.",
      price: "From $200",
    },
    {
      name: "Precision Cut & Style",
      description:
        "Tailored cuts for all hair types. Includes shampoo, consultation, and styled finish.",
      price: "From $75",
    },
    {
      name: "Bridal & Special Events",
      description:
        "Updo, styling, and trial run for your big day. In-studio or on-location available.",
      price: "From $120",
    },
    {
      name: "Deep Conditioning Treatment",
      description:
        "Intensive repair and hydration using Davines treatments. Perfect add-on to any service.",
      price: "$45",
    },
  ],

  testimonials: [
    {
      name: "Olivia H.",
      text: "Jamie is an absolute artist. I've been chasing the perfect blonde for years and she nailed it on the first visit. I'll never go anywhere else.",
      rating: 5,
    },
    {
      name: "Rachel S.",
      text: "The vibe at Bloom is so relaxing. It doesn't feel like a typical salon at all. Plus my balayage always gets compliments for months after every appointment.",
      rating: 5,
    },
    {
      name: "Marcus T.",
      text: "Best haircut I've ever gotten. They really listen to what you want and the attention to detail is next level. Worth every penny.",
      rating: 5,
    },
  ],

  theme: "warm",
  ctaText: "Book Now",
  ctaLink: "tel:+17205550334",
};
