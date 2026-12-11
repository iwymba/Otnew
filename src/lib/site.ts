/**
 * Central content for the marketing site.
 * Change the brand name, prices, contact details and copy here —
 * every page reads from this file.
 *
 * NOTE: numbers in `stats` and the `testimonials` are placeholder copy.
 * Replace them with your real figures and real customer quotes before launch.
 */

export const brand = {
  name: "StaySync",
  tagline: "The channel manager built for modern hotels",
  email: "sales@staysync.example",
  phone: "+1 (555) 010-2030",
  address: "Remote-first · Serving hotels worldwide",
};

export const nav = [
  { label: "Features", href: "/features" },
  { label: "Integrations", href: "/integrations" },
  { label: "Mobile App", href: "/mobile-app" },
  { label: "Pricing", href: "/pricing" },
  { label: "Contact", href: "/contact" },
];

/**
 * OTA / channel names. Logos are mapped by name in components/BrandIcon.tsx;
 * `color` is the tile colour for channels that don't have a logo there.
 */
export const channels = [
  { name: "Booking.com", color: "#003580", category: "OTA" },
  { name: "Agoda", color: "#5b2c8f", category: "OTA" },
  { name: "Expedia", color: "#f5b800", category: "OTA" },
  { name: "Airbnb", color: "#ff5a5f", category: "Vacation rental" },
  { name: "Hotels.com", color: "#d32f2f", category: "OTA" },
  { name: "Trip.com", color: "#287dfa", category: "OTA" },
  { name: "Google Hotel Ads", color: "#34a853", category: "Metasearch" },
  { name: "Vrbo", color: "#1e3a8a", category: "Vacation rental" },
  { name: "Tripadvisor", color: "#00af87", category: "Metasearch" },
  { name: "Trivago", color: "#e32851", category: "Metasearch" },
  { name: "MakeMyTrip", color: "#e2312c", category: "OTA" },
  { name: "Hostelworld", color: "#f26522", category: "OTA" },
  { name: "Traveloka", color: "#0194f3", category: "OTA" },
  { name: "Despegar", color: "#4a148c", category: "OTA" },
  { name: "HRS", color: "#e30613", category: "Corporate" },
  { name: "Ctrip", color: "#2577e3", category: "OTA" },
  { name: "Goibibo", color: "#ef6614", category: "OTA" },
];

export const stats = [
  { value: "< 1 sec", label: "Average sync time across all channels" },
  { value: "400+", label: "OTAs, GDS & metasearch connections" },
  { value: "99.99%", label: "Platform uptime, monitored 24/7" },
  { value: "0", label: "Overbookings with real-time inventory" },
];

export type Plan = {
  name: string;
  description: string;
  monthly: number | null;
  yearly: number | null;
  unit: string;
  cta: string;
  highlighted?: boolean;
  features: string[];
};

export const plans: Plan[] = [
  {
    name: "Starter",
    description: "For guesthouses and boutique hotels getting online.",
    monthly: 49,
    yearly: 39,
    unit: "per property / month",
    cta: "Start free trial",
    features: [
      "Up to 5 channels connected",
      "Up to 20 rooms",
      "Real-time rates & availability sync",
      "Unified reservations inbox",
      "iOS & Android mobile app",
      "Email support",
    ],
  },
  {
    name: "Professional",
    description: "For growing hotels that sell on every major channel.",
    monthly: 129,
    yearly: 99,
    unit: "per property / month",
    cta: "Start free trial",
    highlighted: true,
    features: [
      "Unlimited channels",
      "Up to 120 rooms",
      "Rate rules & derived pricing",
      "Commission-free booking engine",
      "Revenue reports & analytics",
      "PMS & payment integrations",
      "24/7 chat & phone support",
    ],
  },
  {
    name: "Business",
    description: "For hotel groups managing multiple properties.",
    monthly: 299,
    yearly: 239,
    unit: "per property / month",
    cta: "Start free trial",
    features: [
      "Everything in Professional",
      "Unlimited rooms",
      "Multi-property portfolio view",
      "Team roles & permissions",
      "Open API & webhooks",
      "Dedicated account manager",
    ],
  },
];

export const customPlan = {
  name: "Custom & White-Label",
  description:
    "Full software access, customised to your workflow and branded as your own. Ideal for hotel chains, management companies and travel agencies.",
  features: [
    "Full platform access — every module unlocked",
    "Custom features & screens built for you",
    "Your logo, colours and domain (white-label)",
    "Private cloud or on-premise deployment",
    "Custom integrations with your PMS / ERP",
    "Dedicated engineering & priority SLA",
  ],
};

export const comparison: { group: string; rows: { label: string; values: (boolean | string)[] }[] }[] = [
  {
    group: "Channel management",
    rows: [
      { label: "Connected channels", values: ["5", "Unlimited", "Unlimited", "Unlimited"] },
      { label: "Real-time two-way sync", values: [true, true, true, true] },
      { label: "Rate rules & derived pricing", values: [false, true, true, true] },
      { label: "Bulk calendar updates", values: [true, true, true, true] },
    ],
  },
  {
    group: "Revenue & bookings",
    rows: [
      { label: "Unified reservations inbox", values: [true, true, true, true] },
      { label: "Commission-free booking engine", values: [false, true, true, true] },
      { label: "Analytics & revenue reports", values: ["Basic", "Advanced", "Advanced", "Custom"] },
      { label: "Multi-property dashboard", values: [false, false, true, true] },
    ],
  },
  {
    group: "Platform",
    rows: [
      { label: "iOS & Android app", values: [true, true, true, "Branded"] },
      { label: "Open API & webhooks", values: [false, false, true, true] },
      { label: "White-label branding", values: [false, false, false, true] },
      { label: "Custom modules & features", values: [false, false, false, true] },
      { label: "Private / on-premise deployment", values: [false, false, false, true] },
    ],
  },
  {
    group: "Support",
    rows: [
      { label: "Onboarding & setup", values: ["Guided", "Done for you", "Done for you", "Dedicated team"] },
      { label: "Support", values: ["Email", "24/7", "24/7 + manager", "Priority SLA"] },
    ],
  },
];

export const testimonials = [
  {
    quote:
      "We used to update four extranets every morning. Now we change a rate once and it's live everywhere before my coffee is ready. Overbookings simply stopped.",
    name: "Sample Customer",
    role: "General Manager, 48-room city hotel",
  },
  {
    quote:
      "The mobile app is the real win. I approve rate changes and check arrivals from my phone, even when I'm travelling between our properties.",
    name: "Sample Customer",
    role: "Owner, 3 boutique resorts",
  },
  {
    quote:
      "They built custom screens for our revenue team and put the whole platform under our brand. It feels like software we developed in-house.",
    name: "Sample Customer",
    role: "Director of Revenue, hotel group",
  },
];

export const faqs = [
  {
    q: "What is a channel manager?",
    a: "A channel manager connects your hotel to online travel agencies such as Booking.com, Agoda and Expedia. When you change a rate or a room is booked, availability updates on every channel automatically, so you never sell the same room twice.",
  },
  {
    q: "How long does setup take?",
    a: "Most properties are live within 24–48 hours. Our onboarding team maps your rooms and rate plans to each channel for you, so there is no technical work on your side.",
  },
  {
    q: "Do I need a long-term contract?",
    a: "No. Subscription plans are billed monthly or yearly and you can cancel any time. Yearly billing saves around 20%.",
  },
  {
    q: "What does the Custom & White-Label plan include?",
    a: "You get full access to every module, your own branding and domain, custom features built to your requirements, and the option to deploy on a private cloud or your own servers. Pricing depends on scope — talk to our team for a quote.",
  },
  {
    q: "Does it work with my PMS?",
    a: "We integrate with the most widely used property management systems, payment gateways and revenue tools. If yours isn't listed, our open API and custom integration service can connect it.",
  },
  {
    q: "Is there a mobile app?",
    a: "Yes. Native apps for iOS and Android let you manage rates, availability and reservations, and get instant booking notifications, from anywhere.",
  },
];
