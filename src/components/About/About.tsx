import { motion } from 'framer-motion'
import styles from './About.module.css'

const highlights = [
  { value: '01', label: 'Creative direction before the first frame' },
  { value: '02', label: 'Lean shoots built around real campaign goals' },
  { value: '03', label: 'Editing, color, sound, and social cutdowns included' },
]

export function About() {
  return (
    <section className={styles.section} id="about">
      <motion.div
        className={styles.copy}
        initial={{ opacity: 0, y: 34 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <span>About studio</span>
        <h2>We make video feel sharp, intentional, and ready to perform.</h2>
        <p>
          A compact production team for creators, brands, and founders who need
          cinematic visuals without slow agency layers. We shape the concept,
          shoot with a clear visual system, then edit for the platforms where
          the story has to land fast.
        </p>
      </motion.div>

      <div className={styles.grid}>
        {highlights.map((item, index) => (
          <motion.article
            className={styles.card}
            key={item.value}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <strong>{item.value}</strong>
            <p>{item.label}</p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
