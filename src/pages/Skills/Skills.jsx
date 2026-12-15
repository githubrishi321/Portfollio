import { useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import IconCloudDemo from "@/components/globe";
import { prefersReducedMotion, revealOnScroll } from "@/lib/gsap";
import {
  Code2,
  Brain,
  Database,
  Server,
  Cloud,
  Terminal,
  Search,
  Bot,
  Workflow,
  Layers,
  Radio,
  Wrench,
} from "lucide-react";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaDocker,
  FaGitAlt,
  FaAws,
  FaJava,
  FaBluetooth,
  FaWifi,
  FaQrcode,
} from "react-icons/fa";
import {
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
  SiPostgresql,
  SiMongodb,
  SiMysql,
  SiPrisma,
  SiCplusplus,
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiEjs,
  SiAxios,
  SiExpress,
  SiJsonwebtokens,
  SiZod,
  SiCloudinary,
  SiSupabase,
  SiAmazons3,
  SiAwselasticloadbalancing,
  SiKubernetes,
  SiGithub,
  SiMqtt,
  SiRabbitmq,
  SiRedis,
  SiSocketdotio,
  SiFirebase,
  SiPostman,
  SiGooglegemini,
  SiLangchain,
  SiMeta,
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { BiSolidCompass } from "react-icons/bi";

const GroqIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2a10 10 0 1 0 10 10h-3a7 7 0 1 1-7-7V2zm0 5a5 5 0 0 0 0 10h5v-5h-5v2.5h2.5V15a2.5 2.5 0 1 1 0-5H12V7z" />
  </svg>
);

const BullMQIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M4 5c0 2.5 1.8 4.6 4.2 5.2L7 15.5c-.4 1.8.8 3.5 2.6 3.5h4.8c1.8 0 3-1.7 2.6-3.5l-1.2-5.3C18.2 9.6 20 7.5 20 5h-2.5c0 1.7-1.3 3-3 3h-5c-1.7 0-3-1.3-3-3H4zm5.5 7h5l.8 3.5c.1.5-.3 1-.8 1h-5c-.5 0-.9-.5-.8-1L9.5 12z" />
  </svg>
);

const SkillCard = ({ icon: Icon, title, skills, color }) => (
  <div className="skill-card h-full">
    <Card className="group relative h-full overflow-hidden bg-card border-border hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 shadow-sm hover:shadow-md">
      <CardContent className="p-6 relative z-10">
        <div className="flex items-center gap-4 mb-5">
          <div
            className={`p-3 rounded-xl bg-secondary border border-border ${color} group-hover:scale-105 transition-transform duration-300`}
          >
            <Icon className="w-7 h-7" />
          </div>
          <h3 className="text-xl font-bold text-foreground">
            {title}
          </h3>
        </div>
        <div className="flex flex-wrap gap-2">
          {skills.map((skill, index) => (
            <Badge
              key={index}
              variant="outline"
              className="group/badge relative bg-secondary hover:bg-primary/10 text-foreground border-border hover:border-primary/35 flex items-center gap-2 py-2 px-3 transition-all duration-200 hover:scale-105"
            >
              <span className="transform group-hover/badge:scale-110 transition-transform duration-200">
                {skill.icon}
              </span>
              <span className="font-medium text-xs sm:text-sm">{skill.name}</span>
            </Badge>
          ))}
        </div>
      </CardContent>
    </Card>
  </div>
);

const SkillsSection = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const cleanups = [
      revealOnScroll({
        scope: sectionRef,
        targets: ".skills-header",
        trigger: sectionRef.current,
        from: { y: 20, opacity: 0 },
        duration: 0.6,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".skills-cloud-wrap",
        trigger: ".skills-cloud-wrap",
        from: { scale: 0.94, opacity: 0 },
        duration: 0.65,
      }),
      revealOnScroll({
        scope: sectionRef,
        targets: ".skill-card",
        trigger: ".skills-grid",
        from: { y: 24, opacity: 0 },
        duration: 0.55,
        stagger: 0.06,
      }),
    ];

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  const skillCategories = [
    {
      icon: Brain,
      title: "AI / GenAI",
      color: "text-primary",
      skills: [
        { name: "Retrieval-Augmented Generation (RAG)", icon: <Brain className="w-4 h-4 text-primary" /> },
        { name: "LangChain", icon: <SiLangchain className="w-4 h-4 text-[#1C3C3C] dark:text-emerald-400" /> },
        { name: "LangGraph", icon: <Workflow className="w-4 h-4 text-primary" /> },
        { name: "LLMs", icon: <Brain className="w-4 h-4 text-primary" /> },
        { name: "Google Gemini", icon: <SiGooglegemini className="w-4 h-4 text-[#4285F4]" /> },
        { name: "Groq API", icon: <GroqIcon className="w-4 h-4 text-[#F55036]" /> },
        { name: "Llama 3.3 70B", icon: <SiMeta className="w-4 h-4 text-[#0668E1]" /> },
        { name: "AI Agents", icon: <Bot className="w-4 h-4 text-primary" /> },
        { name: "Prompt Engineering", icon: <Terminal className="w-4 h-4 text-gold-foreground" /> },
      ],
    },
    {
      icon: Search,
      title: "Vector Search & Data",
      color: "text-primary",
      skills: [
        { name: "Qdrant", icon: <Database className="w-4 h-4 text-[#DC244C]" /> },
        { name: "Vector Databases", icon: <Database className="w-4 h-4 text-primary" /> },
        { name: "Embeddings", icon: <Code2 className="w-4 h-4 text-primary" /> },
        { name: "Gemini Embeddings", icon: <SiGooglegemini className="w-4 h-4 text-[#4285F4]" /> },
        { name: "Semantic Search", icon: <Search className="w-4 h-4 text-gold-foreground" /> },
      ],
    },
    {
      icon: Terminal,
      title: "Programming Languages",
      color: "text-gold-foreground",
      skills: [
        { name: "JavaScript", icon: <SiJavascript className="w-4 h-4 text-[#D9A700]" /> },
        { name: "TypeScript", icon: <SiTypescript className="w-4 h-4 text-[#3178C6]" /> },
        { name: "Core Java (OOP)", icon: <FaJava className="w-4 h-4 text-[#D97706]" /> },
        { name: "C++", icon: <SiCplusplus className="w-4 h-4 text-[#00599C]" /> },
        { name: "Python (Basic)", icon: <FaPython className="w-4 h-4 text-[#3776AB]" /> },
      ],
    },
    {
      icon: Code2,
      title: "Frontend Development",
      color: "text-primary",
      skills: [
        { name: "React.js", icon: <FaReact className="w-4 h-4 text-[#087EA4]" /> },
        { name: "HTML5", icon: <SiHtml5 className="w-4 h-4 text-[#E34F26]" /> },
        { name: "CSS3", icon: <SiCss3 className="w-4 h-4 text-[#1572B6]" /> },
        { name: "Tailwind CSS", icon: <SiTailwindcss className="w-4 h-4 text-[#0EA5E9]" /> },
        { name: "Bootstrap", icon: <SiBootstrap className="w-4 h-4 text-[#7952B3]" /> },
        { name: "EJS", icon: <SiEjs className="w-4 h-4 text-[#6B8E23] dark:text-[#B4CA65]" /> },
        { name: "Axios", icon: <SiAxios className="w-4 h-4 text-[#5A29E4] dark:text-[#8B5CF6]" /> },
      ],
    },
    {
      icon: Server,
      title: "Backend Development",
      color: "text-primary",
      skills: [
        { name: "Node.js", icon: <FaNodeJs className="w-4 h-4 text-[#339933]" /> },
        { name: "Express.js", icon: <SiExpress className="w-4 h-4 text-foreground" /> },
        { name: "REST APIs", icon: <Code2 className="w-4 h-4 text-[#FF6C37]" /> },
        { name: "JWT", icon: <SiJsonwebtokens className="w-4 h-4 text-[#9333EA]" /> },
        { name: "MVC", icon: <Layers className="w-4 h-4 text-primary" /> },
        { name: "Zod", icon: <SiZod className="w-4 h-4 text-[#3E67B1] dark:text-[#60A5FA]" /> },
        { name: "Cloudinary", icon: <SiCloudinary className="w-4 h-4 text-[#3448C5] dark:text-[#60A5FA]" /> },
      ],
    },
    {
      icon: Database,
      title: "Databases & BaaS",
      color: "text-primary",
      skills: [
        { name: "PostgreSQL", icon: <SiPostgresql className="w-4 h-4 text-[#336791]" /> },
        { name: "MongoDB", icon: <SiMongodb className="w-4 h-4 text-[#47A248]" /> },
        { name: "MySQL", icon: <SiMysql className="w-4 h-4 text-[#4479A1]" /> },
        { name: "Prisma ORM", icon: <SiPrisma className="w-4 h-4 text-foreground" /> },
        { name: "Supabase", icon: <SiSupabase className="w-4 h-4 text-[#249361]" /> },
      ],
    },
    {
      icon: Cloud,
      title: "Cloud & DevOps",
      color: "text-gold-foreground",
      skills: [
        { name: "AWS", icon: <FaAws className="w-4 h-4 text-[#D97706]" /> },
        { name: "AWS S3", icon: <SiAmazons3 className="w-4 h-4 text-[#569A31]" /> },
        { name: "AWS Elastic Beanstalk", icon: <SiAwselasticloadbalancing className="w-4 h-4 text-[#D97706]" /> },
        { name: "Docker", icon: <FaDocker className="w-4 h-4 text-[#2496ED]" /> },
        { name: "Kubernetes", icon: <SiKubernetes className="w-4 h-4 text-[#326CE5]" /> },
        { name: "Git", icon: <FaGitAlt className="w-4 h-4 text-[#F05032]" /> },
        { name: "GitHub", icon: <SiGithub className="w-4 h-4 text-foreground" /> },
        { name: "CI/CD", icon: <Cloud className="w-4 h-4 text-primary" /> },
      ],
    },
    {
      icon: Radio,
      title: "Messaging, Real-Time & IoT",
      color: "text-primary",
      skills: [
        { name: "MQTT", icon: <SiMqtt className="w-4 h-4 text-[#660066] dark:text-[#C084FC]" /> },
        { name: "RabbitMQ", icon: <SiRabbitmq className="w-4 h-4 text-[#FF6600]" /> },
        { name: "Redis", icon: <SiRedis className="w-4 h-4 text-[#DC382D]" /> },
        { name: "BullMQ", icon: <BullMQIcon className="w-4 h-4 text-[#DC2626]" /> },
        { name: "Socket.IO", icon: <SiSocketdotio className="w-4 h-4 text-foreground" /> },
        { name: "Firebase Cloud Messaging (FCM)", icon: <SiFirebase className="w-4 h-4 text-[#D97706]" /> },
        { name: "BLE", icon: <FaBluetooth className="w-4 h-4 text-[#0082FC]" /> },
        { name: "Wi-Fi", icon: <FaWifi className="w-4 h-4 text-[#0284C7]" /> },
        { name: "QR Integration", icon: <FaQrcode className="w-4 h-4 text-foreground" /> },
      ],
    },
    {
      icon: Wrench,
      title: "Developer Tools",
      color: "text-primary",
      skills: [
        { name: "Postman", icon: <SiPostman className="w-4 h-4 text-[#FF6C37]" /> },
        { name: "VS Code", icon: <VscVscode className="w-4 h-4 text-[#007ACC]" /> },
        { name: "MongoDB Compass", icon: <BiSolidCompass className="w-4 h-4 text-[#47A248]" /> },
      ],
    },
  ];

  return (
    <main ref={sectionRef} className="pt-20 md:pt-20 text-foreground min-h-screen bg-background relative pb-20">
      {/* Grid Background */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none"></div>

      <section className="container mx-auto px-4 pt-2 pb-8 relative z-10">
        <div className="skills-header text-center mb-2">
          <span className="text-primary text-sm font-semibold tracking-wider uppercase">02. Skills</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mt-1 mb-2">
            Technical Skills
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-base sm:text-lg">
            Expertise across full-stack development, Generative AI pipelines, vector databases, and cloud engineering.
          </p>
        </div>

        <div className="skills-cloud-wrap flex justify-center items-center mb-4">
          <IconCloudDemo />
        </div>

        <div className="skills-grid grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {skillCategories.map((category, index) => (
            <SkillCard
              key={index}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
              color={category.color}
            />
          ))}
        </div>
      </section>
      <style>{`
        .bg-grid-pattern {
          background-image: linear-gradient(
              to right,
              rgba(22, 35, 28, 0.05) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(22, 35, 28, 0.05) 1px,
              transparent 1px
            );
          background-size: 40px 40px;
        }
        .dark .bg-grid-pattern {
          background-image: linear-gradient(
              to right,
              rgba(255, 255, 255, 0.05) 1px,
              transparent 1px
            ),
            linear-gradient(
              to bottom,
              rgba(255, 255, 255, 0.05) 1px,
              transparent 1px
            );
        }
      `}</style>
    </main>
  );
};

export default SkillsSection;
