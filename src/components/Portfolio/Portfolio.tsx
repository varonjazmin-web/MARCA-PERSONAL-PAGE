import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionLabel from '../UI/SectionLabel'
import { PORTFOLIO_ITEMS } from '../../data'
import { fadeUp, staggerContainer } from '../../animations/variants'
import styles from './Portfolio.module.css'

export default function Portfolio() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className={styles.section} id="portfolio" ref={ref}>
      <div className={styles.inner}>
        <motion.div
          className={styles.header}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          <motion.div variants={fadeUp}><SectionLabel>Portfolio</SectionLabel></motion.div>
          <motion.h2 variants={fadeUp} className={styles.title}>
            Trabajo <span className={styles.accent}>selecto</span>
          </motion.h2>
        </motion.div>

        <motion.div
          className={styles.grid}
          variants={staggerContainer}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
        >
          {PORTFOLIO_ITEMS.map((item, i) => (
            <motion.article
              key={item.title}
              variants={fadeUp}
              className={`${styles.item} ${i === 0 ? styles.featured : ''}`}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className={styles.thumb} style={{ background: item.gradient }}>
                <div className={styles.thumbInner}>
                  <span className={styles.thumbTitle}>{item.title[0]}</span>
                </div>
                <div className={styles.overlay} />
              </div>
              <div className={styles.meta}>
                <div>
                  <span className={styles.category}>{item.category}</span>
                  <h3 className={styles.itemTitle}>{item.title}</h3>
                  <p className={styles.itemDesc}>{item.desc}</p>
                </div>
                <button className={styles.link}>
                  Ver proyecto <ArrowUpRight size={15} />
                </button>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
