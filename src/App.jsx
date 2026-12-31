import Navigation from "./section/Navigation";
import Hero from "./section/Hero";
import About from "./section/About";
import Projects from "./section/Projects";
import Certificates from "./section/Certificates";
import Experiences from "./section/Experiences";
import Contact from "./section/Contact";
import PixelMarquee from "./components/PixelMarquee";
import VcrHud from "./components/VcrHud";

function App() {
  return (
    <div className="overflow-x-hidden">
      <Navigation />
      <div className="container mx-auto max-w-7xl">
        <Hero />
      </div>

      <PixelMarquee
        variant="royal"
        items={[
          "React",
          "Tailwind CSS",
          "JavaScript",
          "UI/UX Design",
          "Front-End Dev",
          "Firebase",
          "Responsive Web",
        ]}
      />

      <div className="bg-pixel-grid w-full">
        <div className="container mx-auto max-w-7xl">
          <About />
          <Projects />
        </div>

        <div className="mt-20 md:mt-28">
          <PixelMarquee
            variant="sand"
            reverse
            items={[
              "HTML5",
              "CSS3",
              "Vite",
              "Motion",
              "Clean Code",
              "Web Performance",
              "Continuous Learning",
            ]}
          />
        </div>

        <div className="container mx-auto max-w-7xl">
          <Certificates />
          {/* <Experiences /> */}
          <Contact />
          {/* <section className="min-h-screen"></section> */}
        </div>
      </div>

      <VcrHud />
    </div>
  );
}

export default App;
