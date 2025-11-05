
import Hero from "../components/Hero";
import Services from "../components/Services";
import Skills from "../components/Skills";
import About from "../components/About";
import Portfolio from "../components/Portfolio";
import Pricing from "../components/Pricing";
import Contact from "../components/Contact";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div>
      <Hero />
      <Services />
      <Skills />
      <About />
      <Portfolio />
      <Pricing />
      <Contact />
      <Footer />
    </div>
  );
}
