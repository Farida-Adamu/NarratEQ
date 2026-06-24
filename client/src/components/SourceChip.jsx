import styles from './SourceChip.module.css';

export default function SourceChip({ label }) {
  return <span className={styles.chip}>{label}</span>;
}
