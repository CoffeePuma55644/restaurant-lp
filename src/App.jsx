import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Stats from "./components/Stats";
import MenuPreview from "./components/MenuPreview";
import CTASection from "./components/CTASection";
import ChefStory from "./components/ChefStory";
import Gallery from "./components/Gallery";
import Experience from "./components/Experience";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-base-100 font-sans" data-theme="restaurant">
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <MenuPreview />
      <CTASection />
      <ChefStory />
      <Gallery />
      <Experience />
      <Testimonials />
      <Footer />
    </div>
  );
}
