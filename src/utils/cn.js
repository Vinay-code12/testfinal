// Lightweight classname combiner (replaces clsx for simple use)
export function cn(...args) {
  return args.filter(Boolean).join(' ')
}
