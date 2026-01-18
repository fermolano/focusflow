'use client'
import { useState, useEffect, useCallback } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { storage } from '@/lib/storage'
import { calculateStreak } from '@/lib/streakCalculator'
import { POINTS, RECURRENCE_TYPES } from '@/lib/constants'
import { format, isToday, parseISO } from 'date-fns'

export function useStore() {
  const [tasks, setTasks] = useState([])
  const [goals, setGoals] = useState([])
  const [score, setScore] = useState(0)
  const [isLoaded, setIsLoaded] = useState(false)

  // Cargar datos al iniciar
  useEffect(() => {
    setTasks(storage.get('TASKS') || [])
    setGoals(storage.get('GOALS') || [])
    setScore(storage.get('SCORE') || 0)
    setIsLoaded(true)
  }, [])

  // Guardar cambios
  useEffect(() => {
    if (isLoaded) {
      storage.set('TASKS', tasks)
    }
  }, [tasks, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      storage.set('GOALS', goals)
    }
  }, [goals, isLoaded])

  useEffect(() => {
    if (isLoaded) {
      storage.set('SCORE', score)
    }
  }, [score, isLoaded])

  // TAREAS
  const addTask = useCallback((task) => {
    const newTask = {
      id: uuidv4(),
      title: task.title,
      description: task.description || '',
      priority: task.priority || 'medium',
      recurrence: task.recurrence || RECURRENCE_TYPES.NONE,
      dueDate: task.dueDate || null,
      completed: false,
      completedAt: null,
      createdAt: new Date().toISOString()
    }
    setTasks(prev => [...prev, newTask])
  }, [])

  const toggleTask = useCallback((taskId) => {
    setTasks(prev => prev.map(task => {
      if (task.id === taskId) {
        const newCompleted = !task.completed
        if (newCompleted) {
          setScore(s => s + POINTS.TASK_COMPLETE)
        }
        return {
          ...task,
          completed: newCompleted,
          completedAt: newCompleted ? new Date().toISOString() : null
        }
      }
      return task
    }))
  }, [])

  const deleteTask = useCallback((taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId))
  }, [])

  // METAS
  const addGoal = useCallback((goal) => {
    const newGoal = {
      id: uuidv4(),
      title: goal.title,
      description: goal.description || '',
      deadline: goal.deadline || null,
      completionDates: [],
      completed: false,
      createdAt: new Date().toISOString()
    }
    setGoals(prev => [...prev, newGoal])
  }, [])

  const markGoalProgress = useCallback((goalId) => {
    const today = format(new Date(), 'yyyy-MM-dd')
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId) {
        const alreadyMarkedToday = goal.completionDates.some(d =>
          d.startsWith(today)
        )
        if (!alreadyMarkedToday) {
          setScore(s => s + POINTS.GOAL_PROGRESS)
          return {
            ...goal,
            completionDates: [...goal.completionDates, new Date().toISOString()]
          }
        }
      }
      return goal
    }))
  }, [])

  const completeGoal = useCallback((goalId) => {
    setGoals(prev => prev.map(goal => {
      if (goal.id === goalId && !goal.completed) {
        const streak = calculateStreak(goal.completionDates)
        const bonus = streak * POINTS.STREAK_BONUS
        setScore(s => s + POINTS.GOAL_COMPLETE + bonus)
        return { ...goal, completed: true }
      }
      return goal
    }))
  }, [])

  const deleteGoal = useCallback((goalId) => {
    setGoals(prev => prev.filter(g => g.id !== goalId))
  }, [])

  // Tareas de hoy
  const todaysTasks = tasks.filter(task => {
    if (task.completed && task.completedAt && isToday(parseISO(task.completedAt))) {
      return true
    }
    if (!task.completed) {
      if (task.recurrence !== RECURRENCE_TYPES.NONE) return true
      if (task.dueDate && isToday(parseISO(task.dueDate))) return true
      if (!task.dueDate) return true
    }
    return false
  })

  return {
    tasks,
    goals,
    score,
    todaysTasks,
    isLoaded,
    addTask,
    toggleTask,
    deleteTask,
    addGoal,
    markGoalProgress,
    completeGoal,
    deleteGoal,
    calculateStreak
  }
}
