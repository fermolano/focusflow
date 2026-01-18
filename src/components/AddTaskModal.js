'use client'
import { useState } from 'react'
import { X } from 'lucide-react'
import { RECURRENCE_TYPES, TASK_PRIORITIES } from '@/lib/constants'

export default function AddTaskModal({ onClose, onAdd }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [priority, setPriority] = useState('medium')
  const [recurrence, setRecurrence] = useState(RECURRENCE_TYPES.NONE)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    onAdd({ title, description, priority, recurrence })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: '700' }}>Nueva Tarea</h2>
          <button className="btn-ghost" onClick={onClose} style={{ padding: '8px' }}>
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <input
              className="input"
              placeholder="¿Qué necesitas hacer?"
              value={title}
              onChange={e => setTitle(e.target.value)}
              autoFocus
            />
          </div>

          <div className="form-group">
            <textarea
              className="input"
              placeholder="Descripción (opcional)"
              value={description}
              onChange={e => setDescription(e.target.value)}
              rows={2}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Prioridad</label>
            <div className="btn-group">
              {Object.values(TASK_PRIORITIES).map(p => (
                <button
                  key={p}
                  type="button"
                  className={`btn ${priority === p ? 'btn-primary' : 'btn-ghost'}`}
                  onClick={() => setPriority(p)}
                  style={{ textTransform: 'capitalize' }}
                >
                  {p === 'high' ? 'Alta' : p === 'medium' ? 'Media' : 'Baja'}
                </button>
              ))}
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Repetir</label>
            <select
              className="input"
              value={recurrence}
              onChange={e => setRecurrence(e.target.value)}
            >
              <option value={RECURRENCE_TYPES.NONE}>No repetir</option>
              <option value={RECURRENCE_TYPES.DAILY}>Diario</option>
              <option value={RECURRENCE_TYPES.WEEKLY}>Semanal</option>
              <option value={RECURRENCE_TYPES.MONTHLY}>Mensual</option>
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '8px' }}>
            Añadir Tarea
          </button>
        </form>
      </div>
    </div>
  )
}
