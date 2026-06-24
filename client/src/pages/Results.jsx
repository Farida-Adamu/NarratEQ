import { useEffect, useRef, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { searchQuery, submitBriefRequest } from '../api';
import { useApp } from '../AppContext';
import { BackArrowIcon, CheckIcon, ChevronDownIcon } from '../components/Icons';
import SourceChip from '../components/SourceChip';
import CtaPanel from '../components/CtaPanel';
import styles from './Results.module.css';

const ROLE_OPTIONS = [
  'Journalist / Reporter',
  'Researcher / Academic',
  'Policy / Government',
  'NGO / Civil society',
  'Communications / Advocacy',
  'Student',
  'Other',
];

const EMPTY_FORM = { name: '', org: '', role: '', working: '', deadline: '' };

function AnswerParagraph({ segments }) {
  return (
    <p>
      {segments.map((seg, i) => (
        <span key={i}>
          {seg.text}
          {seg.source ? <SourceChip label={seg.source} /> : null}
        </span>
      ))}
    </p>
  );
}

export default function Results() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setLastQuery } = useApp();

  const q = searchParams.get('q') || '';
  const scrollTo = searchParams.get('scrollTo');

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [answerData, setAnswerData] = useState(null);

  const [form, setForm] = useState(EMPTY_FORM);
  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [formSubmitted, setFormSubmitted] = useState(false);

  const formAnchorRef = useRef(null);
  const hasScrolledRef = useRef(false);

  useEffect(() => {
    if (!q) {
      navigate('/');
      return;
    }
    setLastQuery(q);
    setLoading(true);
    setError('');
    setAnswerData(null);
    hasScrolledRef.current = false;
    setFormSubmitted(false);

    let cancelled = false;
    searchQuery(q)
      .then((data) => {
        if (cancelled) return;
        setAnswerData(data);
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message || 'Something went wrong loading this answer.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  function scrollToForm() {
    if (formAnchorRef.current) {
      const top = formAnchorRef.current.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  }

  useEffect(() => {
    if (!loading && scrollTo === 'form' && !hasScrolledRef.current) {
      hasScrolledRef.current = true;
      setTimeout(scrollToForm, 60);
    }
  }, [loading, scrollTo]);

  function onFieldChange(key) {
    return (e) => setForm((f) => ({ ...f, [key]: e.target.value }));
  }

  function validate() {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required.';
    if (!form.org.trim()) errs.org = 'Organisation is required.';
    if (!form.role.trim()) errs.role = 'Please select your role.';
    if (!form.working.trim()) errs.working = 'Please tell us what you are working on.';
    return errs;
  }

  async function onSubmitForm(e) {
    e.preventDefault();
    const errs = validate();
    setFieldErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    setSubmitError('');
    try {
      await submitBriefRequest({ ...form, query: q });
      setFormSubmitted(true);
    } catch (err) {
      setSubmitError(err.message || 'Could not submit your request. Please try again.');
    } finally {
      setSubmitting(false);
    }
  }

  function resetForm() {
    setForm(EMPTY_FORM);
    setFieldErrors({});
    setSubmitError('');
    setFormSubmitted(false);
  }

  return (
    <section className={styles.section}>
      <div className={styles.page}>
        <button className={styles.backLink} onClick={() => navigate('/')}>
          <BackArrowIcon />
          New search
        </button>
        <p className={styles.eyebrow}>Your question</p>
        <h1 className={styles.question}>{q}</h1>

        {loading && (
          <div className={`${styles.loading} neq-fade-soft`}>
            <span className={styles.spinner} />
            <span className={styles.loadingText}>Reading curated sources…</span>
          </div>
        )}

        {!loading && error && <p className={styles.errorText}>{error}</p>}

        {!loading && !error && answerData && (
          <div className="neq-fade">
            <div className={styles.badgeRow}>
              <span className={styles.badge}>
                <span className={styles.badgeDot} />
                AI-generated preview
              </span>
              <span className={styles.groundedNote}>Grounded in NarratEQ&apos;s curated dataset</span>
            </div>

            <div className={styles.answerBody}>
              {answerData.answer.map((segments, i) => (
                <AnswerParagraph key={i} segments={segments} />
              ))}
            </div>

            <p className={styles.disclaimer}>
              This preview is AI-generated from curated data. Every figure in a requested brief is
              checked and signed off by a human analyst before delivery.
            </p>

            <div className={styles.relatedWrap}>
              <p className={styles.relatedEyebrow}>Related data points</p>
              {answerData.relatedPoints.map((r, i) => (
                <div className={styles.relatedRow} key={i}>
                  <div className={`${styles.relatedValue} tnum`}>{r.value}</div>
                  <div>
                    <div className={styles.relatedLabel}>{r.label}</div>
                    <div className={styles.relatedSource}>{r.source}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.ctaWrap}>
              <CtaPanel
                heading="Request the full verified brief"
                body="A structured, source-checked research brief on this question — analyst-reviewed and delivered within 48 hours. No charge."
                buttonLabel="Request a brief →"
                onClick={scrollToForm}
              />
            </div>

            <div className={styles.formAnchor} ref={formAnchorRef}>
              {formSubmitted ? (
                <div className={`${styles.confirmCard} neq-fade`}>
                  <div className={styles.confirmBadge}>
                    <CheckIcon />
                  </div>
                  <h2 className={styles.confirmHeading}>Request received</h2>
                  <p className={styles.confirmBody}>
                    Thank you. A NarratEQ analyst will prepare your verified brief and be in touch
                    with you within <strong>48 hours</strong>.
                  </p>
                  <p className={styles.confirmNote}>
                    In the meantime, you can preview the standard of our work in the sample
                    reports.
                  </p>
                  <div className={styles.confirmActions}>
                    <button className={styles.confirmPrimary} onClick={() => navigate('/deep-dives')}>
                      View sample reports
                    </button>
                    <button className={styles.confirmSecondary} onClick={resetForm}>
                      Request another
                    </button>
                  </div>
                </div>
              ) : (
                <form className={styles.formCard} onSubmit={onSubmitForm}>
                  <h2 className={styles.formHeading}>Request a research brief</h2>
                  <p className={styles.formHelp}>
                    Tell us a little about your work. Fields marked{' '}
                    <span className={styles.required}>*</span> are required.
                  </p>

                  {submitError && <p className={styles.submitError}>{submitError}</p>}

                  <div className={styles.formGrid}>
                    <label className={styles.field}>
                      <span className={styles.fieldLabel}>
                        Name <span className={styles.required}>*</span>
                      </span>
                      <input
                        className={styles.input}
                        value={form.name}
                        onChange={onFieldChange('name')}
                        placeholder="Your full name"
                      />
                      {fieldErrors.name && <span className={styles.fieldError}>{fieldErrors.name}</span>}
                    </label>

                    <label className={styles.field}>
                      <span className={styles.fieldLabel}>
                        Organisation <span className={styles.required}>*</span>
                      </span>
                      <input
                        className={styles.input}
                        value={form.org}
                        onChange={onFieldChange('org')}
                        placeholder="Newsroom, NGO, agency…"
                      />
                      {fieldErrors.org && <span className={styles.fieldError}>{fieldErrors.org}</span>}
                    </label>

                    <label className={styles.field}>
                      <span className={styles.fieldLabel}>
                        Your role <span className={styles.required}>*</span>
                      </span>
                      <div className={styles.selectWrap}>
                        <select
                          className={styles.select}
                          value={form.role}
                          onChange={onFieldChange('role')}
                        >
                          <option value="" disabled>
                            Select your role
                          </option>
                          {ROLE_OPTIONS.map((ro) => (
                            <option key={ro} value={ro}>
                              {ro}
                            </option>
                          ))}
                        </select>
                        <span className={styles.selectChevron}>
                          <ChevronDownIcon />
                        </span>
                      </div>
                      {fieldErrors.role && <span className={styles.fieldError}>{fieldErrors.role}</span>}
                    </label>

                    <label className={styles.field}>
                      <span className={styles.fieldLabel}>Deadline</span>
                      <input
                        className={styles.input}
                        type="date"
                        value={form.deadline}
                        onChange={onFieldChange('deadline')}
                      />
                    </label>

                    <label className={`${styles.field} ${styles.fieldFull}`}>
                      <span className={styles.fieldLabel}>
                        What are you working on? <span className={styles.required}>*</span>
                      </span>
                      <textarea
                        className={styles.textarea}
                        rows={3}
                        value={form.working}
                        onChange={onFieldChange('working')}
                        placeholder="A sentence or two on your story, report, or decision — so we can tailor the brief."
                      />
                      {fieldErrors.working && (
                        <span className={styles.fieldError}>{fieldErrors.working}</span>
                      )}
                    </label>
                  </div>

                  <div className={styles.formFooter}>
                    <button type="submit" className={styles.submitButton} disabled={submitting}>
                      {submitting ? 'Submitting…' : 'Submit request'}
                    </button>
                    <span className={styles.turnaround}>
                      Turnaround: <strong>48 hours</strong> · Free for journalists &amp; researchers
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
