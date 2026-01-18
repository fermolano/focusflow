'use client'
import TaskItem from './TaskItem'
import { ListTodo } from 'lucide-react'

export default function TaskList({ tasks, onToggle, onDelete, onAdd }) {
  return (
    <div>
      <div className="section-title">
        <ListTodo size={20} />
        Enfoque de Hoy
      </div>

      {tasks.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)' }}>
          No hay tareas para hoy. ¡Añade una!
        </div>
      ) : (
        tasks.map(task => (
          <TaskItem
            key={task.id}
            task={task}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))
      )}

      <button className="btn btn-primary" onClick={onAdd} style={{ width: '100%', marginTop: '12px' }}>
        + Nueva Tarea
      </button>
    </div>
  )
}
