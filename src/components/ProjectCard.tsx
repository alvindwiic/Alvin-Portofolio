import "./ProjectCard.css";
import type { Project } from "../types";

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  const { title, kind, description, tags, tone, demoUrl, repoUrl } = project;

  return (
    <article className="project">
      <div className={`project__poster project__poster--${tone}`}>
        <span className="project__kind">{kind}</span>
        <h3 className="project__title">{title}</h3>
      </div>

      <p className="project__description">{description}</p>

      <ul className="project__tags">
        {tags.map((tag) => (
          <li key={tag} className="project__tag">
            {tag}
          </li>
        ))}
      </ul>

      <div className="project__links">
        {demoUrl && (
          <a href={demoUrl} target="_blank" rel="noreferrer">
            Live demo ↗
          </a>
        )}
        {repoUrl && (
          <a href={repoUrl} target="_blank" rel="noreferrer">
            GitHub ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default ProjectCard;
