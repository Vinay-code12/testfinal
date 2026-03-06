import { cn } from '../../utils/cn'

const map = {
  accent:  'badge badge-accent',
  success: 'badge badge-success',
  danger:  'badge badge-danger',
  warning: 'badge badge-warning',
}

export default function Badge({ color = 'accent', children, className = '' }) {
  return <span className={cn(map[color], className)}>{children}</span>
}
