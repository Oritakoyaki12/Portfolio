import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import { WhatIDo, CaseStudies, Creative, HowIThink, Experience, About, Contact } from "./components/Sections.jsx";
import Splash from "./components/splash.jsx";

export default function App() {
  return (
    <>
      <Splash />
      <Nav />
      <main>
        <Hero />
        <WhatIDo />
        <CaseStudies />
        <Creative />
        <HowIThink />
        <Experience />
        <About />
        <Contact />
      </main>
    </>
  );
}
