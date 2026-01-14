import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RecipeGrid from './components/RecipeGrid';
import RecipeDetail from './components/RecipeDetail';
import Footer from './components/Footer';

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [recipes, setRecipes] = useState([]);
  const [categories, setCategories] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    // Initial data fetch
    fetchCategories();
    fetchRecipes('https://www.themealdb.com/api/json/v1/1/filter.php?c=Seafood');
    
    const saved = JSON.parse(localStorage.getItem('vault-favs')) || [];
    setFavorites(saved);
  }, []);

  const fetchCategories = async () => {
    const res = await fetch('https://www.themealdb.com/api/json/v1/1/categories.php');
    const data = await res.json();
    setCategories(data.categories || []);
  };

  const fetchRecipes = async (url) => {
    setLoading(true);
    try {
      const res = await fetch(url);
      const data = await res.json();
      setRecipes(data.meals || []);
    } catch (err) { console.error(err); }
    setLoading(false);
  };

  const toggleFavorite = (meal) => {
    let updated = favorites.find(f => f.idMeal === meal.idMeal)
      ? favorites.filter(f => f.idMeal !== meal.idMeal)
      : [...favorites, meal];
    setFavorites(updated);
    localStorage.setItem('vault-favs', JSON.stringify(updated));
  };

  return (
    <div className="min-h-screen bg-white font-light">
      <Navbar 
        categories={categories} 
        onHome={() => { setSelectedRecipe(null); setActivePage('home'); }}
        onFavs={() => { setSelectedRecipe(null); setActivePage('favorites'); }}
        onCategorySelect={(name) => fetchRecipes(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${name}`)}
        favCount={favorites.length}
      />

      <AnimatePresence mode="wait">
        {selectedRecipe ? (
          <RecipeDetail 
            recipe={selectedRecipe} 
            onClose={() => setSelectedRecipe(null)} 
          />
        ) : (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {activePage === 'home' && (
              <Hero onSearch={(q) => fetchRecipes(`https://www.themealdb.com/api/json/v1/1/search.php?s=${q}`)} />
            )}
            
            <RecipeGrid 
              title={activePage === 'home' ? 'Curated Selection' : 'Your Favorites'}
              recipes={activePage === 'home' ? recipes : favorites}
              loading={loading}
              favorites={favorites}
              onToggleFav={toggleFavorite}
              onSelect={async (meal) => {
                const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${meal.idMeal}`);
                const data = await res.json();
                setSelectedRecipe(data.meals[0]);
                window.scrollTo(0, 0);
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </div>
  );
}