import React, { useEffect, useState } from "react";
import AppNavbar from "./components/Navbar";
import Hero from "./components/Hero";
import Projects from "./projects";
import Skills from "./Skills";
import About from "./components/About";
import Footer from "./components/Footer";
import Certifications from "./Certifications";
import Contact from "./components/Contact";
import CommentSection from "./CommentSection";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    AOS.init({ duration: 800, once: true, offset: 60 });
  }, []);

  return (
    <div className="App" data-theme={darkMode ? "dark" : "light"}>
      <div className="app-shell">
        <AppNavbar darkMode={darkMode} setDarkMode={setDarkMode} />
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
        <CommentSection />
        <Footer darkMode={darkMode} />
      </div>
    </div>
  );
}

export default App;
