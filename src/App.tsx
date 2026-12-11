import Intro from "./components/Intro";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import TechStrip from "./components/TechStrip";
import Projects from "./components/Projects";
import About from "./components/About";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import { LanguageProvider } from "./i18n/LanguageProvider";
import { useLanguage } from "./i18n/useLanguage";
import { techStack } from "./data/tech";

// Seluruh halaman. Semua teksnya diambil dari bahasa yang sedang dipilih.
function Page() {
  const { content } = useLanguage();

  return (
    <>
      <Intro />
      <Navbar />
      <Hero {...content.hero} />
      <TechStrip items={techStack} label={content.techLabel} />
      <Projects {...content.projectsSection} projects={content.projects} />
      <About {...content.about} />
      <Contact {...content.contact} />
      <Footer {...content.footer} />
    </>
  );
}

function App() {
  return (
    <LanguageProvider>
      <Page />
    </LanguageProvider>
  );
}

export default App;
