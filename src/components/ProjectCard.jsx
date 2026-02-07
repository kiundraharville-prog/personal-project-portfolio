function ProjectCard({ title, description, link }) {
  return (
    <div className="card">
      <h3 className="card-title">{title}</h3>
      <p className="card-desc">{description}</p>

      <a
        className="card-link"
        href={link}
        target="_blank"
        rel="noreferrer"
      >
        View Project
      </a>
    </div>
  );
}

export default ProjectCard;
