import { motion } from 'framer-motion'
import styles from './Showreel.module.css'

export function Showreel() {
  return (
    <motion.section
      className={styles.section}
      id="showreel"
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.header}>
        <span>Showreel</span>
        <h2>One frame should sell the whole feeling.</h2>
      </div>

      <motion.a
        className={styles.video}
        href="#contact"
        whileHover={{ scale: 1.015 }}
        transition={{ type: 'spring', stiffness: 220, damping: 22 }}
        aria-label="Play showreel placeholder"
      >
        <div className={styles.chrome}>
          <span>MAIN_CAM_A</span>
          <span>16:9 / UHD</span>
        </div>
        <div className={styles.scene}>
          <span className={styles.play} />
          <div className={styles.caption}>
            <strong>2026 studio reel</strong>
            <span>commercials / reels / brand stories</span>
          </div>
        </div>
        <div className={styles.scrubber}>
          <span />
        </div>
      </motion.a>
    </motion.section>
  )
}
