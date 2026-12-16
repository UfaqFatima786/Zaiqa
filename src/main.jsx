import React, { useEffect, useState } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Recipes from './pages/Recipes';
import RecipeDetails from './pages/RecipeDetails';
import Favorites from './pages/Favorites';
import About from './pages/About';
import './styles.css';

function ScrollToTop(){const {pathname}=useLocation();useEffect(()=>{window.scrollTo({top:0,behavior:'instant'})},[pathname]);return null}
function App(){const [favorites,setFavorites]=useState(()=>{try{return JSON.parse(localStorage.getItem('zaiqa-favorites')||'[]')}catch{return []}});useEffect(()=>{localStorage.setItem('zaiqa-favorites',JSON.stringify(favorites))},[favorites]);const toggle=id=>setFavorites(old=>old.includes(id)?old.filter(x=>x!==id):[...old,id]);return <BrowserRouter><ScrollToTop/><Navbar favoritesCount={favorites.length}/><Routes><Route path="/" element={<Home favorites={favorites} onToggleFavorite={toggle}/>}/><Route path="/recipes" element={<Recipes favorites={favorites} onToggleFavorite={toggle}/>}/><Route path="/recipe/:id" element={<RecipeDetails favorites={favorites} onToggleFavorite={toggle}/>}/><Route path="/favorites" element={<Favorites favorites={favorites} onToggleFavorite={toggle}/>}/><Route path="/about" element={<About/>}/><Route path="*" element={<Home favorites={favorites} onToggleFavorite={toggle}/>}/></Routes><Footer/></BrowserRouter>}

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
