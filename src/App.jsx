import Navigation from "./section/Navigation";
import Hero from "./section/Hero";
import About from "./section/About";
import Projects from "./section/Projects";
import Certificates from "./section/Certificates";
import Experiences from "./section/Experiences";
import Contact from "./section/Contact";

function App() {
  return (
    <div className="">
      <Navigation />
      <div className="container mx-auto max-w-7xl">
        <Hero />
        <About />
        <Projects />
        <Certificates />
        {/* <Experiences /> */}
        <Contact />
        {/* <section className="min-h-screen"></section> */}
      </div>
    </div>
  );
}

export default App;
