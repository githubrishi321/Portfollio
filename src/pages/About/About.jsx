import { useEffect, useRef } from "react";
import HeroImg from "@/assets/images/hero.jpg";
import { Code2, Award, GraduationCap, Trophy } from "lucide-react";
import { gsap, prefersReducedMotion, revealOnScroll } from "@/lib/gsap";

export default function About() {
  const sectionRef = useRef(null);

  const stats = [
    { label: "Problems Solved", target: 100, decimals: 0, suffix: "+", display: "100+", sub: "75+ on LeetCode", icon: Code2, color: "text-gold" },
    { label: "B.E. Computer Eng.", target: 8.06, decimals: 2, suffix: "", display: "8.06", sub: "CGPA / 10 · 2025", icon: GraduationCap, color: "text-primary" },
    { label: "HSC Education", target: 89.83, decimals: 2, suffix: "%", display: "89.83%", sub: "Late Dr. A. G. Thakare", icon: Award, color: "text-primary" },
    { label: "Certifications", target: 3, decimals: 0, suffix: "", display: "3", sub: "Oracle, AWS & FirstBit", icon: Trophy, color: "text-gold" },
  ];

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const cleanups = [
      revealOnScroll({
        scope: sectionRef,
        targets: ".about-header",
        trigger: sectionRef.current,
        from: { y: 22, opacity: 0 },
        duration: 0.65,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".about-photo-wrap",
        trigger: ".about-photo-wrap",
        from: { opacity: 0, scale: 0.96 },
        duration: 0.65,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".about-photo-img",
        trigger: ".about-photo-wrap",
        from: { scale: 1.07 },
        duration: 0.85,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".about-copy",
        trigger: ".about-copy-group",
        from: { y: 18, opacity: 0 },
        duration: 0.55,
        stagger: 0.08,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".about-stat-card",
        trigger: ".about-stats-row",
        from: { y: 16, opacity: 0 },
        duration: 0.5,
        stagger: 0.07,
        onEnter: () => {
          const statCounters = gsap.utils.toArray(
            ".about-stat-num",
            sectionRef.current
          );
          statCounters.forEach((el) => {
            const target = parseFloat(el.dataset.target || "0");
            const decimals = parseInt(el.dataset.decimals || "0", 10);
            const suffix = el.dataset.suffix || "";
            const counter = { val: 0 };
            gsap.to(counter, {
              val: target,
              duration: 0.85,
              ease: "power2.out",
              onUpdate: () => {
                el.textContent = `${counter.val.toFixed(decimals)}${suffix}`;
              },
            });
          });
        },
      }),
    ];

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-16 md:py-24 text-foreground bg-background relative overflow-hidden"
    >
      {/* Subtle morning-light decorative accents */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-0 w-72 h-72 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

      <div className="mx-auto max-w-6xl space-y-12 px-6 relative z-10">
        <div className="about-header flex flex-col items-center md:items-start space-y-2">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">01. About Me</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Professional Summary
          </h2>
        </div>

        <div className="grid gap-10 lg:grid-cols-12 items-center">
          {/* Visual card */}
          <div className="about-photo-wrap lg:col-span-5 relative flex justify-center">
            <div className="relative rounded-2xl overflow-hidden border border-border bg-card p-2.5 shadow-md max-w-sm w-full group">
              <div className="relative aspect-square w-full overflow-hidden rounded-xl">
                <img
                  src={HeroImg}
                  className="about-photo-img rounded-xl object-cover object-top w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                  alt="Rishikesh Chavan Profile Picture"
                />
              </div>
              <div className="mt-3 p-3.5 rounded-xl bg-secondary border border-border">
                <p className="text-sm font-semibold text-foreground">
                  <span className="text-primary">Rishikesh Chavan</span> — Pune, Maharashtra, India
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Sinhgad Institute of Technology, Pune — B.E. Computer Engineering
                </p>
              </div>
            </div>
          </div>

          {/* Text & Story */}
          <div className="about-copy-group lg:col-span-7 space-y-5">
            <p className="about-copy text-base sm:text-lg text-foreground leading-relaxed font-normal">
              Computer Engineering graduate with hands-on experience in <span className="text-primary font-semibold">full-stack development</span> and <span className="text-primary font-semibold">Generative AI</span>.
            </p>
            <p className="about-copy text-base text-muted-foreground leading-relaxed">
              Built a Retrieval-Augmented Generation (RAG) chatbot using <span className="text-foreground font-medium">LangChain, Google Gemini, and Qdrant</span>, along with an AI-powered blog application using <span className="text-foreground font-medium">LLMs and prompt engineering</span>.
            </p>
            <p className="about-copy text-base text-muted-foreground leading-relaxed">
              Experienced in <span className="text-foreground font-medium">Node.js, REST APIs, databases, and cloud deployment</span>, with a strong foundation in software development, problem-solving, and AI-driven application development.
            </p>

            <blockquote className="about-copy border-l-4 border-primary pl-4 py-3 bg-secondary rounded-r-lg">
              <p className="text-sm sm:text-base text-muted-foreground italic">
                &ldquo;Qualified in the Dr. Homi Bhabha Balvaidnyanik Competition and solved 100+ coding problems (75+ on LeetCode) strengthening data structures and algorithms.&rdquo;
              </p>
              <div className="mt-2 text-xs sm:text-sm font-semibold text-primary">
                Sinhgad Institute of Technology, Pune · CGPA: 8.06/10 (2025)
              </div>
            </blockquote>

            {/* Quick stats grid */}
            <div className="about-stats-row grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3">
              {stats.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <div
                    key={idx}
                    className="about-stat-card p-3.5 rounded-xl bg-card border border-border shadow-sm hover:border-primary/40 hover:shadow-md transition-[border-color,box-shadow] duration-200"
                  >
                    <div className="flex items-center gap-2 mb-1.5">
                      <Icon className={`w-4 h-4 ${item.color}`} />
                      <span
                        className="about-stat-num text-xl sm:text-2xl font-heading font-bold text-foreground tabular-nums"
                        data-target={item.target}
                        data-decimals={item.decimals}
                        data-suffix={item.suffix}
                      >
                        {item.display}
                      </span>
                    </div>
                    <div className="text-xs sm:text-sm font-medium text-foreground">{item.label}</div>
                    <div className="text-xs text-muted-foreground mt-0.5">{item.sub}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
