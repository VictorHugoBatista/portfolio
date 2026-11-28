import { Link } from "react-router";

import SerialContentDetails from "./serial-content-details";

function SerialContentThumb({ post }) {
  if (! post.image) {
    return (
      <div className="serial-content-thumb serial-content-thumb-placeholder" aria-hidden="true">
        <svg
          viewBox="0 0 24 24"
          width="42"
          height="42"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      </div>
    );
  }

  return (
    <img
      className="serial-content-thumb"
      src={`${process.env.PUBLIC_URL}${post.image}`}
      alt={post.title}
    />
  );
};

function SerialContentListItem ({ post, basePath = '/blog', thumb = false }) {
  const { link, title } = post;
  return (
    <div className={"serial-content-list-item"}>
      <Link to={`${basePath}/${link}`}>
        {thumb && <SerialContentThumb post={post} />}
        <div className="serial-content-list-item-title">
          <h3>{title}</h3>
        </div>
        <SerialContentDetails post={post} />
      </Link>
    </div>
  );
};

export default SerialContentListItem;
