<template>
  <div class="color-picker-container">
    <label class="form-label mb-2 fw-semibold">
      {{ t('color_selection') || 'Color de la aplicación' }}:
    </label>
    <div class="container-items">
      <button
        v-for="color in colors"
        :key="color.value"
        class="item-color"
        :style="{ '--color': color.value }"
        :aria-color="color.value"
        :class="{ active: selectedColor === color.value }"
        @click="selectColor(color.value)"
        @keydown.enter="selectColor(color.value)"
        @keydown.space.prevent="selectColor(color.value)"
      />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { getCurrentColor, saveColor, applyColorToTheme } from '@/src/shared/domain/styles/theme-switcher'

const { t } = useI18n()

// Colores disponibles para el picker
const colors = [
  { value: '#e11d48', name: 'Rojo' },
  { value: '#f472b6', name: 'Rosa' },
  { value: '#fb923c', name: 'Naranja' },
  { value: '#facc15', name: 'Amarillo' },
  { value: '#84cc16', name: 'Verde lima' },
  { value: '#10b981', name: 'Verde esmeralda' },
  { value: '#0ea5e9', name: 'Azul cielo' },
  { value: '#3b82f6', name: 'Azul' },
  { value: '#8b5cf6', name: 'Púrpura' },
  { value: '#a78bfa', name: 'Violeta' }
]

const selectedColor = ref('#fc6c4c') // Color por defecto

// Emitir evento cuando se selecciona un color
const emit = defineEmits<{
  colorChange: [color: string]
}>()

const selectColor = (color: string): void => {
  selectedColor.value = color
  saveColor(color)
  emit('colorChange', color)
  applyColorToTheme(color)
}

const loadSavedColor = (): void => {
  const savedColor = getCurrentColor()
  selectedColor.value = savedColor
}

onMounted(() => {
  loadSavedColor()
})
</script>

<style scoped>
.color-picker-container {
  padding: 0.5rem 0;
}

.container-items {
  display: flex;
  transform-style: preserve-3d;
  transform: perspective(1000px);
  gap: 0.15rem;
  flex-wrap: nowrap;
  justify-content: center;
  padding: 0.5rem 0;
}

.item-color {
  position: relative;
  flex-shrink: 0;
  width: 20px;
  height: 28px;
  border: none;
  outline: none;
  transition: 500ms cubic-bezier(0.175, 0.885, 0.32, 1.1);
  cursor: pointer;
  border-radius: 3px;
}

.item-color::after {
  position: absolute;
  content: "";
  inset: 0;
  width: 28px;
  height: 28px;
  background-color: var(--color);
  border-radius: 3px;
  transform: scale(1.05);
  pointer-events: none;
  transition: 500ms cubic-bezier(0.175, 0.885, 0.32, 1.1);
}

.item-color::before {
  position: absolute;
  content: attr(aria-color);
  left: 65%;
  bottom: 52px;
  font-size: 8px;
  line-height: 12px;
  transform: translateX(-50%);
  padding: 2px 0.25rem;
  background-color: #ffffff;
  border-radius: 6px;
  pointer-events: none;
  opacity: 0;
  visibility: hidden;
  transition: 500ms cubic-bezier(0.175, 0.885, 0.32, 1.1);
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  z-index: 1000;
}

.item-color:hover {
  transform: scale(1.5);
  z-index: 99999;
}

.item-color:hover::before {
  opacity: 1;
  visibility: visible;
}

.item-color:active::after {
  transform: scale(1.1);
}

.item-color:focus::before {
  content: "✅Seleccionado";
}

.item-color.active::after {
  transform: scale(1.3);
  box-shadow: 0 0 0 3px rgba(255, 255, 255, 0.8), 0 0 0 5px var(--color);
}

.item-color:hover + * {
  transform: scale(1.3);
  z-index: 9999;
}

.item-color:hover + * + * {
  transform: scale(1.15);
  z-index: 999;
}

.item-color:has(+ *:hover) {
  transform: scale(1.3);
  z-index: 9999;
}

.item-color:has(+ * + *:hover) {
  transform: scale(1.15);
  z-index: 999;
}

/* Responsive adjustments */
@media (max-width: 576px) {
  .container-items {
    gap: 0.1rem;
    padding: 0.25rem 0;
  }
  
  .item-color {
    width: 18px;
    height: 26px;
  }
  
  .item-color::after {
    width: 26px;
    height: 26px;
  }
}
</style>
