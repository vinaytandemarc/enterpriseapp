// Converts display date (e.g., '4/10/2025' or '04/10/2025') to input date value '2025-04-10'
export const toInputDateValue = (displayDate) => {
  if (!displayDate || typeof displayDate !== 'string') return ''
  // Accept M/D/YYYY or MM/DD/YYYY
  const match = displayDate.trim().match(/^\s*(\d{1,2})\/(\d{1,2})\/(\d{4})\s*$/)
  if (!match) return ''
  const month = String(parseInt(match[1], 10)).padStart(2, '0')
  const day = String(parseInt(match[2], 10)).padStart(2, '0')
  const year = match[3]
  return `${year}-${month}-${day}`
}

// Converts input date value '2025-04-10' to display date '4/10/2025'
export const fromInputDateValue = (inputDate) => {
  if (!inputDate || typeof inputDate !== 'string') return ''
  const match = inputDate.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/)
  if (!match) return ''
  const year = match[1]
  const month = String(parseInt(match[2], 10))
  const day = String(parseInt(match[3], 10))
  return `${month}/${day}/${year}`
}

export default {
  toInputDateValue,
  fromInputDateValue,
}


