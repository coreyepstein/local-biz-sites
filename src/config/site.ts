import type { BusinessConfig } from "./business";

/**
 * EDIT THIS FILE to customize for each business.
 * This is the only file you need to change.
 */
export const siteConfig: BusinessConfig = {
  name: "Mountain View Dental",
  tagline: "Gentle care for the whole family",
  description:
    "Mountain View Dental has been providing compassionate dental care to Denver families for over 15 years. From routine cleanings to cosmetic dentistry, our team is here to help you smile with confidence.",
  category: "dentist",

  phone: "(303) 555-0142",
  email: "info@mountainviewdental.com",
  address: {
    street: "4521 E Colfax Ave",
    city: "Denver",
    state: "CO",
    zip: "80220",
  },
  hours: {
    "Monday - Thursday": "8:00 AM - 5:00 PM",
    Friday: "8:00 AM - 2:00 PM",
    Saturday: "By Appointment",
    Sunday: "Closed",
  },

  socialLinks: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    google: "https://google.com/maps",
  },

  about:
    "At Mountain View Dental, we believe everyone deserves a healthy, beautiful smile. Dr. Sarah Chen and our dedicated team combine modern technology with a warm, welcoming environment to make every visit comfortable.\n\nWe've proudly served the Denver community since 2010, building lasting relationships with families who trust us with their dental health. Our office features state-of-the-art equipment, digital X-rays, and a relaxing atmosphere designed to put even the most anxious patients at ease.\n\nWhether you need a routine cleaning, emergency care, or a complete smile makeover, we're here for you. We accept most insurance plans and offer flexible payment options to make quality dental care accessible to everyone.",

  services: [
    {
      name: "General Dentistry",
      description:
        "Comprehensive exams, cleanings, fillings, and preventive care to keep your smile healthy.",
    },
    {
      name: "Cosmetic Dentistry",
      description:
        "Teeth whitening, veneers, and smile makeovers to help you look and feel your best.",
    },
    {
      name: "Dental Implants",
      description:
        "Permanent tooth replacement solutions that look, feel, and function like natural teeth.",
    },
    {
      name: "Emergency Care",
      description:
        "Same-day appointments for dental emergencies. Call us and we'll get you in fast.",
    },
    {
      name: "Pediatric Dentistry",
      description:
        "Gentle, fun dental care designed specifically for children of all ages.",
    },
    {
      name: "Invisalign",
      description:
        "Clear aligners for straightening teeth without traditional metal braces.",
    },
  ],

  testimonials: [
    {
      name: "Jessica M.",
      text: "Dr. Chen and her team are amazing! I used to dread going to the dentist, but Mountain View Dental changed that completely. The staff is so friendly and gentle.",
      rating: 5,
    },
    {
      name: "Robert K.",
      text: "Best dental experience I've ever had. They explained everything clearly, the office is beautiful, and my teeth have never looked better after my whitening treatment.",
      rating: 5,
    },
    {
      name: "Maria G.",
      text: "My whole family goes here, including my kids who actually look forward to their checkups! The pediatric care is wonderful and Dr. Chen has such a calming presence.",
      rating: 5,
    },
  ],

  theme: "clean",
  ctaText: "Book Appointment",
  ctaLink: "tel:+13035550142",
};
