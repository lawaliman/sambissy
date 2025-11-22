// src/App.jsx
import { Routes, Route } from 'react-router-dom';

import Header from './components/Header';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Solution from './components/Solution';
import Impact from './components/Impact';
import Footer from './components/Footer';

import About from './pages/About';
import Projects from './pages/Projects';
import Contact from './pages/Contact';
import Partners from './pages/Partners';

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<><Hero /><Problem /><Solution /><Impact /></>} />
        <Route path="/about" element={<About />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/partners" element={<Partners />} />
        <Route path="*" element={
          <div className="text-center py-5 min-vh-100">
            <h1>404 — Page Not Found</h1>
            <a href="/" className="btn btn-success mt-4">Back to Home</a>
          </div>
        } />
      </Routes>
      <Footer />
    </>
  );
}

export default App;