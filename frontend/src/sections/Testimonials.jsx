/* ============================================================
   Testimonials Section
   ============================================================ */
import useScrollReveal from '../hooks/useScrollReveal';
import { TESTIMONIALS } from '../utils/constants';
import styles from './Testimonials.module.css';

const StarRating = ({ count }) => (
  <div className={styles.stars}>
    {Array(count).fill(0).map((_, i) => (
      <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="var(--gold)">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
      </svg>
    ))}
  </div>
);

const Testimonials = () => {
  const titleRef = useScrollReveal();
  const cardsRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });

  return (
    <section id="testimonials" className={`section ${styles.testimonials}`}>
      <div className={styles.bgGlow} />

      <div className="container">
        {/* Header */}
        <div className={`reveal ${styles.header}`} ref={titleRef}>
          <p className="section-label">Testimonials</p>
          <h2 className="section-title">
            Client <span className="gradient-text">Impressions</span>
          </h2>
          <p className="section-subtitle">
            Real stories from real clients — people who trusted their creative vision with me.
          </p>
        </div>

        {/* Cards */}
        <div className={`reveal stagger-children ${styles.grid}`} ref={cardsRef}>
          {TESTIMONIALS.map((t) => (
            <div key={t.id} className={styles.card}>
              {/* Quote mark */}
              <div className={styles.quoteMark}>"</div>

              <StarRating count={t.rating} />

              <p className={styles.text}>{t.text}</p>

              {/* Author */}
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initial}</div>
                <div>
                  <p className={styles.name}>{t.name}</p>
                  <p className={styles.role}>{t.role}</p>
                </div>
              </div>

              {/* Hover glow edge */}
              <div className={styles.glowEdge} />
            </div>
          ))}
        </div>

        {/* Trust bar */}
        <div className={`reveal ${styles.trustBar}`} ref={useScrollReveal()}>
          {[
            { icon: '🏆', label: '200+ Projects Completed' },
            { icon: '⭐', label: '5.0 Average Rating' },
            { icon: '🌍', label: 'Clients Across India' },
            { icon: '⚡', label: 'Fast Delivery Guaranteed' },
          ].map((item) => (
            <div key={item.label} className={styles.trustItem}>
              <span className={styles.trustIcon}>{item.icon}</span>
              <span className={styles.trustLabel}>{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
