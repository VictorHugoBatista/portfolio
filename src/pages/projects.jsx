import '../App.css';
import Monitor from '../layout/Monitor';
import SerialContentList from '../components/serial-content/serial-content-list';
import { projects } from '../content/projects';

function Projects() {
  return (
    <Monitor>
      <div className="media-content">
        <h2>Projetos</h2>
        <SerialContentList contentList={projects} basePath="/projects" thumb grid />
      </div>
    </Monitor>
  );
}

export default Projects;
