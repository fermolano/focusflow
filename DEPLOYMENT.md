# Guía de Deployment - PWA en iPhone

## Opción 1: Vercel (Recomendado - GRATIS)

Vercel es la plataforma oficial de Next.js y es completamente gratuita para proyectos personales.

### Pasos:

1. **Crear cuenta en Vercel**
   - Ve a https://vercel.com
   - Regístrate con GitHub, GitLab o email

2. **Subir tu proyecto a GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/task-goal-app.git
   git push -u origin main
   ```

3. **Importar en Vercel**
   - En Vercel, haz click en "New Project"
   - Importa tu repositorio de GitHub
   - Vercel detectará automáticamente que es Next.js
   - Haz click en "Deploy"

4. **Acceder desde iPhone**
   - Recibirás una URL como: `https://task-goal-app-xxx.vercel.app`
   - Abre la URL en Safari en tu iPhone
   - Toca el botón "Compartir" (cuadrado con flecha)
   - Selecciona "Añadir a pantalla de inicio"
   - ¡Listo! Tendrás la app instalada como PWA

---

## Opción 2: Netlify (Alternativa GRATIS)

1. Ve a https://netlify.com
2. Regístrate
3. Arrastra la carpeta del proyecto al dashboard
4. Netlify construirá y desplegará automáticamente

---

## Opción 3: Deploy Local (Para probar)

Si solo quieres probar localmente en tu red:

```bash
# En tu computadora
npm run build
npm start
```

Luego en tu iPhone (conectado a la misma red WiFi):
- Busca la IP de tu computadora (ipconfig en Windows, ifconfig en Mac/Linux)
- Abre Safari y ve a `http://TU_IP:3000`
- Añade a pantalla de inicio

**Nota:** Este método solo funciona mientras tu computadora esté encendida y en la misma red.

---

## Notas Importantes para PWA en iOS

1. **Solo Safari soporta PWA en iOS** - Asegúrate de usar Safari, no Chrome
2. **Debes añadir a pantalla de inicio** - Es el único modo de tener la experiencia PWA completa
3. **HTTPS es requerido** - Vercel y Netlify proveen HTTPS automáticamente
4. **Las notificaciones son limitadas** - iOS tiene restricciones para PWA notifications

---

## Verificar que funciona como PWA

Una vez instalada en tu iPhone:
- ✅ No debe mostrar la barra de Safari
- ✅ Debe abrir en pantalla completa
- ✅ Debe aparecer como una app nativa
- ✅ Los datos deben persistir en localStorage
