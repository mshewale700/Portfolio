import React from "react";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Projects from "./sections/Projects";
import Experiences from "./sections/Experiences";
import Testimonial from "./sections/Testimonial";
import Contact from "./sections/Contact";
import Footer from './sections/Footer';
import SEOHead from "./components/SEOHead";

const App = () => {
  return (
    <>
    <SEOHead
  title="Home"
  description="Portfolio of Mayur Shewale – Full Stack Developer skilled in React, Java, Spring Boot, Node.js, and MongoDB."
  canonical="/"
  structuredData={{
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Mayur Shewale",
    "url": "https://www.mayurshewale.online",
    "jobTitle": "Full Stack Developer",
    "sameAs": [
      "https://www.linkedin.com/in/mayur-shewale",
      "https://github.com/mayurshewale"
    ]
  }}
/>

    <div className="container mx-auto max-w-7xl">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Experiences />
       
      <Contact />
      <Footer/>
    </div>
    </>
  );
};

export default App;
