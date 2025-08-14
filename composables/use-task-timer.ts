import { ref, computed, onUnmounted, watch, type ComputedRef } from 'vue'
import { GetActualMinutesController } from '@/src/features/tasks/infrastructure/controllers/get-actual-minutes.controller'
import { UpdateActualMinutesController } from '@/src/features/tasks/infrastructure/controllers/update-actual-minutes.controller'

interface TaskTimerState {
  taskId: string | null;
  taskTitle: string;
  actualMinutes: number;
  running: boolean;
  seconds: number;
}

const LOCAL_KEY = 'task-timer-state-v1'

const timerState = ref<TaskTimerState | null>(null)
const intervalId = ref<NodeJS.Timeout | null>(null)
const lastSavedMinute = ref<number>(0)
const timerMessage = ref<string | null>(null)
const minimized = ref(false)

const getActualMinutesController = new GetActualMinutesController()
const updateActualMinutesController = new UpdateActualMinutesController()

function saveToLocalStorage(): void {
  if (timerState.value) {
    localStorage.setItem(
      LOCAL_KEY,
      JSON.stringify({
        ...timerState.value,
        lastSavedMinute: lastSavedMinute.value
      })
    )
  }
}

function clearLocalStorage(): void {
  localStorage.removeItem(LOCAL_KEY)
}

function restoreFromLocalStorage(): void {
  const data = localStorage.getItem(LOCAL_KEY)
  if (data) {
    try {
      const parsed = JSON.parse(data)
      if (parsed.taskId && typeof parsed.actualMinutes === 'number') {
        timerState.value = {
          taskId: parsed.taskId,
          taskTitle: parsed.taskTitle || '',
          actualMinutes: parsed.actualMinutes,
          running: parsed.running ?? false,
          seconds: parsed.seconds ?? 0
        }
        lastSavedMinute.value = parsed.lastSavedMinute ?? parsed.actualMinutes
        // Si hay minutos pendientes, hacer PUT antes de continuar
        if (parsed.actualMinutes > (parsed.lastSavedMinute ?? 0)) {
          updateActualMinutesController.updateActualMinutes(Number(parsed.taskId), parsed.actualMinutes)
            .finally(() => {
              lastSavedMinute.value = parsed.actualMinutes
            })
        }
        startInterval()
        timerMessage.value = `Cronómetro restaurado para: ${parsed.taskTitle}`
      }
    } catch {
      clearLocalStorage()
    }
  }
}

function resetTimer(): void {
  if (intervalId.value) {
    clearInterval(intervalId.value)
    intervalId.value = null
  }
  timerState.value = null
  lastSavedMinute.value = 0
  clearLocalStorage()
}

async function startTaskTimer(taskId: string, taskTitle: string): Promise<boolean> {
  if (timerState.value && timerState.value.running) {
    timerMessage.value = 'Ya hay un cronómetro activo.'
    return false // Solo uno activo
  }
  try {
    const actualMinutes = await getActualMinutesController.getActualMinutes(Number(taskId))
    timerState.value = {
      taskId,
      taskTitle,
      actualMinutes: actualMinutes || 0,
      running: true,
      seconds: 0
    }
    lastSavedMinute.value = actualMinutes || 0
    startInterval()
    saveToLocalStorage()
    timerMessage.value = `Cronómetro iniciado para: ${taskTitle}`
    return true
  } catch (e) {
    console.error('Error al iniciar el cronómetro:', e)
    timerMessage.value = 'No se pudo iniciar el cronómetro. Intenta de nuevo.'
    return false
  }
}

function startInterval(): void {
  if (intervalId.value) clearInterval(intervalId.value)
  intervalId.value = setInterval(() => {
    if (timerState.value && timerState.value.running) {
      timerState.value.seconds++
      if (timerState.value.seconds >= 60) {
        timerState.value.seconds = 0
        timerState.value.actualMinutes++
      }
      saveToLocalStorage()
    }
  }, 1000)
}

function pauseTaskTimer(): void {
  if (timerState.value) timerState.value.running = false
  saveTaskMinutes() // PUT inmediato al pausar
  saveToLocalStorage()
}

function resumeTaskTimer(): void {
  if (timerState.value) timerState.value.running = true
  saveToLocalStorage()
}

async function saveTaskMinutes(): Promise<void> {
  if (!timerState.value) return
  const minutesToSave = timerState.value.actualMinutes
  if (minutesToSave > lastSavedMinute.value) {
    try {
      await updateActualMinutesController.updateActualMinutes(Number(timerState.value.taskId), minutesToSave)
      lastSavedMinute.value = minutesToSave
      saveToLocalStorage()
    } catch (e) {
      console.error('Error al guardar los minutos del cronómetro:', e)
    }
  }
}

async function pauseAndSave(): Promise<void> {
  pauseTaskTimer()
  await saveTaskMinutes()
}

async function closeTaskTimer(): Promise<void> {
  await saveTaskMinutes()
  resetTimer()
}

/**
 * Si hay un timer activo, lo pausa, guarda y lo elimina. Devuelve true si lo hizo, false si no había timer.
 */
export async function pauseAndSaveAndResetTimerIfActive(): Promise<boolean> {
  if (timerState.value && timerState.value.running) {
    pauseTaskTimer()
    await saveTaskMinutes()
    resetTimer()
    return true
  }
  return false
}

/**
 * Si hay un timer (activo o pausado), lo guarda y lo elimina. Devuelve true si lo hizo, false si no había timer.
 */
export async function saveAndResetTimerIfExists(): Promise<boolean> {
  if (timerState.value) {
    await saveTaskMinutes()
    resetTimer()
    return true
  }
  return false
}

function toggleMinimized(): void {
  minimized.value = !minimized.value
}

onUnmounted(() => {
  if (intervalId.value) clearInterval(intervalId.value)
})

// Restaurar cronómetro si hay datos en localStorage al cargar el composable
restoreFromLocalStorage()

watch(timerState, () => {
  saveToLocalStorage()
}, { deep: true })

type UseTaskTimerReturn = {
  timerState: ComputedRef<TaskTimerState | null>,
  isActive: ComputedRef<boolean>,
  isRunning: ComputedRef<boolean>,
  startTaskTimer: typeof startTaskTimer,
  pauseTaskTimer: typeof pauseTaskTimer,
  resumeTaskTimer: typeof resumeTaskTimer,
  pauseAndSave: typeof pauseAndSave,
  closeTaskTimer: typeof closeTaskTimer,
  timerMessage: typeof timerMessage,
  minimized: typeof minimized,
  toggleMinimized: typeof toggleMinimized
}

export function useTaskTimer(): UseTaskTimerReturn {
  return {
    timerState: computed(() => timerState.value),
    isActive: computed(() => !!timerState.value),
    isRunning: computed(() => timerState.value?.running ?? false),
    startTaskTimer,
    pauseTaskTimer,
    resumeTaskTimer,
    pauseAndSave,
    closeTaskTimer,
    timerMessage,
    minimized,
    toggleMinimized
  }
} 
