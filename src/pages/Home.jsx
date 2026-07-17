import Hero from "../components/Hero";
import Menu from "../components/Menu";
import About from "../components/About";
import Testimonials from "../components/Testimonials";
import Visit from "../components/Visit";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <Menu />
      <About />
      <Testimonials />
      <Visit />
      <Footer />
    </>
  );
}