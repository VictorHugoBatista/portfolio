import SerialContentListItem from "./layout/serial-content-list-item";

function SerialContentList({ contentList, basePath = '/blog', thumb = false, grid = false }) {
  return (
    <ul className={grid ? 'serial-content-list serial-content-grid' : 'serial-content-list'}>
      {contentList.map(post => (
        <li key={post.link}>
          <SerialContentListItem post={post} basePath={basePath} thumb={thumb} />
        </li>
      ))}
    </ul>
  );
};

export default SerialContentList;
