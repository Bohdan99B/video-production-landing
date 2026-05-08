import { motion } from 'framer-motion'
import styles from './Hero.module.css'

const stats = [
  ['48h', 'social cuts'],
  ['6K', 'capture ready'],
  ['24fps', 'cinematic base'],
]

export function Hero() {
  return (
    <section className={styles.hero} id="home">
      <div className={styles.inner}>
        <motion.div
          className={styles.copy}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className={styles.eyebrow}>Video production / content studio</span>
          <h1>Stories that move fast and look expensive.</h1>
          <p>
            Cinematic shoots, sharp edits, and social-first video systems for
            brands, creators, launches, and events.
          </p>
          <div className={styles.actions}>
            <a className={styles.primary} href="#contact">
              Book a shoot
            </a>
            <a className={styles.secondary} href="#showreel">
              Watch showreel
            </a>
          </div>
        </motion.div>

        <motion.div
          className={styles.visual}
          initial={{ opacity: 0, y: 34, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className={styles.orbit} />
          <div className={styles.frame}>
            <div className={styles.frameTop}>
              <span>REC</span>
              <span>00:18:24</span>
            </div>
            <div className={styles.preview}>
              <div className={styles.subject}>
                <span />
              </div>
              <div className={styles.focusOne} />
              <div className={styles.focusTwo} />
              <div className={styles.wave} />
            </div>
            <div className={styles.timeline}>
              <span />
              <span />
              <span />
            </div>
          </div>
          <div className={styles.floatingTag}>Director's cut</div>
          <div className={styles.lens}>4K</div>
        </motion.div>
      </div>

      <motion.div
        className={styles.stats}
        initial="hidden"
        animate="visible"
        variants={{
          hidden: {},
          visible: { transition: { staggerChildren: 0.08, delayChildren: 0.55 } },
        }}
      >
        {stats.map(([value, label]) => (
          <motion.div
            className={styles.stat}
            key={label}
            variants={{
              hidden: { opacity: 0, y: 18 },
              visible: { opacity: 1, y: 0 },
            }}
          >
            <strong>{value}</strong>
            <span>{label}</span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
