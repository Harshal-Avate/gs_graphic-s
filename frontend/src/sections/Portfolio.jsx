/* ============================================================
   Portfolio Section
   ============================================================ */
import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../utils/constants';
import styles from './Portfolio.module.css';

const PortfolioCard = ({ item }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={styles.card}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Visual background */}
      <div className={styles.cardBg} style={{
        background: `linear-gradient(135deg, ${item.color}22 0%, ${item.accent}15 100%)`,
      }}>
        <div className={styles.cardPattern} />
        <div className={styles.cardEmoji}>
          {item.category === 'Graphic' ? '🎨' :
           item.category === 'Photo' ? '📸' :
           item.category === 'Cinematic' ? '🎬' :
           item.category === 'Reels' ? '⚡' :
           item.category === 'Posters' ? '🖼️' : '✦'}
        </div>
      </div>

      {/* Hover overlay */}
      <div className={`${styles.overlay} ${hovered ? styles.overlayVisible : ''}`}>
        <button className={`btn btn-ghost ${styles.previewBtn}`}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3"/>
          </svg>
          Preview
        </button>
      </div>

      {/* Footer */}
      <div className={styles.cardFoot}>
        <div>
          <span className={styles.tag} style={{ color: item.color, borderColor: `${item.color}40`, background: `${item.color}10` }}>{item.tag}</span>
          <h3 className={styles.cardTitle}>{item.title}</h3>
        </div>
        <div className={styles.arrow} style={{ color: item.color }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
            <path d="M7 17L17 7M17 7H7M17 7v10"/>
          </svg>
        </div>
      </div>
    </div>
  );
};

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const titleRef = useScrollReveal();
  const gridRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });

  const filtered = activeFilter === 'All'
    ? PORTFOLIO_ITEMS
    : PORTFOLIO_ITEMS.filter(item => item.category === activeFilter);

  return (
    <section id="portfolio" className={`section section--alt ${styles.portfolio}`}>
      <div className="container">
        {/* Header */}
        <div className={`reveal ${styles.header}`} ref={titleRef}>
          <div className={styles.headerLeft}>
            <p className="section-label">Portfolio</p>
            <h2 className="section-title">
              Selected <span className="gradient-text">Works</span>
            </h2>
            <p className="section-subtitle">
              A curated collection of projects across graphic design, photography, and cinematic filmmaking.
            </p>
          </div>

          {/* Filters */}
          <div className={styles.filters}>
            {PORTFOLIO_CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`${styles.filter} ${activeFilter === cat ? styles.filterActive : ''}`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry/Grid */}
        <div className={`reveal ${styles.grid}`} ref={gridRef}>
          {filtered.map((item) => (
            <PortfolioCard key={item.id} item={item} />
          ))}
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <p className={styles.ctaText}>Want to see more? Let's discuss your project.</p>
          <button className="btn btn-primary"
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}>
            Get In Touch
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7"/>
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
