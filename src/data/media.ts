import type { ResearchImage } from "../types/content";
export const media = {
  portrait: {
    src: "/research/avatar.png",
    fullSrc: "/research/avatar.png",
    sourceFile: "User-supplied avatar.png",
    title: "Tuan Minh Do",
    attribution: "Portrait supplied by Tuan Minh Do.",
    width: 1792,
    height: 2209,
    alt: "Portrait of Tuan Minh Do in a white shirt.",
  },
  university: {
    src: "/research/fpt-university.png",
    fullSrc: "/research/originals/fptu.png",
    sourceFile: "images/fptu.png",
    title: "FPT University",
    attribution:
      "University logo supplied by Tuan Minh Do; education affiliation from the CV.",
    width: 554,
    height: 554,
    alt: "FPT University",
  },
  top100: {
    src: "/research/top100.webp",
    fullSrc: "/research/originals/top100.jpg",
    sourceFile: "images/top100.jpg",
    title: "FPT University — Top 100 Outstanding Students",
    attribution:
      "Photograph supplied by Tuan Minh Do; distinction and academic terms documented in the CV. No specific term is assigned to this photograph.",
    width: 1500,
    height: 1000,
    alt: "Tuan Minh Do at an FPT University Top 100 student recognition ceremony.",
    caption: "FPT University · Top 100 Outstanding Students",
  },
  soict: {
    src: "/research/soict.webp",
    fullSrc: "/research/originals/soict.jpg",
    sourceFile: "images/soict.jpg",
    title: "SoICT Summer School on Edge AI 2026",
    attribution:
      "Photograph supplied by Tuan Minh Do; presentation award and project title documented in the CV.",
    width: 1400,
    height: 1050,
    alt: "Group photograph at the SoICT Summer School on Edge AI closing event.",
    caption:
      "SoICT Summer School on Edge AI 2026 · 1st Runner-up Presentation Award",
  },
  apweb: {
    src: "/research/apweb-award.webp",
    fullSrc: "/research/originals/APWEB_thirdbest.png",
    sourceFile: "images/APWEB_thirdbest.png",
    title: "APWeb-WAIM 2026 award presentation",
    attribution:
      "Photograph supplied by Tuan Minh Do; award title from the CV.",
    width: 1400,
    height: 932,
    alt: "Presentation of the Third Best Research Paper Award at APWeb-WAIM 2026.",
    caption: "APWeb-WAIM 2026 · 3rd Best Research Paper Award",
  },
} satisfies Record<string, ResearchImage>;
export const projectMedia: Record<string, ResearchImage[]> = {
  lowlight: [
    {
      src: "/research/llie-pipeline.webp",
      fullSrc: "/research/originals/LLIE.png",
      sourceFile: "images/LLIE.png",
      title: "Detector-aware low-light enhancement pipeline",
      attribution:
        "Figure supplied and selected by Tuan Minh Do. Schematic workflow; not final quantitative evidence.",
      width: 1672,
      height: 501,
      alt: "Supplied pipeline illustration showing low-light input, image enhancement, and downstream object detection.",
      caption:
        "Low-light enhancement → object detection · supplied pipeline illustration; ongoing capstone research",
    },
  ],
  ocr: [
    {
      src: "/research/exam-ocr-demo.webp",
      fullSrc: "/research/originals/EXAM_OCR.png",
      sourceFile: "images/EXAM_OCR.png",
      title: "EXAM_OCR recognition demonstration",
      attribution:
        "Project screenshot supplied by Tuan Minh Do; project context from the CV.",
      width: 1600,
      height: 777,
      alt: "EXAM_OCR interface showing a handwritten Python exam page beside reconstructed code.",
      caption: "EXAM_OCR · handwritten input and reconstructed Python code",
    },
    {
      src: "/research/exam-ocr-pipeline.webp",
      fullSrc: "/research/originals/examocr.png",
      sourceFile: "images/examocr.png",
      title: "EXAM_OCR multi-stage pipeline",
      attribution: "Pipeline figure supplied by Tuan Minh Do for EXAM_OCR.",
      width: 1800,
      height: 552,
      alt: "OCR pipeline from preprocessing and line detection through classification, recognition, and code reconstruction.",
      caption: "Multi-stage recognition and code reconstruction pipeline",
    },
  ],
  edge: [
    {
      src: "/research/edgeplant-pipeline.webp",
      fullSrc: "/research/originals/edgeplant.png",
      sourceFile: "images/edgeplant.png",
      title: "EdgePlant conversion and deployment workflow",
      attribution:
        "Workflow supplied by Tuan Minh Do; deployment contribution from the CV.",
      width: 1572,
      height: 645,
      alt: "EdgePlant workflow from PyTorch through ONNX, QNN conversion, W8A16 quantization, and QNN runtime on the Qualcomm QCS8550 Hexagon NPU.",
      caption: "EdgePlant · model conversion and edge inference workflow",
    },
  ],
};

export const awardGallery: ResearchImage[] = [
  {
    src: "/research/olpai.webp",
    fullSrc: "/research/originals/OLPAI.png",
    sourceFile: "images/OLPAI.png",
    title: "OlpAI 2025 award event",
    attribution:
      "Photograph supplied by Tuan Minh Do. Exact ceremony/round is not independently established from the image.",
    width: 1200,
    height: 781,
    alt: "OlpAI award event photograph supplied by Tuan Minh Do.",
    caption: "OlpAI 2025 · award event",
  },
  {
    src: "/research/olpai-team.webp",
    fullSrc: "/research/originals/team_OLPAI.jpg",
    sourceFile: "images/team_OLPAI.jpg",
    title: "OlpAI 2025 team photograph",
    attribution:
      "Photograph supplied by Tuan Minh Do; event context from the CV.",
    width: 1400,
    height: 1050,
    alt: "Team photograph at the 2025 student Olympiad event.",
    caption: "OlpAI 2025 · team photograph",
  },
];
export const publicationMedia: Record<string, ResearchImage> = {
  "SMALL: A Smartphone Multi-Device Dataset for Low-Light Image Enhancement": {
    src: "/research/small-dataset.png",
    fullSrc: "/research/originals/small-dataset.png",
    sourceFile: "SMALL_manuscript_Figure1.png",
    title: "SMALL dataset: representative low-light and reference image pairs",
    attribution:
      "Figure 1 extracted from the accepted Data in Brief manuscript supplied by Tuan Minh Do.",
    width: 1736,
    height: 703,
    alt: "Four representative paired smartphone indoor scenes from the SMALL dataset comparing dark low-light captures (top row) with brighter reference images (bottom row).",
    caption:
      "Representative paired low-light and brighter reference smartphone images across four indoor scenes",
  },
  "CPGA-Stable: Improving Optimization Stability in Physics-Inspired Low-Light Image Enhancement":
    {
      src: "/research/cpga-stable.webp",
      fullSrc: "/research/originals/cpga_stable.png",
      sourceFile: "images/cpga_stable.png",
      title: "CPGA-Stable: qualitative examples and failure case",
      attribution:
        "Figure supplied by Tuan Minh Do for CPGA-Stable. Not a result of the detector-aware capstone.",
      width: 1714,
      height: 786,
      alt: "Supplied CPGA-Stable comparison with input, ground truth, Base CPGA, and CPGA-Stable columns, including an example and a failure case.",
      caption:
        "Supplied qualitative comparison · includes a failure case; results belong to CPGA-Stable, not the capstone.",
    },
  "Towards Accurate and Efficient Waste Image Classification: A Hybrid Deep Learning and Machine Learning Approach":
    {
      src: "/research/waste-classification.webp",
      fullSrc: "/research/originals/trash_Q1.png",
      sourceFile: "images/trash_Q1.png",
      title: "Hybrid waste-classification workflow",
      attribution:
        "Workflow figure supplied by Tuan Minh Do for the Ain Shams Engineering Journal paper.",
      width: 1281,
      height: 1448,
      alt: "Supplied workflow diagram for hybrid waste image classification.",
      caption:
        "Hybrid deep learning and machine learning classification workflow",
    },
  "Impact of DICOM Preprocessing Strategies on Chest X-ray Abnormality Detection":
    {
      src: "/research/dicom-preprocessing.png",
      fullSrc: "/research/originals/qualitative_results.png",
      sourceFile: "qualitative_results.png",
      title: "DICOM preprocessing qualitative results",
      attribution:
        "Qualitative detection figure supplied by Tuan Minh Do for the APWeb-WAIM 2026 paper.",
      width: 2069,
      height: 702,
      alt: "Comparison of chest X-ray abnormality detection showing Ground Truth, Raw Min-Max prediction, and Raw+VOI+Percentile prediction.",
      caption:
        "Ground Truth vs. Raw Min-Max vs. Raw+VOI+Percentile chest X-ray detection",
    },
  "Robustness and Vietnamese-Specific OCR Error Analysis on Receipt Images":
    {
      src: "/research/vietnamese-receipt-ocr.png",
      fullSrc: "/research/originals/qualitative_blur_lv3_example.png",
      sourceFile: "qualitative_blur_lv3_example.png",
      title: "Vietnamese receipt OCR blur robustness example",
      attribution:
        "Qualitative OCR comparison supplied by Tuan Minh Do for the MISNC 2026 paper.",
      width: 1192,
      height: 534,
      alt: "Blurred Vietnamese receipt text example comparing VietOCR, PaddleOCR, Tesseract-vie, EasyOCR, and DocTR predictions with CER and WER scores.",
      caption:
        "Qualitative blur (lv3) comparison across five OCR engines with CER/WER",
    },
  "Comparative Study of Deep Learning Architectures for Water Level Forecasting in the Red River":
    {
      src: "/research/red-river-forecasting.png",
      fullSrc: "/research/originals/Visual_compare.png",
      sourceFile: "Visual_compare.png",
      title: "Red River water level forecasting comparison",
      attribution:
        "Forecasting comparison plot supplied by Tuan Minh Do for the MEDES 2025 paper.",
      width: 989,
      height: 590,
      alt: "Line plot comparing Ground Truth water levels (cm) across time steps against GRU, LSTM, Attention, MA, and Transformer predictions.",
      caption:
        "Predicted vs. ground-truth water level curves across five architectures",
    },
  "Comparative Analysis of Loss Functions in Deep Learning Models for Water Level Forecasting":
    {
      src: "/research/forecasting-losses.png",
      fullSrc: "/research/originals/pipeline.png",
      sourceFile: "pipeline.png",
      title: "Water level forecasting loss-function evaluation pipeline",
      attribution:
        "Experimental pipeline diagram supplied by Tuan Minh Do for the ICAIDES 2025 paper.",
      width: 1151,
      height: 401,
      alt: "Workflow diagram showing raw data split, preprocessing, sequence generation, training GRU/LSTM/Attention/MA/Transformer with MSE/Huber/MAE/Elastic/Logcosh losses, and evaluation.",
      caption:
        "Experimental workflow evaluating five loss functions across five deep learning architectures",
    },
};

// Project imagery is explicitly identified as implementation context, not a paper figure.
export const selectedPublicationMedia: Record<string, ResearchImage> = {
  "python-ocr": {
    ...projectMedia.ocr[1],
    title: "Handwritten Python OCR — implementation pipeline",
    caption:
      "EXAM_OCR implementation pipeline associated with the handwritten-code research.",
    attribution:
      "User-supplied EXAM_OCR project diagram. Shown as implementation context for the related APWeb-WAIM paper, not asserted to be a figure from the published paper.",
  },
  "cpga-stable":
    publicationMedia[
      "CPGA-Stable: Improving Optimization Stability in Physics-Inspired Low-Light Image Enhancement"
    ],
};
