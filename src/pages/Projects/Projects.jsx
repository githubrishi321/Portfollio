import {
  useTransform,
  useSpring,
  motion,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";
import PropTypes from "prop-types";
import { ChevronDown, ArrowLeft } from "lucide-react";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";

import ragChatbotImg from "@/assets/images/projects/rag-chatbot.jpg";
import aiBlogImg from "@/assets/images/projects/ai-blog.jpg";
import ecommerceImg from "@/assets/images/projects/ecommerce.jpg";
import urlShortenerImg from "@/assets/images/projects/url-shortener.jpg";
import schedulrImg from "@/assets/images/projects/schedulr.jpg";

const projects = [
  {
    shortTitle: "RAG Chatbot",
    title: "Grocery Store Knowledge-Base Chatbot (GenAI / RAG)",
    stack: "Node.js · Express.js · LangChain · Google Gemini · Qdrant Vector DB",
    description:
      "A production-ready Retrieval-Augmented Generation (RAG) conversational AI system designed to answer grocery product specifications, real-time availability, and pricing queries strictly grounded in proprietary PDF catalogs and documents, completely eliminating LLM hallucinations.",
    bullets: [
      "Document Ingestion & Chunking: Parsed product PDF documents, chunked text into 1,000-character segments with 200-character overlap using LangChain text splitters to preserve semantic context across chunk boundaries.",
      "Vector Embeddings & Semantic Search: Generated dense high-dimensional embeddings via Google Gemini Embedding APIs and indexed vectors into Qdrant Cloud vector database for rapid cosine similarity retrieval.",
      "Context-Grounded LLM Generation: Formulated dynamic context-augmented prompts fetching the top 5 most relevant document chunks per user query, strictly restricting the Google Gemini model to verified document facts.",
      "Backend Architecture: Built clean REST API endpoints in Node.js & Express.js with query validation, error handling, and structured response streaming.",
    ],
    tags: [
      "Generative AI",
      "RAG Architecture",
      "LangChain",
      "Google Gemini",
      "Qdrant Cloud",
      "Node.js",
      "Express.js",
      "Vector Embeddings",
    ],
    link: ragChatbotImg,
    color: "#22d3ee",
    githubLink: "https://github.com/githubrishi321/grocery-rag-chatbot",
    liveLink: "https://github.com/githubrishi321/grocery-rag-chatbot",
  },
  {
    shortTitle: "AI Blog App",
    title: "AI Powered Blog Application",
    stack: "Node.js · Express.js · MongoDB · Groq API (Llama 3.3 70B) · JWT · EJS",
    description:
      "A feature-rich full-stack blogging platform that bridges modern content management with an intelligent Generative AI writing assistant, enabling authors to compose articles, upload media, interact via comments, and rewrite content dynamically across multiple tones.",
    bullets: [
      "Generative AI Tone Converter: Integrated the Groq API running Llama 3.3 70B with zero-shot prompt engineering to rewrite post content across 6 distinct styles: Professional, Casual, Social, Polite, Emojify, and Original.",
      "Security & Authentication: Architected a secure JWT authentication flow with bcrypt password hashing, session control, and strict user ownership verification for post and comment CRUD operations.",
      "Media Uploads & Storage: Implemented Multer middleware for handling multipart image uploads with format validation, linked directly to MongoDB document schemas.",
      "Full-Stack MVC Design: Structured following the MVC pattern with dynamic server-side rendering using EJS and responsive styling with Bootstrap.",
    ],
    tags: [
      "Node.js",
      "Express.js",
      "MongoDB",
      "Groq AI (Llama 3.3 70B)",
      "Zero-Shot Prompting",
      "JWT Auth",
      "Multer",
      "EJS",
    ],
    link: aiBlogImg,
    color: "#818cf8",
    githubLink: "https://github.com/githubrishi321/Blog-Application",
    liveLink: "https://blog-application-lzce.onrender.com/",
  },
  {
    shortTitle: "E-Commerce",
    title: "Full-Stack E-Commerce Website",
    stack: "React.js · Tailwind CSS · Axios · AWS Elastic Beanstalk · REST APIs",
    description:
      "A scalable and performant enterprise-grade e-commerce web application featuring a dynamic product catalog, interactive cart management, dynamic checkout calculations, and cloud-hosted production infrastructure.",
    bullets: [
      "Frontend State & Search: Developed an interactive React.js interface with real-time product search, instant category filtering, persistent cart state, dynamic delivery-date estimations, and live checkout payment breakdowns.",
      "RESTful API Integration: Architected asynchronous data fetching and state synchronization using Axios to connect with backend REST APIs for order placements and real-time tracking.",
      "Order Management Flow: Built comprehensive order history and delivery tracking pages displaying chronological status updates.",
      "Cloud Deployment & DevOps: Deployed and configured on AWS Elastic Beanstalk, orchestrating environment variables, load management, and production web application scaling.",
    ],
    tags: [
      "React.js",
      "Tailwind CSS",
      "Axios",
      "AWS Elastic Beanstalk",
      "Cloud Deployment",
      "RESTful APIs",
      "State Management",
    ],
    link: ecommerceImg,
    color: "#f59e0b",
    githubLink: "https://github.com/githubrishi321/ecommerce",
    liveLink: "https://github.com/githubrishi321/ecommerce",
  },
  {
    shortTitle: "URL Shortener",
    title: "Smart URL Shortener & Analytics",
    stack: "MongoDB · Express.js · React.js · Node.js · Bootstrap · bcrypt",
    description:
      "A high-throughput full-stack URL shortening platform engineered with customizable vanity aliases, link expiration rules, real-time analytics telemetry, and automated QR code generation.",
    bullets: [
      "Link Shortening & Redirection: Engineered URL encoding algorithms with custom vanity aliases, automated expiration dates, and rapid MongoDB indexed lookups for minimal redirect latency.",
      "Authentication & Rate Limiting: Built session-based user authentication using bcrypt password hashing, protected management dashboards, and IP-based rate limiting to prevent spam and link abuse.",
      "Real-Time Click Telemetry: Captured detailed click analytics measuring total visits, geographic data, referrers, and device types, visualized via an intuitive dashboard.",
      "Utility Features: Added one-click dynamic QR code generation for shortened links, social media sharing shortcuts, and instant link copying.",
    ],
    tags: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Click Analytics",
      "Rate Limiting",
      "QR Generation",
      "Bootstrap",
    ],
    link: urlShortenerImg,
    color: "#ec4899",
    githubLink: "https://github.com/githubrishi321/url-shortener",
    liveLink: "https://url-shortener-qk0w.onrender.com/",
  },
  {
    shortTitle: "Schedulr AI",
    title: "Schedulr — AI Smart Scheduling Platform",
    stack: "Next.js 14 · Supabase · NextAuth v5 · Groq AI (LLaMA 3.3) · Google Calendar API · Resend",
    description:
      "A full-stack, production-ready smart scheduling platform and Calendly alternative featuring automated Google Calendar two-way synchronization, an intelligent contextual AI assistant, and automated email workflows.",
    bullets: [
      "AI Scheduling Assistant: Integrated a floating Groq AI assistant (LLaMA 3.3 70B) into the dashboard that loads user availability, upcoming meetings, and calendar events as dynamic context to answer meeting queries and suggest optimal time slots.",
      "Google Calendar Two-Way Sync: Implemented bidirectional synchronization via Google Calendar OAuth 2.0 to detect conflicting busy times, create confirmed calendar invites, and delete events upon cancellation.",
      "Full-Stack Next.js 14 & Supabase: Built with Next.js 14 App Router (SSR, Server Components, Route Handlers) and Supabase (PostgreSQL with Row Level Security, custom schemas, and real-time data).",
      "Public Booking Flow & Timezones: Created an intuitive 3-step public booking flow (Calendar ➔ Time Slots ➔ Guest Details) with automatic guest timezone detection via date-fns-tz storing appointments in UTC.",
      "Automated Transactional Emails & Cron: Integrated Resend for branded HTML booking confirmation emails and set up Vercel Cron jobs for 24-hour meeting reminders.",
    ],
    tags: [
      "Next.js 14",
      "Supabase (PostgreSQL)",
      "NextAuth.js v5",
      "Groq AI (LLaMA 3.3 70B)",
      "Google Calendar API",
      "Resend Email",
      "Tailwind CSS",
      "Vercel Cron",
    ],
    link: schedulrImg,
    color: "#6366f1",
    githubLink:
      "https://github.com/githubrishi321/schedulr-ai-smart-scheduling-platform-with-chatbot-assistant",
    liveLink: "https://githubrishi321-schedulr-ai-smart-sc.vercel.app/",
  },
];

export default function Projects() {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const { scrollTo } = useSmoothScroll();
  // slideIndex: 0 = Intro screen, 1..projects.length = Project 1..5
  const [slideIndex, setSlideIndex] = useState(0);
  const [stageWidth, setStageWidth] = useState(1280);
  const totalProjects = projects.length;
  const totalSlides = totalProjects + 1;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 24,
    mass: 0.35,
    restDelta: 0.0005,
  });

  useMotionValueEvent(smoothProgress, "change", (latest) => {
    if (prefersReduced) return;
    const nextIdx = Math.min(totalSlides - 1, Math.max(0, Math.round(latest * (totalSlides - 1))));
    setSlideIndex((prev) => (prev === nextIdx ? prev : nextIdx));
  });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => setStageWidth(el.clientWidth || window.innerWidth || 1280);
    updateWidth();

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", updateWidth);
    return () => window.removeEventListener("resize", updateWidth);
  }, []);

  const scrollToSlide = (targetSlideIndex) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const sectionTop = rect.top + window.scrollY;
    const scrollable = Math.max(1, containerRef.current.offsetHeight - window.innerHeight);
    const targetY = sectionTop + (targetSlideIndex / (totalSlides - 1)) * scrollable;
    scrollTo(targetY, { duration: 1.05 });
  };

  if (prefersReduced) {
    return (
      <section className="text-foreground w-full bg-background pt-24 pb-20 px-4">
        <div className="text-center mb-12">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">
            05. Portfolio · What I&apos;ve Built
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-3">
            Five projects, one engineering craft.
          </h2>
        </div>
        <div className="max-w-6xl mx-auto space-y-8">
          {projects.map((project, i) => (
            <div
              key={`p_static_${i}`}
              className="relative rounded-2xl border border-border bg-card overflow-hidden shadow-lg"
            >
              <ProjectContent i={i} project={project} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  const isDesktop = stageWidth >= 768;
  const stripWidth = isDesktop ? 68 : 0;
  const leftPeek = isDesktop ? 44 : 0;

  return (
    <main className="bg-background text-foreground">
      <section
        ref={containerRef}
        style={{ height: `${totalSlides * 120}vh` }}
        className="relative w-full bg-background"
      >
        {/* Full-screen pinned stage */}
        <div
          ref={stageRef}
          className="sticky top-0 h-screen w-full overflow-hidden bg-background"
        >
          {/* Shared S-curve clipPath (objectBoundingBox 0..1) so panel surface + image clip seamlessly with zero vertical seam */}
          <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
            <defs>
              <clipPath id="projects-wave-clip" clipPathUnits="objectBoundingBox">
                <path d="M 1,0 L 0.062,0 C 0.072,0.16 0.006,0.34 0.006,0.54 C 0.006,0.72 0.040,0.86 0.052,1 L 1,1 Z" />
              </clipPath>
            </defs>
          </svg>

          {/* Intro Slide (WHAT I'VE BUILT) */}
          <IntroSlide
            progress={smoothProgress}
            totalSlides={totalSlides}
            onExploreFirst={() => scrollToSlide(1)}
          />

          {/* Full-screen Horizontal Curved Sliding Project Panels */}
          {projects.map((project, i) => (
            <SlidingPanel
              key={`panel_${i}`}
              i={i}
              totalProjects={totalProjects}
              totalSlides={totalSlides}
              project={project}
              progress={smoothProgress}
              stageWidth={stageWidth}
              stripWidth={stripWidth}
              leftPeek={leftPeek}
              isDesktop={isDesktop}
              isActive={slideIndex === i + 1}
              isUpcoming={slideIndex < i + 1}
              onSelect={() => scrollToSlide(i + 1)}
            />
          ))}

          {/* Bottom horizontal progress navigation bar (visible once past intro) */}
          <div
            className={`absolute bottom-5 left-4 right-4 md:left-24 md:right-auto md:w-[54%] z-40 transition-all duration-300 ${slideIndex >= 1
              ? "opacity-100 translate-y-0 pointer-events-auto"
              : "opacity-0 translate-y-4 pointer-events-none"
              }`}
          >
            <div className="grid grid-cols-5 gap-3 sm:gap-5 px-1">
              {projects.map((proj, idx) => {
                const targetIdx = idx + 1;
                const isCurrent = slideIndex === targetIdx;
                const isPassed = slideIndex > targetIdx;
                return (
                  <button
                    key={proj.shortTitle}
                    type="button"
                    onClick={() => scrollToSlide(targetIdx)}
                    className="group text-left cursor-pointer focus:outline-none"
                  >
                    <div className="h-[2.5px] w-full rounded-full bg-border overflow-hidden mb-1.5">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${isCurrent
                          ? "w-full bg-primary"
                          : isPassed
                            ? "w-full bg-primary/45"
                            : "w-0 bg-primary group-hover:w-1/2"
                          }`}
                      />
                    </div>
                    <span
                      className={`block text-[11px] sm:text-xs font-mono uppercase tracking-wider truncate transition-colors ${isCurrent
                        ? "text-foreground font-semibold"
                        : "text-foreground/75 group-hover:text-foreground"
                        }`}
                    >
                      {proj.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

function IntroSlide({ progress, totalSlides, onExploreFirst }) {
  const step = 1 / (totalSlides - 1);

  // Smooth layered exit over the first half of the intro-to-project transition
  const eyebrowY = useTransform(progress, [0, step * 0.45], [0, -16]);
  const eyebrowOpacity = useTransform(progress, [0, step * 0.38], [1, 0]);

  const titleY = useTransform(progress, [0, step * 0.52], [0, -28]);
  const titleScale = useTransform(progress, [0, step * 0.52], [1, 0.95]);
  const titleOpacity = useTransform(progress, [0, step * 0.48], [1, 0]);

  const subY = useTransform(progress, [step * 0.04, step * 0.56], [0, -22]);
  const subOpacity = useTransform(progress, [step * 0.04, step * 0.52], [1, 0]);

  const btnY = useTransform(progress, [step * 0.08, step * 0.6], [0, -18]);
  const btnScale = useTransform(progress, [step * 0.08, step * 0.6], [1, 0.94]);
  const btnOpacity = useTransform(progress, [step * 0.08, step * 0.55], [1, 0]);

  const glowOpacity = useTransform(progress, [0, step * 0.65], [1, 0]);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center bg-background overflow-hidden pointer-events-none">
      {/* Subtle morning-light / dark ambient radial glow */}
      <motion.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute -left-24 top-1/3 w-96 h-96 rounded-full bg-primary/10 blur-3xl"
      />
      <motion.div
        style={{ opacity: glowOpacity }}
        className="pointer-events-none absolute -right-24 bottom-1/4 w-96 h-96 rounded-full bg-gold/10 blur-3xl"
      />

      <div className="relative z-10 max-w-4xl mx-auto">
        <motion.span
          style={{ y: eyebrowY, opacity: eyebrowOpacity }}
          className="inline-block text-primary text-xs sm:text-sm font-mono font-semibold tracking-[0.22em] uppercase will-change-transform"
        >
          05. Portfolio · What I&apos;ve Built
        </motion.span>

        <motion.h2
          style={{ y: titleY, scale: titleScale, opacity: titleOpacity }}
          className="mt-4 text-4xl sm:text-6xl md:text-7xl font-bold text-foreground leading-[1.08] tracking-tight will-change-transform"
        >
          Five projects,
          <br />
          <span className="text-primary">one engineering craft.</span>
        </motion.h2>

        <motion.p
          style={{ y: subY, opacity: subOpacity }}
          className="mt-5 text-sm sm:text-lg text-muted-foreground max-w-xl mx-auto will-change-transform"
        >
          Scroll to explore full-stack platforms, Generative AI pipelines, and cloud-deployed systems.
        </motion.p>

        <motion.div style={{ y: btnY, scale: btnScale, opacity: btnOpacity }} className="will-change-transform">
          <button
            type="button"
            onClick={onExploreFirst}
            className="mt-8 inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-card border border-border text-foreground text-xs sm:text-sm font-medium shadow-sm hover:border-primary/50 hover:bg-secondary transition-colors cursor-pointer pointer-events-auto"
          >
            <span>Scroll or Explore</span>
            <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs">
              →
            </span>
          </button>
        </motion.div>
      </div>
    </div>
  );
}

function SlidingPanel({
  i,
  totalProjects,
  totalSlides,
  project,
  progress,
  stageWidth,
  stripWidth,
  leftPeek,
  isDesktop,
  isActive,
  isUpcoming,
  onSelect,
}) {
  const step = 1 / (totalSlides - 1);
  const mySlide = i + 1;

  // Hold panels offscreen right until step * 0.24 while the intro text clears, then glide smoothly in
  const xPoints = [
    0,
    step * 0.24,
    ...Array.from({ length: totalSlides - 1 }, (_, idx) => (idx + 1) * step),
  ];

  const slideXForStop = (k) => {
    if (k === 0) return stageWidth + 40 + i * 70;
    if (!isDesktop) {
      if (k < mySlide) return stageWidth + 40;
      if (k === mySlide) return 0;
      return -stageWidth - 40;
    }
    if (k < mySlide) return stageWidth - (totalProjects - i) * stripWidth - 22;
    if (k === mySlide) return i === 0 ? 0 : leftPeek;
    if (k === mySlide + 1) return -Math.round(stageWidth * 0.14);
    return -stageWidth - 120;
  };

  const xStops = [
    slideXForStop(0),
    slideXForStop(0),
    ...Array.from({ length: totalSlides - 1 }, (_, idx) => slideXForStop(idx + 1)),
  ];

  const fadeStart = (mySlide - 0.85) * step;
  const fadeEnd = (mySlide - 0.35) * step;
  const stripOpacity = useTransform(
    progress,
    mySlide === 1 ? [0, 1] : [0, step * 0.5, step, fadeStart, fadeEnd, 1],
    mySlide === 1 ? [0, 0] : [0, 0, 1, 1, 0, 0]
  );

  const x = useTransform(progress, xPoints, xStops);

  const rightReserve = isDesktop ? (totalProjects - 1 - i) * stripWidth + (i < totalProjects - 1 ? 24 : 0) : 0;

  return (
    <motion.div
      style={{
        x,
        zIndex: i + 1,
        clipPath: isDesktop ? "url(#projects-wave-clip)" : undefined,
      }}
      className="group/panel absolute inset-0 bg-card will-change-transform"
    >
      {/* Matching S-curve emerald stroke along the clipped left edge */}
      {isDesktop && (
        <svg
          aria-hidden="true"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-0 h-full w-full z-30"
        >
          <path
            d="M 6.2,0 C 7.2,16 0.6,34 0.6,54 C 0.6,72 4.0,86 5.2,100"
            fill="none"
            stroke="hsl(var(--primary))"
            strokeWidth="2"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      )}

      {/* Project image positioned right-biased + smooth solid-to-clear directional scrim */}
      <div className="absolute inset-0 overflow-hidden bg-card">
        <img
          src={project.link}
          alt={project.title}
          className="w-full h-full object-cover object-center md:w-[68%] md:ml-auto transition-transform duration-700 ease-out group-hover/panel:scale-[1.03]"
        />
        {/* Mobile scrim */}
        <div className="md:hidden absolute inset-0 bg-gradient-to-b from-card/95 via-card/92 to-card/95" />
        {/* Desktop scrim: solid card surface across the entire left text column, smoothly fading to vivid photo on the right */}
        <div
          className="hidden md:block absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, hsl(var(--card)) 0%, hsl(var(--card)) 44%, hsl(var(--card) / 0.94) 54%, hsl(var(--card) / 0.55) 68%, hsl(var(--card) / 0.08) 88%, hsl(var(--card) / 0.05) 100%)",
          }}
        />
        {/* Smooth bottom fade behind progress tabs */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-card via-card/85 to-transparent" />
      </div>

      {/* Peeking vertical label + arrow button tucked inside the S-curve belly */}
      {isDesktop && i > 0 && (
        <motion.button
          type="button"
          onClick={onSelect}
          style={{ opacity: stripOpacity }}
          aria-label={`Open project ${i + 1}: ${project.title}`}
          className={`absolute left-[14px] top-[54%] -translate-y-1/2 z-30 w-[56px] py-6 flex flex-col items-center justify-center gap-4 cursor-pointer group ${isUpcoming ? "pointer-events-auto" : "pointer-events-none"
            }`}
        >
          <span
            className="text-xs sm:text-sm font-heading font-semibold tracking-wide text-foreground group-hover:text-primary transition-colors whitespace-nowrap"
            style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
          >
            {project.shortTitle}
          </span>
          <span className="w-8 h-8 rounded-full border border-border bg-card/80 text-foreground group-hover:border-primary group-hover:text-primary transition-colors flex items-center justify-center shadow-sm">
            <ArrowLeft className="w-3.5 h-3.5" />
          </span>
        </motion.button>
      )}

      {/* Main project content */}
      <div
        className={`relative z-20 h-full w-full ${isActive || !isDesktop ? "pointer-events-auto" : "pointer-events-none"
          }`}
        style={{
          paddingLeft: isDesktop ? "96px" : "0px",
          paddingRight: isDesktop ? `${rightReserve}px` : "0px",
        }}
      >
        <ProjectContent i={i} project={project} />
      </div>
    </motion.div>
  );
}

function ProjectContent({ i, project }) {
  const [showDetails, setShowDetails] = useState(false);
  const { title, stack, description, bullets, tags, githubLink, liveLink } = project;

  // Split last word to highlight in emerald like "Applied AI Systems" / "Analytics AI"
  const words = title.split(" ");
  const lastWord = words.pop();
  const leadWords = words.join(" ");

  return (
    <div className="h-full w-full flex flex-col justify-center px-5 sm:px-10 md:px-14 pt-14 pb-20 md:pt-8 md:pb-20 overflow-y-auto md:overflow-hidden">
      <div className="max-w-xl">
        <div className="flex items-center gap-2.5 mb-2">
          <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-primary/15 text-primary border border-primary/25 shrink-0">
            Featured Project 0{i + 1}
          </span>
          <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground truncate">
            {stack}
          </span>
        </div>

        <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground leading-[1.12] mb-2.5">
          {leadWords} <span className="text-primary">{lastWord}</span>
        </h3>

        <p className="text-sm sm:text-base text-foreground/85 leading-relaxed mb-3 max-w-xl line-clamp-3">
          {description}
        </p>

        {/* Mobile toggle button for technical details */}
        <button
          type="button"
          onClick={() => setShowDetails(!showDetails)}
          className="md:hidden text-sm text-primary font-semibold inline-flex items-center gap-1 mb-2.5 hover:underline cursor-pointer"
        >
          <span>{showDetails ? "Hide technical details" : "View technical details"}</span>
          <ChevronDown
            className={`w-4 h-4 transform transition-transform duration-200 ${showDetails ? "rotate-180" : ""
              }`}
          />
        </button>

        {/* Technical Highlights styled like the reference stacked rows */}
        <div className={`${showDetails ? "block" : "hidden"} md:block space-y-1.5 mb-3 max-w-xl`}>
          {bullets.slice(0, 3).map((bullet, bIdx) => (
            <div
              key={bIdx}
              className="flex items-center justify-between gap-3 rounded-xl bg-card/85 backdrop-blur-md border border-border/90 px-3.5 py-1.5 text-sm text-foreground shadow-sm"
            >
              <span className="line-clamp-2 leading-snug">{bullet}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
            </div>
          ))}
        </div>

        {/* Tags */}
        {tags && (
          <div className="flex flex-wrap gap-1.5 mb-4">
            {tags.slice(0, 6).map((tag, tIndex) => (
              <span
                key={tIndex}
                className={`text-xs px-2.5 py-1 rounded-md bg-primary/10 text-primary font-medium border border-primary/20 ${tIndex >= 3 ? "hidden sm:inline-block" : "inline-block"
                  }`}
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {/* Pill CTA buttons inspired by the reference EXPLORE pill */}
        <div className="flex flex-wrap items-center gap-3">
          {liveLink && (
            <a
              href={liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 pl-5 pr-1.5 py-1.5 rounded-full bg-card border border-border text-foreground text-xs sm:text-sm font-semibold tracking-wider uppercase shadow-sm hover:border-primary/50 hover:-translate-y-0.5 hover:shadow-md transition-all duration-300"
            >
              <span>Live Demo</span>
              <span className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center transition-transform duration-200 group-hover:translate-x-0.5">
                →
              </span>
            </a>
          )}

          <a
            href={githubLink}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-secondary/90 border border-border text-foreground text-xs sm:text-sm font-semibold hover:border-primary/50 hover:text-primary hover:-translate-y-0.5 hover:shadow-sm transition-all duration-300"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
            </svg>
            <span>Code</span>
          </a>
        </div>
      </div>
    </div>
  );
}

IntroSlide.propTypes = {
  progress: PropTypes.object.isRequired,
  totalSlides: PropTypes.number.isRequired,
  onExploreFirst: PropTypes.func.isRequired,
};

SlidingPanel.propTypes = {
  i: PropTypes.number.isRequired,
  totalProjects: PropTypes.number.isRequired,
  totalSlides: PropTypes.number.isRequired,
  project: PropTypes.object.isRequired,
  progress: PropTypes.object.isRequired,
  stageWidth: PropTypes.number.isRequired,
  stripWidth: PropTypes.number.isRequired,
  leftPeek: PropTypes.number.isRequired,
  isDesktop: PropTypes.bool.isRequired,
  isActive: PropTypes.bool.isRequired,
  isUpcoming: PropTypes.bool.isRequired,
  onSelect: PropTypes.func.isRequired,
};

ProjectContent.propTypes = {
  i: PropTypes.number.isRequired,
  project: PropTypes.object.isRequired,
};
