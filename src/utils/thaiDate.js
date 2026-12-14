// "YYYY-MM-DD" -> "15 มี.ค. 2522" (Buddhist year). Parsed as a local date to avoid timezone shifts.
export const formatThaiDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, m - 1, d).toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}
