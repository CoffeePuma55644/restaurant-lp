import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import MenuPreview from "./components/MenuPreview";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-base-100 font-sans" data-theme="restaurant">
      <Navbar />
      <Hero />
      <Features />
      <MenuPreview />
      <Footer />
    </div>
  );
}
