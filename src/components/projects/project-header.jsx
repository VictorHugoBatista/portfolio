import SerialContentThumb from '../serial-content/layout/serial-content-thumb';

const withoutProtocol = (url) => url.replace(/^https?:\/\//, '');

function ProjectHeader({ project }) {
  if (! project.link) {
    return null;
  }

  const libs = (project.libs || []).join(', ');

  return (
    <section className="serial-content-header">
      <SerialContentThumb post={project} className="serial-content-header-thumb" />
      <ul className="serial-content-header-facts">
        {project.year && <li><b>Ano</b>: {project.year}</li>}
        {project.language && <li><b>Linguagem</b>: {project.language}</li>}
        {libs && <li><b>Libs</b>: {libs}</li>}
        {project.repo && (
          <li>
            <b>Repo</b>: <a target="_blank" rel="noreferrer" href={project.repo}>{withoutProtocol(project.repo)}</a>
          </li>
        )}
        {project.demo && (
          <li>
            <b>Demo</b>: <a target="_blank" rel="noreferrer" href={project.demo}>{withoutProtocol(project.demo)}</a>
          </li>
        )}
      </ul>
    </section>
  );
};

export default ProjectHeader;
