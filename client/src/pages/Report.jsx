import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getReport } from '../api';
import { useApp, DEFAULT_QUERY } from '../AppContext';
import { BackArrowIcon, DownloadIcon } from '../components/Icons';
import CtaPanel from '../components/CtaPanel';
import styles from './Report.module.css';

export default function Report() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { lastQuery } = useApp();
  const [report, setReport] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    setReport(null);
    setError('');
    getReport(id)
      .then(setReport)
      .catch((err) => setError(err.message || 'Report not found.'));
  }, [id]);

  function requestBrief() {
    const q = lastQuery || DEFAULT_QUERY;
    navigate(`/results?q=${encodeURIComponent(q)}&scrollTo=form`);
  }

  if (error) {
    return (
      <section className={styles.section}>
        <div className={styles.notFound}>{error}</div>
      </section>
    );
  }

  if (!report) return null;

  return (
    <section className={styles.section}>
      <div className={`${styles.page} neq-fade`}>
        <button className={styles.backLink} onClick={() => navigate('/deep-dives')}>
          <BackArrowIcon />
          All sample reports
        </button>

        <span className={styles.tag}>{report.category}</span>
        <h1 className={styles.h1}>{report.title}</h1>
        <div className={styles.metaRow}>
          <span className={styles.deskLine}>{report.deskLine}</span>
          <button className={styles.downloadButton} onClick={() => window.print()}>
            <DownloadIcon />
            Download PDF
          </button>
        </div>

        <div className={styles.findingWrap}>
          <p className={styles.eyebrow}>Headline finding</p>
          <p className={styles.finding}>
            {report.headlineFinding.pre}
            <strong>{report.headlineFinding.strong}</strong>
            {report.headlineFinding.post}
          </p>
        </div>

        <div className={styles.textSection}>
          <h2 className={styles.h2}>Summary</h2>
          {report.summary.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>

        <div className={styles.callouts}>
          {report.callouts.map((c, i) => (
            <div className={styles.calloutCell} key={i}>
              <div className={`${styles.calloutValue} tnum`}>{c.value}</div>
              <div className={styles.calloutLabel}>{c.label}</div>
            </div>
          ))}
        </div>

        <blockquote className={styles.quote}>
          <p className={styles.quoteText}>&ldquo;{report.pullQuote}&rdquo;</p>
        </blockquote>

        <div className={styles.textSection}>
          <h2 className={styles.h2}>What the data suggests</h2>
          <p>{report.suggests}</p>
        </div>

        <div className={styles.sourcesWrap}>
          <h2 className={styles.sourcesHeading}>Sources</h2>
          <ol className={styles.sourcesList}>
            {report.sources.map((text, i) => (
              <li className={styles.sourceItem} key={i}>
                <span className={styles.sourceIndex}>{i + 1}</span>
                <span>{text}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className={styles.ctaWrap}>
          <CtaPanel
            variant="centered"
            heading="Need a brief like this on your topic?"
            body="Ask NarratEQ a question and we'll deliver a verified, source-checked brief within 48 hours."
            buttonLabel="Request a brief on a different topic →"
            onClick={requestBrief}
          />
        </div>
      </div>
    </section>
  );
}
