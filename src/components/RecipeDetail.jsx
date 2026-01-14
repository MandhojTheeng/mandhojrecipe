import React from 'react';
import { motion } from 'framer-motion';

export default function RecipeDetail({ recipe, onClose }) {
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = recipe[`strIngredient${i}`];
    const msr = recipe[`strMeasure${i}`];
    if (ing && ing.trim()) ingredients.push({ name: ing, amount: msr });
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="bg-white min-h-screen"
    >
      <style>
        {`
          @media print {
            /* 1. Setup & Ink Saving */
            * {
              -webkit-print-color-adjust: exact !important;
              print-color-adjust: exact !important;
              color-adjust: exact !important;
            }
            .no-print { display: none !important; }
            body { background: white !important; }

            /* 2. Header Layout Reset */
            .print-container { 
              height: auto !important; 
              display: block !important;
              position: static !important;
              margin-bottom: 2rem !important;
            }

            .print-image { 
              height: 400px !important; 
              width: 100% !important; 
              object-fit: cover !important;
              border-radius: 12px !important;
            }

            /* 3. Make Title Black & Visible */
            .print-title-container {
              position: static !important;
              padding: 1rem 0 !important;
              margin: 0 !important;
            }

            .print-title-text {
              color: black !important;
              font-size: 3.5rem !important;
              text-shadow: none !important;
              font-weight: 700 !important;
              line-height: 1 !important;
              margin-top: 1rem !important;
            }

            /* 4. Content Formatting */
            .print-overlay { display: none !important; }
            .print-grid { 
              display: block !important; 
              padding-top: 0 !important; 
            }
            .print-text { color: black !important; }
            
            @page { margin: 1.5cm; }
          }
        `}
      </style>

      {/* Header Image Section */}
      <div className="h-[50vh] md:h-[70vh] relative overflow-hidden print-container">
        <img 
          src={recipe.strMealThumb} 
          className="w-full h-full object-cover print-image" 
          alt={recipe.strMeal} 
        />
        
        {/* Overlay - Hidden in Print */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent print-overlay" />
        
        {/* Title Section */}
        <div className="absolute bottom-8 left-6 md:bottom-12 md:left-20 right-6 print-title-container">
          <button 
            onClick={onClose} 
            className="no-print text-white/80 text-[10px] uppercase tracking-[0.3em] mb-4 hover:text-white transition-colors font-medium"
          >
            ← Back to Gallery
          </button>
          <h1 className="text-4xl md:text-8xl text-white tracking-tighter leading-none font-normal drop-shadow-xl uppercase print-title-text">
            {recipe.strMeal}
          </h1>
        </div>
      </div>

      {/* Content Area */}
      <div className="max-w-screen-xl mx-auto px-6 md:px-20 py-12 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 print-grid">
        
        {/* Ingredients Column */}
        <div className="lg:col-span-4">
          <h3 className="text-[11px] uppercase tracking-[0.4em] text-orange-600 mb-8 font-bold border-b border-orange-100 pb-2">
            Components
          </h3>
          <div className="space-y-4">
            {ingredients.map((item, idx) => (
              <div key={idx} className="flex justify-between border-b border-zinc-100 pb-3 text-sm">
                <span className="text-zinc-800 uppercase tracking-tight font-medium print-text">{item.name}</span>
                <span className="text-zinc-500 font-normal print-text">{item.amount}</span>
              </div>
            ))}
          </div>
          
          {/* Action Buttons */}
          <div className="mt-12 flex flex-col gap-3 no-print">
            <button 
              onClick={() => window.print()} 
              className="w-full bg-zinc-900 text-white py-4 rounded-full text-[10px] uppercase tracking-widest hover:bg-orange-600 transition-all font-bold"
            >
              Generate PDF / Print
            </button>
            {recipe.strYoutube && (
              <a 
                href={recipe.strYoutube} 
                target="_blank" 
                rel="noreferrer" 
                className="block w-full text-center border border-zinc-300 py-4 rounded-full text-[10px] uppercase tracking-widest hover:border-zinc-900 transition-all text-zinc-900 font-bold"
              >
                Visual Guide
              </a>
            )}
          </div>
        </div>

        {/* Instructions Column */}
        <div className="lg:col-span-8">
          <h3 className="text-[11px] uppercase tracking-[0.4em] text-orange-600 mb-8 font-bold border-b border-orange-100 pb-2">
            Preparation
          </h3>
          <div className="space-y-10">
            {recipe.strInstructions?.split('\r\n').filter(s => s.trim().length > 10).map((step, i) => (
              <div key={i} className="group break-inside-avoid">
                <span className="text-[10px] text-orange-500/50 block mb-2 uppercase tracking-widest font-bold">Phase 0{i+1}</span>
                <p className="text-lg md:text-xl text-zinc-800 leading-relaxed font-normal group-hover:text-black transition-colors print-text">
                  {step.replace(/^\d+\.\s*/, '')}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}