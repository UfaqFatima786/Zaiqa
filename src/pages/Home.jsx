import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, ArrowUpRight, ChefHat, Flame, Sparkles } from 'lucide-react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import RecipeCard from '../components/RecipeCard';
import biryaniHero from '../assets/hyderabadi-biryani.jpg';
import { recipes, categories } from '../data/recipes';
gsap.registerPlugin(ScrollTrigger);
const categoryImages = [
  '/category-images/rice-biryani.jpg',
  'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=80',
  'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=80',
  '/category-images/desserts-mithai.jpg'
];
export default function Home({favorites, onToggleFavorite}) {
 const root=useRef(null);
 useEffect(()=>{const ctx=gsap.context(()=>{gsap.from('.hero-copy > *',{y:35,opacity:0,duration:.85,stagger:.13,ease:'power3.out',delay:.15});gsap.from('.hero-photo',{scale:.88,opacity:0,duration:1.2,ease:'power3.out',delay:.2});gsap.utils.toArray('.reveal').forEach(el=>gsap.from(el,{y:45,opacity:0,duration:.8,ease:'power2.out',scrollTrigger:{trigger:el,start:'top 86%'}}));gsap.from('.category-tile',{y:35,opacity:0,stagger:.1,duration:.7,ease:'power2.out',scrollTrigger:{trigger:'.category-grid',start:'top 85%'}});},root);return()=>ctx.revert()},[]);
 const featured=recipes.slice(0,4);
 return <main ref={root}>
  <section className="hero"><div className="hero-glow glow-one"/><div className="hero-glow glow-two"/><div className="container hero-grid"><div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/> A TASTE OF HOME, A TASTE OF PAKISTAN</div><h1>Every dish has<br/>a <span className="gradient-text">story</span> to tell.</h1><p className="hero-description">From the sizzling karahis of Lahore to the aromatic biryani of Karachi, discover the recipes that bring Pakistan to the table.</p><div className="hero-actions"><Link to="/recipes" className="btn btn-primary">Explore Recipes <ArrowRight size={18}/></Link><a href="#categories" className="text-link">Browse Categories <ArrowDown size={16}/></a></div><div className="hero-stats"><div><strong>20+</strong><span>Authentic recipes</span></div><i/><div><strong>8</strong><span>Food categories</span></div><i/><div><strong>100%</strong><span>Pakistani flavour</span></div></div></div><div className="hero-visual"><div className="hero-photo"><img src={biryaniHero} alt="Aromatic Pakistani biryani"/><div className="hero-photo-label"><span>THE PEOPLE'S FAVOURITE</span><strong>Karachi Biryani</strong><small>Rich. Fragrant. Unforgettable.</small><a className="photo-credit" href="https://commons.wikimedia.org/wiki/File:%22Hyderabadi_Dum_Biryani%22.jpg" target="_blank" rel="noreferrer">Photo: Mahi Tatavarty / Wikimedia Commons (CC BY-SA 4.0)</a></div></div><div className="floating-note"><span className="note-icon"><Flame size={18}/></span><span><b>Made with tradition</b><small>Recipes from across Pakistan</small></span></div><div className="hero-stamp"><ChefHat size={23}/><span>REAL<br/>DESI TASTE</span></div></div></div><a className="scroll-cue" href="#categories">SCROLL TO EXPLORE <span/></a></section>
  <section className="section categories-section" id="categories"><div className="container"><div className="section-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line"/> FIND YOUR CRAVING</div><h2>Explore by <span className="gradient-text">category</span></h2></div><Link to="/recipes" className="text-link">All recipes <ArrowUpRight size={17}/></Link></div><div className="category-grid">{categories.slice(1).map((cat,i)=><Link to={`/recipes?category=${encodeURIComponent(cat)}`} className="category-tile" key={cat}><img src={categoryImages[i]} alt={`${cat} dishes`} loading="lazy"/><span className="category-number">0{i+1}</span><div className="category-label"><span>{cat}</span><ArrowUpRight size={18}/></div></Link>)}</div></div></section>
  <section className="section featured-section"><div className="container"><div className="section-heading reveal"><div><div className="eyebrow"><span className="eyebrow-line"/> HANDPICKED FOR YOU</div><h2>Popular <span className="gradient-text">recipes</span></h2><p className="section-subtitle">The classics everyone comes back to. Pick a dish and let's get cooking.</p></div><Link to="/recipes" className="btn btn-outline">View all recipes <ArrowRight size={17}/></Link></div><div className="recipe-grid">{featured.map(recipe=><RecipeCard key={recipe.id} recipe={recipe} isFavorite={favorites.includes(recipe.id)} onToggleFavorite={onToggleFavorite}/>)}</div></div></section>
  <section className="quote-section"><div className="container quote-inner reveal"><Sparkles className="quote-spark"/><p>“Good food is the foundation of <span className="gradient-text">genuine happiness.</span>”</p><span className="quote-caption">A LITTLE PAKISTANI WISDOM</span></div></section>
  <section className="cta-section"><div className="container cta-box reveal"><div><div className="eyebrow">YOUR NEXT FAVOURITE MEAL AWAITS</div><h2>Ready to bring the<br/><span className="gradient-text">desi magic</span> home?</h2><p>Find something delicious to make today.</p><Link to="/recipes" className="btn btn-primary">Find a recipe <ArrowRight size={18}/></Link></div><div className="cta-image"><img src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=900&q=85" alt="Pakistani chicken karahi"/></div></div></section>
 </main>
}
