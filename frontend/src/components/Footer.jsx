/* ============================================================
   Footer Component
   ============================================================ */
import { NAV_LINKS } from '../utils/constants';
import styles from './Footer.module.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const handleNav = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.gradient} />
      <div className={`container ${styles.inner}`}>
        {/* Brand */}
        <div className={styles.brand}>
          <div className={styles.logoWrap}>
            <img src="/logo.jpg" alt="GS Graphic Studio" className={styles.logoImg} />
          </div>
          <p className={styles.tagline}>
            Frames That Tell Stories.<br />
            Crafting visual experiences that last a lifetime.
          </p>
        </div>

        {/* Nav */}
        <nav className={styles.footerNav}>
          <p className={styles.navTitle}>Navigation</p>
          <ul className={styles.navList}>
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className={styles.navLink}
                  onClick={(e) => { e.preventDefault(); handleNav(link.href); }}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Socials */}
        <div className={styles.socials}>
          <p className={styles.navTitle}>Follow Along</p>
          <div className={styles.socialGrid}>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" className={styles.socialBtn}>Instagram</a>
            <a href="https://youtube.com" target="_blank" rel="noreferrer" className={styles.socialBtn}>YouTube</a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className={styles.socialBtn}>LinkedIn</a>
            <a href="https://wa.me/" target="_blank" rel="noreferrer" className={styles.socialBtn}>WhatsApp</a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className={styles.bottom}>
        <div className="container">
          <p className={styles.copyright}>
            © {currentYear} GS Graphic Studio. All rights reserved.
          </p>
          <p className={styles.madeWith}>
            Designed & Developed with ❤️ for creative storytelling
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
