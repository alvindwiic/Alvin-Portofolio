import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStrip from "./components/TechStrip";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { heroContent } from "./data/hero";
import { techStack } from "./data/tech";
import { projects } from "./data/projects";
import { aboutContent } from "./data/about";
import { contactContent } from "./data/contact";

function App() {
  return (
    <>
      <Navbar />
      <Hero {...heroContent} />
      <TechStrip items={techStack} />
      <Projects projects={projects} />
      <About {...aboutContent} />
      <Contact {...contactContent} />
      <Footer />
    </>
  );
}

export default App;
