import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Garza & Associates",
  tagline: "Experienced legal counsel for families and small businesses",
  description:
    "Garza & Associates provides practical, no-nonsense legal services for individuals and small businesses in the Denver metro area. From estate planning to business formation, we make the law accessible.",
  category: "law-office",

  phone: "(303) 555-0589",
  email: "consult@garzalaw.com",
  address: {
    street: "1600 Broadway, Suite 430",
    city: "Denver",
    state: "CO",
    zip: "80202",
  },
  hours: {
    "Monday - Friday": "8:30 AM - 5:30 PM",
    Saturday: "By Appointment",
    Sunday: "Closed",
  },

  socialLinks: {
    facebook: "https://facebook.com",
    google: "https://google.com/maps",
  },

  about:
    "Attorney Maria Garza founded the firm in 2011 after spending a decade at a large downtown firm and realizing that most people who need a lawyer cannot afford one who bills $500 an hour. She set out to build a practice that delivers big-firm quality at small-firm prices.\n\nToday Garza & Associates is a team of four attorneys serving Denver, Lakewood, Aurora, and the surrounding communities. We handle estate planning, business law, real estate transactions, and civil litigation. Our clients range from first-time homebuyers to multi-location restaurant owners.\n\nWe believe in plain-English advice, transparent flat-fee pricing whenever possible, and actually answering our phones. Your first consultation is always free and always confidential.",

  services: [
    {
      name: "Estate Planning",
      description:
        "Wills, trusts, powers of attorney, and healthcare directives. Protect your family and your assets.",
      price: "From $750",
    },
    {
      name: "Business Formation",
      description:
        "LLC setup, operating agreements, partnership agreements, and corporate filings. Start your business right.",
      price: "From $500",
    },
    {
      name: "Real Estate",
      description:
        "Purchase and sale contracts, title review, commercial leases, and landlord-tenant matters.",
    },
    {
      name: "Small Business Counsel",
      description:
        "Ongoing legal support for growing businesses. Contracts, compliance, employment law, and dispute resolution.",
      price: "$350/mo retainer",
    },
    {
      name: "Civil Litigation",
      description:
        "Contract disputes, collections, property disputes, and business torts. We fight smart so you do not overspend.",
    },
    {
      name: "Free Consultation",
      description:
        "30-minute consultation to discuss your situation, understand your options, and get a clear quote. No obligation.",
      price: "FREE",
    },
  ],

  testimonials: [
    {
      name: "Daniel P.",
      text: "Maria helped my wife and me set up our estate plan and it was the least stressful legal experience we have ever had. She explained everything in normal language and the flat fee meant no surprises.",
      rating: 5,
    },
    {
      name: "Samantha K.",
      text: "I used Garza & Associates to form my LLC and draft my operating agreement. Fast, thorough, and way more affordable than I expected. They also caught a liability issue I never would have seen.",
      rating: 5,
    },
    {
      name: "Andre & Lisa W.",
      text: "When our landlord tried to break our commercial lease, Maria fought for us and got a settlement that saved our business. She was responsive, strategic, and genuinely cared about the outcome.",
      rating: 5,
    },
  ],

  theme: "modern",
  ctaText: "Free Consultation",
  ctaLink: "tel:+13035550589",
};
