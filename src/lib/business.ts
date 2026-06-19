// Single source of truth for all real business content.
// Do not invent facts — everything here comes from the build brief.

export const business = {
  name: "Amabze Technolozy Pvt. Ltd.",
  shortName: "Amabze",
  tagline: "Custom software development firm",
  rating: "4.9",
  reviewCount: 49,
  yearsLabel: "6+ YRS",
  foundedYear: 2018,
  phone: "+91 77588 02331",
  phoneHref: "tel:+917758802331",
  whatsapp: "917758802331",
  address: {
    line1: "803, 13th Cross, 16th Main Rd",
    line2: "BTM Layout 2nd Stage",
    city: "Bengaluru",
    state: "Karnataka",
    postalCode: "560076",
    country: "IN",
    plusCode: "WJ55+CC Bengaluru",
  },
  hours: "Mon–Sat, closes 6:30 PM",
  geo: {
    // Approximate centroid for BTM Layout 2nd Stage, derived from plus code WJ55+CC.
    latitude: 12.9165,
    longitude: 77.6101,
  },
  url: "https://amabze.com",
} as const;

export const fullAddress = `${business.address.line1}, ${business.address.line2}, ${business.address.city}, ${business.address.state} ${business.address.postalCode}`;

export const trustStats = [
  { value: "4.9 ★", label: "Google" },
  { value: "49", label: "Reviews" },
  { value: "6+", label: "Years" },
  { value: "On-time", label: "Delivery" },
];

export type Service = {
  title: string;
  description: string;
  icon: string; // lucide-react icon name
};

export const services: Service[] = [
  {
    title: "Android App Development",
    description:
      "Native Android apps built for real workflows — fast, stable, and made to scale with your business.",
    icon: "Smartphone",
  },
  {
    title: "iOS App Development",
    description:
      "Polished iPhone and iPad apps that meet Apple's standards and feel right in your users' hands.",
    icon: "Apple",
  },
  {
    title: "Web Portals & Platforms",
    description:
      "Internet portals and management platforms that keep your operations organised and accessible anywhere.",
    icon: "LayoutDashboard",
  },
  {
    title: "Custom Web Development",
    description:
      "Bespoke websites and web apps engineered to your exact requirements — no bloated templates.",
    icon: "Code2",
  },
  {
    title: "UI/UX Design",
    description:
      "Clean, considered interfaces. We design the flow first, then make it look as good as it works.",
    icon: "PenTool",
  },
  {
    title: "Maintenance & Support",
    description:
      "We don't disappear after launch. Ongoing updates, monitoring, and support keep your product healthy.",
    icon: "LifeBuoy",
  },
];

export type Differentiator = {
  label: string;
  title: string;
  description: string;
};

export const differentiators: Differentiator[] = [
  {
    label: "FLEXIBLE",
    title: "A team that scales with your needs",
    description:
      "Scale our involvement up or down as your project demands — no rigid contracts, no wasted retainer.",
  },
  {
    label: "PRECISE",
    title: "We pinpoint the real problem",
    description:
      "We find the actual actions needed to overcome a problem, not just patch the symptom in front of us.",
  },
  {
    label: "RELIABLE",
    title: "On-time delivery, with support",
    description:
      "Quality work shipped on schedule — then maintained, because launch day is the start, not the finish.",
  },
  {
    label: "PROVEN",
    title: "6 years, real products shipped",
    description:
      "A track record of custom Android, iOS, and web work for businesses that depend on it daily.",
  },
];

export type ProcessStep = {
  number: string;
  label: string;
  title: string;
  description: string;
};

export const processSteps: ProcessStep[] = [
  {
    number: "01",
    label: "DISCOVER",
    title: "Understand the problem and scope",
    description:
      "We start by learning your business and pinpointing what actually needs to be built.",
  },
  {
    number: "02",
    label: "DESIGN",
    title: "Wireframes, UI/UX, sign-off",
    description:
      "We map the flows and design the interface, then get your sign-off before a line of code.",
  },
  {
    number: "03",
    label: "BUILD",
    title: "Develop, test, iterate",
    description:
      "We develop in tight loops, testing as we go, keeping you in the conversation throughout.",
  },
  {
    number: "04",
    label: "SUPPORT",
    title: "Launch, maintain, scale",
    description:
      "We launch, then stay on to maintain and grow the product as your needs change.",
  },
];

export type Project = {
  tag: string;
  title: string;
  outcome: string;
  real: boolean;
};

export const projects: Project[] = [
  {
    tag: "ANDROID · LEGAL",
    title: "Legal Case-Management App",
    outcome:
      "A daily-activity notebook and cause-list app for a practising lawyer — made everyday case work far easier.",
    real: true,
  },
  {
    tag: "PRODUCT BUILD",
    title: "Playberries Product Build",
    outcome:
      "Turned a creative concept into a shipped product the client called \"really outstanding.\"",
    real: true,
  },
  {
    tag: "WEB · PLACEHOLDER",
    title: "E-commerce Portal",
    outcome:
      "Representative of our web-portal work: catalogue, cart, and admin in one maintainable platform.",
    real: false,
  },
  {
    tag: "ANDROID · PLACEHOLDER",
    title: "Service Booking App",
    outcome:
      "Representative of our mobile work: scheduling, reminders, and payments in a clean native flow.",
    real: false,
  },
];

export type Testimonial = {
  name: string;
  role?: string;
  quote: string;
};

export const testimonials: Testimonial[] = [
  {
    name: "Jeeshan Khan",
    quote:
      "Great pleasure and satisfaction with the services. Very helpful and thorough in their expertise, with a knack to pinpoint the actual actions needed to overcome problems.",
  },
  {
    name: "Ayush Thakur",
    role: "Playberries Pvt. Ltd.",
    quote:
      "Best creative ideas and experience. We believed in them and they proved to be the best. The output of our project is really outstanding.",
  },
  {
    name: "Manish Kumar",
    quote:
      "Their flexibility makes it possible to scale their involvement up or down based on our needs. They know what they're doing — reliable and communicative.",
  },
  {
    name: "Vikas Narayan S",
    role: "Lawyer",
    quote:
      "This team designed an Android app for my daily activities notebook and cause list of cases. This made my work very easy.",
  },
  {
    name: "Pallavi Kumari",
    quote:
      "Highly skilled and professional. Helped us build our product with the latest technology, delivered on time with quality and support.",
  },
];

export const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Work", href: "#work" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];
