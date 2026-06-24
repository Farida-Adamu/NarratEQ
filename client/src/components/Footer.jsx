import { useNavigate } from 'react-router-dom';
import { useApp, DEFAULT_QUERY } from '../AppContext';
import styles from './Footer.module.css';

export default function Footer() {
  const navigate = useNavigate();
  const { lastQuery } = useApp();

  function requestBrief() {
    const q = lastQuery || DEFAULT_QUERY;
    navigate(`/results?q=${encodeURIComponent(q)}&scrollTo=form`);
  }

  return (
    <footer className={styles.footer}>
      <div className={styles.top}>
        <div className={styles.brand}>
          <div className={styles.wordmark}>
            <span className={styles.wordmarkBlue}>Narrat</span>
            <span className={styles.wordmarkWhite}>EQ</span>
          </div>
          <p className={styles.desc}>
            A gender data research service. Ask a question, get a sourced preview, and receive a
            verified, reviewed brief.
          </p>
        </div>
        <div className={styles.linkCols}>
          <div className={styles.col}>
            <span className={styles.colHeader}>Explore</span>
            <button className={styles.colLink} onClick={() => navigate('/')}>
              Search
            </button>
            <button className={styles.colLink} onClick={() => navigate('/deep-dives')}>
              Deep Dives
            </button>
            <button className={styles.colLink} onClick={() => navigate('/about')}>
              About
            </button>
          </div>
          <div className={styles.col}>
            <span className={styles.colHeader}>Get a brief</span>
            <button className={styles.colLink} onClick={requestBrief}>
              Request a brief
            </button>
            <span className={styles.note}>Free for journalists &amp; researchers</span>
            <span className={styles.note}>48-hour turnaround</span>
          </div>
        </div>
      </div>
      <div className={styles.bottomBand}>
        <div className={styles.bottomInner}>
          <span className={styles.bottomText}>© 2026 NarratEQ</span>
          <span className={styles.bottomText}>Lagos · Abuja</span>
        </div>
      </div>
    </footer>
  );
}
