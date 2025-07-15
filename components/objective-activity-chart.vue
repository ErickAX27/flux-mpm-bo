<template>
  <div class="activity-chart-card">
    <div class="d-flex justify-content-end align-items-center mb-2">
      <label class="me-2 text-white">Escala:</label>
      <select
        v-model="selectedScale"
        class="select-scale"
        @change="$emit('update:scale', selectedScale)"
      >
        <option value="hour">{{ $t('scale_hour') }}</option>
        <option value="day">{{ $t('scale_day') }}</option>
        <option value="week">{{ $t('scale_week') }}</option>
        <option value="month">{{ $t('scale_month') }}</option>
      </select>
    </div>
    <Line :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted, onBeforeUnmount } from 'vue'
import { Line } from 'vue-chartjs'
import {
  Chart,
  LineElement,
  PointElement,
  LinearScale,
  Title,
  CategoryScale,
  Tooltip,
  Legend,
  type ChartDataset
} from 'chart.js'

Chart.register(LineElement, PointElement, LinearScale, Title, CategoryScale, Tooltip, Legend)

export type ScaleType = 'day' | 'week' | 'month' | 'hour';

type Objective = { id: number | string; name: string; gid: string | number };
type Log = {
  eventDate: string;
  taskGid: string | number;
  resourceType: string;
  projectGid: string | number;
  objectiveId?: string | number;
  objective?: { name?: string };
};

const props = defineProps<{
  objectives: Objective[];
  logs: Log[];
  scale: ScaleType;
}>()

const selectedScale = ref<ScaleType>(props.scale)
watch(
  () => props.scale,
  (val) => {
    selectedScale.value = val
  }
)

const themeVersion = ref(0)
let themeObserver: MutationObserver | null = null

onMounted(() => {
  const observer = new MutationObserver((mutations: MutationRecord[]): void => {
    for (const mutation of mutations) {
      if (mutation.type === 'attributes' && mutation.attributeName === 'data-theme') {
        themeVersion.value++
      }
    }
  })
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  themeObserver = observer
})

onBeforeUnmount(() => {
  themeObserver?.disconnect()
})

function groupLogsByScale(
  logs: Log[],
  objectives: Objective[],
  scale: ScaleType
): { labels: string[]; datasets: ChartDataset<'line'>[] } {
  // Agrupa los logs por objectiveId y por escala (día, semana, mes, hora)
  const result: Record<string, Record<string, number>> = {}
  const objectiveNames: Record<string, string> = {}
  const dateFns = {
    day: (date: Date): string => date.toISOString().slice(0, 10),
    week: (date: Date): string => {
      const d = new Date(date)
      const first = d.getDate() - d.getDay()
      const weekStart = new Date(d.setDate(first))
      return weekStart.toISOString().slice(0, 10)
    },
    month: (date: Date): string => date.toISOString().slice(0, 7),
    hour: (date: Date): string => {
      const year = date.getFullYear()
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const day = String(date.getDate()).padStart(2, '0')
      const hour = String(date.getHours()).padStart(2, '0')
      return `${year}-${month}-${day} ${hour}:00`
    }
  }
  const labelSet = new Set<string>()
  // Inicializar para cada objetivo de props
  for (const obj of objectives) {
    result[obj.id] = {}
    objectiveNames[obj.id] = obj.name
  }
  // Procesar logs
  for (const log of logs) {
    const date = new Date(log.eventDate)
    const label = dateFns[scale as ScaleType](date)
    labelSet.add(label)
    // Por objetivo (usando objectiveId)
    if (log.objectiveId) {
      if (!result[log.objectiveId]) {
        // Si no está en props, agregarlo dinámicamente
        result[log.objectiveId] = {}
        objectiveNames[log.objectiveId] = log.objective?.name || `Objetivo ${log.objectiveId}`
      }
      result[log.objectiveId][label] = (result[log.objectiveId][label] || 0) + 1
    }
  }
  // Ordenar labels
  const labels = Array.from(labelSet).sort()
  // Datasets de objetivos (usar todos los ids encontrados)
  const allObjectiveIds = Object.keys(result)
  const datasets = allObjectiveIds.map((id, idx) => {
    const color = `hsl(${(idx * 60) % 360}, 80%, 60%)`
    return {
      label: objectiveNames[id] || `Objetivo ${id}`,
      data: labels.map((l) => result[id]?.[l] || 0),
      borderColor: color,
      backgroundColor: color + '80',
      tension: 0.4,
      fill: false,
      pointRadius: 4,
      pointHoverRadius: 6
    }
  })
  return { labels, datasets }
}

const chartData = computed(() => {
  const { labels, datasets } = groupLogsByScale(props.logs, props.objectives, selectedScale.value)
  return { labels, datasets }
})

const getCssVar = (name: string, fallback: string): string =>
  getComputedStyle(document.documentElement).getPropertyValue(name) || fallback

const chartOptions = computed(() => {
  void themeVersion.value // Hace reactivo el cambio de tema
  // Obtener el color actualizado de la variable CSS en cada render
  const textColor = getCssVar('--text-color', '#fff')
  return {
    responsive: true,
    plugins: {
      legend: {
        labels: { color: textColor }
      },
      title: {
        display: false,
        color: textColor
      },
      tooltip: {
        intersect: false,
        titleColor: textColor,
        bodyColor: textColor,
        footerColor: textColor
      }
    },
    scales: {
      x: {
        ticks: { color: textColor },
        grid: { color: getCssVar('--border-color', '#444') }
      },
      y: {
        beginAtZero: true,
        ticks: { color: textColor },
        grid: { color: getCssVar('--border-color', '#444') }
      }
    },
    datasets: {
      line: {
        borderWidth: 3
      }
    }
  }
})

defineEmits<{ (e: 'update:scale', value: string): void }>()
</script>

<style scoped></style>
