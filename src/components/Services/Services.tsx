import { motion } from 'framer-motion'
import styles from './Services.module.css'

const services = [
  'Commercial shooting',
  'Reels / TikTok content',
  'Event video',
  'Product video',
  'Editing & color grading',
  'Brand storytelling',
]

export function Services() {
  return (
    <section className={styles.section} id="services">
      <div className={styles.header}>
        <span>Production menu</span>
        <h2>From raw idea to final export.</h2>
      </div>

      <div className={styles.grid}>
        {services.map((service, index) => (
          <motion.article
            className={styles.card}
            key={service}
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: index * 0.045 }}
          >
            <span>{String(index + 1).padStart(2, '0')}</span>
            <h3>{service}</h3>
            <p>
              Lean production, tight direction, and deliverables shaped for the
              channels where your audience actually watches.
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  )
}
