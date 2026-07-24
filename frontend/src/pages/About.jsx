import styles from './About.module.css';

const About = () => {
  return (
    <div className={`${styles.aboutContainer} animate-fade-in-up`}>
      <section className={styles.introSection}>
        <div className={styles.visualColumn}>
          <div className={styles.codeWindow}>
            <pre className={styles.codeText}>
              <code>
                <span className={styles.keyword}>const</span> <span className={styles.variable}>developer</span> = {'{'}
                <br />
                {'  '}<span className={styles.property}>name</span>: <span className={styles.string}>"Ian Mwangi"</span>,
                <br />
                {'  '}<span className={styles.property}>passion</span>: <span className={styles.string}>"coding"</span>,
                <br />
                {'  '}<span className={styles.property}>coffee</span>: <span className={styles.number}>Infinity</span>,
                <br />
                {'  '}<span className={styles.property}>status</span>: <span className={styles.string}>"creating"</span>,
                <br />
                {'}'}
              </code>
            </pre>
          </div>
          <div className={styles.floatingRocket}>
            <span>🚀</span>
          </div>
        </div>
        
        <div className={styles.textColumn}>
          <p className={styles.paragraph}>
            I'm a full-stack developer and <span className={styles.purpleHighlight}>an idealist</span> who
            transforms ideas into beautiful and functional digital experiences. I believe code should
            not only work flawlessly but also feel amazing to use.
          </p>
          <p className={styles.paragraph}>
            With expertise spanning the entire stack — from pixel-perfect frontends with React 
            and TypeScript to robust backends with Node.js and PostgreSQL — I bring ideas to 
            life with attention to both <span className={styles.pinkHighlight}>aesthetics</span> and <span className={styles.cyanHighlight}>performance</span>.
          </p>
          <p className={styles.paragraph}>
            When I'm not coding, you'll find me exploring new creative coding techniques, 
            contributing to open source, or experimenting with generative art.
          </p>
          
          <div className={styles.statsGrid}>
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>1+</h3>
              <p className={styles.statLabel}>Years Exp.</p>
            </div>
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>2</h3>
              <p className={styles.statLabel}>Projects</p>
            </div>
            <div className={styles.statCard}>
              <h3 className={styles.statNumber}>1</h3>
              <p className={styles.statLabel}>Happy Client</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.techSection}>
        <div className={styles.sectionHeader}>
          <h2>Tech <span className={styles.purpleHighlight}>Stack</span></h2>
          <p>Technologies I work with to bring ideas to life.</p>
          <div className={styles.underline}></div>
        </div>
        
        <div className={styles.techGrid}>
          <div className={styles.techCategory}>
            <h3 className={styles.categoryTitle}><span>🎨</span> Frontend</h3>
            <div className={styles.pillContainer}>
              {['React', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS'].map(tech => (
                <span key={tech} className={styles.techPill}>{tech}</span>
              ))}
            </div>
          </div>
          
          <div className={styles.techCategory}>
            <h3 className={styles.categoryTitle}><span>⚙️</span> Backend</h3>
            <div className={styles.pillContainer}>
              {['Node.js', 'Python', 'PostgreSQL'].map(tech => (
                <span key={tech} className={styles.techPill}>{tech}</span>
              ))}
            </div>
          </div>
          
          <div className={styles.techCategory}>
            <h3 className={styles.categoryTitle}><span>🛠️</span> Tools</h3>
            <div className={styles.pillContainer}>
              {['Git', 'VS Code', 'Lovable', 'Bolt', 'Claude'].map(tech => (
                <span key={tech} className={styles.techPill}>{tech}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.experienceSection}>
        <div className={styles.sectionHeader}>
          <h2>Experience</h2>
          <p>My professional journey so far.</p>
          <div className={styles.underline}></div>
        </div>
        
        <div className={styles.timeline}>
          {[
            {
              year: '2025 - Present',
              role: 'Freelance Developer',
              company: 'Freelance',
              desc: 'Building beautiful, functional web applications and digital experiences for clients.'
            },
            {
              year: '2025',
              role: 'Junior Developer',
              company: 'Personal Projects',
              desc: 'Started my journey in web development, mastering React, Node.js, and modern tooling.'
            }
          ].map((item, idx) => (
            <div className={styles.timelineItem} key={idx}>
              <div className={styles.timelineDot}>O</div>
              <div className={styles.timelineContent}>
                <span className={styles.timelineYear}>{item.year}</span>
                <h3 className={styles.timelineRole}>{item.role}</h3>
                <h4 className={styles.timelineCompany}>{item.company}</h4>
                <p className={styles.timelineDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
