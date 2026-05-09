import styles from './SectionLabel.module.css'

interface Props { children: React.ReactNode }

export default function SectionLabel({ children }: Props) {
  return (
    <span className={styles.label}>
      <span className={styles.dot} />
      {children}
    </span>
  )
}
