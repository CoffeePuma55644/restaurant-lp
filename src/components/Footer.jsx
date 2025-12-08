import React from 'react';
import { MapPin, Phone, Clock } from "lucide-react";
import { motion } from "motion/react";
import AnimatedShape from "./ui/AnimatedShape";
import { footerShapes, contactInfo } from "../data/content";

const iconComponents = {
  MapPin,
  Phone,
  Clock
};

export default function Footer() {
  return (
    <footer className="relative bg-neutral text-neutral-content overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {footerShapes.map((shape, index) => (
          <AnimatedShape key={index} {...shape} />
        ))}
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="flex flex-col items-center text-center gap-8">
          
          {/* Brand */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-md"
          >
            <div className="text-4xl font-bold text-primary mb-4 tracking-widest">ÉLÉGANCE</div>
            <p className="text-lg opacity-80">
              L'art de la gastronomie française revisité avec passion.<br/>
              Une expérience sensorielle unique depuis 2010.
            </p>
          </motion.div>

          {/* Divider */}
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50"></div>

          {/* Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-4xl mt-4">
            {contactInfo.map((info, index) => {
              const IconComponent = iconComponents[info.icon];
              return (
                <motion.div 
                  key={index}
                  whileHover={{ scale: 1.05 }}
                  className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-white/5 transition-colors"
                >
                  <div className="p-3 bg-primary/10 rounded-full text-primary">
                    <IconComponent size={24}/>
                  </div>
                  <h6 className="font-bold uppercase tracking-wider text-sm">{info.title}</h6>
                  <p className="opacity-70">{info.value}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Social Links */}
          <div className="flex gap-6 mt-8">
            <a className="btn btn-circle btn-ghost hover:text-primary hover:bg-white/10 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path></svg>
            </a>
            <a className="btn btn-circle btn-ghost hover:text-primary hover:bg-white/10 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path></svg>
            </a>
          </div>
          
          <div className="text-xs opacity-40 mt-8">
            © 2025 Restaurant Élégance. Tous droits réservés.
          </div>
        </div>
      </div>
    </footer>
  );
}
