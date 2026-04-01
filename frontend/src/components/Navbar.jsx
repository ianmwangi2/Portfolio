import { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Moon, Sun, Terminal } from 'lucide-react';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <div className={styles.logoIconContainer}>
            <Terminal size={18} color="white" />
          </div>
          <span className={styles.logoText}>&lt;dev /&gt;</span>
        </Link>
        
        <div className={styles.navLinks}>
          <NavLink 
            to="/" 
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
          >
            About
          </NavLink>
          <NavLink 
            to="/projects" 
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
          >
            Projects
          </NavLink>
          <NavLink 
            to="/contact" 
            className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
          >
            Contact
          </NavLink>
        </div>
        
        <button className={styles.themeToggle} aria-label="Toggle theme" onClick={toggleTheme}>
          {theme === 'dark' ? <Moon size={16} className={styles.themeIcon} /> : <Sun size={16} className={styles.themeIcon} />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
