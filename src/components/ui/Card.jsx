import { cn } from '../../utils/cn'

export default function Card({ children, className = '', hover = false, style = {} }) {
  return (
    <div className={cn('card', hover && 'card-hover', className)} style={style}>
      {children}
    </div>
  )
}
