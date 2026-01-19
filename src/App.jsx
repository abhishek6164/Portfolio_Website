import { lazy } from "react";
import { Suspense } from "react";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
const About = lazy(() => import("./sections/About"));
const Projects = lazy(() => import("./sections/Projects"));
const Contact = lazy(() => import("./sections/Contact"));
const Footer = lazy(() => import("./sections/Footer"));
const Skills = lazy(() => import("./sections/Skills"));
const Experiance = lazy(() => import("./sections/Experiance"));
const CursorTrail = lazy(() => import("./components/CursorTrail"));

const App = () => {
  return (
    <>

      <CursorTrail />
      <main className="max-w-7xl mx-auto relative">
        <Header />
        {/* <Features /> */}
        <Suspense fallback={<div></div>}>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Experiance />
          <Contact />
          <Footer />
        </Suspense>
      </main>
    </>
  );
};

export default App;
