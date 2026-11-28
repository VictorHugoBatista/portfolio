import { useParams } from 'react-router-dom';

import SerialContentPost from '../../components/serial-content/serial-content-post';
import Monitor from '../../layout/Monitor';
import { projects } from '../../content/projects';

function ProjectPost() {
  const { link } = useParams();

  return (
    <Monitor>
      <SerialContentPost postLink={link} contentList={projects} />
    </Monitor>
  );
}

export default ProjectPost;
