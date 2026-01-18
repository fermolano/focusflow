# Task & Goal Tracking App

Progressive Web App (PWA) para gestionar tareas diarias y metas a largo plazo con sistema de gamificación y rachas.

## Características

- **Tareas diarias** con prioridades y recurrencia
- **Metas a largo plazo** con seguimiento de progreso
- **Sistema de rachas** para mantener la motivación
- **Gamificación** con puntos y niveles
- **Guía de productividad** con consejos científicos
- **PWA instalable** en iOS y Android

## Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Construir para producción
npm run build
npm start
```

## Stack Tecnológico

- Next.js 14
- React 18
- lucide-react (iconos)
- date-fns (manejo de fechas)
- uuid (generación de IDs)
- localStorage (persistencia)

## Estructura del Proyecto

```
task-goal-app/
├── public/          # Archivos estáticos y PWA
├── src/
│   ├── app/         # Páginas y rutas (Next.js App Router)
│   ├── components/  # Componentes React
│   ├── hooks/       # Custom hooks (estado global)
│   ├── lib/         # Utilidades y funciones auxiliares
│   └── styles/      # Estilos CSS
```

## Desarrollo

Abre [http://localhost:3000](http://localhost:3000) en tu navegador para ver la aplicación.
