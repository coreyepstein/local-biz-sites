import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Foothills Family Dentistry",
  tagline: "Gentle, personalized dental care for the whole family",
  description:
    "Foothills Family Dentistry has served Boulder families for over 20 years. From routine cleanings to advanced restorative work, our team delivers comfortable, judgment-free care in a warm, modern office.",
  category: "dentist",

  phone: "(303) 555-0411",
  email: "appointments@foothillsfamilydentistry.com",
  address: {
    street: "3200 Arapahoe Ave, Suite 120",
    city: "Boulder",
    state: "CO",
    zip: "80303",
  },
  hours: {
    "Monday - Wednesday": "7:30 AM - 5:00 PM",
    Thursday: "7:30 AM - 3:00 PM",
    Friday: "8:00 AM - 1:00 PM",
    "Saturday - Sunday": "Closed",
  },

  socialLinks: {
    facebook: "https://facebook.com",
    google: "https://google.com/maps",
  },

  about:
    "Dr. James Whitfield founded Foothills Family Dentistry in 2004 with a simple mission: make dental care something people actually look forward to. With advanced technology, a gentle touch, and a team that remembers your name, we have built a practice where patients feel like family.\n\nOur office features digital X-rays (80% less radiation), same-day crowns with CEREC technology, and a comfort menu including blankets, noise-canceling headphones, and nitrous oxide. We treat patients of all ages, from first teeth to full restorations.\n\nWe are proud to be an in-network provider for most major insurance plans and offer interest-free financing for larger treatments. Your smile is our priority, and we will never recommend a procedure you do not need.",

  services: [
    {
      name: "Preventive Care",
      description:
        "Exams, cleanings, fluoride treatments, and digital X-rays to keep your smile healthy for life.",
    },
    {
      name: "Cosmetic Dentistry",
      description:
        "Teeth whitening, porcelain veneers, and bonding to give you the smile you have always wanted.",
    },
    {
      name: "Same-Day Crowns",
      description:
        "CEREC technology lets us design, mill, and place a custom ceramic crown in a single visit. No temporaries.",
    },
    {
      name: "Implants & Restorations",
      description:
        "Dental implants, bridges, and dentures to restore function and confidence after tooth loss.",
    },
    {
      name: "Pediatric Dentistry",
      description:
        "Fun, gentle visits for kids of all ages. We make first dental experiences positive and stress-free.",
    },
    {
      name: "Emergency Dental Care",
      description:
        "Severe pain, a broken tooth, or a knocked-out tooth? Call us first. Same-day emergency appointments available.",
    },
  ],

  testimonials: [
    {
      name: "Patricia M.",
      text: "I have been terrified of the dentist my entire life. Dr. Whitfield and his team completely changed that. They are so patient, so gentle, and the nitrous option is a game-changer. I actually do not dread my appointments anymore.",
      rating: 5,
    },
    {
      name: "Kevin L.",
      text: "Got a same-day crown and it was incredible. Walked in with a cracked molar, walked out with a perfect new tooth. The technology they use here is seriously impressive.",
      rating: 5,
    },
    {
      name: "The Rivera Family",
      text: "We bring all four of our kids here and they love it. The staff is so good with children. Dr. Whitfield explains everything at their level and they always leave excited about brushing.",
      rating: 5,
    },
  ],

  theme: "clean",
  ctaText: "Schedule Appointment",
  ctaLink: "tel:+13035550411",
};
