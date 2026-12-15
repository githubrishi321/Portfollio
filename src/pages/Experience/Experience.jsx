import { useEffect, useRef } from "react";
import { Server, Radio, CheckCircle2 } from "lucide-react";
import { prefersReducedMotion, revealOnScroll } from "@/lib/gsap";

const ExperienceCard = ({
  title,
  company,
  location,
  period,
  points,
  technologies,
  icon: Icon,
}) => (
  <div className="exp-card h-full">
    <div className="group relative overflow-hidden transform hover:-translate-y-1.5 transition-all duration-300 bg-card rounded-2xl p-6 sm:p-8 h-full border border-border hover:border-primary/50 shadow-sm hover:shadow-md flex flex-col justify-between">
      <div>
        {/* Icon + Period badge */}
        <div className="flex items-center justify-between mb-6">
          <div className="p-3 bg-primary/10 rounded-xl border border-primary/20">
            <Icon className="w-7 h-7 text-primary transform group-hover:rotate-6 transition-transform duration-300" />
          </div>
          <span className="text-xs sm:text-sm font-mono bg-primary/10 border border-primary/25 text-primary px-3 py-1 rounded-full font-medium">
            {period}
          </span>
        </div>

        {/* Content */}
        <div className="space-y-2">
          <h3 className="text-2xl font-bold text-foreground">
            {title}
          </h3>
          <div className="flex flex-wrap items-center gap-2 text-sm sm:text-base text-muted-foreground">
            <span className="font-semibold text-primary">{company}</span>
            {location && (
              <>
                <span className="text-border">•</span>
                <span>{location}</span>
              </>
            )}
          </div>

          {/* Bullet points */}
          <ul className="space-y-2.5 mt-4 text-muted-foreground text-sm sm:text-base leading-relaxed">
            {points.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary mt-1 shrink-0" />
                <span>{pt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Tech stack badges */}
      <div className="mt-6 pt-4 border-t border-border flex flex-wrap gap-1.5">
        {technologies.map((tech, i) => (
          <span
            key={i}
            className="text-xs font-medium px-2.5 py-1 rounded-md bg-secondary border border-border text-foreground"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Decorative corner accents */}
      <div className="absolute top-4 right-4 w-12 h-12 pointer-events-none">
        <div className="absolute top-0 right-0 w-4 h-[2px] bg-primary/35" />
        <div className="absolute top-0 right-0 w-[2px] h-4 bg-primary/35" />
      </div>
    </div>
  </div>
);

const ExperienceSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const cleanups = [
      revealOnScroll({
        scope: sectionRef,
        targets: ".exp-header",
        trigger: sectionRef.current,
        from: { y: 22, opacity: 0 },
        duration: 0.65,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".exp-connector",
        trigger: ".exp-grid",
        from: { scaleX: 0 },
        transformOrigin: "left center",
        duration: 0.7,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".exp-card",
        trigger: ".exp-grid",
        from: { y: 24, opacity: 0 },
        duration: 0.6,
        stagger: 0.12,
      }),
    ];

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const experiences = [
    {
      icon: Radio,
      title: "Full-Stack Developer Intern",
      company: "StellarMind.ai",
      location: "Ahmedabad, Gujarat",
      period: "May 2026 – Aug 2026",
      points: [
        "Engineered an IoT/MQTT integration for a Smart Kitchen module: built backend APIs for hub and device pairing (BLE/Wi-Fi provisioning, QR-based device registration) and ingested real-time jar/tag sensor telemetry over an AWS-hosted MQTT broker.",
        "Automated inventory replenishment with an auto-reorder pipeline that maps device LOW_STOCK/EMPTY alerts to cart operations and triggers Firebase Cloud Messaging (FCM) push notifications to customers.",
        "Developed backend REST APIs endpoints and admin panel modules for authentication, products, categories, stores, orders, and address management on a grocery platform.",
        "Secured APIs with JWT authentication, a refresh token flow, password reset, and protected routes; documented them in Swagger so the team could test and collaborate.",
      ],
      technologies: [
        "IoT / MQTT",
        "AWS",
        "React.js",
        "Node.js",
        "Express.js",
        "PostgreSQL",
        "Prisma ORM",
        "Firebase FCM",
        "JWT",
        "Swagger",
      ],
    },
    {
      icon: Server,
      title: "Web Development Intern",
      company: "Octanet Services Pvt. Ltd",
      location: "Remote",
      period: "Jan 2024 – Feb 2024",
      points: [
        "Built a Task Management System on a microservices architecture (User, Task, and Notification services) so the remaining services keep running if one crashes.",
        "Implemented RabbitMQ for asynchronous service communication and containerized 3 services with Docker and Docker Compose, reducing setup to a single command.",
        "Built a fully responsive gym landing page (HTML, CSS, JavaScript) for mobile, tablet, and desktop.",
      ],
      technologies: [
        "Microservices",
        "RabbitMQ",
        "Docker",
        "Docker Compose",
        "Node.js",
        "MongoDB",
        "HTML5",
        "CSS3",
        "JavaScript",
      ],
    },
  ];

  return (
    <div ref={sectionRef} className="min-h-screen relative overflow-hidden pt-32 pb-20 bg-background text-foreground">
      {/* Subtle grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(22,35,28,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(22,35,28,0.04)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Content container */}
      <div className="relative container mx-auto px-6 mt-4">
        {/* Section header */}
        <div className="exp-header flex flex-col items-center space-y-4 mb-16 text-center">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">03. Experience</span>
          <div className="relative">
            <h2 className="text-4xl md:text-6xl font-bold text-foreground text-center">
              Work Experience
            </h2>
          </div>
          <p className="text-base md:text-lg text-muted-foreground font-normal tracking-wide max-w-2xl">
            Hands-on professional engineering experience in IoT device telemetry, microservices architecture, and full-stack software development.
          </p>
        </div>

        {/* Experience grid with emerald timeline accent connector on desktop */}
        <div className="exp-grid relative max-w-5xl mx-auto">
          <div className="exp-connector hidden md:block absolute top-14 left-1/4 right-1/4 h-[2px] bg-primary/30 pointer-events-none" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
            {experiences.map((exp, index) => (
              <ExperienceCard key={index} {...exp} />
            ))}
          </div>
        </div>
      </div>

      {/* Subtle morning-light ambient tints */}
      <div className="absolute top-20 left-20 w-80 h-80 bg-primary/5 rounded-full filter blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-20 w-80 h-80 bg-gold/10 rounded-full filter blur-3xl pointer-events-none" />
    </div>
  );
};

export default ExperienceSection;
