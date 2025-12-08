import React, { useState } from 'react';
import { motion, useScroll, useTransform, useMotionValueEvent } from "motion/react";
import logo from '../assets/logo.svg';
import Button from './ui/Button';

export default function Navbar() {
  const { scrollY } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 50);
  });

  const width = useTransform(scrollY, [0, 100], ["85%", "100%"]);
  const top = useTransform(scrollY, [0, 100], ["1.5rem", "0rem"]);
  const borderRadius = useTransform(scrollY, [0, 100], ["2rem", "0rem"]);
  
  // Background color interpolation: Transparent Dark -> Solid White
  const backgroundColor = useTransform(
    scrollY, 
    [0, 100], 
    ["rgba(26, 26, 26, 0.5)", "rgba(255, 255, 255, 0.95)"]
  );

  // Text color interpolation: White -> Dark
  const textColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 1)", "rgba(26, 26, 26, 1)"]
  );

  // Border color: White/20 -> Base-200
  const borderColor = useTransform(
    scrollY,
    [0, 100],
    ["rgba(255, 255, 255, 0.2)", "rgba(234, 234, 234, 1)"]
  );

  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex justify-center pointer-events-none">
      <motion.div 
        style={{ 
          width, 
          marginTop: top, 
          borderRadius,
          backgroundColor,
          borderColor
        }}
        className="navbar backdrop-blur-md px-4 lg:px-8 border shadow-lg pointer-events-auto transition-all duration-300"
      >
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <motion.svg 
                style={{ stroke: textColor }}
                xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /></motion.svg>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52 text-base-content">
              <li><a>Menu</a></li>
              <li><a>Réservation</a></li>
              <li><a>À propos</a></li>
            </ul>
          </div>
          <motion.a 
            style={{ color: textColor }}
            className="btn btn-ghost text-xl uppercase tracking-widest font-bold flex items-center gap-2"
          >
            <img src={logo} alt="Logo" className="h-8 w-8" />
            Élégance
          </motion.a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 font-medium">
            <li><motion.a style={{ color: textColor }}>Menu</motion.a></li>
            <li><motion.a style={{ color: textColor }}>Réservation</motion.a></li>
            <li><motion.a style={{ color: textColor }}>À propos</motion.a></li>
          </ul>
        </div>
        <div className="navbar-end">
          <Button variant="primary" size="sm" className="text-white border-none">
            Réserver
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
