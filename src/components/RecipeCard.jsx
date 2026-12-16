import { Clock3, Heart, MapPin, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function RecipeCard({ recipe, isFavorite, onToggleFavorite }) {
  return <article className="recipe-card">
    <div className="card-image-wrap"><Link to={`/recipe/${recipe.id}`}><img src={recipe.image} alt={recipe.name} loading="lazy"/></Link>
      <button className={`favorite-btn ${isFavorite ? 'active' : ''}`} onClick={() => onToggleFavorite(recipe.id)} aria-label="Save recipe"><Heart size={18} fill={isFavorite ? 'currentColor' : 'none'}/></button><span className="card-category">{recipe.category}</span><a className="recipe-image-credit" href={recipe.imageCredit.source} target="_blank" rel="noreferrer">Photo: {recipe.imageCredit.artist} · {recipe.imageCredit.license}</a>
    </div>
    <div className="card-content"><div className="card-meta"><span><MapPin size={13}/>{recipe.city}</span><span><Clock3 size={13}/>{recipe.time}</span></div><Link to={`/recipe/${recipe.id}`} className="card-title">{recipe.name}</Link><p>{recipe.description}</p><div className="card-bottom"><span className="difficulty">{recipe.level}</span><Link to={`/recipe/${recipe.id}`} className="card-arrow" aria-label={`View ${recipe.name}`}><ArrowUpRight size={19}/></Link></div></div>
  </article>;
}
