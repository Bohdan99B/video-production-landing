import { motion } from 'framer-motion'
import styles from './Contact.module.css'

const contacts = [
  { label: 'Instagram', href: 'https://instagram.com/' },
  { label: 'Telegram', href: 'https://t.me/' },
  { label: 'Email', href: 'mailto:hello@studio.example' },
]

export function Contact() {
  return (
    <motion.section
      className={styles.section}
      id="contact"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className={styles.panel}>
        <span className={styles.eyebrow}>Ready when the camera rolls</span>
        <h2>Let's turn your next idea into a video people remember.</h2>
        <p>
          Send a brief, a date, or a rough voice note. We will shape the visual
          direction, shoot plan, edit flow, and delivery package.
        </p>
        <div className={styles.links}>
          {contacts.map((contact) => (
            <a href={contact.href} key={contact.label} target={contact.label === 'Email' ? undefined : '_blank'}>
              {contact.label}
            </a>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
