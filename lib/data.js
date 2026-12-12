// Single source of truth for all section content.

// ---- Marquee (only sites with a real screenshot in /assets/shots) ----
export const marqueeProjects = [
  ["https://plexusaviation.in", "Plexus Aviation", "sm"],
  ["https://iba.ac.in", "IBA Academy", "lg"],
  ["https://arhamengg.com", "Arham Engg", "lg"],
  ["https://dastoorglass.com", "Dastoor Glass", "lg"],
  ["https://degree.dbuglobal.com", "DBU Global", "md"],
  ["https://rohojewels.com", "Roho Jewels", "md"],
  ["https://pynkworld.com", "Pynk World", "md"],
  ["https://bludiamonds.com", "Blu Diamonds", "md"],
  ["https://skyatransdermic.com", "Skya Transdermic", "lg"],
  ["https://goodhealthalways.in", "Good Health", "lg"],
  ["https://makeplans.in", "Make Plans", "lg"],
  ["https://elegity.com", "Elegity", "sm"],
];

// ---- Stats band ----
export const stats = [
  { count: 40, suffix: "+", label: "Live Projects", note: "Real sites, live and earning for clients today." },
  { count: 7, suffix: "+", label: "Industries Served", note: "From aviation to jewellery and wellness." },
  { count: 5, suffix: "+", label: "Years Building", note: "Hands-on, across the full stack." },
  { count: 100, suffix: "%", label: "Client Focus", note: "Every project owned from first call to launch." },
];

// ---- Stack / services ----
export const stackCards = [
  {
    num: "01",
    icon: "layout-dashboard",
    accent: "#E9785B",
    title: "Frontend",
    desc: "Pixel-perfect, accessible interfaces that load fast and feel alive.",
    pills: ["Next.js", "React", "TypeScript", "Tailwind", "HTML5", "CSS3"],
  },
  {
    num: "02",
    icon: "server",
    accent: "#E9785B",
    title: "Backend",
    desc: "Robust APIs and data layers built to scale without breaking a sweat.",
    pills: ["PHP", "Laravel", "CodeIgniter", "Strapi", "Node.js", "MySQL", "REST APIs"],
  },
  {
    num: "03",
    icon: "shopping-bag",
    accent: "#E9785B",
    title: "CMS & e-commerce",
    desc: "Storefronts and content systems clients can actually run themselves.",
    pills: ["Shopify", "WordPress", "WooCommerce", "Elementor", "ACF", "Liquid"],
  },
  {
    num: "04",
    icon: "gauge",
    accent: "#E9785B",
    title: "Performance",
    desc: "SEO-optimized, performance-first builds tuned for speed and reliability.",
    pills: ["Core Web Vitals", "Lighthouse", "SEO", "Caching", "CDN"],
  },
  {
    num: "05",
    icon: "sparkles",
    accent: "#E9785B",
    title: "Quality",
    desc: "Clean, scalable, maintainable codebases — handed off documented and ready, from first commit to deployment.",
    pills: ["Clean Code", "Git", "Documentation", "Maintainable", "Scalable"],
    wide: true,
  },
];

// ---- About floating decor + heading word-shots ----
export const aboutDecor = [
  { pos: "tl", parallax: 0.05, site: "https://plexusaviation.in", label: "Plexus Aviation" },
  { pos: "bl", parallax: 0.09, site: "https://rohojewels.com", label: "Roho Jewels" },
  { pos: "tr", parallax: 0.07, site: "https://dastoorglass.com", label: "Dastoor Glass" },
  { pos: "br", parallax: 0.11, site: "https://skyatransdermic.com", label: "Skya" },
];

export const aboutWordShots = [
  "https://goodhealthalways.in",
  "https://pynkworld.com",
  "https://makeplans.in",
];

export const aboutParagraph =
  "I build modern websites and scalable applications, combining frontend creativity, backend engineering, and AI-powered solutions. Focused on clean code, performance, and seamless digital experiences.";

export const aboutMore =
  "From the first wireframe to the final deploy, I work across the whole stack: Next.js and React up front, Laravel and Node behind the scenes, and Shopify or WordPress when clients want to run things themselves.";

export const aboutPrinciples = [
  { num: "01", title: "Clean, maintainable code", desc: "Documented and easy to hand over." },
  { num: "02", title: "Fast, SEO-ready builds", desc: "Tuned for Core Web Vitals from day one." },
  { num: "03", title: "Interfaces people enjoy", desc: "Accessible, responsive, and a little bit delightful." },
];

// ---- Projects (sticky stack) ----
export const serviceSites = [
  ["Plexus Aviation", "https://plexusaviation.in", "Aviation"],
  ["IBA Academy", "https://iba.ac.in", "Education"],
  ["Arham Engg", "https://arhamengg.com", "Engineering"],
  ["DigiCare", "https://digicare.in", "Healthcare marketing"],
  ["Arabian Petroleum", "https://arabianpetroleum.co.in", "Energy"],
  ["ASG Eye Hospital", "https://asgeyehospital.com", "Healthcare"],
  ["Mitsuchem", "https://mitsuchem.com", "Manufacturing"],
  ["QCI India", "https://qciindia.com", "Speciality chemicals"],
  ["Krishgen", "https://krishgen.com", "Life sciences"],
  ["Advith Consulting", "https://advithconsulting.in", "Financial consulting"],
  ["Orbit Accountants Canada", "https://orbitaccountants.ca", "Accounting"],
  ["Orbit Accountants", "https://orbitaccountants.com", "Accounting"],
  ["Orbit Marketing Agency", "https://orbitmarketingagency.com", "Marketing"],
];

export const projects = [
  {
    num: "01",
    color: "bluegreen",
    accent: "#E9E0D4",
    count: "13 Projects",
    title: "Services & consulting",
    tagline: "Elevating Service Experiences Online",
    pills: [{ name: "View portfolio", href: "/services-consulting" }],
    shots: [
      { site: "https://iba.ac.in", size: "sm" },
      { site: "https://arhamengg.com", size: "sm" },
      { site: "https://plexusaviation.in", size: "sm" },
      { site: "https://digicare.in", size: "sm" },
    ],
  },
  {
    num: "02",
    color: "orange",
    accent: "#E9E0D4",
    count: "8 Projects",
    title: "Real estate & spaces",
    pills: [
      { name: "View portfolio", href: "/industries/real-estate-spaces" },
      { name: "Dosti Thane" },
      { name: "Dastoor Glass", href: "https://dastoorglass.com" },
      { name: "DBU Global", href: "https://degree.dbuglobal.com" },
      { name: "+5 More" },
    ],
    shots: [
      { site: "https://degree.dbuglobal.com", size: "sm" },
      { site: "https://dastoorglass.com", size: "sm" },
      { site: "https://arhamengg.com", size: "sm" },
      { site: "https://makeplans.in", size: "sm" },
    ],
  },
  {
    num: "03",
    color: "sky",
    accent: "#E9E0D4",
    count: "6 Projects",
    title: "Fashion & jewellery",
    pills: [
      { name: "View portfolio", href: "/industries/fashion-jewellery" },
      { name: "Roho Jewels", href: "https://rohojewels.com" },
      { name: "Pynk World", href: "https://pynkworld.com" },
      { name: "Blu Diamonds", href: "https://bludiamonds.com" },
      { name: "+3 More" },
    ],
    shots: [
      { site: "https://pynkworld.com", size: "sm" },
      { site: "https://bludiamonds.com", size: "sm" },
      { site: "https://rohojewels.com", size: "sm" },
      { site: "https://elegity.com", size: "sm" },
    ],
  },
  {
    num: "04",
    color: "amber",
    accent: "#E9E0D4",
    count: "7 Projects",
    title: "Beauty & wellness",
    pills: [
      { name: "View portfolio", href: "/industries/beauty-wellness" },
      { name: "Skya Transdermic", href: "https://skyatransdermic.com" },
      { name: "Wild Ferns" },
      { name: "Good Health", href: "https://goodhealthalways.in" },
      { name: "+4 More" },
    ],
    shots: [
      { site: "https://elegity.com", size: "sm" },
      { site: "https://skyatransdermic.com", size: "sm" },
      { site: "https://goodhealthalways.in", size: "sm" },
      { site: "https://pynkworld.com", size: "sm" },
    ],
  },
  {
    num: "05",
    color: "bluegreen",
    accent: "#E9E0D4",
    count: "Featured Industry",
    title: "Events & media",
    pills: [
      { name: "View portfolio", href: "/industries/events-media" },
      { name: "Make Plans", href: "https://makeplans.in" },
      { name: "Elegity", href: "https://elegity.com" },
      { name: "The Super Eats" },
      { name: "+4 More" },
    ],
    shots: [
      { site: "https://makeplans.in", size: "sm" },
      { site: "https://elegity.com", size: "sm" },
      { site: "https://goodhealthalways.in", size: "sm" },
      { site: "https://bludiamonds.com", size: "sm" },
    ],
  },
];

// ---- Industry inner pages ----
// Only sites with confirmed names are listed; `more` counts the rest of each industry's
// projects that are not detailed here yet (shown as an "on request" card).
export const industries = [
  {
    num: "01",
    slug: "services-consulting",
    href: "/services-consulting",
    title: "Services & consulting",
    tagline: "Elevating service experiences online",
    intro:
      "Websites for firms that sell expertise: consultancies, clinics, academies and engineering companies. Clear structure, fast pages and details that build trust before the first call.",
    sites: serviceSites.map(([name, url, category]) => ({ name, url, category })),
    more: 0,
  },
  {
    num: "02",
    slug: "real-estate-spaces",
    href: "/industries/real-estate-spaces",
    title: "Real estate & spaces",
    tagline: "Spaces, presented beautifully online",
    intro:
      "Sites for developers, builders and the businesses that shape physical spaces. Big visuals, simple enquiry paths and layouts that let a project speak for itself.",
    sites: [
      { name: "Dastoor Glass", url: "https://dastoorglass.com", category: "Glass toughening" },
      { name: "DBU Global", url: "https://degree.dbuglobal.com", category: "Online degrees" },
      { name: "Dosti Thane", category: "Real estate" },
    ],
    more: 5,
  },
  {
    num: "03",
    slug: "fashion-jewellery",
    href: "/industries/fashion-jewellery",
    title: "Fashion & jewellery",
    tagline: "Storefronts with sparkle and style",
    intro:
      "Online stores for fashion labels and jewellers, built to show products at their best and keep checkout effortless on any screen.",
    sites: [
      { name: "Roho Jewels", url: "https://rohojewels.com", category: "Jewellery" },
      { name: "Pynk World", url: "https://pynkworld.com", category: "Women's fashion" },
      { name: "Blu Diamonds", url: "https://bludiamonds.com", category: "Diamond jewellery" },
    ],
    more: 3,
  },
  {
    num: "04",
    slug: "beauty-wellness",
    href: "/industries/beauty-wellness",
    title: "Beauty & wellness",
    tagline: "Calm, trustworthy wellness experiences",
    intro:
      "Brands in skin care, nutrition and wellness need sites that feel calm and credible. These builds pair soft, clean design with fast product pages.",
    sites: [
      { name: "Skya Transdermic", url: "https://skyatransdermic.com", category: "Skin & hair care" },
      { name: "Good Health", url: "https://goodhealthalways.in", category: "Health & nutrition" },
      { name: "Wild Ferns", category: "Beauty & wellness" },
    ],
    more: 4,
  },
  {
    num: "05",
    slug: "events-media",
    href: "/industries/events-media",
    title: "Events & media",
    tagline: "Websites that get people in the room",
    intro:
      "Event, travel and media brands live on excitement. These sites lead with rich imagery and make booking or enquiring the easiest thing on the page.",
    sites: [
      { name: "Make Plans", url: "https://makeplans.in", category: "Travel & experiences" },
      { name: "Elegity", url: "https://elegity.com", category: "E-commerce" },
      { name: "The Super Eats", category: "Food & dining" },
    ],
    more: 4,
  },
];

// ---- Archive directory ----
export const archive = [
  {
    num: "01",
    site: "https://plexusaviation.in",
    title: "Services & consulting",
    bg: "SERVICES",
    pills: [{ name: "View portfolio", href: "/services-consulting" }],
  },
  {
    num: "02",
    site: "https://dastoorglass.com",
    title: "Real estate & spaces",
    bg: "ESTATE",
    pills: [
      { name: "Dosti Thane" },
      { name: "Dastoor Glass", href: "https://dastoorglass.com" },
      { name: "DBU Global", href: "https://degree.dbuglobal.com" },
      { name: "+ 5 More" },
    ],
  },
  {
    num: "03",
    site: "https://rohojewels.com",
    title: "Fashion & jewellery",
    bg: "FASHION",
    pills: [
      { name: "Roho Jewels", href: "https://rohojewels.com" },
      { name: "Pynk World", href: "https://pynkworld.com" },
      { name: "Blu Diamonds", href: "https://bludiamonds.com" },
      { name: "+ 3 More" },
    ],
  },
  {
    num: "04",
    site: "https://skyatransdermic.com",
    title: "Beauty & wellness",
    bg: "WELLNESS",
    pills: [
      { name: "Skya Transdermic", href: "https://skyatransdermic.com" },
      { name: "Wild Ferns" },
      { name: "Good Health", href: "https://goodhealthalways.in" },
      { name: "+ 4 More" },
    ],
  },
  {
    num: "05",
    site: "https://makeplans.in",
    title: "Events & media",
    bg: "MEDIA",
    last: true,
    pills: [
      { name: "Make Plans", href: "https://makeplans.in" },
      { name: "Elegity", href: "https://elegity.com" },
      { name: "The Super Eats" },
      { name: "+ 4 More" },
    ],
  },
];

export const EMAIL = "sujatakhedekar99@gmail.com";
