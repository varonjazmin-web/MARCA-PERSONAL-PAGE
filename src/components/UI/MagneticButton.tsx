import React, { useRef } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import styles from './MagneticButton.module.css'

interface Props {
  children: React.ReactNode
  className?: string
  onClick?: () => void
  href?: string
  variant?: 'primary' | 'outline'
}

export default function MagneticButton({ children, className = '', onClick, href, variant = 'primary' }: Props) {
  const ref = useRef<HTMLDivElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 300, damping: 20 })
  const sy = useSpring(y, { stiffness: 300, damping: 20 })

  const handleMouse = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    x.set((e.clientX - cx) * 0.35)
    y.set((e.clientY - cy) * 0.35)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const Tag = href ? 'a' : 'button'
  const extraProps = href ? { href } : { onClick }

  return (
    <div ref={ref} onMouseMove={handleMouse} onMouseLeave={handleLeave} className={styles.wrapper}>
      <motion.div style={{ x: sx, y: sy }}>
        <Tag
          className={`${styles.btn} ${styles[variant]} ${className}`}
          {...(extraProps as any)}
        >
          {children}
        </Tag>
      </motion.div>
    </div>
  )
}
