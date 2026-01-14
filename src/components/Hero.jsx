import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Hero({ onSearch }) {
  const [val, setVal] = useState('');
  const [index, setIndex] = useState(0);

  const images = ['/1.png', '/2.png', '/3.png', '/4.png'];

  const storylines = [
    { title: "THE MORNING RITUAL", sub: "INGREDIENTS THAT TELL A STORY" },
    { title: "ARTISANAL TEXTURES", sub: "THE CHEMISTRY BEHIND THE CRUST" },
    { title: "GLOBAL PALATE", sub: "BRING THE WORLD TO YOUR TABLE" },
    { title: "MINDFUL COOKING", sub: "SAVOR THE PROCESS FROM PREP TO PLATE" }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % images.length);
    }, 8000); 
    return () => clearInterval(timer);
  }, [images.length]);

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      onSearch(val);
      window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full bg-white overflow-hidden">
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="popLayout">
          <motion.img
            key={index}
            src={images[index]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 2 }}
            className="absolute inset-0 w-full h-full object-cover"
            alt=""
          />
        </AnimatePresence>
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10 md:from-black/80 md:via-black/20 md:to-transparent" />
      </div>

      <div className="absolute bottom-12 md:bottom-24 left-0 right-0 z-10 px-6 md:px-12">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row items-start md:items-end justify-between gap-10 md:gap-12">
          
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="max-w-2xl text-left"
          >
            <p className="text-[9px] md:text-[10px] uppercase tracking-widest text-orange-400 mb-2 md:mb-3 font-medium">
              {storylines[index].title}
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-6xl font-normal tracking-tight text-white uppercase leading-tight md:leading-none mb-4 md:mb-6">
              {storylines[index].sub}
            </h1>
            <p className="text-white/70 text-[10px] md:text-[11px] uppercase tracking-normal max-w-xs md:max-w-sm leading-relaxed">
              A curated index of recipes designed for the modern home cook who finds beauty in the details.
            </p>
          </motion.div>

          <div className="w-full md:w-80 lg:w-96">
            <input 
              type="text" 
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder="SEARCH RECIPES..." 
              className="w-full bg-white/10 backdrop-blur-md border border-white/20 py-4 px-6 rounded-none border-b-white text-white text-[11px] outline-none transition-all placeholder:text-white/40 focus:bg-white/20 text-left"
              onKeyDown={handleKeyDown}
            />
            
            <div className="flex gap-3 mt-6 md:mt-8">
              {images.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setIndex(i)}
                  className={`h-[2px] transition-all duration-500 ${i === index ? 'w-10 md:w-12 bg-orange-500' : 'w-4 md:w-6 bg-white/20'}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}