import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { listReports } from '../api';
import { useApp, DEFAULT_QUERY } from '../AppContext';
import styles from './DeepDives.module.css';

export default function DeepDives() {
  const navigate = useNavigate();
  const { lastQuery } = useApp();
  const [reports, setReports] = useState([]);
  const [error, setError] = useState('');

  useEffect(() => {
    listReports()
      .then((data) => setReports(data.reports))
      .catch((err) => setError(err.message || 'Could not load sample reports.'));
  }, []);

  function requestBrief() {
    const q = lastQuery || DEFAULT_QUERY;
    navigate(`/results?q=${encodeURIComponent(q)}&scrollTo=form`);
  }

  return (
    <section className={styles.section}>
      <div className={`${styles.page} neq-fade`}>
        <p className={styles.eyebrow}>The library</p>
        <h1 className={styles.h1}>Sample research briefs</h1>
        <p className={styles.intro}>
          Pre-published briefs from the NarratEQ desk. Each one is the standard of work you
          receive when you request your own — structured, sourced, and analyst-reviewed.
        </p>

        {error && <p>{error}</p>}

        <div className={styles.list}>
          {reports.map((rep) => (
            <div className={styles.row} key={rep.id}>
              <div className={styles.tagRail}>
                <span className={styles.tag} style={{ color: rep.tagColor }}>
                  {rep.tag}
                </span>
              </div>
              <div className={styles.body}>
                <h2 className={styles.title}>{rep.title}</h2>
                <p className={styles.desc}>{rep.desc}</p>
                <div className={styles.metaRow}>
                  <button className={styles.readLink} onClick={() => navigate(`/report/${rep.id}`)}>
                    Read brief <span>→</span>
                  </button>
                  <span className={styles.meta}>{rep.meta}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.footerPrompt}>
          <p className={styles.footerPromptText}>Don&apos;t see your topic? Request a brief on any question.</p>
          <button className={styles.requestButton} onClick={requestBrief}>
            Request a brief
          </button>
        </div>
      </div>
    </section>
  );
}
