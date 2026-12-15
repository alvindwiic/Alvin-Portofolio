import "./ProjectCard.css";
import { techIconsFor } from "../icons";
import type { Project } from "../types";

type ProjectCardProps = {
  project: Project;
};

function ProjectCard({ project }: ProjectCardProps) {
  const {
    title,
    kind,
    description,
    highlights,
    tags,
    tone,
    image,
    demoUrl,
    repoUrl,
  } = project;

  const previewClass = image
    ? "project__preview project__preview--image"
    : `project__preview project__preview--${tone}`;

  return (
    <article className="project">
      <div className={previewClass}>
        {image ? (
          <img
            src={image.src}
            alt={image.alt}
            className="project__image"
            loading="lazy"
            decoding="async"
          />
        ) : (
          <span className="project__fallback-title" aria-hidden="true">
            {title}
          </span>
        )}
      </div>

      <div className="project__body">
        <header className="project__header">
          <span className="project__kind">{kind}</span>
          <h3 className="project__title">{title}</h3>
        </header>

        <p className="project__description">{description}</p>

        {highlights && highlights.length > 0 && (
          <ul className="project__highlights">
            {highlights.map((item) => (
              <li key={item} className="project__highlight">
                {item}
              </li>
            ))}
          </ul>
        )}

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
      </div>
    </article>
  );
}

export default ProjectCard;
