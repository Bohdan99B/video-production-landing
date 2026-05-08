import { motion } from 'framer-motion'
import styles from './Portfolio.module.css'

const projects = [
  { title: 'Launch Reels', type: 'social content', meta: '12 cuts / 3 formats' },
  { title: 'Night Commercial', type: 'brand film', meta: 'concept to final' },
  { title: 'Event Pulse', type: 'event video', meta: 'same-day recap' },
  { title: 'Founder Story', type: 'brand story', meta: 'interview package' },
  { title: 'Product Sparks', type: 'product video', meta: 'macro / tabletop' },
  { title: 'TikTok System', type: 'creator content', meta: 'weekly production' },
]

export function Portfolio() {
  return (
    <section className={styles.section} id="portfolio">
      <motion.div
        className={styles.header}
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6 }}
      >
        <span>Selected frames</span>
        <h2>Work built for scroll-stopping rhythm.</h2>
      </motion.div>

      <div className={styles.grid}>
        {projects.map((project, index) => (
          <motion.article
            className={styles.card}
            key={project.title}
            initial={{ opacity: 0, y: 34 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.05 }}
          >
            <div className={styles.preview} data-index={index}>
              <span>{String(index + 1).padStart(2, '0')}</span>
            </div>
            <div className={styles.info}>
              <p>{project.type}</p>
              <h3>{project.title}</h3>
              <span>{project.meta}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
