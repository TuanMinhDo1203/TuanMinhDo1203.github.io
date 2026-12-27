import type { Profile } from "../types/content";
export const profile: Profile = {
  name: "Tuan Minh Do",
  github: "https://github.com/TuanMinhDo1203",
  email: "tuanminhdo1203@gmail.com",
  scholar: "https://scholar.google.com/citations?user=ENY46vgAAAAJ&hl=vi",
  linkedin: "https://www.linkedin.com/in/tuan-minh-do-1755a52b8/",
  orcid: "https://orcid.org/0009-0007-6965-0502",
  cv: "/DoTuanMinh_CV.pdf",
};
export const navigation = [
  "News",
  "Publications",
  "Projects",
  "Experience",
  "Education",
  "Honors",
  "Contact",
];
export const pillars = [
  {
    title: "Image restoration & visual understanding",
    text: "Low-light enhancement for downstream detection.",
    question: "When does a better-looking image become a more useful image?",
    tags: "LOW-LIGHT VISION / OBJECT DETECTION",
  },
  {
    title: "Document intelligence & OCR",
    text: "Structure-aware recognition of code and Vietnamese documents.",
    question:
      "How can recognition preserve the structure that carries meaning?",
    tags: "HANDWRITING / STRUCTURED RECOGNITION",
  },
  {
    title: "Efficient AI & edge deployment",
    text: "Distillation and inference optimization for CPU and edge.",
    question: "What can we preserve when computation becomes a constraint?",
    tags: "MODEL COMPRESSION / EDGE INFERENCE",
  },
];
