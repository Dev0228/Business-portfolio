import {
  atos,
  people01,
  people02,
  people03,
  facebook,
  instagram,
  linkedin,
  twitter,
  send,
  shield,
  star,
} from "../assets";

export const siteIdentity = {
  fullName: "Jakub Gawron",
  companyName: "Evelops Jakub Gawron",
  title: "Senior Software Engineer",
  service: "Computer engineering",
  payer: "Atos",
  employmentBlurb: "Hands-on engineering on Atos initiatives.",
  email: "jakubhgawron96@outlook.com",
  phone: "+55 32988030026",
  address: {
    line1: "bld. 45, apt. 12, Praca Virgilio Silva Street",
    city: "Botelhos",
    postalCode: "37720000",
    country: "Brazil",
  },
};

export const navLinks = [
  {
    id: "home",
    title: "Home",
  },
  {
    id: "about",
    title: "About",
  },
  {
    id: "services",
    title: "Services",
  },
  {
    id: "contact",
    title: "Contact",
  },
];

export const services = [
  {
    id: "service-1",
    icon: star,
    title: "Software engineering",
    content: "Design and build reliable software features from idea to production.",
  },
  {
    id: "service-2",
    icon: shield,
    title: "Computer engineering",
    content: "Engineering-focused problem solving, performance, and system thinking.",
  },
  {
    id: "service-3",
    icon: send,
    title: "Support & maintenance",
    content: "Fixes, improvements, and ongoing support after delivery.",
  },
];

export const testimonials = [
  {
    id: "testimonial-1",
    content:
      "Jakub delivered high-quality work, communicated clearly, and shipped on time.",
    name: "Engineering Manager",
    title: "Atos",
    img: atos,
    isLogo: true,
  },
  {
    id: "testimonial-2",
    content:
      "Reliable, proactive, and easy to work with. Clean code and solid delivery.",
    name: "Product Owner",
    title: "HealthTech Portugal",
    img: people02,
  },
  {
    id: "testimonial-3",
    content:
      "Strong engineering skills, good ownership, and a focus on stability and quality.",
    name: "Tech Lead",
    title: "Accedia",
    img: people03,
  },
];

export const stats = [
  {
    id: "stats-1",
    title: "Projects Delivered",
    value: "10+",
  },
  {
    id: "stats-2",
    title: "Years Experience",
    value: "10+",
  },
  {
    id: "stats-3",
    title: "Avg. Response",
    value: "< 24h",
  },
];

export const footerLinks = [
  {
    title: "Pages",
    links: [
      {
        name: "Home",
        link: "#home",
      },
      {
        name: "About",
        link: "#about",
      },
      {
        name: "Services",
        link: "#services",
      },
      {
        name: "Contact",
        link: "#contact",
      },
    ],
  },
  {
    title: "Contact",
    links: [
      {
        name: siteIdentity.email,
        link: `mailto:${siteIdentity.email}`,
      },
      {
        name: siteIdentity.phone,
        link: `tel:${siteIdentity.phone.replace(/\s+/g, "")}`,
      },
      {
        name: `${siteIdentity.address.city}, ${siteIdentity.address.country}`,
        link: "#contact",
      },
    ],
  },
  {
    title: "Availability",
    links: [
      {
        name: "Open to freelance",
        link: "#contact",
      },
      {
        name: "Remote friendly",
        link: "#contact",
      },
    ],
  },
];

export const socialMedia = [
  {
    id: "social-media-1",
    icon: instagram,
    link: "https://www.instagram.com/",
  },
  {
    id: "social-media-2",
    icon: facebook,
    link: "https://www.facebook.com/",
  },
  {
    id: "social-media-3",
    icon: twitter,
    link: "https://www.twitter.com/",
  },
  {
    id: "social-media-4",
    icon: linkedin,
    link: "https://www.linkedin.com/",
  },
];
