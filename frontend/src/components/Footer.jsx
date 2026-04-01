import { Link } from 'react-router-dom';
import { Mail } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brand}>
            <Link to="/" className={styles.logo}>
              <span className={styles.bracket}>&lt;</span>
              <span className={styles.text}>dev</span>
              <span className={styles.close}>/&gt;</span>
            </Link>
            <p className={styles.tagline}>Crafting digital experiences with code & creativity.</p>
          </div>
          
          <div className={styles.links}>
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/projects">Projects</Link>
            <Link to="/contact">Contact</Link>
          </div>
          
          <div className={styles.social}>
            <a href="https://github.com/ianmwangi2" target="_blank" rel="noreferrer" aria-label="Github"><FiGithub size={18} /></a>
            <a href="https://wa.me/254112942179" target="_blank" rel="noreferrer" aria-label="WhatsApp"><FaWhatsapp size={18} /></a>
            <a href="https://mail.google.com/mail/?view=cm&to=ianmwangimacharia49@gmail.com" target="_blank" rel="noreferrer" aria-label="Email"><Mail size={18} /></a>
          </div>
        </div>
        
        <div className={styles.bottomSection}>
          <p className={styles.copyright}>
            © 2026 Ian Mwangi. Built with <span className={styles.heart}>❤️</span> and lots of <span className={styles.coffee}>coffee</span>.
          </p>
          <p className={styles.credit}>
            Designed & developed with coding ✨
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
