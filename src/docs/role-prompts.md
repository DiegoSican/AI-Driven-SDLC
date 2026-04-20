# Role-Based Prompting Evidence

## Role 1: Architect
**Objetivo**
Definir la arquitectura base del proyecto y asegurar compatibilidad con el grader.

**Responsabilidades**
- Seleccionar Vite + React + TypeScript
- Colocar el componente raíz en `src/App.tsx`
- Organizar carpetas en `src/components`, `src/data` y `src/types`
- Definir una estructura responsive y mantenible

**Outputs esperados**
- `src/App.tsx`
- `src/main.tsx`
- `src/types/destination.ts`
- estructura general del proyecto

---

## Role 2: Frontend
**Objetivo**
Construir la interfaz principal de TraveLens con búsqueda de destinos, cards visuales e itinerario interactivo.

**Responsabilidades**
- Crear `SearchBar.tsx`
- Crear `DestinationCard.tsx`
- Crear `ItineraryPanel.tsx`
- Implementar diseño responsive
- Aplicar estilo visual tipo glassmorphism
- Asegurar interacción clara entre búsqueda, selección de destino y cambio de días

**Outputs esperados**
- búsqueda en tiempo real
- cards de destinos
- panel interactivo de itinerario
- layout adaptable a móvil y escritorio

---

## Role 3: QA
**Objetivo**
Revisar que la app cumpla la consigna y que no falle en la calificación automática.

**Responsabilidades**
- Verificar que `src/App.tsx` exista
- Verificar `export function App()` y `export default App`
- Revisar estados vacíos
- Confirmar que la búsqueda funcione
- Confirmar que el itinerario cambie por día
- Revisar comportamiento responsive
- Revisar imports y errores de compilación

**Checklist**
- Root component en `src/App.tsx`
- búsqueda funcional
- itinerario interactivo funcional
- responsive funcional
- sin errores de compilación
- estructura compatible con el grader