import "./Projects.css";
import ProjectCard from "./ProjectCard";
import Reveal from "./Reveal";
import type { Project } from "../types";

type ProjectsProps = {
  title: string;
  intro: string;
  projects: Project[];
};

function Projects({ title, intro, projects }: ProjectsProps) {
  return (
    <section className="projects" id="work">
      <Reveal>
        <header className="projects__header">
          <h2 className="projects__title">{title}</h2>
          <p className="projects__intro">{intro}</p>
        </header>
      </Reveal>

      <div className="projects__grid">
        {projects.map((project, index) => (
          <Reveal key={project.id} delay={(index % 2) * 120}>
            <ProjectCard project={project} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export default Projects;
