import React from 'react';
import { MapPin, Phone, Clock } from "lucide-react";
import { motion } from "motion/react";

export default function Footer() {
  return (
    <footer className="relative bg-neutral text-neutral-content overflow-hidden">
      {/* Animated Background Shapes */}
      <div className="absolute inset-0 pointer-events-none opacity-20">
        {/* Square */}
        <motion.div 
          animate={{ 
            rotate: 360,
            y: [0, -30, 0],
            x: [0, 20, 0]
          }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            ease: "linear" 
          }}
          className="absolute top-10 left-10 w-24 h-24 border-2 border-primary/30 rounded-xl"
        />
        
        {/* Diamond (Rotated Square) */}
        <motion.div 
          animate={{ 
            rotate: [45, 225, 45],
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            duration: 15, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute top-20 right-20 w-16 h-16 bg-secondary/20 blur-sm"
        />

        {/* Triangle (using clip-path) */}
        <motion.div 
          animate={{ 
            y: [0, 40, 0],
            rotate: [-10, 10, -10]
          }}
          transition={{ 
            duration: 12, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute bottom-20 left-1/4 w-32 h-32 bg-accent/10"
          style={{ clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)" }}
        />

        {/* Circle */}
        <motion.div 
          animate={{ 
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity, 
            ease: "easeInOut" 
          }}
          className="absolute bottom-10 right-1/3 w-20 h-20 rounded-full border border-white/20"
        />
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
            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-white/5 transition-colors"
            >
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                <MapPin size={24}/>
              </div>
              <h6 className="font-bold uppercase tracking-wider text-sm">Adresse</h6>
              <p className="opacity-70">Socimat, Kinshasa</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-white/5 transition-colors"
            >
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                <Phone size={24}/>
              </div>
              <h6 className="font-bold uppercase tracking-wider text-sm">Réservation</h6>
              <p className="opacity-70">+243 012 345 678</p>
            </motion.div>

            <motion.div 
              whileHover={{ scale: 1.05 }}
              className="flex flex-col items-center gap-3 p-4 rounded-lg hover:bg-white/5 transition-colors"
            >
              <div className="p-3 bg-primary/10 rounded-full text-primary">
                <Clock size={24}/>
              </div>
              <h6 className="font-bold uppercase tracking-wider text-sm">Horaires</h6>
              <p className="opacity-70">Mar-Dim: 19h - 23h</p>
            </motion.div>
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
