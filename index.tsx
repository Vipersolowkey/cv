import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  Award,
  Brain,
  Briefcase,
  ChevronDown,
  Code2,
  ExternalLink,
  Github,
  GraduationCap,
  Mail,
  MapPin,
  Moon,
  Phone,
  Rocket,
  Shield,
  Sparkles,
  Radar,
  Car,
  Route,
  Bot,
  Database,
  SunMedium,
  X,
  Cpu,
  Layers3,
  Server,
  ScanSearch,
} from "lucide-react";

function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "outline";
};

function Button({
  className,
  variant = "default",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-sm font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60 disabled:pointer-events-none disabled:opacity-50",
        variant === "outline"
          ? "border border-slate-200 bg-transparent"
          : "bg-slate-900 text-white",
        className,
      )}
      {...props}
    />
  );
}

type DivProps = React.HTMLAttributes<HTMLDivElement>;

function Card({ className, ...props }: DivProps) {
  return <div className={cn(className)} {...props} />;
}

function CardContent({ className, ...props }: DivProps) {
  return <div className={cn(className)} {...props} />;
}

const projects = [
  {
    title: "ERP Sales Intelligence Platform",
    period: "2026 – Present",
    type: "Data Intelligence Platform",
    icon: Database,
    summary:
      "Engineered an end-to-end sales intelligence platform to process complex ERP data and support forecasting, alerting, and decision-making workflows.",
    points: [
      "Built a data pipeline to normalize sales, inventory, and supply-chain records into analytics-ready structures.",
      "Implemented predictive forecasting modules and alert-oriented workflows to improve inventory planning and operational visibility.",
      "Designed PostgreSQL schemas and modular backend APIs to keep data retrieval fast and scalable for downstream services.",
    ],
    impact:
      "Turned fragmented ERP records into a structured intelligence layer for forecasting and business decision support.",
    tags: ["Python", "PostgreSQL", "ETL", "Forecasting", "REST API"],
    github: "",
    product: "",
  },
  {
    title: "UniBuddy",
    period: "2026",
    type: "LLM + Recommendation System",
    icon: Bot,
    summary:
      "Built an AI-powered university discovery and recommendation platform that combines semantic retrieval, structured scoring, and application-planning support.",
    points: [
      "Developed a hybrid ranking system using semantic embeddings together with structured signals such as GPA, IELTS, and budget.",
      "Designed a retrieval pipeline that combines vector similarity search with rule-based scoring for high-precision matching.",
      "Built automated data-enrichment workflows through web crawling to maintain a dynamic and high-quality university feature store.",
    ],
    impact:
      "Improved university matching quality by combining semantic retrieval with explainable fit scoring.",
    tags: ["Next.js", "OpenAI", "Milvus", "BrightData", "Exa", "RAG"],
    github: "https://github.com/handonn2000/UniBuddy",
    product: "https://unibuddy-497965660552.europe-west1.run.app",
  },
  {
    title: "UIT Assistant Exam App",
    period: "2026",
    type: "RAG + Practice Platform",
    icon: ScanSearch,
    summary:
      "Led the architecture of an AI learning platform that integrates academic assistance, RAG-based Q&A, exam-practice workflows, and automated content ingestion.",
    points: [
      "Defined the end-to-end system across question-bank ingestion, retrieval-augmented chat, practice generation, scoring, and smart reminder workflows.",
      "Led a 9-member team across data and engineering to ship a functional MVP under a compressed delivery timeline.",
      "Designed standardized question-bank schemas and validation flows from OCR parsing through normalization, QC, and API serving.",
    ],
    impact:
      "Delivered a multi-module student-support MVP with production-minded backend design and AI-assisted learning workflows.",
    tags: ["FastAPI", "PostgreSQL", "Qdrant", "LangChain", "React"],
    github: "https://github.com/Vipersolowkey/UIT-app",
    product: "https://uit-app-three.vercel.app/",
  },
  {
    title: "Smart Health Assistant",
    period: "2026",
    type: "Voice-first Health Support App",
    icon: Shield,
    summary:
      "Developed a Flutter-based health support application that lets users describe symptoms or stress conditions and receive structured screening summaries and safe next steps.",
    points: [
      "Built a voice-first conversational flow with transcript UI, typed fallback input, and session history persistence.",
      "Integrated Firebase Authentication, Firestore, and Cloud Functions to support account handling and AI-backed conversation flows.",
      "Implemented screening logic for stress support, food and symptom checks, explainable summaries, and urgent safety escalation.",
    ],
    impact:
      "Packaged conversational health screening into a usable MVP with voice interaction and backend integration.",
    tags: ["Flutter", "Firebase", "Firestore", "Cloud Functions", "OpenAI"],
    github: "",
    product: "",
  },
  {
    title: "Travel Trend Miner",
    period: "2025 - 2026",
    type: "Data Pipeline + Trend Mining",
    icon: Rocket,
    summary:
      "Built a multi-source tourism analytics system to collect, transform, and analyze event data for trend detection and downstream visualization.",
    points: [
      "Architected a collection pipeline to aggregate large-scale tourism and socio-economic signals from multiple sources.",
      "Developed backend transformation and feature extraction flows to generate structured trend data for analysis.",
      "Produced enriched datasets, weekly trend outputs, and report-friendly artifacts for real-time insight consumption.",
    ],
    impact:
      "Converted raw tourism event streams into structured trend intelligence and reporting outputs.",
    tags: ["Python", "ETL", "Pandas", "Trend Analysis", "REST API"],
    github: "",
    product: "",
  },
  {
    title: "Safe Journey",
    period: "11/2025 - 2026",
    type: "Real-time Traffic Intelligence",
    icon: Shield,
    summary:
      "Integrated AI models into a real-time traffic-monitoring stack for vehicle detection, tracking, and traffic-violation analysis.",
    points: [
      "Integrated detection and multi-object tracking components into a stable real-time video-processing pipeline.",
      "Built rule-driven alerting logic for violation detection and downstream notification workflows.",
      "Optimized inference and service behavior for deployment-oriented performance under real-world conditions.",
    ],
    impact:
      "Strengthened the system's ability to detect and surface traffic-risk events in real time.",
    tags: ["YOLOv8", "DeepSORT", "OpenCV", "FastAPI"],
    github: "",
    product: "",
  },
  {
    title: "Traffic Violation Dataset + Real-time Infraction Detection",
    period: "06/2025 - 2026",
    type: "Detection + Tracking System",
    icon: Radar,
    summary:
      "Built a dataset and inference pipeline for traffic-infraction detection with annotation, behavior logic, and alert-oriented model integration.",
    points: [
      "Curated and quality-controlled violation-heavy traffic data, including scenario-specific annotation for downstream training and evaluation.",
      "Integrated detection and tracking outputs with business rules to classify and surface infraction events.",
      "Focused on high-accuracy event detection suitable for operational alerting use cases.",
    ],
    impact:
      "Established the data and logic layer needed for traffic-violation intelligence systems.",
    tags: ["Python", "CVAT", "YOLO", "Tracking", "Detection"],
    github: "",
    product: "",
  },
  {
    title: "Traffic Lane Line & Signal Light Detection",
    period: "05/2025 - 2026",
    type: "Edge Vision Optimization",
    icon: Route,
    summary:
      "Developed a lightweight perception pipeline for lane-line and traffic-signal-state detection on edge-friendly hardware.",
    points: [
      "Used MobileNetV3-based design choices to push low-latency inference under constrained deployment settings.",
      "Trained and optimized models for both detection and segmentation tasks in traffic scenes.",
      "Applied quantization and model optimization while preserving strong practical accuracy.",
    ],
    impact:
      "Improved deployability of traffic-scene perception models for resource-constrained environments.",
    tags: ["MobileNetV3", "TensorFlow Lite", "OpenVINO", "Quantization"],
    github: "",
    product: "",
  },
  {
    title: "Vehicle Re-Identification using YOLOv8",
    period: "04/2025 - 05/2025",
    type: "Computer Vision Research Project",
    icon: Car,
    summary:
      "Explored vehicle re-identification and identity consistency in traffic video using a YOLO-based pipeline.",
    points: [
      "Designed a pipeline to associate vehicle identities across frames and viewpoints in surveillance-like settings.",
      "Worked on robustness under scene variation, occlusion, and identity ambiguity.",
      "Focused on practical identity continuity for downstream traffic analysis workflows.",
    ],
    impact:
      "Extended perception capabilities beyond detection toward identity-aware tracking and analysis.",
    tags: ["YOLOv8", "Python", "ReID", "Computer Vision"],
    github: "",
    product: "",
  },
];

const awards = [
  "Top 1 talented intern — IT Accelators from Netcompany (2026)",
  "3rd Prize — AI in business — UEL competition (2026)",
  "1st Prize — Bright Data Track, HackHarvard x GenAI Fund Vietnam (2026)",
  "2nd Prize — Innovation Idea Competition, UIT Bootcamp (2025)",
  "Top 5 — Cursor Hackathon Ho Chi Minh City (2025)",
  "Top 6 — IT Arena Competition (2025)",
  "9th Place — Wecode Challenge, UIT Bootcamp (2025)",
  "3rd Prize — National Olympic 30/4 Mathematics (2022)",
];

const skills = [
  { name: "Python", icon: Code2 },
  { name: "TypeScript", icon: Code2 },
  { name: "SQL", icon: Database },
  { name: "FastAPI", icon: Server },
  { name: "NestJS", icon: Server },
  { name: "React", icon: Layers3 },
  { name: "RAG / RecSys", icon: ScanSearch },
  { name: "PostgreSQL", icon: Database },
  { name: "Qdrant / Milvus", icon: Database },
  { name: "ETL Pipelines", icon: Rocket },
  { name: "Docker / Git", icon: Rocket },
  { name: "PyTorch / CV", icon: Brain },
];

const experiences = [
  {
    title: "AI Engineer",
    company: "Cellusys",
    period: "2026 – Present",
    description:
      "Designing and developing AI-powered features and intelligent automation systems for telecom-grade products. Building and optimizing machine learning pipelines for real-time data processing and integrating AI capabilities into existing product infrastructure.",
  },
  {
    title: "Data Engineer & Systems Developer",
    company: "Vinalanai (Startup)",
    period: "3/2025 – 4/2026",
    description:
      "Built automated data mining pipelines for beauty and cosmetics market intelligence. Developed a local operations management system for import/export inventory and integrated workflows across marketing and accounting.",
  },
  {
    title: "Freelance Software Developer",
    company: "Self-Employed",
    period: "2025 – Present",
    description:
      "Designed and delivered end-to-end integrated sales management systems for domestic and international small businesses, covering orders, inventory, and reporting. Provided ongoing technical support and iterative improvements post-deployment.",
  },
  {
    title: "Programming Instructor",
    company: "Algorithmics",
    period: "2024 – Present",
    description:
      "Teaching Python and logic, simplifying complex coding concepts for students.",
  },
];

const extras = [
  "English: IELTS 7.0",
  "Certificate: Computational Thinking for Problem Solving — University of Pennsylvania",
];

const loaderWords = ["Designing", "Integrating", "Optimizing", "Deploying"];

function SectionTitle({
  eyebrow,
  title,
  description,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  dark?: boolean;
}) {
  return (
    <div className="mb-10">
      <div
        className={`mb-3 text-xs font-semibold uppercase tracking-[0.28em] ${
          dark ? "text-slate-400" : "text-slate-500"
        }`}
      >
        {eyebrow}
      </div>
      <h2
        className={`text-3xl font-semibold tracking-tight md:text-4xl ${
          dark ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={`mt-3 max-w-2xl text-sm leading-7 md:text-base ${
            dark ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}

function GradientRole({ text }: { text: string }) {
  return (
    <span
      className="block pt-2 pb-2 leading-[1.12] text-violet-600"
      style={{
        background:
          "linear-gradient(90deg, #d946ef 0%, #8b5cf6 50%, #06b6d4 100%)",
        WebkitBackgroundClip: "text",
        backgroundClip: "text",
        WebkitTextFillColor: "transparent",
      }}
    >
      {text}
    </span>
  );
}

function SakuraPetals({
  dark,
  variant = "hero",
}: {
  dark: boolean;
  variant?: "hero" | "ambient";
}) {
  const isAmbient = variant === "ambient";
  const petals = Array.from({ length: isAmbient ? 18 : 28 }, (_, index) => ({
    id: index,
    left: `${4 + ((index * 13) % 92)}%`,
    delay: index * (isAmbient ? 0.48 : 0.26),
    duration: (isAmbient ? 12 : 8.5) + (index % 5) * 1.05,
    drift: (index % 2 === 0 ? 1 : -1) * ((isAmbient ? 16 : 24) + (index % 4) * 9),
    scale: (isAmbient ? 0.78 : 0.96) + (index % 4) * 0.14,
    opacity:
      (isAmbient ? (dark ? 0.34 : 0.5) : dark ? 0.56 : 0.72) +
      (index % 5) * (isAmbient ? 0.05 : 0.065),
  }));

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {petals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -120, x: 0, rotate: 0, opacity: 0 }}
          animate={{
            y: ["-10vh", "112vh"],
            x: [0, petal.drift, petal.drift / 2, petal.drift * 1.4],
            rotate: [0, 120, 240, 360],
            opacity: [0, petal.opacity, petal.opacity, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-0"
          style={{ left: petal.left }}
        >
          <div
            className={cn(
              "rounded-[65%_35%_70%_30%/60%_45%_55%_40%]",
              dark
                ? "bg-gradient-to-br from-rose-50/95 via-pink-200/90 to-fuchsia-300/80 shadow-[0_10px_28px_rgba(244,114,182,0.28)]"
                : "bg-gradient-to-br from-rose-50 via-pink-200 to-fuchsia-400 ring-1 ring-rose-200/80 shadow-[0_12px_32px_rgba(236,72,153,0.34)]",
            )}
            style={{
              width: `${isAmbient ? 12 : 14}px`,
              height: `${isAmbient ? 16 : 19}px`,
              transform: `rotate(${petal.id * 17}deg) scale(${petal.scale})`,
            }}
          />
        </motion.div>
      ))}
    </div>
  );
}

function SignalBackdrop({ dark }: { dark: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div
        className={cn(
          "absolute inset-0 opacity-[0.16]",
          dark
            ? "bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]"
            : "bg-[linear-gradient(rgba(15,23,42,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.05)_1px,transparent_1px)]",
        )}
        style={{ backgroundSize: "72px 72px" }}
      />

      <div
        className={cn(
          "absolute left-[6%] top-[18%] h-64 w-64 rounded-full border",
          dark ? "border-cyan-400/10" : "border-cyan-400/20",
        )}
      />
      <div
        className={cn(
          "absolute left-[10%] top-[22%] h-44 w-44 rounded-full border",
          dark ? "border-fuchsia-400/10" : "border-fuchsia-400/20",
        )}
      />
      <div
        className={cn(
          "absolute right-[8%] top-[12%] h-72 w-72 rounded-full border",
          dark ? "border-white/5" : "border-slate-300/50",
        )}
      />

      {[
        { left: "14%", top: "28%" },
        { left: "24%", top: "20%" },
        { left: "76%", top: "24%" },
        { left: "84%", top: "32%" },
        { left: "68%", top: "74%" },
        { left: "20%", top: "76%" },
      ].map((dot, index) => (
        <div
          key={`${dot.left}-${dot.top}`}
          className={cn(
            "absolute h-2.5 w-2.5 rounded-full",
            index % 2 === 0
              ? dark
                ? "bg-cyan-300/55 shadow-[0_0_20px_rgba(34,211,238,0.25)]"
                : "bg-cyan-500/55 shadow-[0_0_18px_rgba(34,211,238,0.18)]"
              : dark
                ? "bg-fuchsia-300/55 shadow-[0_0_20px_rgba(244,114,182,0.25)]"
                : "bg-fuchsia-500/55 shadow-[0_0_18px_rgba(236,72,153,0.18)]",
          )}
          style={{ left: dot.left, top: dot.top }}
        />
      ))}

      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M14 28 L24 20 L38 26"
          fill="none"
          stroke={dark ? "rgba(34,211,238,0.16)" : "rgba(8,145,178,0.18)"}
          strokeWidth="0.18"
        />
        <path
          d="M76 24 L84 32 L90 46"
          fill="none"
          stroke={dark ? "rgba(244,114,182,0.16)" : "rgba(190,24,93,0.18)"}
          strokeWidth="0.18"
        />
        <path
          d="M20 76 L34 66 L48 70"
          fill="none"
          stroke={dark ? "rgba(255,255,255,0.08)" : "rgba(71,85,105,0.14)"}
          strokeWidth="0.18"
        />
      </svg>
    </div>
  );
}

function DoodleBackdrop({ dark }: { dark: boolean }) {
  const strokeA = dark ? "rgba(244,114,182,0.16)" : "rgba(219,39,119,0.16)";
  const strokeB = dark ? "rgba(34,211,238,0.16)" : "rgba(14,165,233,0.16)";
  const strokeC = dark ? "rgba(255,255,255,0.09)" : "rgba(71,85,105,0.14)";

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M5 12 C 10 9, 12 16, 16 12 S 22 9, 25 14"
          fill="none"
          stroke={strokeA}
          strokeWidth="0.22"
          strokeLinecap="round"
        />
        <path
          d="M82 14 C 86 11, 92 16, 96 12"
          fill="none"
          stroke={strokeB}
          strokeWidth="0.22"
          strokeLinecap="round"
        />
        <path
          d="M8 78 C 12 74, 18 82, 24 78"
          fill="none"
          stroke={strokeC}
          strokeWidth="0.22"
          strokeLinecap="round"
        />
        <path
          d="M76 82 C 82 76, 90 86, 96 78"
          fill="none"
          stroke={strokeA}
          strokeWidth="0.22"
          strokeLinecap="round"
        />
        <path
          d="M58 8 q 2 -3 4 0 q 2 3 4 0"
          fill="none"
          stroke={strokeB}
          strokeWidth="0.18"
          strokeLinecap="round"
        />
        <path
          d="M36 88 q 2 -3 4 0 q 2 3 4 0"
          fill="none"
          stroke={strokeC}
          strokeWidth="0.18"
          strokeLinecap="round"
        />
      </svg>

      {[
        { left: "9%", top: "18%", rotate: "-8deg", color: strokeA },
        { left: "86%", top: "22%", rotate: "14deg", color: strokeB },
        { left: "15%", top: "84%", rotate: "8deg", color: strokeC },
        { left: "88%", top: "76%", rotate: "-12deg", color: strokeA },
      ].map((mark) => (
        <div
          key={`${mark.left}-${mark.top}`}
          className="absolute text-xl font-semibold"
          style={{
            left: mark.left,
            top: mark.top,
            transform: `rotate(${mark.rotate})`,
            color: mark.color,
          }}
        >
          ✦
        </div>
      ))}
    </div>
  );
}

function LightTrails({ dark }: { dark: boolean }) {
  const trails = [
    {
      path: "M-10 22 C 14 12, 28 34, 50 24 S 86 10, 110 26",
      duration: 18,
      delay: 0,
      color: dark ? "rgba(34,211,238,0.22)" : "rgba(8,145,178,0.18)",
      particle: dark ? "rgba(165,243,252,0.9)" : "rgba(6,182,212,0.85)",
    },
    {
      path: "M-10 68 C 12 82, 30 56, 54 66 S 88 82, 110 60",
      duration: 22,
      delay: 3,
      color: dark ? "rgba(244,114,182,0.2)" : "rgba(236,72,153,0.18)",
      particle: dark ? "rgba(251,207,232,0.92)" : "rgba(244,114,182,0.85)",
    },
    {
      path: "M-10 44 C 16 32, 30 48, 48 42 S 80 36, 110 48",
      duration: 20,
      delay: 6,
      color: dark ? "rgba(255,255,255,0.1)" : "rgba(71,85,105,0.12)",
      particle: dark ? "rgba(255,255,255,0.78)" : "rgba(148,163,184,0.72)",
    },
  ];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        {trails.map((trail) => (
          <path
            key={trail.path}
            d={trail.path}
            fill="none"
            stroke={trail.color}
            strokeWidth="0.22"
            strokeLinecap="round"
          />
        ))}
      </svg>

      {trails.map((trail, index) => (
        <motion.div
          key={`${trail.path}-particle`}
          className="absolute left-0 top-0 h-full w-full"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 1, 1, 0] }}
          transition={{
            duration: trail.duration,
            delay: trail.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <motion.div
            className="absolute h-2.5 w-2.5 rounded-full blur-[1px]"
            animate={{
              offsetDistance: ["0%", "100%"],
            }}
            transition={{
              duration: trail.duration,
              delay: trail.delay,
              repeat: Infinity,
              ease: "linear",
            }}
            // @ts-expect-error offsetPath is not typed in React CSSProperties
            style={{
              background: trail.particle,
              boxShadow: `0 0 18px ${trail.particle}`,
              offsetPath: `path("${trail.path}")`,
              offsetRotate: "0deg",
            }}
          />

          {[0.18, 0.42, 0.7].map((trailStop) => (
            <motion.div
              key={`${index}-${trailStop}`}
              className="absolute h-1.5 w-1.5 rounded-full"
              animate={{
                offsetDistance: [`${Math.max(0, trailStop * 100 - 18)}%`, `${Math.min(100, trailStop * 100 + 18)}%`],
                opacity: [0, 0.8, 0],
              }}
              transition={{
                duration: trail.duration * 0.72,
                delay: trail.delay + trailStop * 3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              // @ts-expect-error offsetPath is not typed in React CSSProperties
              style={{
                background: trail.particle,
                boxShadow: `0 0 14px ${trail.particle}`,
                offsetPath: `path("${trail.path}")`,
                offsetRotate: "0deg",
              }}
            />
          ))}
        </motion.div>
      ))}
    </div>
  );
}

function ProjectLinks({
  github,
  product,
  dark,
}: {
  github?: string;
  product?: string;
  dark?: boolean;
}) {
  if (!github && !product) return null;

  return (
    <div className="mt-6 flex flex-wrap gap-3">
      {github ? (
        <a
          href={github}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-md ${
            dark
              ? "border-white/15 bg-white/5 text-slate-200 hover:border-fuchsia-400/40"
              : "border-slate-200 bg-white text-slate-700 hover:border-fuchsia-200"
          }`}
        >
          <Github className="h-4 w-4" /> GitHub
        </a>
      ) : null}

      {product ? (
        <a
          href={product}
          target="_blank"
          rel="noreferrer"
          className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition hover:-translate-y-0.5 hover:shadow-md ${
            dark
              ? "border-white/15 bg-white/5 text-slate-200 hover:border-cyan-400/40"
              : "border-slate-200 bg-white text-slate-700 hover:border-cyan-200"
          }`}
        >
          <ExternalLink className="h-4 w-4" /> Live Demo
        </a>
      ) : null}
    </div>
  );
}

function ProjectModal({
  project,
  onClose,
  dark,
}: {
  project: (typeof projects)[number] | null;
  onClose: () => void;
  dark: boolean;
}) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.28 }}
            onClick={(e) => e.stopPropagation()}
            className={`relative w-full max-w-3xl rounded-[30px] border p-7 shadow-2xl md:p-8 ${
              dark
                ? "border-white/10 bg-slate-950 text-white"
                : "border-slate-200 bg-white text-slate-950"
            }`}
          >
            <button
              onClick={onClose}
              className={`absolute right-5 top-5 rounded-full border p-2 transition ${
                dark
                  ? "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <div
                className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                  dark
                    ? "border-white/10 bg-white/5 text-slate-300"
                    : "border-slate-200 bg-slate-50 text-slate-500"
                }`}
              >
                <project.icon className="h-3.5 w-3.5" />
                {project.type}
              </div>

              <h3 className="mt-4 text-3xl font-semibold tracking-tight">
                {project.title}
              </h3>

              <div
                className={`mt-2 text-sm ${
                  dark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                {project.period}
              </div>

              <p
                className={`mt-6 text-sm leading-8 md:text-base ${
                  dark ? "text-slate-300" : "text-slate-600"
                }`}
              >
                {project.summary}
              </p>

              <div className="mt-6">
                <div
                  className={`text-sm font-semibold ${
                    dark ? "text-white" : "text-slate-900"
                  }`}
                >
                  Technical Highlights
                </div>
                <ul
                  className={`mt-3 space-y-3 text-sm leading-7 ${
                    dark ? "text-slate-300" : "text-slate-700"
                  }`}
                >
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-3">
                      <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-violet-400" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 rounded-2xl border border-violet-400/20 bg-violet-500/5 p-4">
                <div
                  className={`text-sm font-semibold ${
                    dark ? "text-white" : "text-slate-900"
                  }`}
                >
                  Project Impact
                </div>
                <div
                  className={`mt-2 text-sm leading-7 ${
                    dark ? "text-slate-300" : "text-slate-600"
                  }`}
                >
                  {project.impact}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.tags.map((tag, tagIndex) => (
                  <span
                    key={tag}
                    className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                      tagIndex % 2 === 0
                        ? dark
                          ? "border border-fuchsia-400/20 bg-fuchsia-500/10 text-fuchsia-200"
                          : "border border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700"
                        : dark
                        ? "border border-cyan-400/20 bg-cyan-500/10 text-cyan-200"
                        : "border border-cyan-200 bg-cyan-50 text-cyan-700"
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <ProjectLinks
                github={project.github}
                product={project.product}
                dark={dark}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function PortfolioReimagined() {
  const [entered, setEntered] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [loading, setLoading] = useState(true);
  const [loaderIndex, setLoaderIndex] = useState(0);
  const [projectHoverActive, setProjectHoverActive] = useState(false);
  const [selectedProject, setSelectedProject] = useState<
    (typeof projects)[number] | null
  >(null);

  const year = useMemo(() => new Date().getFullYear(), []);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1800);
    const wordTimer = setInterval(() => {
      setLoaderIndex((prev) => (prev + 1) % loaderWords.length);
    }, 420);

    return () => {
      clearTimeout(timer);
      clearInterval(wordTimer);
    };
  }, []);

  const isDark = theme === "dark";

  const shellClass = isDark
    ? "min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(217,70,239,0.16),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(34,211,238,0.14),_transparent_26%),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,0.16),_transparent_30%),linear-gradient(to_bottom,_#050816,_#0b1020_45%,_#0f172a)] text-slate-100"
    : "min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_top_left,_rgba(217,70,239,0.14),_transparent_28%),radial-gradient(circle_at_top_right,_rgba(34,211,238,0.16),_transparent_26%),radial-gradient(circle_at_bottom_left,_rgba(99,102,241,0.14),_transparent_30%),linear-gradient(to_bottom,_#fcfcff,_#f5f7fb_45%,_#eef4ff)] text-slate-900";

  return (
    <div className={shellClass}>
      <AnimatePresence>
        {loading && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.45 } }}
            className={`fixed inset-0 z-[120] flex flex-col items-center justify-center ${
              isDark ? "bg-slate-950" : "bg-white"
            }`}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
              className="relative h-24 w-24"
            >
              <div
                className={`absolute inset-0 rounded-full border-4 ${
                  isDark ? "border-white/10" : "border-slate-200"
                }`}
              />
              <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-fuchsia-500 border-r-cyan-500" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 text-center"
            >
              <div
                className={`text-sm uppercase tracking-[0.35em] ${
                  isDark ? "text-slate-400" : "text-slate-500"
                }`}
              >
                Loading Portfolio
              </div>
              <div
                className={`mt-3 text-2xl font-semibold ${
                  isDark ? "text-white" : "text-slate-900"
                }`}
              >
                {loaderWords[loaderIndex]}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        dark={isDark}
      />

      <AnimatePresence mode="wait">
        {!entered ? (
          <motion.section
            key="intro"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.6 }}
            className="relative flex min-h-screen items-center justify-center overflow-hidden px-6"
          >
            <motion.div
              className="absolute -left-24 top-20 h-80 w-80 rounded-full bg-fuchsia-300/30 blur-3xl"
              animate={{ y: [0, -16, 0], x: [0, 10, 0] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-10 right-0 h-80 w-80 rounded-full bg-cyan-300/30 blur-3xl"
              animate={{ y: [0, 18, 0], x: [0, -8, 0] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute right-1/4 top-1/3 h-56 w-56 rounded-full bg-indigo-300/20 blur-3xl"
              animate={{ scale: [1, 1.08, 1], opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
            />
            <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(255,255,255,0.18),transparent_38%,rgba(244,114,182,0.08)_72%,transparent)]" />
            <div
              className={cn(
                "absolute inset-x-0 bottom-0 h-56",
                isDark
                  ? "bg-[linear-gradient(to_top,rgba(15,23,42,0.78),transparent)]"
                  : "bg-[linear-gradient(to_top,rgba(255,255,255,0.8),transparent)]",
              )}
            />
            <SakuraPetals dark={isDark} variant="hero" />

            <motion.button
              whileTap={{ scale: 0.96 }}
              whileHover={{ y: -2 }}
              onClick={() => setTheme(isDark ? "light" : "dark")}
              className={`absolute right-6 top-6 z-20 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm shadow-lg backdrop-blur-xl ${
                isDark
                  ? "border-white/10 bg-white/5 text-slate-200"
                  : "border-slate-200 bg-white/80 text-slate-700"
              }`}
            >
              {isDark ? (
                <SunMedium className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
              {isDark ? "Light" : "Dark"}
            </motion.button>

            <motion.div
              initial={{ y: 28, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.7 }}
              className={`relative z-10 mx-auto w-full max-w-6xl rounded-[36px] border p-8 shadow-[0_24px_80px_rgba(91,33,182,0.12)] backdrop-blur-2xl md:p-14 overflow-visible ${
                isDark
                  ? "border-white/10 bg-white/5"
                  : "border-white/70 bg-white/70"
              }`}
            >
              <div className="pointer-events-none absolute inset-0 rounded-[36px] bg-[linear-gradient(145deg,rgba(255,255,255,0.16),transparent_26%,transparent_70%,rgba(244,114,182,0.08))]" />
              <div className="grid items-center gap-12 md:grid-cols-[1.15fr,0.85fr]">
                <div>
                  <motion.div
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25, duration: 0.55 }}
                    className={`mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium shadow-sm ${
                      isDark
                        ? "border-white/10 bg-white/5 text-slate-300"
                        : "border-slate-200 bg-white/85 text-slate-600"
                    }`}
                  >
                    <Sparkles className="h-4 w-4 text-fuchsia-600" />
                    Portfolio / CV Experience
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.6 }}
                    className={`max-w-3xl text-4xl font-semibold tracking-tight leading-[1.15] md:text-6xl md:leading-[1.12] pb-2 ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    <span className="block">Le The Vinh</span>
                    <GradientRole text="AI Engineer · Data Intelligence" />
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38, duration: 0.6 }}
                    className={`mt-6 max-w-2xl text-base leading-8 md:text-lg ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    Information Systems student at UIT focused on data
                    intelligence and AI system design. I build high-performance
                    backend systems and automated pipelines, delivering scalable
                    AI solutions for ERP, finance, and education.
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.42, duration: 0.55 }}
                    className="mt-6 flex flex-wrap gap-3"
                  >
                    {[
                      "Data Intelligence",
                      "RAG Systems",
                      "Backend APIs",
                    ].map((item, index) => (
                      <span
                        key={item}
                        className={cn(
                          "rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em]",
                          index === 1
                            ? isDark
                              ? "border-cyan-400/20 bg-cyan-400/10 text-cyan-100"
                              : "border-cyan-200 bg-cyan-50 text-cyan-700"
                            : isDark
                              ? "border-white/10 bg-white/5 text-slate-200"
                              : "border-slate-200 bg-white/85 text-slate-700",
                        )}
                      >
                        {item}
                      </span>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.46, duration: 0.6 }}
                    className="mt-8 flex flex-wrap gap-3"
                  >
                    <Button
                      onClick={() => setEntered(true)}
                      className="rounded-full bg-slate-950 px-6 py-6 text-white hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                    >
                      Enter Portfolio <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>

                    <Button
                      variant="outline"
                      className={`rounded-full px-6 py-6 ${
                        isDark
                          ? "border-white/15 bg-white/5 text-slate-200 hover:bg-white/10"
                          : "border-slate-300 bg-white/80 text-slate-700 hover:bg-slate-50"
                      }`}
                      onClick={() =>
                        window.scrollTo({
                          top: document.body.scrollHeight,
                          behavior: "smooth",
                        })
                      }
                    >
                      Quick Contact
                    </Button>
                  </motion.div>

                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.54, duration: 0.6 }}
                    className="mt-8 grid gap-3 sm:grid-cols-3"
                  >
                    {[
                      { label: "Projects", value: "9+" },
                      { label: "Awards", value: "8" },
                      { label: "Focus", value: "AI Systems" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className={cn(
                          "rounded-2xl border px-4 py-4 shadow-sm backdrop-blur-xl",
                          isDark
                            ? "border-white/10 bg-white/5"
                            : "border-white/70 bg-white/75",
                        )}
                      >
                        <div
                          className={cn(
                            "text-[11px] font-semibold uppercase tracking-[0.22em]",
                            isDark ? "text-slate-400" : "text-slate-500",
                          )}
                        >
                          {item.label}
                        </div>
                        <div
                          className={cn(
                            "mt-2 text-xl font-semibold",
                            isDark ? "text-white" : "text-slate-950",
                          )}
                        >
                          {item.value}
                        </div>
                      </div>
                    ))}
                  </motion.div>
                </div>

                <motion.div
                  initial={{ opacity: 0, x: 18 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.28, duration: 0.65 }}
                  className="grid gap-4"
                >
                  <Card
                    className={`rounded-3xl border shadow-xl ${
                      isDark
                        ? "border-white/10 bg-white/5"
                        : "border-slate-200/80 bg-white/85"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="mb-4 flex items-center justify-between">
                        <div
                          className={cn(
                            "rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]",
                            isDark
                              ? "bg-white/5 text-slate-400"
                              : "bg-slate-100 text-slate-500",
                          )}
                        >
                          Strategic Layer
                        </div>
                        <Sparkles className="h-4 w-4 text-fuchsia-500" />
                      </div>
                      <div
                        className={`text-sm font-semibold ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        Core Focus
                      </div>
                      <div
                        className={`mt-3 text-2xl font-semibold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        Data Intelligence + Applied AI
                      </div>
                      <p
                        className={`mt-3 text-sm leading-7 ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        Backend services, retrieval systems, computer vision,
                        and scalable AI/ML product engineering.
                      </p>
                    </CardContent>
                  </Card>

                  <Card
                    className={`rounded-3xl border shadow-xl ${
                      isDark
                        ? "border-white/10 bg-gradient-to-br from-fuchsia-500/10 via-violet-500/10 to-cyan-500/10"
                        : "border-slate-200/80 bg-gradient-to-br from-fuchsia-50 via-violet-50 to-cyan-50"
                    }`}
                  >
                    <CardContent className="p-6">
                      <div className="mb-4 flex items-center justify-between">
                        <div
                          className={cn(
                            "rounded-full px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.2em]",
                            isDark
                              ? "bg-white/5 text-slate-400"
                              : "bg-white/70 text-slate-500",
                          )}
                        >
                          Recognition
                        </div>
                        <Award className="h-4 w-4 text-cyan-500" />
                      </div>
                      <div
                        className={`text-sm font-semibold ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        Latest Highlight
                      </div>
                      <div
                        className={`mt-3 text-lg font-semibold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        Top 1 talented intern
                      </div>
                      <p
                        className={`mt-2 text-sm leading-7 ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        IT Accelators from Netcompany (2026).
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              </div>
            </motion.div>
          </motion.section>
        ) : (
          <motion.div
            key="portfolio"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="relative isolate"
          >
            <div
              className={cn(
                "absolute inset-0 -z-10 transition-opacity duration-300",
                projectHoverActive ? "opacity-[0.14]" : "opacity-100",
              )}
            >
              <SignalBackdrop dark={isDark} />
              <DoodleBackdrop dark={isDark} />
              <LightTrails dark={isDark} />
              <SakuraPetals dark={isDark} variant="ambient" />
            </div>
            <header
              className={`sticky top-0 z-40 border-b backdrop-blur-2xl ${
                isDark
                  ? "border-white/10 bg-slate-950/60"
                  : "border-slate-200/80 bg-white/70"
              }`}
            >
              <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div
                    className={`text-lg font-semibold tracking-tight ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    Le The Vinh
                  </div>
                  <div
                    className={`text-sm ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    AI Engineer · Data Intelligence · Backend Systems
                  </div>
                </motion.div>

                <div className="hidden items-center gap-5 md:flex">
                  <a
                    href="#about"
                    className={`text-sm transition ${
                      isDark
                        ? "text-slate-300 hover:text-fuchsia-300"
                        : "text-slate-600 hover:text-fuchsia-700"
                    }`}
                  >
                    About
                  </a>
                  <a
                    href="#skills"
                    className={`text-sm transition ${
                      isDark
                        ? "text-slate-300 hover:text-fuchsia-300"
                        : "text-slate-600 hover:text-fuchsia-700"
                    }`}
                  >
                    Skills
                  </a>
                  <a
                    href="#projects"
                    className={`text-sm transition ${
                      isDark
                        ? "text-slate-300 hover:text-fuchsia-300"
                        : "text-slate-600 hover:text-fuchsia-700"
                    }`}
                  >
                    Projects
                  </a>
                  <a
                    href="#awards"
                    className={`text-sm transition ${
                      isDark
                        ? "text-slate-300 hover:text-fuchsia-300"
                        : "text-slate-600 hover:text-fuchsia-700"
                    }`}
                  >
                    Awards
                  </a>
                  <a
                    href="#contact"
                    className={`text-sm transition ${
                      isDark
                        ? "text-slate-300 hover:text-fuchsia-300"
                        : "text-slate-600 hover:text-fuchsia-700"
                    }`}
                  >
                    Contact
                  </a>
                </div>

                <button
                  onClick={() => setTheme(isDark ? "light" : "dark")}
                  className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm transition ${
                    isDark
                      ? "border-white/10 bg-white/5 text-slate-200 hover:bg-white/10"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {isDark ? (
                    <SunMedium className="h-4 w-4" />
                  ) : (
                    <Moon className="h-4 w-4" />
                  )}
                  {isDark ? "Light" : "Dark"}
                </button>
              </div>
            </header>

            <main>
              <section className="mx-auto grid max-w-7xl gap-8 px-6 py-20 md:grid-cols-[1.05fr,0.95fr] md:py-24">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <div
                    className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold uppercase tracking-[0.24em] ${
                      isDark
                        ? "border-white/10 bg-white/5 text-slate-300"
                        : "border-slate-200 bg-white/85 text-slate-500"
                    }`}
                  >
                    <Rocket className="h-4 w-4 text-fuchsia-600" />
                    Portfolio
                  </div>

                  <h1
                    className={`mt-6 text-4xl font-semibold tracking-tight md:text-6xl md:leading-[1.05] ${
                      isDark ? "text-white" : "text-slate-950"
                    }`}
                  >
                    Building AI systems that are scalable, useful, and
                    deployment-ready.
                  </h1>

                  <p
                    className={`mt-6 max-w-2xl text-base leading-8 md:text-lg ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    I am an AI Engineer and UIT Information Systems student
                    focused on data intelligence, backend services, automated
                    pipelines, semantic retrieval, and production-minded system
                    design across ERP, finance, and education.
                  </p>

                  <div className="mt-8 flex flex-wrap gap-3">
                    {skills.slice(0, 6).map((skill, idx) => (
                      <motion.span
                        key={skill.name}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 0.12 + idx * 0.05,
                          duration: 0.35,
                        }}
                        className={`rounded-full border px-4 py-2 text-sm shadow-sm ${
                          isDark
                            ? "border-white/10 bg-white/5 text-slate-200"
                            : "border-slate-200 bg-white/85 text-slate-700"
                        }`}
                      >
                        {skill.name}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                <div className="grid gap-4 sm:grid-cols-2">
                  {[
                    { icon: Brain, title: "Profile", value: "AI Engineer" },
                    { icon: Code2, title: "Core Stack", value: "Python, TypeScript, NestJS" },
                    { icon: Shield, title: "Strength", value: "Data Intelligence + ML Systems" },
                    { icon: GraduationCap, title: "Education", value: "UIT - VNUHCM" },
                  ].map((item, idx) => (
                    <motion.div
                      key={item.title}
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.08 * idx, duration: 0.45 }}
                    >
                      <Card
                        className={`rounded-3xl border shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-2xl ${
                          isDark
                            ? "border-white/10 bg-white/5"
                            : "border-slate-200/80 bg-white/90"
                        }`}
                      >
                        <CardContent className="p-6">
                          <item.icon className="h-5 w-5 text-violet-500" />
                          <div
                            className={`mt-4 text-xs uppercase tracking-[0.2em] ${
                              isDark ? "text-slate-400" : "text-slate-500"
                            }`}
                          >
                            {item.title}
                          </div>
                          <div
                            className={`mt-2 text-lg font-semibold ${
                              isDark ? "text-white" : "text-slate-900"
                            }`}
                          >
                            {item.value}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </section>

              <section id="about" className="mx-auto max-w-7xl px-6 py-6 md:py-12">
                <SectionTitle
                  eyebrow="About"
                  title="A profile shaped by systems, data, and deployment"
                  description="My work sits at the intersection of product thinking, applied AI engineering, and backend system design."
                  dark={isDark}
                />

                <div className="grid gap-6 md:grid-cols-[1.1fr,0.9fr]">
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <Card
                      className={`rounded-[28px] border shadow-xl ${
                        isDark
                          ? "border-white/10 bg-white/5"
                          : "border-slate-200/80 bg-white/90"
                      }`}
                    >
                      <CardContent className="p-7 md:p-8">
                        <p
                          className={`text-sm leading-8 md:text-base ${
                            isDark ? "text-slate-300" : "text-slate-600"
                          }`}
                        >
                          My strongest area is end-to-end AI system
                          construction: turning raw data, models, and product
                          requirements into usable services. I care about
                          pipeline design, retrieval quality, backend
                          performance, and real-world deployability more than
                          isolated model demos.
                        </p>

                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                          <motion.div
                            whileHover={{ y: -4 }}
                            className={`rounded-2xl border p-5 ${
                              isDark
                                ? "border-white/10 bg-white/5"
                                : "border-slate-200 bg-slate-50"
                            }`}
                          >
                            <div
                              className={`text-sm font-semibold ${
                                isDark ? "text-white" : "text-slate-900"
                              }`}
                            >
                              Engineering style
                            </div>
                            <div
                              className={`mt-2 text-sm leading-7 ${
                                isDark ? "text-slate-300" : "text-slate-600"
                              }`}
                            >
                              System design, analytics APIs, ETL pipelines,
                              semantic retrieval, model integration, and
                              deployment-aware optimization.
                            </div>
                          </motion.div>

                          <motion.div
                            whileHover={{ y: -4 }}
                            className={`rounded-2xl border p-5 ${
                              isDark
                                ? "border-white/10 bg-white/5"
                                : "border-slate-200 bg-slate-50"
                            }`}
                          >
                            <div
                              className={`text-sm font-semibold ${
                                isDark ? "text-white" : "text-slate-900"
                              }`}
                            >
                              Collaboration style
                            </div>
                            <div
                              className={`mt-2 text-sm leading-7 ${
                                isDark ? "text-slate-300" : "text-slate-600"
                              }`}
                            >
                              Ownership-oriented, fast-moving, and comfortable
                              operating across research, backend, and product
                              implementation layers.
                            </div>
                          </motion.div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <motion.div
                    id="skills"
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <Card
                      className={`rounded-[28px] border shadow-xl ${
                        isDark
                          ? "border-white/10 bg-gradient-to-b from-white/5 to-fuchsia-500/5"
                          : "border-slate-200/80 bg-gradient-to-b from-white to-fuchsia-50/40"
                      }`}
                    >
                      <CardContent className="p-7 md:p-8">
                        <div
                          className={`mb-4 text-sm font-semibold uppercase tracking-[0.22em] ${
                            isDark ? "text-slate-400" : "text-slate-500"
                          }`}
                        >
                          Skills
                        </div>

                        <div className="grid gap-3 sm:grid-cols-2">
                          {skills.map((skill) => (
                            <motion.div
                              key={skill.name}
                              whileHover={{ y: -3, scale: 1.01 }}
                              className={`flex items-center gap-3 rounded-2xl border p-4 ${
                                isDark
                                  ? "border-white/10 bg-white/5"
                                  : "border-slate-200 bg-white"
                              }`}
                            >
                              <skill.icon className="h-4 w-4 text-violet-500" />
                              <span
                                className={`text-sm font-medium ${
                                  isDark ? "text-slate-200" : "text-slate-700"
                                }`}
                              >
                                {skill.name}
                              </span>
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                </div>
              </section>

              <section id="projects" className="mx-auto max-w-7xl px-6 py-16">
                <SectionTitle
                  eyebrow="Selected Work"
                  title="Projects that define my engineering profile"
                  description="A curated selection of work across data intelligence, retrieval systems, computer vision, and AI-powered product development."
                  dark={isDark}
                />

                <div className="grid gap-6 md:grid-cols-2">
                  {projects.map((project, index) => {
                    const Icon = project.icon;
                    return (
                      <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 22, scale: 0.98 }}
                        whileInView={{ opacity: 1, y: 0, scale: 1 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{ duration: 0.5, delay: index * 0.05 }}
                        whileHover={{ y: -6 }}
                      >
                        <Card
                          onMouseEnter={() => setProjectHoverActive(true)}
                          onMouseLeave={() => setProjectHoverActive(false)}
                          onFocus={() => setProjectHoverActive(true)}
                          onBlur={() => setProjectHoverActive(false)}
                          className={`group h-full rounded-[28px] border shadow-xl transition duration-300 hover:shadow-[0_24px_60px_rgba(91,33,182,0.10)] ${
                            isDark
                              ? "border-white/10 bg-white/5"
                              : "border-slate-200/80 bg-white/92"
                          }`}
                        >
                          <CardContent className="flex h-full flex-col p-7">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <div
                                  className={`inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] ${
                                    isDark
                                      ? "border-white/10 bg-white/5 text-slate-300"
                                      : "border-slate-200 bg-slate-50 text-slate-500"
                                  }`}
                                >
                                  <Icon className="h-3.5 w-3.5 text-violet-500" />
                                  {project.type}
                                </div>

                                <h3
                                  className={`mt-4 text-2xl font-semibold tracking-tight ${
                                    isDark ? "text-white" : "text-slate-950"
                                  }`}
                                >
                                  {project.title}
                                </h3>

                                <div
                                  className={`mt-2 text-sm ${
                                    isDark ? "text-slate-400" : "text-slate-500"
                                  }`}
                                >
                                  {project.period}
                                </div>
                              </div>

                              <button
                                onClick={() => setSelectedProject(project)}
                                className={`rounded-full border p-2 transition group-hover:scale-105 ${
                                  isDark
                                    ? "border-white/10 bg-white/5 hover:border-fuchsia-400/30 hover:bg-fuchsia-500/10"
                                    : "border-slate-200 bg-white hover:border-fuchsia-200 hover:bg-fuchsia-50"
                                }`}
                              >
                                <ExternalLink
                                  className={`h-4 w-4 ${
                                    isDark
                                      ? "text-slate-300 hover:text-fuchsia-300"
                                      : "text-slate-500"
                                  }`}
                                />
                              </button>
                            </div>

                            <p
                              className={`mt-5 text-sm leading-7 ${
                                isDark ? "text-slate-300" : "text-slate-600"
                              }`}
                            >
                              {project.summary}
                            </p>

                            <ul
                              className={`mt-5 space-y-3 text-sm leading-7 ${
                                isDark ? "text-slate-300" : "text-slate-700"
                              }`}
                            >
                              {project.points.slice(0, 2).map((point) => (
                                <li key={point} className="flex gap-3">
                                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-full bg-violet-400" />
                                  <span>{point}</span>
                                </li>
                              ))}
                            </ul>

                            <div className="mt-6 flex flex-wrap gap-2">
                              {project.tags.map((tag, tagIndex) => (
                                <span
                                  key={tag}
                                  className={`rounded-full px-3 py-1.5 text-xs font-medium ${
                                    tagIndex % 2 === 0
                                      ? isDark
                                        ? "border border-fuchsia-400/20 bg-fuchsia-500/10 text-fuchsia-200"
                                        : "border border-fuchsia-200 bg-fuchsia-50 text-fuchsia-700"
                                      : isDark
                                      ? "border border-cyan-400/20 bg-cyan-500/10 text-cyan-200"
                                      : "border border-cyan-200 bg-cyan-50 text-cyan-700"
                                  }`}
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>

                            <ProjectLinks
                              github={project.github}
                              product={project.product}
                              dark={isDark}
                            />
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
                </div>
              </section>

              <section id="awards" className="mx-auto max-w-7xl px-6 py-8 md:py-16">
                <SectionTitle
                  eyebrow="Recognition"
                  title="Awards, education, and additional credentials"
                  description="A concise view of academic background, competitive achievements, and supporting qualifications."
                  dark={isDark}
                />

                <div className="grid gap-6 md:grid-cols-[1fr,1fr]">
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                  >
                    <Card
                      className={`rounded-[28px] border shadow-xl ${
                        isDark
                          ? "border-white/10 bg-white/5"
                          : "border-slate-200/80 bg-white/92"
                      }`}
                    >
                      <CardContent className="p-7 md:p-8">
                        <div className="mb-5 flex items-center gap-3">
                          <Award className="h-5 w-5 text-fuchsia-600" />
                          <div
                            className={`text-lg font-semibold ${
                              isDark ? "text-white" : "text-slate-900"
                            }`}
                          >
                            Awards
                          </div>
                        </div>

                        <div className="space-y-4">
                          {awards.map((award, idx) => (
                            <motion.div
                              key={award}
                              initial={{ opacity: 0, x: -8 }}
                              whileInView={{ opacity: 1, x: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: idx * 0.05 }}
                              className={`rounded-2xl border p-4 text-sm leading-7 ${
                                isDark
                                  ? "border-white/10 bg-white/5 text-slate-300"
                                  : "border-slate-200 bg-slate-50 text-slate-700"
                              }`}
                            >
                              {award}
                            </motion.div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>

                  <div className="grid gap-6">
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <Card
                        className={`rounded-[28px] border shadow-xl ${
                          isDark
                            ? "border-white/10 bg-white/5"
                            : "border-slate-200/80 bg-white/92"
                        }`}
                      >
                        <CardContent className="p-7 md:p-8">
                          <div className="mb-5 flex items-center gap-3">
                            <GraduationCap className="h-5 w-5 text-cyan-500" />
                            <div
                              className={`text-lg font-semibold ${
                                isDark ? "text-white" : "text-slate-900"
                              }`}
                            >
                              Education
                            </div>
                          </div>

                          <div
                            className={`rounded-2xl border p-5 ${
                              isDark
                                ? "border-white/10 bg-white/5"
                                : "border-slate-200 bg-slate-50"
                            }`}
                          >
                            <div
                              className={`text-base font-semibold ${
                                isDark ? "text-white" : "text-slate-900"
                              }`}
                            >
                              Information Systems
                            </div>
                            <div
                              className={`mt-1 text-sm ${
                                isDark ? "text-slate-400" : "text-slate-500"
                              }`}
                            >
                              University of Information Technology (UIT - VNUHCM) | 2024 - 2026
                            </div>
                            <div
                              className={`mt-3 text-sm leading-7 ${
                                isDark ? "text-slate-300" : "text-slate-600"
                              }`}
                            >
                              Bachelor of Information Systems
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <Card
                        className={`rounded-[28px] border shadow-xl ${
                          isDark
                            ? "border-white/10 bg-white/5"
                            : "border-slate-200/80 bg-white/92"
                        }`}
                      >
                        <CardContent className="p-7 md:p-8">
                          <div className="mb-5 flex items-center gap-3">
                            <Briefcase className="h-5 w-5 text-violet-500" />
                            <div
                              className={`text-lg font-semibold ${
                                isDark ? "text-white" : "text-slate-900"
                              }`}
                            >
                              Experience
                            </div>
                          </div>

                          <div className="space-y-4">
                            {experiences.map((role) => (
                              <div
                                key={`${role.company}-${role.title}`}
                                className={`rounded-2xl border p-5 ${
                                  isDark
                                    ? "border-white/10 bg-white/5"
                                    : "border-slate-200 bg-slate-50"
                                }`}
                              >
                                <div
                                  className={`text-base font-semibold ${
                                    isDark ? "text-white" : "text-slate-900"
                                  }`}
                                >
                                  {role.title} — {role.company}
                                </div>
                                <div
                                  className={`mt-1 text-sm ${
                                    isDark ? "text-slate-400" : "text-slate-500"
                                  }`}
                                >
                                  {role.period}
                                </div>
                                <div
                                  className={`mt-3 text-sm leading-7 ${
                                    isDark ? "text-slate-300" : "text-slate-600"
                                  }`}
                                >
                                  {role.description}
                                </div>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                    >
                      <Card
                        className={`rounded-[28px] border shadow-xl ${
                          isDark
                            ? "border-white/10 bg-white/5"
                            : "border-slate-200/80 bg-white/92"
                        }`}
                      >
                        <CardContent className="p-7 md:p-8">
                          <div className="mb-5 flex items-center gap-3">
                            <Sparkles className="h-5 w-5 text-fuchsia-500" />
                            <div
                              className={`text-lg font-semibold ${
                                isDark ? "text-white" : "text-slate-900"
                              }`}
                            >
                              Additional
                            </div>
                          </div>

                          <div className="space-y-4">
                            {extras.map((item) => (
                              <div
                                key={item}
                                className={`rounded-2xl border p-4 text-sm leading-7 ${
                                  isDark
                                    ? "border-white/10 bg-white/5 text-slate-300"
                                    : "border-slate-200 bg-slate-50 text-slate-700"
                                }`}
                              >
                                {item}
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </div>
                </div>
              </section>

              <section id="contact" className="mx-auto max-w-7xl px-6 py-16">
                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <Card
                    className={`overflow-hidden rounded-[32px] border shadow-2xl ${
                      isDark
                        ? "border-white/10 bg-gradient-to-br from-slate-950 via-violet-950 to-slate-900 text-white"
                        : "border-slate-200/80 bg-gradient-to-br from-slate-950 via-violet-900 to-slate-800 text-white"
                    }`}
                  >
                    <CardContent className="grid gap-10 p-8 md:grid-cols-[1.1fr,0.9fr] md:p-12">
                      <div>
                        <div className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                          Contact
                        </div>
                        <h3 className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">
                          Let's build something strong and useful.
                        </h3>
                        <p className="mt-5 max-w-xl text-sm leading-8 text-slate-300 md:text-base">
                          I am interested in AI engineering opportunities,
                          project collaborations, and technically challenging
                          product work around automation, traffic intelligence,
                          computer vision, and intelligent systems.
                        </p>
                      </div>

                      <div className="grid gap-4">
                        {[
                          {
                            icon: Mail,
                            label: "Email",
                            value: "lethevinh123457@gmail.com",
                          },
                          {
                            icon: Phone,
                            label: "Phone",
                            value: "0966013783",
                          },
                          {
                            icon: MapPin,
                            label: "Location",
                            value: "Ho Chi Minh City, Vietnam",
                          },
                          {
                            icon: Github,
                            label: "GitHub",
                            value: "https://github.com/Vipersolowkey",
                          },
                        ].map((item) => (
                          <motion.div
                            whileHover={{ y: -3 }}
                            key={item.label}
                            className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
                          >
                            <div className="flex items-center gap-3">
                              <item.icon className="h-4 w-4 text-cyan-300" />
                              <div className="text-sm font-semibold text-white">
                                {item.label}
                              </div>
                            </div>
                            <div className="mt-2 break-all text-sm text-slate-300">
                              {item.value}
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              </section>
            </main>

            <footer
              className={`border-t px-6 py-8 text-center text-sm ${
                isDark
                  ? "border-white/10 text-slate-400"
                  : "border-slate-200/80 text-slate-500"
              }`}
            >
              © {year} Lê Thế Vinh — Portfolio
              <div
                className={`mt-3 flex items-center justify-center gap-2 ${
                  isDark ? "text-slate-500" : "text-slate-400"
                }`}
              >
                <ChevronDown className="h-4 w-4" />
                AI portfolio with theme toggle, motion-driven sections, and
                project deep-dive modals.
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
