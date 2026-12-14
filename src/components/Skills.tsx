
import {
  Code2,
  Database,
  Smartphone,
  Globe,
  GitBranch,
  Server
} from "lucide-react";

const skills = [
  {
    name: "Java",
    description: "Programação orientada a objetos",
    icon: Code2,
  },
  {
    name: "C# / .NET",
    description: "Desenvolvimento de APIs",
    icon: Server,
  },
  {
    name: "Spring Boot",
    description: "Aplicações backend",
    icon: Database,
  },
  {
    name: "Kotlin",
    description: "Desenvolvimento Android",
    icon: Smartphone,
  },
  {
    name: "React / TypeScript",
    description: "Desenvolvimento frontend",
    icon: Globe,
  },
  {
    name: "Git / GitHub",
    description: "Versionamento de projetos",
    icon: GitBranch,
  },
];

export default function Skills() {
  return (
    <section className="section" id="habilidades">
      <div className="section-heading">
        <span className="section-label">TECNOLOGIAS</span>
        <h2>Minhas <span>habilidades</span></h2>
        <p>Tecnologias que utilizo e estudo durante minha formação.</p>
      </div>

      <div className="skills-grid">
        {skills.map((skill) => {
          const Icon = skill.icon;

          return (
            <div className="skill-card" key={skill.name}>
              <Icon size={28} />
              <h3>{skill.name}</h3>
              <p>{skill.description}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
