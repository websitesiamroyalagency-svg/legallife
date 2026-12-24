import { cn } from 'cn'

import styles from './brand-mark.module.css'

type BrandMarkProps = {
  size?: 'small' | 'hero' | 'ornament'
  className?: string
}

export function BrandMark({ size = 'small', className }: BrandMarkProps) {
  if (size === 'small') {
    return <span aria-hidden="true" className={cn(styles.crest, className)} />
  }
  return (
    <span aria-hidden="true" className={cn(styles[size], className)}>
      <span className={styles.crest} />
    </span>
  )
}
