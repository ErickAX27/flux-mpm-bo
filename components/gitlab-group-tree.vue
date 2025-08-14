<template>
  <div class="gitlab-group-tree">
    <!-- Debug: Mostrar información de grupos -->
    <div v-if="rootGroups.length === 0" class="text-center my-4">
      <p class="text-muted">{{ t('no_root_groups_found') }}</p>
      <small class="text-muted">{{ t('sync_from_gitlab_to_create_groups') }}</small>
    </div>
    
    <!-- Mostrar árbol de grupos -->
    <div v-else>
      <div v-for="rootGroup in rootGroups" :key="rootGroup.id" class="group-item">
        <groupTreeNode 
          :group="rootGroup" 
          :level="0"
          :all-groups="allGroups"
          @add-subgroup="$emit('add-subgroup', $event)"
          @delete-group="$emit('delete-group', $event)"
        />
      </div>
    </div>
    
    <!-- Debug: Mostrar información de estructura -->
    <div v-if="rootGroups.length > 0" class="mt-3 p-2 bg-light rounded small">
      <strong>Estructura del árbol:</strong><br>
      <span v-for="rootGroup in rootGroups" :key="rootGroup.id" class="me-3">
        {{ rootGroup.name }} ({{ getChildCount(rootGroup.id) }} hijos)
      </span>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { GitLabGroup } from '@/pages/gitlab/gitlab-page.controller'

interface Props {
  groups: GitLabGroup[]
}

interface Emits {
  (e: 'add-subgroup' | 'delete-group', group: GitLabGroup): void
}

const props = defineProps<Props>()
defineEmits<Emits>()
const { t } = useI18n()

// Organizar grupos en estructura de árbol
const allGroups = computed(() => props.groups)
const rootGroups = computed(() => {
  return props.groups.filter(groupItem => groupItem.parentGroupId === null)
})

// Función para contar hijos de un grupo
const getChildCount = (groupId: number): number => {
  return props.groups.filter(groupItem => groupItem.parentGroupId === groupId).length
}

// Componente para mostrar nodo del árbol
const groupTreeNode = defineComponent({
  props: {
    group: { type: Object as PropType<GitLabGroup>, required: true },
    level: { type: Number, default: 0 },
    allGroups: { type: Array as PropType<GitLabGroup[]>, required: true }
  },
  emits: ['add-subgroup', 'delete-group'],
  setup(props, { emit }): () => VNode {
    const { t } = useI18n()
    
    // Obtener subgrupos del grupo actual
    const childGroups = computed(() => {
      return props.allGroups.filter(groupItem => groupItem.parentGroupId === props.group.id)
    })
    
    return () => h('div', { class: 'group-node' }, [
      h('div', { 
        class: 'group-content d-flex justify-content-between align-items-center p-2',
        style: { 
          paddingLeft: `${props.level * 20}px`,
          borderLeft: props.level > 0 ? '2px solid var(--border-color)' : 'none'
        }
      }, [
        h('div', { class: 'd-flex align-items-center' }, [
          // Icono de rama si tiene hijos
          props.level > 0 && h('i', { 
            class: 'bi bi-arrow-right me-2 text-muted',
            style: { fontSize: '0.8rem' }
          }),
          h('div', [
            h('span', { class: 'fw-bold' }, props.group.name),
            h('span', { class: 'text-muted small ms-2' }, `(${props.group.path})`),
            h('span', { class: 'badge bg-secondary ms-2' }, props.group.visibility),
            childGroups.value.length > 0 && h('span', { 
              class: 'badge bg-info ms-1' 
            }, `${childGroups.value.length} hijos`)
          ])
        ]),
        h('div', { class: 'd-flex gap-2' }, [
          h('button', {
            class: 'btn btn-sm btn-outline-primary',
            onClick: () => emit('add-subgroup', props.group)
          }, [
            h('i', { class: 'bi bi-plus-circle me-1' }),
            t('add_subgroup')
          ]),
          h('button', {
            class: 'btn btn-sm btn-outline-danger',
            onClick: () => emit('delete-group', props.group)
          }, [
            h('i', { class: 'bi bi-trash me-1' }),
            t('delete')
          ])
        ])
      ]),
      // Renderizar subgrupos recursivamente
      ...childGroups.value.map(childGroup => 
        h(groupTreeNode, {
          key: childGroup.id,
          group: childGroup,
          level: props.level + 1,
          allGroups: props.allGroups,
          onAddSubgroup: (group: GitLabGroup) => emit('add-subgroup', group),
          onDeleteGroup: (group: GitLabGroup) => emit('delete-group', group)
        })
      )
    ])
  }
})
</script>

<style lang="scss" scoped>
.gitlab-group-tree {
  .group-item {
    margin-bottom: 0.5rem;
  }
  
  .group-node {
    .group-content {
      background: var(--card-bg);
      border: 1px solid var(--border-color);
      border-radius: 0.375rem;
      transition: all 0.2s ease;
      
      &:hover {
        background: var(--hover-bg);
        border-color: var(--primary-color);
      }
    }
  }
}
</style> 

