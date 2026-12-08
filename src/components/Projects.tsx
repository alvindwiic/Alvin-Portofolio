import "./Projects.css";
import ProjectCard from "./ProjectCard";
import type { Project } from "../types";

type ProjectsProps = {
  projects: Project[];
};

function Projects({ projects }: ProjectsProps) {
  return (
    <section className="projects" id="work">
      <header className="projects__header">
        <h2 className="projects__title">Things I've built</h2>
        <p className="projects__intro">
          Belajar sambil bikin. Ini hasilnya sejauh ini.
        </p>
      </header>

      <div className="projects__grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
