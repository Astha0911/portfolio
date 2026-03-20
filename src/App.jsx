import { useEffect, useState } from "react";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import PageWrapper from "./components/layout/PageWrapper";
import About from "./components/sections/About";
import Certifications from "./components/sections/Certifications";
import Contact from "./components/sections/Contact";
import Education from "./components/sections/Education";
import Experience from "./components/sections/Experience";
import Hero from "./components/sections/Hero";
import Projects from "./components/sections/Projects";
import Skills from "./components/sections/Skills";
import profile from "./data/profile";

const App = () => {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    const timeout = setTimeout(() => setShowSplash(false), 1050);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <PageWrapper>
      {showSplash ? (
        <div className="splash-screen" aria-hidden="true">
          <span>{profile.splash.text}</span>
        </div>
      ) : null}
      <Navbar nav={profile.nav} brand={profile.person.monogram} />
      <main className="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Certifications />
        <Education />
        <Contact />
      </main>
      <Footer footer={profile.footer} />
    </PageWrapper>
  );
};

export default App;
