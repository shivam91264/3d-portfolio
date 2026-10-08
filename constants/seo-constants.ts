import { HERO_LOCATION, HERO_NAME, HERO_ROLE } from "./hero-constants";
import { CONTACT_EMAIL, MY_SOCIALS } from "./social-constants";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://shivam-portfolio-sigma-five.vercel.app"
).replace(/\/$/, "");

export const absoluteUrl = (path: string) =>
  `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

export const SITE_NAME = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_TITLE = `${HERO_NAME} | ${HERO_ROLE}`;

export const SITE_DESCRIPTION =
  "Data Science & Full-Stack Developer studying at IIT Madras. Specializing in Flask, Vue.js, Scikit-learn, and building scalable full-stack applications and ML pipelines.";

export const SITE_TAGLINE =
  "Full-stack web applications & end-to-end machine learning pipelines.";

export const OG_IMAGE = "/og.jpg";
export const OG_IMAGE_ALT = `${HERO_NAME}, ${HERO_ROLE} portfolio`;
export const OG_LOCALE = "en_US";

export const OG_IMAGES = [
  {
    url: OG_IMAGE,
    width: 1200,
    height: 630,
    alt: OG_IMAGE_ALT,
  },
];

export const GOOGLE_SITE_VERIFICATION =
  process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION ?? "";

export const SITE_KEYWORDS = [
  HERO_NAME,
  "Data Science Developer",
  "Full Stack Developer",
  "Flask Developer",
  "Vue.js Developer",
  "IIT Madras",
  "Machine Learning Engineer",
  "Python Developer",
  "Web Developer Portfolio",
  "Freelance Developer",
  "Hire Full Stack Developer",
  HERO_LOCATION,
  "India",
  "Remote Developer",
];

export const HOME_TITLE = `${HERO_NAME} | ${HERO_ROLE} & IIT Madras`;

export const HOME_DESCRIPTION =
  "Data Science student at IIT Madras and Full-Stack Developer based in Thane, Maharashtra. Building web products with Flask and Vue.js alongside machine learning models.";

export const ADMIN_TITLE = "Contact submissions";

export const ADMIN_DESCRIPTION =
  "Private dashboard for contact form submissions. Not part of the public site.";

export const ADMIN_LOGIN_TITLE = "Sign in";

export const ADMIN_LOGIN_DESCRIPTION =
  "Sign in to the private contact submissions dashboard.";

export const SITE_SECTIONS = [
  {
    name: "Home",
    hash: "#home",
    description: `${HERO_NAME}, ${HERO_ROLE} building full-stack products and ML pipelines.`,
  },
  {
    name: "About",
    hash: "#about",
    description: `Background, stack and working style of ${HERO_NAME}, a ${HERO_ROLE} based in ${HERO_LOCATION}.`,
  },
  {
    name: "Services",
    hash: "#services",
    description:
      "Full-stack web development, backend architecture, REST APIs, and data analytics solutions.",
  },
  {
    name: "Work",
    hash: "#work",
    description:
      "Selected projects built with Flask, Vue.js, Scikit-learn, Redis, and PostgreSQL.",
  },
  {
    name: "Testimonials",
    hash: "#testimonials",
    description: `What clients, managers, and peers say about working with ${HERO_NAME}.`,
  },
  {
    name: "Contact",
    hash: "#contact",
    description: `Get in touch with ${HERO_NAME} about internships, freelance, or contract work.`,
  },
] as const;

export const SOCIAL_PROFILES = MY_SOCIALS.map((social) => social.href);

export const CONTACT_POINT_EMAIL = CONTACT_EMAIL;