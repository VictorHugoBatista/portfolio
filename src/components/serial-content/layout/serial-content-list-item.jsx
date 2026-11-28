import { Link } from "react-router";

import SerialContentDetails from "./serial-content-details";
import SerialContentThumb from "./serial-content-thumb";

function SerialContentListItem ({ post, basePath = '/blog', thumb = false }) {
  const { link, title } = post;
  return (
    <div className={"serial-content-list-item"}>
      <Link to={`${basePath}/${link}`}>
        {thumb && <SerialContentThumb post={post} alt="" />}
        <div className="serial-content-list-item-title">
          <h3>{title}</h3>
        </div>
        <SerialContentDetails post={post} />
      </Link>
    </div>
  );
};

export default SerialContentListItem;
