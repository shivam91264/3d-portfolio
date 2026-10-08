import { type Service } from "@/types/portfolio-types";

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Full-Stack Web Development",
    description:
      "Production-ready web products with Flask REST APIs and dynamic Vue.js interfaces built for speed and responsiveness.",
    icon: "/assets/logos/react.svg",
    bullets: [
      "Flask RESTful APIs & Vue.js / Pinia UIs",
      "Authentication & Role-Based Access Control",
      "Responsive UI layout with Bootstrap & Tailwind",
    ],
  },
  {
    id: 2,
    title: "Machine Learning & AI Solutions",
    description:
      "End-to-end ML workflows from data preprocessing and feature engineering to model training, evaluation, and LLM orchestration.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "Model training with Scikit-learn (Ensembles, MLPs)",
      "LLM agent workflows with LangChain & LangGraph",
      "EDA, feature selection & hyperparameter tuning",
    ],
  },
  {
    id: 3,
    title: "Admin Dashboards & Internal Tools",
    description:
      "Bespoke admin portals for tracking inventory, user permissions, analytics, and business-critical operations.",
    icon: "/assets/logos/tailwindcss.svg",
    bullets: [
      "Inventory, product & user management",
      "Real-time analytics & report generation",
      "Full CRUD operations & database management",
    ],
  },
  {
    id: 4,
    title: "Backend Services & Background Jobs",
    description:
      "Scalable backend architectures featuring relational database design, caching, and async task processing.",
    icon: "/assets/logos/javascript.svg",
    bullets: [
      "Relational schema design (SQL / PostgreSQL / SQLite)",
      "Async job queues with Redis & Celery",
      "API integrations & containerization with Docker",
    ],
  },
];