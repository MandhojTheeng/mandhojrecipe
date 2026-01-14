import React, { useState, useEffect } from 'react';

export default function Navbar({ categories, onHome, onFavs, onCategorySelect, favCount }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navStyles = isScrolled 
    ? "bg-white/90 shadow-sm border-zinc-100 text-zinc-900" 
    : "bg-black/20 backdrop-blur-xl border-white/30 text-white";

  const linkStyles = isScrolled
    ? "text-zinc-500 hover:text-orange-500 font-medium"
    : "text-white hover:text-orange-400 font-bold drop-shadow-md";

  return (
    <nav className="fixed top-0 md:top-6 inset-x-0 z-[100] flex justify-center px-0 md:px-6 transition-all duration-500">
      <div className={`w-full max-w-6xl transition-all duration-500 border-b md:border md:rounded-full h-16 md:h-14 flex items-center justify-between px-6 md:px-8 ${navStyles}`}>
        
        <button onClick={onHome} className={`tracking-tighter text-xl transition-all ${isScrolled ? 'font-light' : 'font-bold drop-shadow-lg'}`}>
          MANDHOJ<span className="text-orange-500">.</span>
        </button>

        <div className="hidden md:flex items-center gap-8">
          {categories.slice(0, 5).map(cat => (
            <button 
              key={cat.idCategory} 
              onClick={() => onCategorySelect(cat.strCategory)} 
              className={`text-[10px] uppercase tracking-[0.2em] transition-all ${linkStyles}`}
            >
              {cat.strCategory}
            </button>
          ))}
          <button 
            onClick={onFavs} 
            className="flex items-center gap-2 bg-orange-500 text-white px-4 py-1.5 rounded-full text-[10px] uppercase tracking-widest hover:bg-orange-600 transition-all shadow-lg"
          >
            Saved <span>{favCount}</span>
          </button>
        </div>

        <button 
          className="md:hidden p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <div className={`w-5 h-[2px] mb-1.5 transition-all shadow-sm ${isScrolled ? 'bg-zinc-900' : 'bg-white'}`} />
          <div className={`w-5 h-[2px] transition-all shadow-sm ${isScrolled ? 'bg-zinc-900' : 'bg-white'}`} />
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="absolute top-full left-0 w-full bg-white border-b border-zinc-100 flex flex-col p-6 gap-4 md:hidden shadow-xl animate-in fade-in slide-in-from-top-2">
          {categories.slice(0, 6).map(cat => (
            <button 
              key={cat.idCategory} 
              onClick={() => {
                onCategorySelect(cat.strCategory);
                setMobileMenuOpen(false);
              }} 
              className="text-left text-xs uppercase tracking-widest text-zinc-600 border-b border-zinc-50 pb-2"
            >
              {cat.strCategory}
            </button>
          ))}
          <button 
            onClick={() => { onFavs(); setMobileMenuOpen(false); }} 
            className="text-left text-xs uppercase tracking-widest text-orange-600 font-medium"
          >
            Favorites ({favCount})
          </button>
        </div>
      )}
    </nav>
  );
}