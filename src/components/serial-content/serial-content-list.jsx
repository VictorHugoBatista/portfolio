import SerialContentListItem from "./layout/serial-content-list-item";

function SerialContentList({ contentList, basePath = '/blog' }) {
  return (
    <ul className="serial-content-list">
      {contentList.map(post => (
        <li key={post.link}>
          <SerialContentListItem post={post} basePath={basePath} />
        </li>
      ))}
    </ul>
  );
};

export default SerialContentList;
