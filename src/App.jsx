import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import { WhatIDo, CaseStudies, Creative, HowIThink, Experience, About, Contact } from "./components/Sections.jsx";

export default function App() {
  return (
    <>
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
