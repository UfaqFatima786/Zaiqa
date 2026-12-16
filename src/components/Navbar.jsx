import { Link, NavLink } from 'react-router-dom';
import { ChefHat, Heart, Menu, X } from 'lucide-react';
import { useState } from 'react';

export default function Navbar({ favoritesCount }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return <header className="navbar"><div className="nav-inner container">
    <Link to="/" className="brand" onClick={close}><span className="brand-icon"><ChefHat size={22}/></span><span>ZAi<span className="accent">QA</span><small>THE TASTE OF PAKISTAN</small></span></Link>
    <button className="mobile-menu" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X/> : <Menu/>}</button>
    <nav className={open ? 'nav-links open' : 'nav-links'}>
      <NavLink to="/" onClick={close}>Home</NavLink><NavLink to="/recipes" onClick={close}>Recipes</NavLink><a href="/#categories" onClick={close}>Categories</a><NavLink to="/about" onClick={close}>Our Story</NavLink>
      <NavLink to="/favorites" className="nav-fav" onClick={close}><Heart size={16}/> Favorites <span>{favoritesCount}</span></NavLink>
    </nav>
  </div></header>;
}
