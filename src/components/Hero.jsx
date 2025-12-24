import React from "react";
import { motion } from "motion/react";
import heroImage from "../assets/images/hero.webp";
import { fadeInUp, staggerContainer } from "../utils/animations";
import Button from "./ui/Button";

export default function Hero() {
  return (
    <div
      className="hero min-h-screen"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      <div className="hero-overlay bg-neutral/80"></div>
      <div className="hero-content text-center text-neutral-content">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="max-w-2xl"
        >
          <motion.h1
            variants={fadeInUp}
            className="mb-5 text-3xl sm:text-5xl lg:text-7xl font-bold leading-tight"
          >
            L'Art de la <span className="text-primary">Gastronomie</span>
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="mb-8 text-base sm:text-lg lg:text-xl opacity-90"
          >
            Une expérience culinaire inoubliable au cœur de la ville. Saveurs
            authentiques et ambiance raffinée pour vos moments d'exception.
          </motion.p>
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Button variant="primary" size="lg">
              Découvrir le Menu
            </Button>
            <Button variant="outline" size="lg" className="text-white">
              Réserver une Table
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}
