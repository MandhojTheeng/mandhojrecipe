import React from 'react';

function RecipeCard({ meal, isFav, onToggleFav, onOpen }) {
  return (
    <div className="group cursor-pointer" onClick={onOpen}>
      <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-zinc-50 mb-6">
        <img 
          src={meal.strMealThumb} 
          className="w-full h-full object-cover transition-transform duration-[1.5s] group-hover:scale-105" 
          alt={meal.strMeal} 
        />
        <button 
          onClick={(e) => { 
            e.stopPropagation(); 
            onToggleFav(); 
          }} 
          className={`absolute bottom-6 right-6 p-3 rounded-full backdrop-blur-md border border-white/20 transition-all ${
            isFav ? 'bg-orange-500 text-white border-none' : 'bg-black/20 text-white hover:bg-orange-500'
          }`}
        >
          <svg 
            fill={isFav ? "currentColor" : "none"} 
            viewBox="0 0 24 24" 
            stroke="currentColor" 
            className="w-4 h-4"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={1.5} 
              d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" 
            />
          </svg>
        </button>
      </div>
      <div className="px-1">
        <h3 className="text-xl text-zinc-800 tracking-tighter leading-tight font-light group-hover:text-orange-500 transition-colors">
          {meal.strMeal}
        </h3>
      </div>
    </div>
  );
}

export default function RecipeGrid({ title, recipes, loading, favorites, onToggleFav, onSelect }) {
  if (loading) {
    return (
      <div className="h-96 flex flex-col items-center justify-center">
        <div className="w-6 h-6 border border-orange-500 border-t-transparent rounded-full animate-spin mb-4" />
        <p className="text-[10px] uppercase tracking-widest text-zinc-300 font-light">Refreshing Library</p>
      </div>
    );
  }

  return (
    <section className="max-w-screen-2xl mx-auto px-8 md:px-16 py-32">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20 border-b border-zinc-50 pb-12 gap-6">
        <div>
          <h2 className="text-4xl tracking-tighter text-zinc-900 font-light lowercase">
            {title}.
          </h2>
          <p className="text-zinc-400 text-[10px] mt-4 uppercase tracking-[0.4em]">
            Selected for quality and simplicity
          </p>
        </div>
        <div className="text-zinc-300 text-[10px] uppercase tracking-widest font-light">
          Displaying {recipes.length} Results
        </div>
      </div>
      {recipes.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-24">
          {recipes.map((meal) => (
            <RecipeCard 
              key={meal.idMeal} 
              meal={meal} 
              isFav={favorites.some(f => f.idMeal === meal.idMeal)} 
              onToggleFav={() => onToggleFav(meal)} 
              onOpen={() => onSelect(meal)} 
            />
          ))}
        </div>
      ) : (
        <div className="py-20 text-center">
          <p className="text-zinc-400 font-light italic">No recipes found in this category.</p>
        </div>
      )}
    </section>
  );
}