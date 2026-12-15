import { useEffect, useRef, useState } from "react";
import {
  Calendar,
  BookOpen,
  Trophy,
  ShieldCheck,
  Medal,
  ExternalLink,
} from "lucide-react";
import { gsap, prefersReducedMotion, revealOnScroll } from "@/lib/gsap";

const EducationSection = () => {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const sectionRef = useRef(null);

  const educationData = [
    {
      degree: "B.E. Computer Engineering",
      school: "Sinhgad Institute of Technology, Pune",
      affiliation: "Savitribai Phule Pune University",
      mascot: "🎓",
      year: "2025",
      achievements: ["CGPA: 8.06 / 10"],
      skills: ["Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks", "Software Engineering"],
      description:
        "Comprehensive engineering curriculum covering core computer science principles, database architectures, and distributed software engineering.",
    },
    {
      degree: "Higher Secondary Education (HSC)",
      school: "Late Dr. A. G. Thakare Junior College, Baglan",
      affiliation: "Maharashtra State Board",
      mascot: "📚",
      year: "2021",
      achievements: ["Percent: 89.83%"],
      skills: ["Mathematics", "Physics", "Chemistry"],
      description:
        "Rigorous science and mathematics education establishing strong analytical and logical foundations.",
    },
    {
      degree: "Class X (Secondary School)",
      school: "SKD International School",
      affiliation: "Central Board of Secondary Education (CBSE)",
      mascot: "🏫",
      year: "2019",
      achievements: ["Percent: 73.80%"],
      skills: ["Mathematics", "Science", "Social Sciences", "English"],
      description:
        "Foundational secondary schooling with strong academic performance in science and mathematics.",
    },
  ];

  const certifications = [
    {
      title: "Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate",
      issuer: "Oracle University",
      badge: "Oracle Certified AI",
      accentBorder: "border-l-primary",
    },
    {
      title: "AWS Cloud Practitioner Essentials",
      issuer: "Amazon",
      badge: "AWS Certified",
      accentBorder: "border-l-gold",
    },
    {
      title: "Full Stack Development Training",
      issuer: "FirstBit Solutions, Pune",
      period: "July 2025 – Feb 2026",
      badge: "Full Stack MERN",
      accentBorder: "border-l-primary",
    },
  ];

  const achievements = [
    {
      title: "Dr. Homi Bhabha Balvaidnyanik Competition",
      description: "Qualified in the Dr. Homi Bhabha Balvaidnyanik Competition (problem-solving and scientific reasoning).",
      badge: "State Qualifier",
      icon: Medal,
    },
    {
      title: "100+ Coding Problems Solved",
      description: "Solved 100+ coding problems (75+ on LeetCode), strengthening data structures and algorithms (DSA).",
      badge: "DSA & Problem Solving",
      icon: Trophy,
      link: "https://leetcode.com/u/rishichavanrpc/",
    },
  ];

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const cleanups = [
      revealOnScroll({
        scope: sectionRef,
        targets: ".edu-header",
        trigger: ".edu-header",
        from: { y: 22, opacity: 0 },
        duration: 0.6,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".edu-card",
        trigger: ".edu-grid",
        from: { y: 26, opacity: 0 },
        duration: 0.55,
        stagger: 0.08,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".cert-card",
        trigger: ".cert-grid",
        from: { y: 22, opacity: 0 },
        duration: 0.55,
        stagger: 0.08,
        onEnter: () => {
          gsap.fromTo(
            gsap.utils.toArray(".cert-sheen", sectionRef.current),
            { xPercent: -130, opacity: 0.85 },
            {
              xPercent: 260,
              opacity: 0,
              duration: 0.9,
              stagger: 0.14,
              ease: "power2.inOut",
            }
          );
        },
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".achieve-card",
        trigger: ".achieve-grid",
        from: { y: 22, opacity: 0 },
        duration: 0.55,
        stagger: 0.1,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".achieve-icon",
        trigger: ".achieve-grid",
        from: { scale: 0.65, rotate: -14, opacity: 0 },
        duration: 0.55,
        stagger: 0.1,
        ease: "back.out(1.6)",
      }),
    ];

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="min-h-screen relative overflow-hidden py-32 bg-background text-foreground"
    >
      {/* Subtle grid background */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[linear-gradient(rgba(22,35,28,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(22,35,28,0.04)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px]" />

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="edu-header text-center mb-16">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">04. Education &amp; Credentials</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-2 mb-4">
            Education &amp; Certifications
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Academic degrees, verified professional certifications, and competitive achievements.
          </p>
        </div>

        {/* Education Grid */}
        <div className="edu-grid grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {educationData.map((edu, index) => (
            <div
              key={index}
              className={`edu-card relative border rounded-2xl p-6 sm:p-7 transition-[border-color,box-shadow] duration-300 bg-card shadow-sm flex flex-col justify-between ${hoveredIndex === index
                ? "border-primary shadow-md"
                : "border-border"
                }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{edu.mascot}</span>
                    <h3 className="text-lg font-bold text-foreground">
                      {edu.degree}
                    </h3>
                  </div>
                  <p className="text-sm text-primary flex items-center gap-2 font-medium">
                    <BookOpen className="w-4 h-4 text-primary shrink-0" />
                    {edu.school}
                  </p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{edu.year}</span>
                    <span>•</span>
                    <span>{edu.affiliation}</span>
                  </div>
                </div>

                <div className="pt-2">
                  {edu.achievements.map((achievement, i) => (
                    <div
                      key={i}
                      className="inline-flex px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-semibold"
                    >
                      {achievement}
                    </div>
                  ))}
                </div>

                <p className="text-muted-foreground text-sm sm:text-base leading-relaxed border-l-2 border-primary pl-3">
                  {edu.description}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-4 mt-4 border-t border-border">
                {edu.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 text-xs rounded bg-secondary text-foreground border border-border"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Certifications Section */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <span className="text-primary text-sm font-semibold tracking-wider uppercase">Certifications</span>
            <h3 className="text-3xl font-bold text-foreground mt-2 mb-2">
              Verified Certifications
            </h3>
          </div>

          <div className="cert-grid grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className={`cert-card relative overflow-hidden p-6 rounded-2xl bg-card border border-border border-l-4 ${cert.accentBorder} shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col justify-between`}
              >
                <div
                  aria-hidden="true"
                  className="cert-sheen opacity-0 pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-primary/15 to-transparent"
                />
                <div className="relative space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-xs uppercase tracking-wider font-bold text-primary">
                      <ShieldCheck className="w-4 h-4 text-primary" />
                      <span>CERTIFIED</span>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full text-xs font-mono bg-secondary text-foreground border border-border">
                      {cert.badge}
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-foreground leading-snug">
                    {cert.title}
                  </h4>
                  <p className="text-sm text-muted-foreground font-medium">
                    {cert.issuer} {cert.period ? `(${cert.period})` : ""}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Achievements Section */}
          <div className="text-center mb-8">
            <span className="text-gold-foreground text-sm font-semibold tracking-wider uppercase">Honors</span>
            <h3 className="text-3xl font-bold text-foreground mt-2 mb-2">
              Achievements
            </h3>
          </div>

          <div className="achieve-grid grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {achievements.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={i}
                  className="achieve-card p-6 rounded-2xl bg-card border border-border hover:border-gold/60 shadow-sm hover:shadow-md transition-[border-color,box-shadow] duration-300 flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="achieve-icon p-2.5 rounded-xl bg-gold/15 border border-gold/40 text-gold-foreground">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-gold/15 text-gold-foreground border border-gold/40">
                        {item.badge}
                      </span>
                    </div>
                    <h5 className="text-lg font-bold text-foreground">
                      {item.title}
                    </h5>
                    <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  {item.link && (
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 text-sm text-primary hover:underline font-semibold inline-flex items-center gap-1.5"
                    >
                      <span>View LeetCode Profile</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
