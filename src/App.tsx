import Navbar from "./components/Navbar";
import Projects, { DesignWork } from "./components/Projects";
import Skills from "./components/Skills";
import Certifications from "./components/Certifications";
import { WalkLane } from "./components/Characters";
import { About, Contact, Experience, Hero, Process } from "./components/Sections";

export default function App() {
  return (
    <>
      <a href="#about" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-btn focus:px-4 focus:py-2 focus:text-white">Skip to content</a>
      <Navbar />
      <main><Hero /><WalkLane /><About /><Skills /><Projects /><DesignWork /><Experience /><Certifications /><Process /></main>
      <Contact />
    </>
  );
}
