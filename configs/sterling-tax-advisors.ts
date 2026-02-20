import type { BusinessConfig } from "../src/config/business";

export const config: BusinessConfig = {
  name: "Sterling Tax Advisors",
  tagline: "Tax strategy for small businesses and individuals",
  description:
    "Sterling Tax Advisors provides year-round tax planning, preparation, and IRS representation for small business owners and individuals in Denver. We go beyond filing returns to help you keep more of what you earn.",
  category: "accounting",

  phone: "(303) 555-0934",
  email: "info@sterlingtaxdenver.com",
  address: {
    street: "1550 Wazee St, Suite 200",
    city: "Denver",
    state: "CO",
    zip: "80202",
  },
  hours: {
    "Monday - Friday": "8:00 AM - 6:00 PM",
    "Saturday (Jan-Apr)": "9:00 AM - 3:00 PM",
    Sunday: "Closed",
  },

  socialLinks: {
    facebook: "https://facebook.com",
    google: "https://google.com/maps",
  },

  about:
    "Sterling Tax Advisors was founded by CPA Michael Sterling in 2016 after he spent a decade watching small business owners overpay on taxes because nobody took the time to explain their options. He built a firm focused on proactive tax strategy, not just compliance.\n\nOur team of three CPAs and two enrolled agents serves over 600 clients across Colorado, from solo freelancers to multi-location businesses. We specialize in tax planning that saves our clients real money -- the average small business client saves $8,200 per year after working with us.\n\nWe believe in year-round relationships, not just April deadlines. Every client gets a mid-year planning session to review projections and adjust strategy. No surprises at tax time.",

  services: [
    {
      name: "Individual Tax Preparation",
      description:
        "Federal and state returns, itemized deductions, investment income, rental properties, and multi-state filing.",
      price: "From $250",
    },
    {
      name: "Small Business Tax Returns",
      description:
        "S-Corp, LLC, partnership, and sole proprietor returns. Includes quarterly estimate calculations and year-end planning.",
      price: "From $750",
    },
    {
      name: "Tax Planning & Strategy",
      description:
        "Proactive tax planning sessions to minimize your liability. Entity structuring, retirement strategy, and estimated payments.",
      price: "$350/session",
    },
    {
      name: "Bookkeeping",
      description:
        "Monthly bookkeeping, bank reconciliation, and financial statements. QuickBooks and Xero certified.",
      price: "From $300/month",
    },
    {
      name: "IRS Representation",
      description:
        "Got a letter from the IRS? We handle audits, notices, payment plans, and penalty abatement on your behalf.",
    },
    {
      name: "Free Tax Assessment",
      description:
        "30-minute review of your current tax situation to identify savings opportunities. No commitment required.",
      price: "FREE",
    },
  ],

  testimonials: [
    {
      name: "Rachel D.",
      text: "Michael saved me over $12,000 in my first year by restructuring my business as an S-Corp. My previous CPA never even mentioned it. Sterling is worth every penny.",
      rating: 5,
    },
    {
      name: "Omar J.",
      text: "I have been with Sterling for three years and my taxes have never been simpler. They handle my rental properties, my W-2 income, and my side business. Everything in one place, no stress.",
      rating: 5,
    },
    {
      name: "Linda & Steve T.",
      text: "We got an IRS audit notice and completely panicked. Michael handled the whole thing, responded to every letter, and the result was zero additional tax owed. Incredible service.",
      rating: 5,
    },
  ],

  theme: "modern",
  ctaText: "Free Tax Assessment",
  ctaLink: "tel:+13035550934",
};
