import { renderHook, waitFor } from '@testing-library/react';

import useGetPostContent from './get-post-content';

const mockFetch = (text) => {
  global.fetch = jest.fn(() => Promise.resolve({
    text: () => Promise.resolve(text),
  }));
};

describe('useGetPostContent', () => {
  afterEach(() => {
    delete global.fetch;
  });

  it('carrega posts do diretório do blog por padrão', async () => {
    mockFetch('# post');
    const { result } = renderHook(() => useGetPostContent('meu-post'));

    await waitFor(() => expect(result.current.isContentLoading).toBe(false));

    expect(global.fetch).toHaveBeenCalledWith(
      `${process.env.PUBLIC_URL}/content/markdown/blog/meu-post.md`
    );
    expect(result.current.content).toBe('# post');
  });

  it('carrega páginas de projeto do diretório de projetos', async () => {
    mockFetch('# projeto');
    const { result } = renderHook(() => useGetPostContent('meu-projeto', 'projects'));

    await waitFor(() => expect(result.current.isContentLoading).toBe(false));

    expect(global.fetch).toHaveBeenCalledWith(
      `${process.env.PUBLIC_URL}/content/markdown/projects/meu-projeto.md`
    );
    expect(result.current.content).toBe('# projeto');
  });
});
