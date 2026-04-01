/* ============================================================
   Reels Section
   ============================================================ */
import { useState } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import styles from './Reels.module.css';

const REELS = [
  { id: 1, title: 'Wedding Cinematic Highlight', duration: '3:24', views: '12K', color: '#c084fc', accent: '#38bdf8', icon: '💍' },
  { id: 2, title: 'Brand Commercial — Luxe Co.', duration: '1:45', views: '8.5K', color: '#ff6b35', accent: '#fbbf24', icon: '🏷️' },
  { id: 3, title: 'Fashion Portrait Series', duration: '2:10', views: '15K', color: '#38bdf8', accent: '#34d399', icon: '👗' },
  { id: 4, title: 'Travel Cinematic Reel', duration: '4:00', views: '24K', color: '#34d399', accent: '#38bdf8', icon: '✈️' },
  { id: 5, title: 'Event Highlight — Gala Night', duration: '2:55', views: '6K', color: '#fbbf24', accent: '#ff6b35', icon: '🎉' },
  { id: 6, title: 'Product Launch — Short Film', duration: '1:55', views: '18K', color: '#f472b6', accent: '#c084fc', icon: '🚀' },
];

const ReelCard = ({ reel }) => {
  const [playing, setPlaying] = useState(false);

  return (
    <div className={styles.card} onClick={() => setPlaying(true)}>
      {/* Thumbnail */}
      <div className={styles.thumb} style={{
        background: `linear-gradient(135deg, ${reel.color}20 0%, ${reel.accent}15 100%)`,
      }}>
        <div className={styles.thumbPattern} />
        <span className={styles.thumbIcon}>{reel.icon}</span>

        {/* Play button */}
        <div className={`${styles.playBtn} ${playing ? styles.playBtnActive : ''}`}>
          {playing ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>
            </svg>
          ) : (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="white">
              <path d="M8 5v14l11-7z"/>
            </svg>
          )}
        </div>

        {/* Duration badge */}
        <span className={styles.duration}>{reel.duration}</span>

        {/* Hover shine */}
        <div className={styles.thumbShine} />
      </div>

      {/* Info */}
      <div className={styles.info}>
        <h3 className={styles.reelTitle}>{reel.title}</h3>
        <div className={styles.meta}>
          <span className={styles.views}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            {reel.views} views
          </span>
          <span className={styles.badge} style={{ color: reel.color, background: `${reel.color}15` }}>
            Cinematic
          </span>
        </div>
      </div>
    </div>
  );
};

const Reels = () => {
  const titleRef = useScrollReveal();
  const gridRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });

  return (
    <section id="reels" className={`section ${styles.reels}`}>
      <div className={styles.bgGlow} />

      <div className="container">
        {/* Header */}
        <div className={`reveal ${styles.header}`} ref={titleRef}>
          <div>
            <p className="section-label">Showreel</p>
            <h2 className="section-title">
              Cinematic <span className="gradient-text">Reels</span>
            </h2>
            <p className="section-subtitle">
              A visual journey through weddings, brand films, and cinematic storytelling — every frame crafted with intention.
            </p>
          </div>

          {/* Featured badge */}
          <div className={styles.featuredBadge}>
            <div className={styles.liveDot} />
            <span>Featured Work</span>
          </div>
        </div>

        {/* Reels Grid */}
        <div className={`reveal stagger-children ${styles.grid}`} ref={gridRef}>
          {REELS.map((reel) => (
            <ReelCard key={reel.id} reel={reel} />
          ))}
        </div>

        {/* YouTube CTA */}
        <div className={styles.ytCta}>
          <div className={styles.ytIcon}>▶</div>
          <div>
            <p className={styles.ytTitle}>Watch More on YouTube</p>
            <p className={styles.ytSub}>Subscribe for weekly cinematic content and behind-the-scenes</p>
          </div>
          <a href="https://youtube.com" target="_blank" rel="noreferrer" className="btn btn-secondary">
            Visit Channel
          </a>
        </div>
      </div>
    </section>
  );
};

export default Reels;
