import type { Experience } from "../types/content";
export const experience: Experience[] = [
  {
    organization: "FPT Quantum AI & Cyber Security Institute (QACI)",
    logo: "/research/fpt-qaci.png",
    role: "AI Researcher",
    period: "Dec 2026 — Present",
    track: "research",
    summary: "Embodied AI and computer vision research in the Frontier Innovators Program, mentored by Minh-Tan Pham.",
    contributions: [
      "Conduct research on embodied AI and evaluation methodologies for autonomous aerial systems within the Frontier Innovators Program under the mentorship of Minh-Tan Pham.",
      "Explore reliable visual understanding, agent benchmarking, and efficient deep learning in complex environments.",
    ],
    tags: [],
  },
  {
    organization: "FPT Software",
    role: "AI Engineer Intern",
    period: "Sep 2026 — Nov 2026",
    track: "industry",
    logo: "/research/fpt-software.png",
    summary:
      "Connecting enterprise applications with document AI and assisted workflows.",
    contributions: [
      "Contributed business workflows, data models, application logic, and API integrations to AI-assisted enterprise applications in OutSystems ODC.",
      "Labeled documents and explored Azure AI Document Intelligence custom model training and testing for structured field extraction.",
    ],
    tags: [
      "OutSystems ODC",
      "Azure AI Document Intelligence",
      "API integration",
    ],
  },
  {
    organization: "FPT Information System (FIS)",
    role: "AI Engineer Intern",
    period: "Oct 2025 — Apr 2026",
    track: "industry",
    logo: "/research/fpt-is.png",
    summary:
      "Building components for structured document reconstruction and OCR workflows.",
    contributions: [
      "Built OCR JSON → DOCX/HTML post-processing modules to produce editable documents with consistent layouts.",
      "Curated Vietnamese document datasets for VietOCR fine-tuning, evaluation, and recognition-error analysis.",
      "Supported distributed OCR inference with Redis, RabbitMQ, and Docker; built latency and performance monitoring. Worked with senior engineers on table detection and asynchronous processing.",
    ],
    tags: ["VietOCR", "Document reconstruction", "Docker", "Redis / RabbitMQ"],
  },
  {
    organization: "FPT University, Da Nang",
    role: "Undergraduate AI Researcher",
    period: "Mar 2025 — Present",
    track: "research",
    logo: "/research/fpt-university.png",
    summary: "Paper and capstone research during undergraduate studies, supervised by Thi-Thu-Hong Phan.",
    contributions: [
      "Conduct research through academic papers and the undergraduate capstone under the guidance of Thi-Thu-Hong Phan, spanning computer vision, document recognition, and comparative deep learning experiments.",
      "Develop and evaluate recognition and image-enhancement methods; investigate detector-aware low-light enhancement and distillation through restoration quality, detection accuracy, and computational cost.",
    ],
    tags: ["Computer vision", "Document AI", "Experimental evaluation"],
  },
];
export const skillGroups = [
  {
    label: "Computer Vision & Deep Learning",
    description:
      "Image restoration, object detection, and comparative evaluation.",
    tools: "PyTorch · TensorFlow · OpenCV · YOLO",
  },
  {
    label: "Document AI",
    description:
      "Handwritten OCR, structured reconstruction, and error analysis.",
    tools: "TrOCR · VietOCR · Azure AI Document Intelligence",
  },
  {
    label: "Model Optimization & Deployment",
    description: "Model conversion and inference optimization for CPU/edge.",
    tools: "OpenVINO · ONNX Runtime · Qualcomm QNN",
  },
  {
    label: "ML Systems & Experimentation",
    description:
      "Ablations, benchmarking, and asynchronous inference workflows.",
    tools: "Python · FastAPI · Docker · Redis / Celery",
  },
];
// Complete tool inventory remains available in the downloadable CV.
