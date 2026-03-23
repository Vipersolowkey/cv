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
    title: "UniBuddy",
    period: "2025",
    type: "LLM + Recommendation System",
    icon: Bot,
    summary:
      "Built an AI-native university discovery and application-planning platform that combines semantic retrieval, structured scoring, and GPT-powered strategy generation.",
    points: [
      "Engineered a hybrid ranking pipeline that combines embedding similarity with structured fit signals such as GPA, budget, IELTS, and preference alignment.",
      "Designed a data-enrichment architecture using BrightData, agentic crawling, and live fallback search to continuously expand and refresh university records.",
      "Implemented explainable recommendation outputs with match reasons, competitiveness bands, and application-strategy generation for higher user trust.",
    ],
    impact:
      "Turned fragmented admissions data into a usable decision-support product with explainable matching and strategy generation.",
    tags: ["Next.js", "OpenAI", "Milvus", "BrightData", "Exa", "RAG"],
    github: "https://github.com/handonn2000/UniBuddy",
    product: "https://unibuddy-497965660552.europe-west1.run.app",
  },
  {
    title: "UIT Assistant Exam App",
    period: "2025",
    type: "RAG + Practice Platform",
    icon: Database,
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
    title: "Safe Journey",
    period: "11/2025 - Current",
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
    period: "06/2025 - Present",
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
    period: "05/2025 - Present",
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
  "1st Prize - BrightData Track, LotusHacks x HackHarvard x GenAI Fund Vietnam Hackathon (2026)",
  "5th Place - Cursor Hackathon HCMC (2025)",
  "6th Place - IT Arena Competition (2025)",
  "9th Place - Wecode Challenge, UIT Bootcamp (2025)",
  "Third Prize - Olympic 30/4 Mathematics (2022)",
];

const skills = [
  { name: "Python", icon: Code2 },
  { name: "FastAPI", icon: Server },
  { name: "React", icon: Layers3 },
  { name: "Computer Vision", icon: Cpu },
  { name: "YOLO / Tracking", icon: Radar },
  { name: "RAG Systems", icon: ScanSearch },
  { name: "LangChain", icon: Brain },
  { name: "PostgreSQL", icon: Database },
  { name: "Vector Databases", icon: Database },
  { name: "Real-time Pipelines", icon: Rocket },
  { name: "Model Integration", icon: Shield },
  { name: "API Design", icon: Server },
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
                isDark ? "border-white/10 bg-white/5" : "border-white/70 bg-white/70"
              }`}
            >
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
                    <span className="block">Lê Thế Vinh</span>
                    <GradientRole text="AI Engineer / Systems Builder" />
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38, duration: 0.6 }}
                    className={`mt-6 max-w-2xl text-base leading-8 md:text-lg ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    I build practical AI products across computer vision,
                    automation, traffic intelligence, real-time pipelines, and
                    LLM-powered assistants. This portfolio is designed as a
                    sharper AI-engineer presentation with stronger project
                    framing, richer motion, and a cleaner modern interface.
                  </motion.p>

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
                      <div
                        className={`text-sm font-semibold ${
                          isDark ? "text-slate-400" : "text-slate-500"
                        }`}
                      >
                        Current Focus
                      </div>
                      <div
                        className={`mt-3 text-2xl font-semibold ${
                          isDark ? "text-white" : "text-slate-900"
                        }`}
                      >
                        Applied AI + Real-time Systems
                      </div>
                      <p
                        className={`mt-3 text-sm leading-7 ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        Computer vision, traffic intelligence, RAG applications,
                        and product-minded AI engineering.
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
                        1st Prize - BrightData Track
                      </div>
                      <p
                        className={`mt-2 text-sm leading-7 ${
                          isDark ? "text-slate-300" : "text-slate-600"
                        }`}
                      >
                        LotusHacks x HackHarvard x GenAI Fund Vietnam Hackathon.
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
          >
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
                    Lê Thế Vinh
                  </div>
                  <div
                    className={`text-sm ${
                      isDark ? "text-slate-400" : "text-slate-500"
                    }`}
                  >
                    AI Engineer • Computer Vision • RAG • Real-time Systems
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
                    Building AI systems that are useful, explainable, and
                    deployment-ready.
                  </h1>

                  <p
                    className={`mt-6 max-w-2xl text-base leading-8 md:text-lg ${
                      isDark ? "text-slate-300" : "text-slate-600"
                    }`}
                  >
                    I am an Information Systems student at UIT with hands-on
                    experience in AI product development, real-time computer
                    vision, traffic-related systems, and intelligent assistant
                    platforms. I specialize in integrating models into complete
                    systems rather than treating models as isolated outputs.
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
                    { icon: Brain, title: "Profile", value: "Applied AI Engineer" },
                    { icon: Code2, title: "Core Stack", value: "Python, FastAPI, React" },
                    { icon: Shield, title: "Strength", value: "Real-time System Integration" },
                    { icon: GraduationCap, title: "Education", value: "UIT - Information Systems" },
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
                  title="A profile shaped by systems, not only models"
                  description="My work sits at the intersection of product thinking, real-world deployment, and applied AI engineering."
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
                          My strongest area is end-to-end AI system construction:
                          framing the problem, designing the pipeline, selecting
                          the right retrieval or model strategy, and shipping a
                          usable product. Across education tech and traffic AI,
                          I focus on latency, integration quality,
                          explainability, and operational usefulness.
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
                              System design, API planning, pipeline
                              orchestration, model integration, and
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
                              Fast-moving, ownership-oriented, and comfortable
                              contributing at both architecture and
                              implementation levels.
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
                  description="A curated selection of work across computer vision, traffic intelligence, and AI-powered product systems."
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
                  title="Awards, education, and credibility"
                  description="A concise view of academic background and competitive achievements."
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
                              University of Information Technology (UIT) • 2024 - Current
                            </div>
                            <div
                              className={`mt-3 text-sm leading-7 ${
                                isDark ? "text-slate-300" : "text-slate-600"
                              }`}
                            >
                              Current GPA: 3.1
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
                              Programming Teacher — Algorithmics
                            </div>
                            <div
                              className={`mt-1 text-sm ${
                                isDark ? "text-slate-400" : "text-slate-500"
                              }`}
                            >
                              2024 - Current
                            </div>
                            <div
                              className={`mt-3 text-sm leading-7 ${
                                isDark ? "text-slate-300" : "text-slate-600"
                              }`}
                            >
                              Designed personalized learning plans, developed
                              algorithm-focused teaching materials, and guided
                              students through structured practice, mock exams,
                              and problem-solving strategies to strengthen both
                              technical fundamentals and competitive thinking.
                            </div>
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
                            value: "https://github.com/Vipersolowkey/UIT-app.git",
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
                AI engineer portfolio with theme toggle, richer motion, and
                project deep-dive modals.
              </div>
            </footer>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
