import { Link } from "react-router";

import SerialContentDetails from "./serial-content-details";

function SerialContentListItem ({ post, basePath = '/blog' }) {
  const { link, title, demo, repo } = post;
  return (
    <div className={"serial-content-list-item"}>
      <Link to={`${basePath}/${link}`}>
        <div className="serial-content-list-item-title">
          <h3>{title}</h3>
        </div>
        <SerialContentDetails post={post} />
      </Link>
      {(demo || repo) && (
        <div className="serial-content-list-item-links">
          {demo && <a target="_blank" rel="noreferrer" href={demo}>demo</a>}
          {repo && <a target="_blank" rel="noreferrer" href={repo}>repo</a>}
        </div>
      )}
    </div>
  );
};

export default SerialContentListItem;
