import { IMPLEMENTED_PUBLIC_ROUTES } from "@/constants/routes";

export const siteConfig = {
  authorName: "Saksham Shakya",
  role: "Full-Stack Software Engineer & Creative Technologist",
  tagline: "Building experiences at the intersection of engineering and creativity.",
  name: "Living Portfolio",
  brand: "Always Building",
  studioName: "Portfolio Studio",
  description:
    "Personal software engineering portfolio, case studies, technical essays, and interactive experiments by Saksham Shakya — Always Building.",
  defaultLocale: "en",
  defaultExperience: "obsidian",
  copyrightYear: 2026,
  routes: {
    home: IMPLEMENTED_PUBLIC_ROUTES.home,
    work: IMPLEMENTED_PUBLIC_ROUTES.work,
    about: IMPLEMENTED_PUBLIC_ROUTES.about,
    blog: IMPLEMENTED_PUBLIC_ROUTES.blog,
    lab: IMPLEMENTED_PUBLIC_ROUTES.lab,
    now: IMPLEMENTED_PUBLIC_ROUTES.now,
    contact: IMPLEMENTED_PUBLIC_ROUTES.contact,
    resume: IMPLEMENTED_PUBLIC_ROUTES.resume,
  },
} as const;
