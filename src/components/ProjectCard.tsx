import "./ProjectCard.css";
import { techIconsFor } from "../icons";
import type { Project } from "../types";

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  const { title, kind, description, tags, tone, image, demoUrl, repoUrl } =
    project;

  // Kalau proyek punya gambar, poster memakai gambar; kalau tidak, pakai warna.
  const posterClass = image
    ? "project__poster project__poster--image"
    : `project__poster project__poster--${tone}`;

  return (
    <article className="project">
      <div className={posterClass}>
        {image && (
          <img
            src={image.src}
            alt={image.alt}
            className="project__image"
            loading="lazy"
            decoding="async"
          />
        )}
        <span className="project__kind">{kind}</span>
        <h3 className="project__title">{title}</h3>
      </div>

      <p className="project__description">{description}</p>

      <ul className="project__tags">
        {tags.map((tag) => (
          <li key={tag} className="project__tag">
            {techIconsFor(tag).map((Icon, index) => (
              <Icon key={index} aria-hidden="true" />
            ))}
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
