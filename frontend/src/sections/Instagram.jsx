/* ============================================================
   Instagram Section
   ============================================================ */
import useScrollReveal from '../hooks/useScrollReveal';
import { INSTAGRAM_HANDLES } from '../utils/constants';
import styles from './Instagram.module.css';

/* Placeholder post squares */
const PostGrid = ({ color }) => (
  <div className={styles.postGrid}>
    {Array(6).fill(0).map((_, i) => (
      <div key={i} className={styles.post} style={{
        background: `linear-gradient(${135 + i * 30}deg, ${color}30 0%, transparent 100%)`,
        opacity: 0.7 + i * 0.05,
      }}>
        <div className={styles.postOverlay}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
            <circle cx="12" cy="12" r="3" fill="white"/>
          </svg>
        </div>
      </div>
    ))}
  </div>
);

const InstagramCard = ({ handle }) => {
  return (
    <div className={styles.card}>
      {/* Gradient header */}
      <div className={styles.cardHeader} style={{ background: handle.color }}>
        <div className={styles.headerShine} />
        <span className={styles.headerEmoji}>{handle.emoji}</span>
        {/* IG icon */}
        <div className={styles.igIconWrap}>
          <svg viewBox="0 0 24 24" width="24" height="24" fill="white">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        </div>
      </div>

      <div className={styles.cardBody}>
        {/* Handle */}
        <div className={styles.handleRow}>
          <div className={styles.avatar} style={{ background: handle.color }}>
            <span>{handle.emoji}</span>
          </div>
          <div>
            <p className={styles.handleName}>{handle.handle}</p>
            <p className={styles.handleNiche}>{handle.niche}</p>
          </div>
          <div className={styles.followers}>
            <span className={styles.followerNum}>{handle.followers}</span>
            <span className={styles.followerLabel}>Followers</span>
          </div>
        </div>

        {/* Post preview */}
        <PostGrid color={handle.color.match(/#[a-fA-F0-9]{6}/)?.[0] || '#ff6b35'} />

        {/* CTA */}
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noreferrer"
          className={`btn ${styles.visitBtn}`}
          style={{ background: handle.color }}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
          Visit Profile
        </a>
      </div>
    </div>
  );
};

const Instagram = () => {
  const titleRef = useScrollReveal();
  const cardsRef = useScrollReveal({ rootMargin: '0px 0px -40px 0px' });

  return (
    <section id="instagram" className={`section section--alt ${styles.instagram}`}>
      <div className="container">
        {/* Header */}
        <div className={`reveal ${styles.header}`} ref={titleRef}>
          <p className="section-label">Follow Along</p>
          <h2 className="section-title">
            Find Me on <span className="gradient-text">Instagram</span>
          </h2>
          <p className="section-subtitle">
            Follow for daily creative content — behind-the-scenes, design process, and cinematic moments.
          </p>
        </div>

        {/* Cards */}
        <div className={`reveal ${styles.cards}`} ref={cardsRef}>
          {INSTAGRAM_HANDLES.map(handle => (
            <InstagramCard key={handle.id} handle={handle} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Instagram;
