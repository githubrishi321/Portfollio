import IconCloud from "./ui/icon-cloud";

const slugs = [
  "typescript",
  "javascript",
  "openjdk",
  "cplusplus",
  "python",
  "react",
  "html5",
  "css3",
  "nodedotjs",
  "express",
  "nextdotjs",
  "prisma",
  "amazonwebservices",
  "amazons3",
  "postgresql",
  "mongodb",
  "mysql",
  "supabase",
  "firebase",
  "redis",
  "docker",
  "kubernetes",
  "git",
  "github",
  "postman",
  "tailwindcss",
  "bootstrap",
  "ejs",
  "axios",
  "rabbitmq",
  "mqtt",
  "socketdotio",
  "cloudinary",
  "zod",
  "bluetooth",
  "googlegemini",
  "langchain",
  "meta",
  "swagger",
];

function IconCloudDemo() {
  return (
    <div className="relative flex w-full max-w-2xl items-center justify-center overflow-hidden rounded-lg px-4 py-0 bg-transparent">
      <IconCloud iconSlugs={slugs} />
    </div>
  );
}

export default IconCloudDemo;
