
import { Github, ExternalLink } from "lucide-react";

const projects = [
  {
    title: "API Pokédex",
    category: "Backend • C# • .NET 10",
    description:
      "API REST desenvolvida com ASP.NET Core, utilizando Entity Framework Core, SQLite e operações CRUD para gerenciamento de Pokémon.",
    technologies: [".NET 10", "C#", "EF Core", "SQLite"],
    github: "https://github.com/LuisHeenrique/Api-Pokedex",
  },
  {
    title: "GameVault",
    category: "Android • Kotlin",
    description:
      "Aplicação Android desenvolvida com foco em organização e gerenciamento de jogos, utilizando arquitetura baseada em ViewModel e Repository.",
    technologies: ["Kotlin", "Android", "Room", "ViewModel"],
    github: "https://github.com/LuisHeenrique",
  },
  {
    title: "Pokédex Android",
    category: "Mobile • Kotlin",
    description:
      "Aplicação mobile que consome a PokéAPI, apresentando informações dos Pokémon e seus detalhes em uma interface dinâmica.",
    technologies: ["Kotlin", "Retrofit", "PokeAPI", "Coil"],
    github: "https://github.com/LuisHeenrique",
  },
];

export default function Projects() {
  return (
    <section className="section" id="projetos">
      <div className="section-heading">
        <span className="section-label">MEU TRABALHO</span>
        <h2>Projetos em <span>destaque</span></h2>
        <p>Alguns projetos desenvolvidos durante minha jornada.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-top">
              <span>{project.category}</span>
              <Code2Icon />
            </div>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <a href={project.github} target="_blank" rel="noreferrer">
              <Github size={17} />
              Ver no GitHub
              <ExternalLink size={15} />
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

function Code2Icon() {
  return <Github size={23} />;
}
