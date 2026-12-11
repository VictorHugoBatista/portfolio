import { useEffect, useState } from 'react';

const useGetPostContent = (postLink, contentType = 'blog') => {
  const [isContentLoading, setIsContentLoading] = useState(true);
  const [content, setContent] = useState('');

  useEffect(() => {
    fetch(`${process.env.PUBLIC_URL}/content/markdown/${contentType}/${postLink}.md`)
      .then(response => {
        response.text().then(content => {
          setContent(content);
          setIsContentLoading(false);
        });
      })
      .catch(() => setIsContentLoading(false));
  }, [postLink, contentType, setContent, setIsContentLoading]);

  return {
    content,
    isContentLoading,
  };
};

export default useGetPostContent;
