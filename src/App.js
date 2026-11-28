import './App.css';

import GoogleFontLoader from 'react-google-font';
import { HashRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/home';
import About from './pages/about';
import Projects from './pages/projects';
import ProjectPost from './pages/projects/project';
import BlogList from "./pages/blog/list";
import BlogPost from "./pages/blog/post";
import NotFoundPage from './pages/not-found-page';

function App() {
  return (
    <>
      <GoogleFontLoader
        fonts={[
          {
            font: 'Bitcount',
            weights: [400, '400i'],
          },
          {
            font: 'Bitcount Single',
            weights: [400, 700],
          },
          {
            font: 'Doto',
            weights: [400, 700],
          },
        ]}
        subsets={['cyrillic-ext', 'greek']}
      />
      <HashRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/minha-trajetoria" element={<About />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/blog/:link" element={<BlogPost />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/projects/:link" element={<ProjectPost />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </HashRouter>
    </>
  );
}

export default App;
