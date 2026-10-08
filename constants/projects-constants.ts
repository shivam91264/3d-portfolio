import { type Transition } from "motion/react";
import { type Project } from "@/types/portfolio-types";

export const MY_PROJECTS: Project[] = [
  {
    id: 1,
    title: "OpportunityHub",
    category: "Startup · Engineering Careers",
    description:
      "A curated platform helping engineering students discover internships, hackathons, open-source programs, and fellowships in one place.",
    subDescription: [
      "Built full-stack web application with Flask backend and Vue 3 frontend.",
      "Integrated PostgreSQL for reliable data storage and schema management.",
      "Implemented fast full-text search across opportunities using Meilisearch.",
      "Designed clean, responsive interfaces tailored for engineering students.",
    ],
    href: "https://shivam91264-nexus-forge-56.vercel.app",
    logo: "",
    image: "",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "Flask", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Vue 3", path: "/assets/logos/react.svg" },
      { id: 3, name: "PostgreSQL", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Meilisearch", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 2,
    title: "Full-Stack eCommerce Platform",
    category: "Web Development · Solo Project",
    description:
      "Complete eCommerce solution with RESTful API, authentication, product listings, shopping cart, order management, and admin dashboard.",
    subDescription: [
      "Architected backend APIs using Flask and connected them with a Vue.js UI.",
      "Designed admin dashboard for real-time inventory, user, and product management.",
      "Implemented full authentication and role-based access control.",
      "Styled with Bootstrap for a responsive, mobile-friendly interface.",
    ],
    href: "https://e-commerce-rho-jade-87.vercel.app",
    logo: "",
    image: "",
    accent: "from-royal/40 to-lavender/10",
    tags: [
      { id: 1, name: "Flask", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Vue.js", path: "/assets/logos/react.svg" },
      { id: 3, name: "Bootstrap", path: "/assets/logos/tailwindcss.svg" },
      { id: 4, name: "SQLite", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 3,
    title: "Vehicle Parking App — V2",
    category: "Web Application · IITM MAD-II",
    description:
      "Slot booking application for users with comprehensive slot, booking, and report management tools for administrators.",
    subDescription: [
      "Engineered background worker queues using Redis and Celery for async tasks.",
      "Built user and admin workflows for seamless slot reservation and monitoring.",
      "Created dynamic reporting features for booking trends and usage analytics.",
      "Integrated responsive Vue.js frontend with robust Flask API backend.",
    ],
    href: "https://github.com/shivam91264",
    logo: "",
    image: "",
    accent: "from-fuchsia/40 to-royal/10",
    tags: [
      { id: 1, name: "Flask", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Vue.js", path: "/assets/logos/react.svg" },
      { id: 3, name: "Redis", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Celery", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 4,
    title: "Influencer Engagement & Sponsorship Platform",
    category: "Web Development · Marketplace",
    description:
      "Full CRUD platform enabling influencers to showcase profiles and connect with companies managing campaign sponsorship requests.",
    subDescription: [
      "Built server-side rendered application using Flask and Jinja2 templating.",
      "Created company campaign management dashboards for tracking ad requests.",
      "Implemented CRUD operations for influencer profile management.",
      "Designed light database schema with SQLite for fast data access.",
    ],
    href: "https://github.com/shivam91264",
    logo: "",
    image: "",
    accent: "from-sand/40 to-coral/10",
    tags: [
      { id: 1, name: "Flask", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Jinja2", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "SQLite", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Python", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 5,
    title: "Kaggle Classification — Model Comparison",
    category: "ML / Data Science · End-to-End Pipeline",
    description:
      "Comprehensive machine learning workflow comparing Linear Models, Naive Bayes, KNN, SVM, Ensembles, and MLPs.",
    subDescription: [
      "Executed end-to-end data preprocessing, EDA, and missing value imputation.",
      "Applied feature selection and dimensionality reduction to improve model speed.",
      "Tuned hyperparameters for ensemble models and multi-layer perceptrons.",
      "Evaluated performance metrics across 6 distinct model families.",
    ],
    href: "https://tds-b2-llm-agent.vercel.app",
    logo: "",
    image: "",
    accent: "from-aqua/40 to-royal/10",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Scikit-Learn", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Pandas", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "NumPy", path: "/assets/logos/javascript.svg" },
    ],
  },
  {
    id: 6,
    title: "Retail Sales & Inventory Analysis",
    category: "Data Analytics · Client Project",
    description:
      "Data analysis and dashboard solution for a Pune-based battery shop to optimize sales tracking and stock inventory.",
    subDescription: [
      "Analyzed historical sales data to identify peak seasonal purchasing trends.",
      "Built automated stock recommendation models to minimize stockouts.",
      "Created interactive dashboard views for retail management decision-making.",
      "Utilized Advanced Excel and Python scripts for data cleaning and reporting.",
    ],
    href: "https://github.com/shivam91264",
    logo: "",
    image: "",
    accent: "from-lavender/40 to-sand/10",
    tags: [
      { id: 1, name: "Python", path: "/assets/logos/javascript.svg" },
      { id: 2, name: "Advanced Excel", path: "/assets/logos/javascript.svg" },
      { id: 3, name: "Data Analytics", path: "/assets/logos/javascript.svg" },
      { id: 4, name: "Pandas", path: "/assets/logos/javascript.svg" },
    ],
  },
];

export const PROJECTS = MY_PROJECTS;
export default MY_PROJECTS;

export const TILT_SPRING: Transition = { stiffness: 200, damping: 18 };

export const TILT_RANGE: { x: [number, number]; y: [number, number] } = {
  x: [10, -10],
  y: [-14, 14],
};

export const TRACK_SPRING: Transition = { stiffness: 60, damping: 20 };

export const PREVIEW_WINDOW = 1;