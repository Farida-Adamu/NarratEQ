import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { SearchIcon } from '../components/Icons';
import styles from './Home.module.css';

const EXAMPLE_QUERIES = [
  'Women in elected office',
  'Maternal mortality by state',
  'Girls who finish secondary school',
];

export default function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  function runSearch(q) {
    const trimmed = (q || '').trim();
    if (!trimmed) return;
    navigate(`/results?q=${encodeURIComponent(trimmed)}`);
  }

  return (
    <section className={styles.section}>
      <div className={`${styles.hero} neq-fade`}>
        <h1 className={styles.h1}>
          Ask a question about gender
          <br />
          equality in Nigeria.
        </h1>
        <p className={styles.sub}>
          NarratEQ answers with a preview grounded in curated, sourced data, then puts a verified
          research brief in your hands within 48 hours.
        </p>

        <div className={styles.searchBar}>
          <span className={styles.searchIcon}>
            <SearchIcon />
          </span>
          <input
            className={styles.input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') runSearch(query);
            }}
            placeholder="e.g. Are girls in northern Nigeria less likely to finish school?"
          />
          <button className={styles.searchButton} onClick={() => runSearch(query)}>
            Search
          </button>
        </div>

        <div className={styles.examples}>
          <span className={styles.tryLabel}>Try:</span>
          {EXAMPLE_QUERIES.map((label) => (
            <button key={label} className={styles.pill} onClick={() => runSearch(label)}>
              {label}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
