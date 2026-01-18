'use client'
import { useState } from 'react'
import { useStore } from '@/hooks/useStore'
import TaskList from './TaskList'
import AddTaskModal from './AddTaskModal'

export default function Dashboard() {
  const {
    todaysTasks,
    isLoaded,
    addTask,
    toggleTask,
    deleteTask
  } = useStore()

  const [showTaskModal, setShowTaskModal] = useState(false)

  if (!isLoaded) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '40px' }}>
        <div style={{ fontSize: '18px', color: 'var(--text-muted)' }}>
          Cargando...
        </div>
      </div>
    )
  }

  return (
    <div className="container">
      <div style={{
        textAlign: 'center',
        padding: '24px 0',
        borderBottom: '1px solid var(--border)',
        marginBottom: '24px'
      }}>
        <h1 style={{
          fontSize: '28px',
          fontWeight: '800',
          marginBottom: '8px'
        }}>
          Task & Goal Tracker
        </h1>
        <p style={{
          color: 'var(--text-muted)',
          fontSize: '14px'
        }}>
          Tu asistente de productividad personal
        </p>
      </div>

      <TaskList
        tasks={todaysTasks}
        onToggle={toggleTask}
        onDelete={deleteTask}
        onAdd={() => setShowTaskModal(true)}
      />

      {showTaskModal && (
        <AddTaskModal
          onClose={() => setShowTaskModal(false)}
          onAdd={addTask}
        />
      )}
    </div>
  )
}
