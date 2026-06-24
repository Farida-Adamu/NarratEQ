import styles from './CtaPanel.module.css';

export default function CtaPanel({ variant = 'split', heading, body, buttonLabel, onClick }) {
  return (
    <div className={`${styles.panel} ${variant === 'centered' ? styles.centered : styles.split}`}>
      <div className={variant === 'split' ? styles.textBlock : undefined}>
        <h2 className={styles.heading}>{heading}</h2>
        <p className={styles.body}>{body}</p>
      </div>
      <button className={styles.button} onClick={onClick}>
        {buttonLabel}
      </button>
    </div>
  );
}
