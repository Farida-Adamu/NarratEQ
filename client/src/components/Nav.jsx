import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useApp, DEFAULT_QUERY } from '../AppContext';
import styles from './Nav.module.css';

export default function Nav() {
  const navigate = useNavigate();
  const location = useLocation();
  const { lastQuery } = useApp();

  const isSearch = location.pathname === '/' || location.pathname === '/results';
  const isDeepDives = location.pathname === '/deep-dives' || location.pathname.startsWith('/report/');
  const isAbout = location.pathname === '/about';

  function requestBrief() {
    const q = lastQuery || DEFAULT_QUERY;
    navigate(`/results?q=${encodeURIComponent(q)}&scrollTo=form`);
  }

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <Link to="/" className={styles.wordmark}>
          <span className={styles.wordmarkCerulean}>Narrat</span>
          <span className={styles.wordmarkNavy}>EQ</span>
        </Link>
        <div className={styles.links}>
          <button
            className={`${styles.link} ${isSearch ? styles.linkActive : ''}`}
            onClick={() => navigate('/')}
          >
            Search
          </button>
          <button
            className={`${styles.link} ${isDeepDives ? styles.linkActive : ''}`}
            onClick={() => navigate('/deep-dives')}
          >
            Deep Dives
          </button>
          <button
            className={`${styles.link} ${isAbout ? styles.linkActive : ''}`}
            onClick={() => navigate('/about')}
          >
            About
          </button>
          <button className={styles.cta} onClick={requestBrief}>
            Request a brief
          </button>
        </div>
      </div>
    </nav>
  );
}
