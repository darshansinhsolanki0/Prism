import React from "react";
import Home from "./components/Home";
import Menu from "./components/Menu";
import Header from "./components/Header";
import About from "./components/About";
import OurServices from "./components/OurServices";
import WhyChooseUs from "./components/WhyChooseUs";
import Projects from "./components/Projects";
import Team from "./components/Team";
import Testimonial from "./components/Testimonial";
import ClientCarousel from "./components/ClientCarousel";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Menu />
      <Home />
      <About />
      <OurServices />
      <WhyChooseUs />
      <Projects />
      <Team />
      <Testimonial />
      <ClientCarousel />
      <Footer />
    </>
  );
}

export default App;
