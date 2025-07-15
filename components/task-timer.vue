<template>
  <transition name="fade">
    <!-- Incluye esto en tu <head> -->
    <div v-if="isActive">
      <div v-if="!minimized" class="task-timer-container">
        <div class="card shadow-sm border-primary task-timer-box">
          <div class="card-body py-2 px-3 d-flex flex-column align-items-center">
            <div class="w-100 d-flex justify-content-between align-items-center mb-1">
              <div class="task-timer-title text-primary text-center flex-grow-1">
                <i class="bi bi-stopwatch me-1" />
                <span class="fw-semibold">{{ timerState?.taskTitle }}</span>
              </div>
              <button class="btn btn-light btn-sm rounded-circle ms-2" :title="$t('minimize_timer')" @click="toggleMinimized">
                <i class="bi bi-chevron-left" />
              </button>
            </div>
            <div class="task-timer-time display-6 fw-bold mb-2">
              {{ formattedTime }}
            </div>
            <div class="task-timer-actions d-flex gap-2">
              <button class="btn btn-outline-primary btn-sm rounded-circle" :title="isRunning ? $t('pause') : $t('resume')" @click="togglePause">
                <i :class="isRunning ? 'bi bi-pause-fill' : 'bi bi-play-fill'" />
              </button>
              <button class="btn btn-outline-danger btn-sm rounded-circle" :title="$t('close')" @click="closeTaskTimer">
                <i class="bi bi-x-lg" />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div v-else class="task-timer-minimized" @click="toggleMinimized">
        <button class="btn btn-primary btn-sm rounded-pill d-flex align-items-center gap-2" :title="$t('restore_timer')">
          <i class="bi bi-stopwatch" />
          <span>{{ formattedTime }}</span>
          <i class="bi bi-chevron-right" />
        </button>
      </div>
    </div>
  </transition>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useTaskTimer } from '@/composables/use-task-timer'


const {
  timerState,
  isActive,
  isRunning,
  pauseTaskTimer,
  resumeTaskTimer,
  closeTaskTimer,
  minimized,
  toggleMinimized
} = useTaskTimer()

const formattedTime = computed(() => {
  if (!timerState.value) return '00:00:00'
  const totalSeconds = timerState.value.actualMinutes * 60 + timerState.value.seconds
  const hours = Math.floor(totalSeconds / 3600)
  const minutes = Math.floor((totalSeconds % 3600) / 60)
  const seconds = totalSeconds % 60
  return `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`
})

function togglePause(): void {
  if (isRunning.value) {
    pauseTaskTimer()
  } else {
    resumeTaskTimer()
  }
}
</script>

<style scoped>
@import '~/src/shared/domain/styles/main.scss';
@import url('https://fonts.googleapis.com/css2?family=Bungee&display=swap');

.task-timer-container {
  position: fixed;
  left: 12px;
  bottom: 12px;
  z-index: 1055;
  max-width: 90vw;
}
.task-timer-box {
  min-width: 220px;
  max-width: 320px;
  border-width: 2px;
  border-radius: 1rem;
  background: var(--bg-card);
}
.task-timer-title {
  font-size: 1rem;
  line-height: 1.2;
  word-break: break-word;
}
.task-timer-time {
  font-size: 2rem;
  font-family: Consolas, 'Courier New', monospace;
  color: #0d6efd;
}
.task-timer-minimized {
  position: fixed;
  left: 12px;
  bottom: 12px;
  z-index: 1055;
}
@media (max-width: 600px) {
  .task-timer-box {
    min-width: 150px;
    max-width: 95vw;
    padding: 0.5rem;
  }
  .task-timer-time {
    font-size: 1.3rem;
  }
}
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style> 
