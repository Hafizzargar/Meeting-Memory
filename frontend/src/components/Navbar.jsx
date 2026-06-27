import { Link, useLocation } from 'react-router-dom';
import { Brain, LayoutDashboard, Search } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="navbar glass">
      <Link to="/" className="nav-brand">
        <Brain className="text-accent-primary" size={28} />
        <span>Meeting Memory</span>
      </Link>
      
      <div className="nav-links">
        <Link 
          to="/" 
          className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
        >
          <LayoutDashboard size={18} />
          Dashboard
        </Link>
        <Link 
          to="/query" 
          className={`nav-link ${location.pathname === '/query' ? 'active' : ''}`}
        >
          <Search size={18} />
          Ask Anything
        </Link>
      </div>
    </nav>
  );
}
