'use client'
import { Check, Trash2 } from 'lucide-react'
import { RECURRENCE_TYPES } from '@/lib/constants'

export default function TaskItem({ task, onToggle, onDelete }) {
  const recurrenceLabel = {
    [RECURRENCE_TYPES.DAILY]: '🔄 Diario',
    [RECURRENCE_TYPES.WEEKLY]: '🔄 Semanal',
    [RECURRENCE_TYPES.MONTHLY]: '🔄 Mensual'
  }

  return (
    <div className={`card priority-${task.priority}`} style={{
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      opacity: task.completed ? 0.6 : 1
    }}>
      <div
        className={`checkbox ${task.completed ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
      >
        {task.completed && <Check size={14} color="white" />}
      </div>

      <div style={{ flex: 1 }}>
        <div style={{
          textDecoration: task.completed ? 'line-through' : 'none',
          fontWeight: 500
        }}>
          {task.title}
        </div>
        {task.description && (
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>
            {task.description}
          </div>
        )}
        {task.recurrence !== RECURRENCE_TYPES.NONE && (
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '4px' }}>
            {recurrenceLabel[task.recurrence]}
          </div>
        )}
      </div>

      <button className="btn-ghost" onClick={() => onDelete(task.id)} style={{ padding: '8px' }}>
        <Trash2 size={18} />
      </button>
    </div>
  )
}
