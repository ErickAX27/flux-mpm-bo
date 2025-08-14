# GitLab Group Diagram Component

Este componente utiliza GoJS para crear un diagrama interactivo de grupos de GitLab similar al sample de org chart de GoJS.

## Características

- **Diagrama jerárquico**: Muestra los grupos de GitLab en una estructura de árbol
- **Temas**: Soporte para temas claro, oscuro y sistema
- **Interactividad**: 
  - Arrastrar y soltar para cambiar relaciones
  - Doble clic para agregar nuevos grupos
  - Menú contextual con opciones adicionales
- **Inspector**: Panel para editar detalles del grupo seleccionado
- **Controles**: Zoom to fit, centrar en raíz, cambio de tema

## Uso

```vue
<template>
  <GitlabGroupDiagram 
    :groups="gitlabGroups"
    @add-subgroup="handleAddSubgroup"
    @delete-group="handleDeleteGroup"
    @update-group="handleUpdateGroup"
  />
</template>

<script setup>
import GitlabGroupDiagram from '@/components/gitlab-group-diagram.vue'

const gitlabGroups = ref([
  {
    id: 1,
    name: 'Root Group',
    path: 'root-group',
    description: 'Main group',
    visibility: 'private',
    parentGroupId: null,
    // ... otros campos
  }
])

const handleAddSubgroup = (group) => {
  // Lógica para agregar subgrupo
}

const handleDeleteGroup = (group) => {
  // Lógica para eliminar grupo
}

const handleUpdateGroup = (group) => {
  // Lógica para actualizar grupo
}
</script>
```

## Props

- `groups: GitLabGroup[]` - Array de grupos de GitLab

## Events

- `add-subgroup(group: GitLabGroup)` - Emitido cuando se solicita agregar un subgrupo
- `delete-group(group: GitLabGroup)` - Emitido cuando se solicita eliminar un grupo
- `update-group(group: GitLabGroup)` - Emitido cuando se actualiza un grupo

## Funcionalidades

### Controles del Diagrama
- **Zoom to Fit**: Ajusta el zoom para mostrar todo el diagrama
- **Center on Root**: Centra la vista en el grupo raíz
- **Theme Selector**: Cambia entre temas claro, oscuro y sistema

### Interacciones
- **Selección**: Haz clic en un grupo para seleccionarlo
- **Edición**: Doble clic en el fondo para agregar un nuevo grupo
- **Arrastrar**: Arrastra grupos para cambiar sus relaciones
- **Menú contextual**: Clic derecho para opciones adicionales

### Inspector
Cuando seleccionas un grupo, aparece un panel para editar:
- Nombre del grupo
- Path del grupo
- Visibilidad (private/public/internal)
- Descripción

## Dependencias

- GoJS 3.0.25 (ya instalado en el proyecto)
- Bootstrap Icons
- Vue 3 Composition API

## Temas

El componente soporta tres temas:
- **Light**: Tema claro
- **Dark**: Tema oscuro (por defecto)
- **System**: Se adapta al tema del sistema operativo

## Estructura de Datos

Los grupos deben tener la siguiente estructura:

```typescript
interface GitLabGroup {
  id: number
  name: string
  gitlabId: number
  path: string
  description: string | null
  visibility: string
  parentGroupId: number | null
  workspaceId: number
  createdAt: string
  updatedAt: string
  deletedAt: string | null
  workspace: {
    id: number
    name: string
    workspaceGid: string
    userId: number
  }
}
```

## Personalización

El componente utiliza variables CSS para los temas. Asegúrate de que tu aplicación tenga definidas:

- `--bg-card`
- `--border-color`
- `--text-color`
- `--bg-input`
- `--primary-color` 