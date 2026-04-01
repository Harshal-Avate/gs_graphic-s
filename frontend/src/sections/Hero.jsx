/* ============================================================
   Hero Section — Cinematic & Premium
   ============================================================ */
import { useEffect, useRef } from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  const heroRef = useRef(null);

  // Parallax orbs on mouse movement
  useEffect(() => {
    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 40;
      const y = (clientY / innerHeight - 0.5) * 40;
      const orbs = document.querySelectorAll(`.${styles.orb}`);
      orbs.forEach((orb, i) => {
        const factor = (i + 1) * 0.4;
        orb.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToSection = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className={styles.hero} ref={heroRef}>
      {/* Background Orbs */}
      <div className={styles.orb} style={{ top: '15%', left: '10%', background: 'radial-gradient(circle, rgba(255,107,53,0.35) 0%, transparent 70%)', width: '500px', height: '500px' }} />
      <div className={styles.orb} style={{ top: '60%', right: '5%', background: 'radial-gradient(circle, rgba(192,132,252,0.3) 0%, transparent 70%)', width: '600px', height: '600px' }} />
      <div className={styles.orb} style={{ bottom: '10%', left: '40%', background: 'radial-gradient(circle, rgba(56,189,248,0.2) 0%, transparent 70%)', width: '400px', height: '400px' }} />

      {/* Grid overlay */}
      <div className={styles.gridOverlay} />

      {/* Noise texture */}
      <div className={styles.noise} />

      <div className={`container ${styles.content}`}>
        {/* Eyebrow badge */}
        <div className={styles.badge}>
          <span className={styles.dot} />
          Available for Creative Projects
        </div>

        {/* Main Headline */}
        <h1 className={styles.headline}>
          <span className={styles.headlineLine1}>Frames That</span>
          <span className={`${styles.headlineLine2} gradient-text animate-gradient`}>
            Tell Stories.
          </span>
        </h1>

        {/* Roles ticker */}
        <div className={styles.roles}>
          <span className={styles.roleItem}>Graphic Design</span>
          <span className={styles.roleDivider}>·</span>
          <span className={styles.roleItem}>Photo Editing</span>
          <span className={styles.roleDivider}>·</span>
          <span className={styles.roleItem}>Cinematic Shoots</span>
        </div>

        {/* Subheadline */}
        <p className={styles.sub}>
          Transforming ideas into visual masterpieces. From bold brand identities &amp; stunning photo edits to cinematic films that move audiences — this is where creativity meets craft.
        </p>

        {/* CTA Buttons */}
        <div className={styles.ctas}>
          <button className="btn btn-primary" onClick={() => scrollToSection('#portfolio')}>
            <span>View Work</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
          <button className="btn btn-secondary" onClick={() => scrollToSection('#reels')}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
            <span>Watch Reels</span>
          </button>
          <button className="btn btn-ghost" onClick={() => scrollToSection('#contact')}>
            Contact Me
          </button>
        </div>

        {/* Stats strip */}
        <div className={styles.stats}>
          {[
            { num: '200+', label: 'Projects Delivered' },
            { num: '4+', label: 'Years Experience' },
            { num: '50+', label: 'Happy Clients' },
          ].map((s) => (
            <div key={s.label} className={styles.stat}>
              <span className={styles.statNum}>{s.num}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className={styles.scrollIndicator}>
        <div className={styles.scrollLine} />
        <span>Scroll</span>
      </div>

      {/* Marquee strip at bottom */}
      <div className={styles.marqueeWrap}>
        <div className={`${styles.marqueeTrack} animate-marquee`}>
          {Array(4).fill(['Graphic Design', 'Photo Editing', 'Cinematic Films', 'Color Grading', 'Reel Editing', 'Brand Identity', 'Poster Design']).flat().map((item, i) => (
            <span key={i} className={styles.marqueeItem}>
              {item} <span className={styles.marqueeDot}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
