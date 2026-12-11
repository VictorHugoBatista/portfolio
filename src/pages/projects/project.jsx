import { useParams } from 'react-router-dom';

import ProjectHeader from '../../components/projects/project-header';
import SerialContentPost from '../../components/serial-content/serial-content-post';
import Monitor from '../../layout/Monitor';
import useGetPost from '../../components/serial-content/hooks/get-post';
import { projects } from '../../content/projects';

function ProjectPost() {
  const { link } = useParams();
  const project = useGetPost(link, projects);

  return (
    <Monitor>
      <SerialContentPost
        postLink={link}
        contentList={projects}
        header={<ProjectHeader project={project} />}
        contentType="projects"
      />
    </Monitor>
  );
}

export default ProjectPost;
