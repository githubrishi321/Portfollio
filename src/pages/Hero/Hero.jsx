import { useState, useEffect, useRef } from "react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "@/assets/css/tomorrow.css";
import PortfolioPage from "@/pages/About/About";
import SparklesText from "@/components/ui/sparkles-text";
import { FlipWords } from "@/components/ui/flip-words";
import { Link } from "react-router-dom";
import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { useSmoothScroll } from "@/components/SmoothScrollProvider";
import {
  Rocket,
  ArrowRight,
  Download,
  Bot,
  Code2,
  Brain,
  Mouse,
  ChevronDown,
} from "lucide-react";

// Grid Background
const GridBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-45">
      <div className="absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_80%)]">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="100%"
          height="100%"
          className="absolute inset-0"
        >
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <rect
              width="40"
              height="40"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.5"
              className="text-foreground opacity-10 dark:opacity-15"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>
    </div>
  );
};

export default function Hero() {
  const heroRef = useRef(null);
  const { scrollTo } = useSmoothScroll();
  const words = [
    "Full Stack Developer",
    "GenAI & RAG Engineer",
    "MERN Stack Specialist",
    "Competitive Problem Solver",
  ];

  const [code] = useState(`const profile = {
    name: 'Rishikesh Chavan',
    title: 'Full-Stack Developer & GenAI Engineer',
    location: 'Pune, Maharashtra, India',
    education: 'Sinhgad Institute of Technology, Pune (2025)',
    cgpa: '8.06/10',
    skills: {
        ai_genai: ['RAG', 'LangChain', 'LangGraph', 'LLMs', 'Google Gemini', 'Groq API', 'Llama 3.3 70B', 'AI Agents', 'Prompt Engineering'],
        vectorSearch: ['Qdrant', 'Vector DBs', 'Embeddings', 'Gemini Embeddings', 'Semantic Search'],
        languages: ['JavaScript', 'TypeScript', 'Core Java (OOP)', 'C++', 'Python (Basic)'],
        frontend: ['React.js', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'EJS', 'Axios'],
        backend: ['Node.js', 'Express.js', 'REST APIs', 'JWT', 'MVC', 'Zod', 'Cloudinary'],
        databases: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma ORM', 'Supabase'],
        cloudDevOps: ['AWS', 'AWS S3', 'AWS Elastic Beanstalk', 'Docker', 'Kubernetes', 'Git', 'GitHub', 'CI/CD'],
        realtimeIoT: ['MQTT', 'RabbitMQ', 'Redis', 'BullMQ', 'Socket.IO', 'Firebase Cloud Messaging (FCM)', 'BLE', 'Wi-Fi', 'QR Integration'],
        tools: ['Postman', 'VS Code', 'MongoDB Compass']
    },
    hardWorker: true,
    problemSolver: true,
    codingProblemsSolved: '100+ (75+ on LeetCode)',
    openToOpportunities: true,
    hireable: function() {
        return this.hardWorker && this.problemSolver && this.openToOpportunities;
    }
};`);

  useEffect(() => {
    Prism.highlightAll();

    // Add CSS animation for grid and dots
    const style = document.createElement("style");
    style.textContent = `
      @keyframes gridPulse {
        0%, 100% { opacity: 0.1; }
        50% { opacity: 0.3; }
      }
      
      @keyframes dotPulse {
        0%, 100% { opacity: 0.2; transform: scale(0.8); }
        50% { opacity: 0.5; transform: scale(1.2); }
      }
    `;
    document.head.appendChild(style);

    // Clean up style on unmount
    return () => {
      document.head.removeChild(style);
    };
  }, [code]);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".hero-stagger", {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        clearProps: "opacity,transform",
      })
        .from(
          ".hero-headline-line",
          {
            yPercent: 100,
            opacity: 0,
            duration: 0.72,
            stagger: 0.1,
            clearProps: "opacity,transform",
          },
          "-=0.45"
        )
        .from(
          ".hero-code-card",
          {
            y: 24,
            scale: 0.985,
            opacity: 0,
            duration: 0.75,
            clearProps: "opacity,transform",
          },
          "-=0.55"
        )
        .from(
          ".hero-float-badge",
          {
            y: 12,
            opacity: 0,
            duration: 0.5,
            stagger: 0.08,
            clearProps: "opacity,transform",
          },
          "-=0.45"
        );

      // Subtle desktop scroll parallax on the code editor card
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => {
        gsap.to(".hero-code-parallax", {
          y: -26,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <main className="bg-background text-foreground min-h-screen relative">
        <section
          ref={heroRef}
          className="hero min-h-screen flex items-center justify-center relative px-4 sm:px-6 lg:px-8 pt-20 pb-10 sm:pt-24 sm:pb-12 lg:py-0 hero-section-padding"
        >
          <GridBackground />

          {/* Main content container */}
          <div
            className="container mx-auto flex flex-col lg:flex-row items-center justify-between relative z-10 pt-2 pb-6 sm:pt-4 md:pt-16 lg:pt-16 lg:pb-8"
          >
            {/* Left column - Text content */}
            <div className="w-full lg:w-1/2 mb-10 lg:mb-0 relative">
              {/* Subtle morning-light ambient tints */}
              <div className="absolute hidden lg:-top-20 lg:-left-20 lg:block w-48 h-48 lg:w-64 lg:h-64 bg-primary/5 rounded-full blur-3xl pointer-events-none"></div>
              <div className="absolute hidden lg:block lg:top-40 lg:-right-20 w-48 h-48 lg:w-64 lg:h-64 bg-gold/10 rounded-full blur-3xl pointer-events-none"></div>

              {/* Welcome badge */}
              <div className="hero-stagger inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-full bg-card border border-border mb-4 sm:mb-5 shadow-sm">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-60"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-primary"></span>
                </span>
                <span className="text-primary text-xs sm:text-sm font-semibold tracking-wide">
                  Open to Opportunities
                </span>
              </div>

              {/* Name section with masked line reveal */}
              <div className="relative mb-4 sm:mb-5">
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight text-foreground">
                  <span className="block overflow-hidden">
                    <span className="hero-headline-line block">
                      <SparklesText
                        text="Hello"
                        colors={{ first: "#2F7A5C", second: "#E2B33C" }}
                        sparklesCount={6}
                      />
                    </span>
                  </span>
                  <span className="block overflow-hidden">
                    <span className="hero-headline-line relative inline-block">
                      I&apos;m
                      <span className="typing-effect text-primary">
                        {" "}
                        Rishikesh Chavan
                      </span>
                    </span>
                  </span>
                </h1>
              </div>

              {/* Role badge */}
              <div className="hero-stagger inline-flex items-center gap-2 sm:gap-3 px-4 sm:px-5 py-2 sm:py-2.5 rounded-xl sm:rounded-2xl bg-card border border-border mb-4 sm:mb-5 shadow-sm">
                <Rocket className="w-4 h-4 text-primary shrink-0" />
                <span>
                  <FlipWords
                    className={"text-lg sm:text-xl text-primary font-medium"}
                    words={words}
                  />
                </span>
              </div>

              {/* Description */}
              <div className="hero-stagger relative mb-5 sm:mb-6 max-w-xl">
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
                  Computer Engineering graduate building full-stack products with React, Node.js, and GenAI, with a strong obsession with clean, working code.
                </p>
              </div>

              {/* CTA Buttons */}
              <div className="hero-stagger flex flex-col sm:flex-row gap-4 sm:gap-5">
                {/* Primary CTA — filled emerald */}
                <Link
                  to="/projects"
                  onClick={(e) => {
                    const el = document.getElementById("projects");
                    if (el) {
                      e.preventDefault();
                      scrollTo(el);
                    }
                  }}
                  className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-primary text-primary-foreground font-medium shadow-sm hover:bg-primary/90 hover:-translate-y-0.5 hover:shadow-md transition-all duration-200"
                >
                  <span>View My Projects</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>

                {/* Secondary CTA — outlined in border color */}
                <a
                  href="https://drive.google.com/file/d/1SVHFOyInUE7phC_f22BO35hlZm6N52oC/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center gap-2.5 px-6 sm:px-7 py-3 sm:py-3.5 rounded-xl bg-card border border-border text-foreground font-medium hover:bg-secondary hover:border-primary/40 hover:-translate-y-0.5 transition-all duration-200"
                >
                  <span>Download Resume</span>
                  <Download className="w-4 h-4 text-primary transition-transform duration-200 group-hover:translate-y-0.5" />
                </a>
              </div>

              {/* Floating badges — light surface, thin border, accent text/icon */}
              <div className="hero-float-badge hidden lg:block absolute left-[14rem] top-0 animate-float-slow">
                <div className="px-3.5 py-1.5 rounded-lg bg-card border border-border text-primary text-sm font-medium shadow-sm hover:border-primary/40 transition-colors flex items-center gap-2">
                  <Bot className="w-4 h-4 text-primary" />
                  <span>GenAI &amp; RAG</span>
                </div>
              </div>
              <div className="hero-float-badge hidden lg:block absolute right-10 top-14 animate-float">
                <div className="px-3.5 py-1.5 rounded-lg bg-card border border-border text-primary text-sm font-medium shadow-sm hover:border-primary/40 transition-colors flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-primary" />
                  <span>Clean Code</span>
                </div>
              </div>
              <div className="hero-float-badge hidden lg:block absolute top-[13.5rem] left-[72%] transform -translate-x-1/2 animate-float">
                <div className="px-3.5 py-1.5 rounded-lg bg-card border border-gold/60 text-gold-foreground text-sm font-medium shadow-sm hover:border-gold transition-colors flex items-center gap-2">
                  <Brain className="w-4 h-4 text-gold" />
                  <span>100+ Problems Solved</span>
                </div>
              </div>
            </div>

            {/* Right column - Deliberate dark contrast code editor */}
            <div className="hero-code-parallax w-full lg:w-1/2 lg:mt-7">
              <div className="hero-code-card gradient-border">
                <div className="code-window bg-[#091121]">
                  <div className="window-header">
                    <div className="window-dot bg-red-500"></div>
                    <div className="window-dot bg-yellow-500"></div>
                    <div className="window-dot bg-green-500"></div>
                    <span className="ml-2 text-sm text-gray-300 flex items-center gap-2">
                      <Code2 className="w-4 h-4 text-emerald-400" />
                      developer.js
                    </span>
                  </div>
                  <pre className="language-javascript">
                    <code className="language-javascript">{code}</code>
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Scroll indicator */}
        <div className="hidden sm:flex absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce flex-col items-center gap-1.5 pointer-events-none">
          <span className="text-muted-foreground text-sm flex items-center gap-2">
            <Mouse className="w-4 h-4 text-primary" />
            About me
          </span>
          <ChevronDown className="w-5 h-5 text-primary" />
        </div>
        <PortfolioPage />
      </main>
    </>
  );
}
