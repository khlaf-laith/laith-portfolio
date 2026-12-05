import styles from "./hero.module.css";

/**
 * Three holographic panels. They show only facts taken from the CV and are
 * decorative here (aria-hidden): the same information appears in the real
 * About, Projects and Experience sections.
 */
export default function HeroPanels() {
  return (
    <div className={styles.panels} aria-hidden="true">
      <div className={`${styles.panel} ${styles.panelA}`}>
        <span className={`${styles.corner} ${styles.cornerTL}`} />
        <span className={`${styles.corner} ${styles.cornerBR}`} />
        <p className={styles.panelLabel}>Study Zone · Reporting</p>
        <div className={styles.panelRows}>
          <div className={styles.panelRow}><span>Before</span><span>1–2 days</span></div>
          <div className={styles.barOld} />
          <div className={`${styles.panelRow} ${styles.panelRowStrong}`}><span>After</span><span>~2 min</span></div>
          <div className={styles.barNew} />
        </div>
        <p className={styles.panelNote}>Verified result. Illustrative graphic.</p>
      </div>

      <div className={`${styles.panel} ${styles.panelB}`}>
        <span className={`${styles.corner} ${styles.cornerTR}`} />
        <p className={styles.panelLabel}>Stack</p>
        <ul className={styles.chips}>
          <li>PHP</li><li>Laravel</li><li>Blade</li><li>React.js</li>
        </ul>
      </div>

      <div className={`${styles.panel} ${styles.panelC}`}>
        <span className={`${styles.corner} ${styles.cornerBR} ${styles.cornerViolet}`} />
        <p className={`${styles.panelLabel} ${styles.panelLabelViolet}`}>Infrastructure</p>
        <ul className={styles.panelList}>
          <li>Windows devices</li><li>Network</li><li>Biometric access</li>
        </ul>
      </div>
    </div>
  );
}
