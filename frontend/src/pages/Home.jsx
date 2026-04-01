import { ArrowRight, Code2, Sparkles, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';
import styles from './Home.module.css';

const Home = () => {
  return (
    <div className={styles.homeContainer}>
      <header className={`${styles.hero} animate-fade-in-up`}>
        <div className={styles.badge}>
          <span className={styles.statusDot}></span>
          Available for freelance work
        </div>
        
        <h1 className={styles.title}>
          Hi, I'm <span className={styles.cyanText}>Ian</span> <span className={styles.magicText}>Mwangi</span>
        </h1>
        
        <p className={`${styles.subtitle} delay-100 animate-fade-in-up`}>
          A <span className={styles.cyanText}>vibe coder</span> who transforms ideas into <span className={styles.magicText}> beautiful</span> and
          <span className={styles.pinkText}> functional</span> digital experiences.
        </p>
        
        <div className={`${styles.monoText} font-mono delay-200 animate-fade-in-up`}>
          Full-Stack Developer · UI/UX Enthusiast · Creative Coder
        </div>
        
        <div className={`${styles.ctaGroup} delay-300 animate-fade-in-up`}>
          <Link to="/projects" className={styles.primaryBtnWrapper}>
            <div className={styles.primaryBtn}>
              View My Work
              <ArrowRight size={18} />
            </div>
          </Link>
          <Link to="/contact" className={styles.secondaryBtn}>
            Let's Talk
          </Link>
          <a href="/resume.pdf" download className={styles.secondaryBtn}>
            Download CV
          </a>
        </div>
      </header>

      <div className={`${styles.cardsGrid} delay-400 animate-fade-in-up`}>
        <div className={`card-glass ${styles.featureCard}`}>
          <div className={styles.iconWrapper}>
            <Code2 size={24} className={styles.cyanText} />
          </div>
          <h3>Clean Code</h3>
          <p>TypeScript first</p>
        </div>
        
        <div className={`card-glass ${styles.featureCard}`}>
          <div className={styles.iconWrapper}>
            <Sparkles size={24} className={styles.magicText} />
          </div>
          <h3>Creative</h3>
          <p>Vibe check</p>
        </div>
        
        <div className={`card-glass ${styles.featureCard}`}>
          <div className={styles.iconWrapper}>
            <Palette size={24} className={styles.pinkText} />
          </div>
          <h3>Design</h3>
          <p>Pixel perfect</p>
        </div>
      </div>
    </div>
  );
};

export default Home;
