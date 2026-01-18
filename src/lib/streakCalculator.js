import { differenceInCalendarDays, parseISO, startOfDay } from 'date-fns'

export function calculateStreak(completionDates) {
  if (!completionDates || completionDates.length === 0) return 0

  const sortedDates = completionDates
    .map(d => startOfDay(parseISO(d)))
    .sort((a, b) => b - a)

  const today = startOfDay(new Date())
  let streak = 0
  let currentDate = today

  for (const date of sortedDates) {
    const diff = differenceInCalendarDays(currentDate, date)

    if (diff === 0 || diff === 1) {
      streak++
      currentDate = date
    } else {
      break
    }
  }

  // Verificar si la última fecha es hoy o ayer
  const lastDateDiff = differenceInCalendarDays(today, sortedDates[0])
  if (lastDateDiff > 1) return 0

  return streak
}
