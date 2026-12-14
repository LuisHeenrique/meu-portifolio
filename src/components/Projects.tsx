
import { Github, ExternalLink, Code2, Globe } from "lucide-react";

const projects = [
  {
    title: "Frango Assado do Jeff",
    category: "Full Stack • Projeto colaborativo",
    description:
      "Plataforma web de pedidos online desenvolvida em colaboração. Participação na concepção do produto, levantamento de requisitos, definição de regras de negócio e evolução contínua. Conta com cardápio, carrinho, pedidos, gestão administrativa e recursos de operação.",
    technologies: ["React", "TypeScript", "TanStack Start", "Supabase", "PostgreSQL", "Cloudflare"],
    github: "https://github.com/frangoassadojeff/jeff-s-fiery-feasts",
    website: "https://www.frangoassadodojeff.com.br",
  },
  {
    title: "API Pokédex",
    category: "Backend • C# • .NET 10",
    description:
      "API REST desenvolvida com ASP.NET Core, utilizando Entity Framework Core e SQLite para persistência de dados, migrations e operações CRUD de gerenciamento de Pokémon.",
    technologies: [".NET 10", "C#", "ASP.NET Core", "EF Core", "SQLite"],
    github: "https://github.com/LuisHeenrique/Api-Pokedex",
  },
  {
    title: "GameVault",
    category: "Android • Kotlin",
    description:
      "Aplicação Android para organização e gerenciamento de jogos, estruturada com componentes de arquitetura como ViewModel e Repository e persistência local com Room.",
    technologies: ["Kotlin", "Android", "Room", "ViewModel", "Repository"],
    github: "https://github.com/LuisHeenrique/API-GAME-VAULT",
  },
  {
    title: "Pokédex Android",
    category: "Mobile • Kotlin",
    description:
      "Aplicação mobile que consome a PokéAPI para apresentar informações e detalhes dos Pokémon, utilizando Retrofit para comunicação com a API e Coil para carregamento de imagens.",
    technologies: ["Kotlin", "Retrofit", "PokéAPI", "Coil"],
    github: "https://github.com/LuisHeenrique/API-POKEMON",
  },
];

export default function Projects() {
  return (
    <section className="section" id="projetos">
      <div className="section-heading">
        <span className="section-label">MEU TRABALHO</span>
        <h2>Projetos em <span>destaque</span></h2>
        <p>Projetos acadêmicos e aplicações desenvolvidas para resolver necessidades reais.</p>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.title}>
            <div className="project-top">
              <span>{project.category}</span>
              <Code2 />
            </div>

            <h3>{project.title}</h3>
            <p>{project.description}</p>

            <div className="project-tags">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <div className="project-actions">
              {!project.website && (
                <a href={project.github} target="_blank" rel="noreferrer">
                  <Github size={17} />
                  Código
                  <ExternalLink size={15} />
                </a>
              )}
              {project.website && (
                <a href={project.website} target="_blank" rel="noreferrer">
                  <Globe size={17} />
                  Site online
                  <ExternalLink size={15} />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
