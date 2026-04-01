/* ============================================================
   Skills Section
   ============================================================ */
import useScrollReveal from '../hooks/useScrollReveal';
import { SKILLS } from '../utils/constants';
import styles from './Skills.module.css';

const Skills = () => {
  const titleRef = useScrollReveal();
  const gridRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });

  return (
    <section id="skills" className={`section ${styles.skills}`}>
      {/* Ambient glow */}
      <div className={styles.glow} />

      <div className="container">
        {/* Header */}
        <div className={`reveal ${styles.header}`} ref={titleRef}>
          <p className="section-label">Expertise</p>
          <h2 className="section-title">
            Skills &amp; <span className="gradient-text">Capabilities</span>
          </h2>
          <p className="section-subtitle">
            A diverse creative toolkit — from pixel-perfect graphic design to cinematic camera work and masterful post-production.
          </p>
        </div>

        {/* Skills grid */}
        <div className={`reveal stagger-children ${styles.grid}`} ref={gridRef}>
          {SKILLS.map((skill, i) => (
            <div key={skill.name} className={styles.card} style={{ '--card-color': skill.color }}>
              <div className={styles.cardInner}>
                <div className={styles.cardIcon}>
                  <span>{skill.icon}</span>
                </div>
                <h3 className={styles.cardName}>{skill.name}</h3>
                <div className={styles.bar}>
                  <div
                    className={styles.barFill}
                    style={{ width: `${75 + (i % 3) * 8}%`, background: skill.color }}
                  />
                </div>
                <span className={styles.category}>{skill.category}</span>
              </div>
              {/* Hover glow layer */}
              <div className={styles.cardGlow} style={{ background: `radial-gradient(circle at 50% 0%, ${skill.color}25 0%, transparent 70%)` }} />
            </div>
          ))}
        </div>

        {/* Tool badges */}
        <div className={`reveal ${styles.tools}`} ref={useScrollReveal()}>
          <p className={styles.toolsLabel}>Tools I Master</p>
          <div className={styles.toolList}>
            {['Photoshop', 'Lightroom', 'Illustrator', 'Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Canva Pro', 'Figma', 'CapCut Pro'].map(tool => (
              <span key={tool} className={styles.tool}>{tool}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
