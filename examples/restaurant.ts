import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Rosie's Kitchen",
  tagline: "Farm-to-table comfort food in the heart of Boulder",
  description:
    "Rosie's Kitchen serves locally-sourced comfort food in a warm, welcoming space. From our famous buttermilk biscuits to seasonal specials, every dish is made with love.",
  category: "restaurant",

  phone: "(303) 555-0198",
  email: "hello@rosieskitchen.com",
  address: {
    street: "1842 Pearl St",
    city: "Boulder",
    state: "CO",
    zip: "80302",
  },
  hours: {
    "Tuesday - Thursday": "11:00 AM - 9:00 PM",
    "Friday - Saturday": "11:00 AM - 10:00 PM",
    Sunday: "10:00 AM - 3:00 PM (Brunch)",
    Monday: "Closed",
  },

  socialLinks: {
    instagram: "https://instagram.com",
    facebook: "https://facebook.com",
    yelp: "https://yelp.com",
  },

  about:
    "Founded in 2018 by Chef Rosa Martinez, Rosie's Kitchen was born from a simple idea: great food starts with great ingredients. We partner with over a dozen local farms and ranches within 50 miles of Boulder to bring you the freshest seasonal dishes.\n\nOur menu changes with the seasons, but our commitment to quality never does. Whether you're joining us for a weeknight dinner, a weekend brunch with friends, or a special celebration, we want every meal to feel like coming home.\n\nWe're proud to be a Boulder favorite and grateful for the community that supports us every day.",

  services: [
    {
      name: "Dine-In",
      description:
        "Enjoy our full menu in our cozy, rustic dining room. Reservations recommended for weekend evenings.",
    },
    {
      name: "Weekend Brunch",
      description:
        "Sundays 10am-3pm featuring our famous buttermilk biscuits, seasonal frittatas, and bottomless mimosas.",
      price: "$18-32",
    },
    {
      name: "Catering",
      description:
        "Let us bring Rosie's to your event. Full-service catering for parties of 20-200 guests.",
    },
    {
      name: "Private Events",
      description:
        "Book our back room for your next celebration. Seats up to 40 with custom menu options.",
    },
  ],

  testimonials: [
    {
      name: "Amanda T.",
      text: "The best brunch in Boulder, hands down. The buttermilk biscuits are worth the trip alone. We come every Sunday.",
      rating: 5,
    },
    {
      name: "David L.",
      text: "Had our anniversary dinner here and it was perfect. Chef Rosa came out to chat with us and the seasonal tasting menu was incredible.",
      rating: 5,
    },
    {
      name: "Sarah & Mike P.",
      text: "Rosie's catered our wedding and every single guest raved about the food. They made the whole process so easy and stress-free.",
      rating: 5,
    },
  ],

  theme: "warm",
  ctaText: "Make a Reservation",
  ctaLink: "tel:+13035550198",
};
