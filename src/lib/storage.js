const STORAGE_KEYS = {
  TASKS: 'taskapp_tasks',
  GOALS: 'taskapp_goals',
  SCORE: 'taskapp_score',
  SETTINGS: 'taskapp_settings'
}

export const storage = {
  get: (key) => {
    if (typeof window === 'undefined') return null
    const data = localStorage.getItem(STORAGE_KEYS[key])
    return data ? JSON.parse(data) : null
  },

  set: (key, value) => {
    if (typeof window === 'undefined') return
    localStorage.setItem(STORAGE_KEYS[key], JSON.stringify(value))
  },

  remove: (key) => {
    if (typeof window === 'undefined') return
    localStorage.removeItem(STORAGE_KEYS[key])
  }
}
