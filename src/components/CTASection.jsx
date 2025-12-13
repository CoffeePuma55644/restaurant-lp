import React from 'react';
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Button from "./ui/Button";

export default function CTASection() {
  return (
    <section className="py-20 px-4 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary via-secondary to-accent p-12 lg:p-20 text-center"
        >
          {/* Background Animation */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full -mr-48 -mt-48"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
            className="absolute bottom-0 left-0 w-80 h-80 bg-white/10 rounded-full -ml-40 -mb-40"
          />

          {/* Content */}
          <div className="relative z-10">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-4xl lg:text-5xl font-bold text-white mb-6"
            >
              Préparez-Vous à une Expérience Gastronomique Inoubliable
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-xl text-white/90 mb-10 max-w-2xl mx-auto"
            >
              Réservez dès maintenant et accédez à une sélection exclusive de menus signature. Disponibilités limitées.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Button
                variant="ghost"
                size="lg"
                className="bg-white text-primary hover:bg-white/90 font-semibold"
                icon={ArrowRight}
              >
                Réserver Maintenant
              </Button>
              <Button
                variant="ghost"
                size="lg"
                className="border-2 border-white text-white hover:bg-white/10 font-semibold"
              >
                Consulter le Menu
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
