import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { blog } from '../../../content/blog';

const getPost = (link, contentList = blog) => {
  const [ post ] = contentList
    .filter(post => post.link === link);
  if (! post) {
    return null;
  }

  return post;
};

const useGetPost = (postLink, contentList) => {
  const [post, setPost] = useState({
    title: '',
    date: '',
    tags: [],
  });

  const navigate = useNavigate();

  useEffect(() => {
    const postObject = getPost(postLink, contentList);

    if (! postObject) {
      navigate('/not-found')
      return;
    }

    setPost(postObject);
  }, [postLink, navigate, contentList]);

  return post;
};

export default useGetPost;
