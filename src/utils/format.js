export const truncate = (str, n = 40) => (str.length > n ? str.slice(0, n) + '…' : str)
export const initials = (name = '') =>
  name.split(' ').slice(0, 2).map((w) => w[0]?.toUpperCase()).join('')
export const fmtNum = (n) => Number(n).toLocaleString()
