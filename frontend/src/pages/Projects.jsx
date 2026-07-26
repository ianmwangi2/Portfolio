import { useState, useEffect } from 'react';
import { Search, Filter, ExternalLink, Star } from 'lucide-react';
import { FiGithub } from 'react-icons/fi';
import { supabase } from '../lib/supabase';
import styles from './Projects.module.css';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filters, setFilters] = useState(['All']);
  const [activeFilter, setActiveFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProjects = async () => {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('sort_order', { ascending: true });

      if (error) {
        setError('Failed to load projects.');
      } else {
        setProjects(data);
        const allTags = [...new Set(data.flatMap(p => p.tags))];
        setFilters(['All', ...allTags]);
      }
      setLoading(false);
    };

    fetchProjects();
  }, []);

  const filteredProjects = projects.filter(project => {
    const matchesFilter = activeFilter === 'All' || project.tags.includes(activeFilter);
    const matchesSearch =
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (project.description || '').toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className={`${styles.projectsContainer} animate-fade-in-up`}>
      <div className={styles.sectionHeader}>
        <h2><span className={styles.cyanText}>Pro</span><span className={styles.purpleText}>jects</span></h2>
        <p>A showcase of my recent work — from web apps to creative experiments.</p>
        <div className={styles.underline}></div>
      </div>

      <div className={styles.controlsSection}>
        <div className={styles.searchBar}>
          <Search size={18} className={styles.searchIcon} />
          <input
            type="text"
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <div className={styles.filterSection}>
          <Filter size={18} className={styles.filterIcon} />
          <div className={styles.filterTabs}>
            {filters.map(filter => (
              <button
                key={filter}
                className={`${styles.filterBtn} ${activeFilter === filter ? styles.activeFilter : ''}`}
                onClick={() => setActiveFilter(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {loading && <p style={{ textAlign: 'center', color: 'var(--text-muted)' }}>Loading projects...</p>}
      {error && <p style={{ textAlign: 'center', color: 'var(--accent-pink)' }}>{error}</p>}

      <div className={styles.projectsGrid}>
        {filteredProjects.map(project => (
          <div key={project.id} className={`card-glass ${styles.projectCard}`}>
            <div className={styles.cardImageArea}>
              {project.image_url && (
                <img src={project.image_url} alt={project.title} className={styles.cardImage} />
              )}
              {project.featured && (
                <div className={styles.featuredBadge}>
                  <Star size={12} className={styles.starIcon} fill="currentColor" /> Featured
                </div>
              )}
              <div className={styles.cardOverlay}>
                {project.github && (
                  <a href={project.github} target="_blank" rel="noreferrer" className={styles.iconLink}><FiGithub size={20} /></a>
                )}
                {project.live_url && (
                  <a href={project.live_url} target="_blank" rel="noreferrer" className={styles.iconLink}><ExternalLink size={20} /></a>
                )}
              </div>
            </div>

            <div className={styles.cardContent}>
              <h3 className={styles.projectTitle}>{project.title}</h3>
              <p className={styles.projectDesc}>{project.description}</p>

              <div className={styles.tagsContainer}>
                {project.tags.map(tag => (
                  <span key={tag} className={styles.tag}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {!loading && (
        <div className={styles.showingText}>
          Showing {filteredProjects.length} of {projects.length} projects
        </div>
      )}
    </div>
  );
};

export default Projects;
