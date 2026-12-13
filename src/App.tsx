import { Nav } from './components/layout/Nav';
import { Hero, About, Work, Projects, Contact } from './components/sections';

function App() {
  return (
    <>
      <Nav />
      <Hero />
      <About />
      <Work />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
