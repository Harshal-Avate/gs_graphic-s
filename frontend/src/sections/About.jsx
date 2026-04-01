/* ============================================================
   About Section
   ============================================================ */
import useScrollReveal from '../hooks/useScrollReveal';
import styles from './About.module.css';

const About = () => {
  const leftRef = useScrollReveal();
  const rightRef = useScrollReveal({ rootMargin: '0px 0px -80px 0px' });

  return (
    <section id="about" className={`section section--alt ${styles.about}`}>
      <div className="container">
        <div className={styles.grid}>
          {/* Left: Visual */}
          <div className={`reveal ${styles.visual}`} ref={leftRef}>
            <div className={styles.visualCard}>
              {/* Cinematic gradient portrait placeholder */}
              <div className={styles.portraitBg}>
                <div className={styles.portraitGrad} />
                <div className={styles.portraitText}>
                  <span className={styles.portraitIcon}>🎬</span>
                </div>
              </div>
              {/* Floating badge */}
              <div className={styles.floatingBadge1}>
                <span>🏆</span>
                <div>
                  <p className={styles.badgeNum}>200+</p>
                  <p className={styles.badgeText}>Projects</p>
                </div>
              </div>
              <div className={styles.floatingBadge2}>
                <span>✦</span>
                <p>Creative Director</p>
              </div>
            </div>
          </div>

          {/* Right: Text */}
          <div className={`reveal ${styles.text}`} ref={rightRef}>
            <p className="section-label">About Me</p>
            <h2 className={`section-title ${styles.title}`}>
              I Craft Visual <span className="gradient-text">Narratives</span>
            </h2>
            <p className={styles.bio}>
              Hey, I'm <strong>GS</strong> — a passionate creative professional based in India. 
              I blend artistry with precision to deliver work that doesn't just look good, 
              but tells a powerful story.
            </p>
            <p className={styles.bio} style={{ marginTop: '16px' }}>
              With over <strong>4 years</strong> of experience in graphic design, photo retouching, 
              and cinematic videography, I've worked with brands, content creators, and individuals 
              who want their vision to come alive in the most breathtaking way possible.
            </p>

            {/* Trait chips */}
            <div className={styles.chips}>
              {['Creative Thinker', 'Detail Obsessed', 'Cinematic Eye', 'Brand Strategist', 'Storyteller'].map(chip => (
                <span key={chip} className={styles.chip}>{chip}</span>
              ))}
            </div>

            {/* Experience items */}
            <div className={styles.experience}>
              {[
                { year: '2020', role: 'Freelance Graphic Designer' },
                { year: '2021', role: 'Photo Editor & Retoucher' },
                { year: '2022', role: 'Cinematic Video Creator' },
                { year: '2024', role: 'Full-Stack Creative Studio' },
              ].map((item) => (
                <div key={item.year} className={styles.expItem}>
                  <span className={styles.expYear}>{item.year}</span>
                  <span className={styles.expRole}>{item.role}</span>
                </div>
              ))}
            </div>

            <button className="btn btn-primary" style={{ marginTop: '36px' }}
              onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
              Let's Collaborate
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
