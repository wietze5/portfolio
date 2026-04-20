import Navigation from "./components/Navigation";
import HorizontalScroller from "./components/HorizontalScroller";
import ThreeScene from "./components/ThreeScene";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <ThreeScene />
      <Navigation />
      <HorizontalScroller>
        <Hero />
        <About />
        <Skills />
        <Projects />
      </HorizontalScroller>
      <Footer />
    </>
  );
}
