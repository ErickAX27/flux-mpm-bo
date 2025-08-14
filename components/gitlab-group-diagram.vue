<template>
  <div class="gitlab-group-diagram">
    <div class="diagram-controls mb-3">
      <div class="d-flex justify-content-between align-items-center">
        <div>
          <button class="btn btn-sm btn-outline-primary me-2" @click="zoomToFit">
            <i class="bi bi-zoom-in me-1" />
            Zoom to Fit
          </button>
          <button class="btn btn-sm btn-outline-primary" @click="centerRoot">
            <i class="bi bi-arrow-clockwise me-1" />
            Center on Root
          </button>
        </div>
        <div>
          <label class="me-2">Theme:</label>
          <select v-model="currentTheme" class="form-select form-select-sm" style="width: auto;" @change="changeTheme">
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </div>
    </div>
    
    <div id="gitlabDiagramDiv" class="diagram-container" />
    
    <!-- Inspector para editar detalles del grupo -->
    <div v-if="selectedGroup" class="inspector-panel mt-3">
      <div class="d-flex justify-content-between align-items-center mb-3">
        <h6 class="mb-0">Edit Group Details:</h6>
        <button 
          class="btn btn-sm btn-primary"
          :disabled="isSaving"
          @click="saveGroupChanges"
        >
          <span v-if="isSaving" class="spinner-border spinner-border-sm me-1" />
          {{ isSaving ? 'Saving...' : 'Save Changes' }}
        </button>
      </div>
      <div class="row">
        <div class="col-md-6">
          <label class="form-label">Name:</label>
          <input 
            v-model="selectedGroup.name" 
            type="text" 
            class="form-control form-control-sm"
          >
        </div>
        <div class="col-md-6">
          <label class="form-label">Path:</label>
          <input 
            v-model="selectedGroup.path" 
            type="text" 
            class="form-control form-control-sm"
            readonly
          >
        </div>
      </div>
      <div class="row mt-2">
        <div class="col-md-6">
          <label class="form-label">Visibility:</label>
          <select 
            v-model="selectedGroup.visibility" 
            class="form-select form-select-sm"
          >
            <option value="private">Private</option>
            <option value="public">Public</option>
            <option value="internal">Internal</option>
          </select>
        </div>
        <div class="col-md-6">
          <label class="form-label">Description:</label>
          <textarea 
            v-model="selectedGroup.description" 
            class="form-control form-control-sm"
            rows="2"
          />
        </div>
      </div>
    </div>
      
    <!-- Modal para agregar nuevo grupo -->
    <div
      id="addGroupModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="addGroupModalLabel"
      aria-hidden="true"
      style="background-color: rgba(0,0,0,0.5);"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header">
            <h5 id="addGroupModalLabel" class="modal-title">Add New Group</h5>
            <button type="button" class="btn-close" @click="closeAddGroupModal" />
          </div>
          <div class="modal-body">
            <form @submit.prevent="createNewGroup">
              <div class="mb-3">
                <label class="form-label">Group Name *</label>
                <input 
                  v-model="newGroup.name" 
                  type="text" 
                  class="form-control" 
                  required
                  placeholder="Enter group name"
                >
              </div>
              <div class="mb-3">
                <label class="form-label">Description</label>
                <textarea 
                  v-model="newGroup.description" 
                  class="form-control" 
                  rows="3"
                  placeholder="Enter group description"
                />
              </div>
              <div class="mb-3">
                <label class="form-label">Visibility *</label>
                <select v-model="newGroup.visibility" class="form-select" required>
                  <option value="private">Private</option>
                  <option value="internal">Internal</option>
                  <option 
                    value="public" 
                    :disabled="!canBePublic(newGroup.parentGroupId)"
                  >
                    Public
                  </option>
                </select>
                <div v-if="newGroup.parentGroupId && !canBePublic(newGroup.parentGroupId)" class="form-text text-warning">
                  <i class="bi bi-exclamation-triangle me-1" />
                  This group cannot be public because its parent group is not public.
                </div>
              </div>
              <div v-if="newGroup.parentGroupId" class="mb-3">
                <label class="form-label">Parent Group</label>
                <input 
                  :value="getParentGroupName(newGroup.parentGroupId)"
                  type="text" 
                  class="form-control" 
                  readonly
                >
              </div>
            </form>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeAddGroupModal">
              Cancel
            </button>
            <button 
              type="button" 
              class="btn btn-primary" 
              :disabled="isCreatingGroup"
              @click="createNewGroup"
            >
              <span v-if="isCreatingGroup" class="spinner-border spinner-border-sm me-2" />
              {{ isCreatingGroup ? 'Creating...' : 'Create Group' }}
            </button>
          </div>
        </div>
      </div>
    </div>

    <!-- Modal de confirmación para eliminar grupo -->
    <div
      id="deleteGroupModal"
      class="modal fade"
      tabindex="-1"
      aria-labelledby="deleteGroupModalLabel"
      aria-hidden="true"
      style="background-color: rgba(0,0,0,0.5);"
    >
      <div class="modal-dialog">
        <div class="modal-content">
          <div class="modal-header bg-danger text-white">
            <h5 id="deleteGroupModalLabel" class="modal-title">
              Confirm Deletion
            </h5>
            <button type="button" class="btn-close btn-close-white" @click="closeDeleteGroupModal" />
          </div>
          <div class="modal-body">
            Are you sure you want to delete the group "<span class="fw-bold">{{ groupToDelete?.name }} </span>"?
            <br>
            <small class="text-muted">This action cannot be undone. This action will schedule the group to be removed from GitLab.</small>
          </div>
          <div class="modal-footer">
            <button type="button" class="btn btn-secondary" @click="closeDeleteGroupModal">
              Cancel
            </button>
            <button 
              type="button" 
              class="btn btn-danger" 
              :disabled="isDeletingGroup"
              @click="confirmDeleteGroup"
            >
              <span v-if="isDeletingGroup" class="spinner-border spinner-border-sm me-2" />
              {{ isDeletingGroup ? 'Deleting...' : 'Delete Group' }}
            </button>
          </div>
        </div>
      </div>
    </div>
            
    <!-- Toast container para notificaciones -->
    <div class="toast-container position-fixed top-0 end-0 p-3" style="z-index: 1055;">
      <div 
        v-for="toast in toasts" 
        :key="toast.id"
        class="toast show"
        :class="toast.type"
        role="alert"
        aria-live="assertive"
        aria-atomic="true"
      >
        <div class="toast-header">
          <i :class="getToastIcon(toast.type)" class="me-2" />
          <strong class="me-auto">{{ toast.title }}</strong>
          <button type="button" class="btn-close" @click="removeToast(toast.id)" />
        </div>
        <div class="toast-body">
          {{ toast.message }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import type { GitLabGroup } from '@/pages/gitlab/gitlab-page.controller'

// Importar Bootstrap para asegurar que esté disponible
import 'bootstrap'

// Interfaces simplificadas para TypeScript
interface NodeData {
  key: number
  name: string
  title: string
  dept: string
  path: string
  gitlabId: number
  parentGroupId: number | null
  visibility: string
  description: string
  parent?: number
}

interface DiagramModel {
  class: string
  nodeDataArray: NodeData[]
}

// Declarar GoJS como any para evitar problemas de typing con biblioteca externa
// eslint-disable-next-line @typescript-eslint/no-explicit-any
declare const go: any

interface Props {
  groups: GitLabGroup[]
}

interface Emits {
  (e: 'add-subgroup' | 'delete-group' | 'update-group' | 'group-created' | 'group-updated', group: GitLabGroup): void
}

const props = defineProps<Props>()
const emit = defineEmits<Emits>()

const currentTheme = ref('dark')
const selectedGroup = ref<GitLabGroup | null>(null)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let myDiagram: any = null

// Estados para modales y operaciones
const isCreatingGroup = ref(false)
const isSaving = ref(false)
const isDeletingGroup = ref(false)
const groupToDelete = ref<GitLabGroup | null>(null)

// Referencias a modales de Bootstrap
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let addGroupModal: any = null
// eslint-disable-next-line @typescript-eslint/no-explicit-any
let deleteGroupModal: any = null

// Datos para nuevo grupo
const newGroup = ref({
  name: '',
  description: '',
  visibility: 'private' as string,
  parentGroupId: null as number | null
})

// Sistema de toasts
interface Toast {
  id: number
  type: 'bg-success' | 'bg-danger' | 'bg-warning' | 'bg-info'
  title: string
  message: string
}

const toasts = ref<Toast[]>([])
let toastIdCounter = 0

// Detectar el tema del sistema
const detectSystemTheme = (): string => {
  if (typeof window !== 'undefined') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  }
  return 'dark'
}

// Inicializar con el tema del sistema
currentTheme.value = detectSystemTheme()

// Convertir grupos de GitLab al formato de GoJS
const convertGroupsToGoJSData = (groups: GitLabGroup[]): DiagramModel => {
  const nodeDataArray: NodeData[] = []
  
  groups.forEach(group => {
    const nodeData: NodeData = {
      key: group.id,
      name: group.name,
      title: group.description || '(No description)',
      dept: group.visibility,
      path: group.path,
      gitlabId: group.gitlabId,
      parentGroupId: group.parentGroupId,
      visibility: group.visibility,
      description: group.description || '',
      parent: group.parentGroupId || undefined
    }
    nodeDataArray.push(nodeData)
  })
  
  return {
    class: 'go.TreeModel',
    nodeDataArray
  }
}

// Inicializar el diagrama de GoJS
const initDiagram = (): Promise<void> => Promise.resolve().then(() => {
  if (typeof go === 'undefined') {
    console.error('GoJS not loaded')
    return
  }

  myDiagram = new go.Diagram('gitlabDiagramDiv', {
    allowCopy: false,
    allowDelete: false,
    initialAutoScale: go.AutoScale.UniformToFill,
    maxSelectionCount: 1,
    validCycle: go.CycleMode.DestinationTree,
    // eslint-disable-next-line @typescript-eslint/naming-convention
    'clickCreatingTool.archetypeNodeData': {
      name: '(New Group)',
      title: '(Description)',
      dept: 'private',
      path: '(path)'
    },
    'clickCreatingTool.insertPart': function(loc: unknown): unknown {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const node = go.ClickCreatingTool.prototype.insertPart.call(this as any, loc)
      if (node !== null) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (this as any).diagram.select(node)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(this as any).diagram.commandHandler.scrollToPart(node)
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(this as any).diagram.commandHandler.editTextBlock(node.findObject('NAMETB'))
      }
      return node
    },
    layout: new go.TreeLayout({
      treeStyle: go.TreeStyle.LastParents,
      arrangement: go.TreeArrangement.Horizontal,
      angle: 90,
      layerSpacing: 35,
      alternateAngle: 90,
      alternateLayerSpacing: 35,
      alternateAlignment: go.TreeAlignment.Bus,
      alternateNodeSpacing: 20
    }),
    // eslint-disable-next-line @typescript-eslint/naming-convention
    'undoManager.isEnabled': true,
    // eslint-disable-next-line @typescript-eslint/naming-convention
    'themeManager.changesDivBackground': true,
    // eslint-disable-next-line @typescript-eslint/naming-convention
    'themeManager.currentTheme': currentTheme.value
  })

  // Configurar temas
  myDiagram.themeManager.set('light', {
    colors: {
      background: '#fff',
      text: '#111827',
      textHighlight: '#11a8cd',
      subtext: '#6b7280',
      badge: '#f0fdf4',
      badgeBorder: '#16a34a33',
      badgeText: '#15803d',
      divider: '#6b7280',
      shadow: '#9ca3af',
      tooltip: '#1f2937',
      levels: [
        '#AC193D',
        '#2672EC',
        '#8C0095',
        '#5133AB',
        '#008299',
        '#D24726',
        '#008A00',
        '#094AB2'
      ],
      dragOver: '#f0f9ff',
      link: '#9ca3af',
      div: '#f3f4f6'
    },
    fonts: {
      name: '500 0.875rem InterVariable, sans-serif',
      normal: '0.875rem InterVariable, sans-serif',
      badge: '500 0.75rem InterVariable, sans-serif',
      link: '600 0.875rem InterVariable, sans-serif'
    }
  })

  myDiagram.themeManager.set('dark', {
    colors: {
      background: '#111827',
      text: '#fff',
      subtext: '#d1d5db',
      badge: '#22c55e19',
      badgeBorder: '#22c55e21',
      badgeText: '#4ade80',
      shadow: '#111827',
      dragOver: '#082f49',
      link: '#6b7280',
      div: '#1f2937'
    }
  })

  // Función para verificar si un grupo puede ser hijo de otro
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function mayWorkFor(node1: any, node2: any): boolean {
    if (!(node1 instanceof go.Node)) return false
    if (node1 === node2) return false
    if (node2.isInTreeOf(node1)) return false
    return true
  }

  // Convertir el path del grupo a un ícono
  function findGroupIcon(path: string): string {
    if (!path) return '../samples/images/user.svg'
    return '../samples/images/user.svg' // Usar ícono por defecto
  }

  // Obtener color basado en el nivel del árbol
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function findLevelColor(node: any): number {
    return node.findTreeLevel()
  }

  // Tooltip para botones de acción
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function toolTipTextConverter(obj: any): string {
    if (obj.name === 'EMAIL') return obj.part.data.email
    if (obj.name === 'PHONE') return obj.part.data.phone
    return ''
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function toolTipAlignConverter(obj: any, tt: any): void {
    const d = obj.diagram
    const bot = obj.getDocumentPoint(go.Spot.Bottom)
    const viewPt = d.transformDocToView(bot).offset(0, 35)
    const align = d.viewportBounds.height >= viewPt.y / d.scale
      ? new go.Spot(0.5, 1, 0, 6)
      : new go.Spot(0.5, 0, 0, -6)
    tt.alignment = align
    tt.alignmentFocus = align.y === 1 ? go.Spot.Top : go.Spot.Bottom
  }

  // Tooltip para botones
  const toolTip = new go.Adornment(go.Panel.Spot, {
    isShadowed: true,
    shadowOffset: new go.Point(0, 2)
  })
    .add(
      new go.Placeholder(),
      new go.Panel(go.Panel.Auto)
        .add(
          new go.Shape('RoundedRectangle', { strokeWidth: 0, shadowVisible: true }).theme('fill', 'background'),
          new go.TextBlock({ margin: 2 })
            .bindObject('text', 'adornedObject', toolTipTextConverter)
            .theme('stroke', 'text')
            .theme('font', 'normal')
        )
        .bindObject('', 'adornedObject', toolTipAlignConverter)
    )
    .theme('shadowColor', 'shadow')

  // Template del nodo
  myDiagram.nodeTemplate = new go.Node(go.Panel.Spot, {
    isShadowed: true,
    shadowOffset: new go.Point(0, 2),
    selectionObjectName: 'BODY',
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mouseEnter: (e: any, node: any): void => {
      node.findObject('BUTTON').opacity = node.findObject('BUTTONX').opacity = 1
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mouseLeave: (e: any, node: any): void => {
      if (node.isSelected) return
      node.findObject('BUTTON').opacity = node.findObject('BUTTONX').opacity = 0
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mouseDragEnter: (e: any, node: any): void => {
      const diagram = node.diagram
      const selnode = diagram.selection.first()
      if (!mayWorkFor(selnode, node)) return
      const shape = node.findObject('SHAPE')
      if (shape) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ;(shape as any)._prevFill = shape.fill
        shape.fill = diagram.themeManager.findValue('dragOver', 'colors')
      }
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mouseDragLeave: (e: any, node: any): void => {
      const shape = node.findObject('SHAPE')
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      if (shape && (shape as any)._prevFill) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        shape.fill = (shape as any)._prevFill
      }
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    mouseDrop: (e: any, node: any): void => {
      const diagram = node.diagram
      const selnode = diagram.selection.first()
      if (mayWorkFor(selnode, node)) {
        const link = selnode.findTreeParentLink()
        if (link !== null) {
          link.fromNode = node
        } else {
          diagram.toolManager.linkingTool.insertLink(node, node.port, selnode, selnode.port)
        }
      }
    },
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    click: (e: any, node: any): void => {
      // Actualizar el grupo seleccionado para el inspector
      const groupData = node.data
      selectedGroup.value = {
        id: groupData.key,
        name: groupData.name,
        gitlabId: groupData.gitlabId,
        path: groupData.path,
        description: groupData.description,
        visibility: groupData.visibility,
        parentGroupId: groupData.parentGroupId,
        workspaceId: 1, // Temporal
        createdAt: '',
        updatedAt: '',
        deletedAt: null,
        workspace: {
          id: 1,
          name: '',
          workspaceGid: '',
          userId: 1
        }
      }
    }
  })
    .add(
      new go.Panel(go.Panel.Auto, { name: 'BODY' })
        .add(
          new go.Shape('RoundedRectangle', {
            name: 'SHAPE',
            strokeWidth: 0,
            portId: '',
            spot1: go.Spot.TopLeft,
            spot2: go.Spot.BottomRight
          }).theme('fill', 'background'),
          new go.Panel(go.Panel.Table, { margin: 0.5, defaultRowSeparatorStrokeWidth: 0.5 })
            .theme('defaultRowSeparatorStroke', 'divider')
            .add(
              new go.Panel(go.Panel.Table, { padding: new go.Margin(18, 18, 18, 24) })
                .addColumnDefinition(0, { width: 240 })
                .add(
                  new go.Panel(go.Panel.Table, {
                    column: 0,
                    alignment: go.Spot.Left,
                    stretch: go.Stretch.Vertical,
                    defaultAlignment: go.Spot.Left
                  })
                    .add(
                      new go.Panel(go.Panel.Horizontal, { row: 0 })
                        .add(
                          new go.TextBlock({ editable: true, minSize: new go.Size(10, 14) })
                            .bindTwoWay('text', 'name')
                            .theme('stroke', 'text')
                            .theme('font', 'name'),
                          new go.Panel(go.Panel.Auto, { margin: new go.Margin(0, 0, 0, 10) })
                            .add(
                              new go.Shape('Capsule', { parameter1: 6, parameter2: 6 })
                                .theme('fill', 'badge')
                                .theme('stroke', 'badgeBorder'),
                              new go.TextBlock({
                                editable: true,
                                minSize: new go.Size(10, 12),
                                margin: new go.Margin(2, -1)
                              })
                                .bindTwoWay('text', 'dept')
                                .theme('stroke', 'badgeText')
                                .theme('font', 'badge')
                            )
                        ),
                      new go.TextBlock({ row: 1, editable: true, minSize: new go.Size(10, 14) })
                        .bindTwoWay('text', 'title')
                        .theme('stroke', 'subtext')
                        .theme('font', 'normal')
                    ),
                  new go.Panel(go.Panel.Spot, { isClipping: true, column: 1 })
                    .add(
                      new go.Shape('Circle', { desiredSize: new go.Size(50, 50), strokeWidth: 0 }),
                      new go.Picture({
                        name: 'PICTURE',
                        source: '../samples/images/user.svg',
                        desiredSize: new go.Size(50, 50)
                      }).bind('source', 'path', findGroupIcon)
                    )
                ),
              new go.Panel(go.Panel.Table, {
                row: 1,
                stretch: go.Stretch.Horizontal,
                defaultColumnSeparatorStrokeWidth: 0.5
              })
                .theme('defaultColumnSeparatorStroke', 'divider')
                .add(makeBottomButton('ADD'), makeBottomButton('DELETE'))
            )
        ),
      new go.Shape('RoundedLeftRectangle', {
        alignment: go.Spot.Left,
        alignmentFocus: go.Spot.Left,
        stretch: go.Stretch.Vertical,
        width: 6,
        strokeWidth: 0
      }).themeObject('fill', '', 'levels', findLevelColor),
      go.GraphObject.build('Button', {
        name: 'BUTTON',
        alignment: go.Spot.Right,
        opacity: 0,
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        click: (e: any, button: any) => addSubgroup(button.part)
      })
        .bindObject('opacity', 'isSelected', (s: boolean) => (s ? 1 : 0))
        .add(
          new go.Shape('PlusLine', { width: 8, height: 8, stroke: '#0a0a0a', strokeWidth: 2 })
        ),
      go.GraphObject.build('TreeExpanderButton', {
        // eslint-disable-next-line @typescript-eslint/naming-convention
        _treeExpandedFigure: 'LineUp',
        // eslint-disable-next-line @typescript-eslint/naming-convention
        _treeCollapsedFigure: 'LineDown',
        name: 'BUTTONX',
        alignment: go.Spot.Bottom,
        opacity: 0
      })
        .bindObject('opacity', 'isSelected', (s: boolean) => (s ? 1 : 0))
    )
    .theme('shadowColor', 'shadow')
    .bind('text', 'name')
    .bindObject('layerName', 'isSelected', (sel: boolean) => (sel ? 'Foreground' : ''))
    .bindTwoWay('isTreeExpanded')

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function makeBottomButton(name: string): any {
    const addPath = 'M12 4v16m8-8H4'
    const deletePath = 'M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16'
    
    const convertSelectedToThemeProp = (s: boolean): string => (s ? 'textHighlight' : 'text')
    const isAdd = name === 'ADD'
    
    return new go.Panel(go.Panel.Table, {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      mouseEnter: (e: any, obj: any): void => myDiagram.model.set(obj.part.data, name, true),
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      mouseLeave: (e: any, obj: any): void => myDiagram.model.set(obj.part.data, name, false),
      name,
      background: 'transparent',
      cursor: 'Pointer',
      column: isAdd ? 0 : 1,
      width: 140,
      height: 40,
      toolTip: toolTip,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      click: (e: any, obj: any): void => {
        if (isAdd) {
          addSubgroup(obj.part)
        } else {
          deleteGroup(obj.part)
        }
      }
    })
      .add(
        new go.Panel(go.Panel.Horizontal)
          .add(
            new go.Shape({
              geometryString: isAdd ? addPath : deletePath,
              strokeWidth: 0,
              desiredSize: new go.Size(20, 20),
              margin: new go.Margin(0, 12, 0, 0)
            })
              .theme('fill', 'text')
              .themeData('fill', name, null, convertSelectedToThemeProp),
            new go.TextBlock(isAdd ? 'Add Subgroup' : 'Delete Group')
              .theme('stroke', 'text')
              .themeData('stroke', name, null, convertSelectedToThemeProp)
              .theme('font', 'link')
          )
      )
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function addSubgroup(node: any): void {
    if (!node) return
    const thisgroup = node.data
    
    // Configurar el modal para agregar subgrupo
    newGroup.value = {
      name: '',
      description: '',
      visibility: thisgroup.dept || 'private',
      parentGroupId: thisgroup.key
    }
    
    if (addGroupModal) {
      addGroupModal.show()
    } else {
      // Fallback si Bootstrap no está disponible
      const modalElement = document.getElementById('addGroupModal')
      if (modalElement) {
        modalElement.classList.add('show', 'd-block')
        modalElement.style.display = 'block'
        modalElement.setAttribute('aria-hidden', 'false')
      }
    }
  }

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  function deleteGroup(node: any): void {
    if (!node) return
    const groupData = node.data
    const group: GitLabGroup = {
      id: groupData.key,
      name: groupData.name,
      gitlabId: groupData.gitlabId,
      path: groupData.path,
      description: groupData.description,
      visibility: groupData.visibility,
      parentGroupId: groupData.parentGroupId,
      workspaceId: 1,
      createdAt: '',
      updatedAt: '',
      deletedAt: null,
      workspace: {
        id: 1,
        name: '',
        workspaceGid: '',
        userId: 1
      }
    }
    
    // Configurar el modal de confirmación
    groupToDelete.value = group
    if (deleteGroupModal) {
      deleteGroupModal.show()
    } else {
      // Fallback si Bootstrap no está disponible
      const modalElement = document.getElementById('deleteGroupModal')
      if (modalElement) {
        modalElement.classList.add('show', 'd-block')
        modalElement.style.display = 'block'
        modalElement.setAttribute('aria-hidden', 'false')
      }
    }
  }

  // Context menu
  myDiagram.nodeTemplate.contextMenu = go.GraphObject.build('ContextMenu')
    .add(
      go.GraphObject.build('ContextMenuButton', {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        click: (e: any, button: any): void => addSubgroup(button.part.adornedPart)
      }).add(new go.TextBlock('Add Subgroup')),
      go.GraphObject.build('ContextMenuButton', {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        click: (e: any, button: any): void => {
          const node = button.part.adornedPart
          if (node !== null) {
            const thisgroup = node.data
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            myDiagram.model.commit((m: any) => {
              m.set(thisgroup, 'name', '(Vacant)')
              m.set(thisgroup, 'path', '')
              m.set(thisgroup, 'title', '(No description)')
            }, 'vacate')
          }
        }
      }).add(new go.TextBlock('Vacate Position')),
      go.GraphObject.build('ContextMenuButton', {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        click: (e: any, button: any): void => {
          const node = button.part.adornedPart
          if (node !== null) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            myDiagram.model.commit((m: any) => {
              const chl = node.findTreeChildrenNodes()
              while (chl.next()) {
                const emp = chl.value
                m.setParentKeyForNodeData(emp.data, node.findTreeParentNode().data.key)
              }
              m.removeNodeData(node.data)
            }, 'reparent remove')
          }
        }
      }).add(new go.TextBlock('Remove Role')),
      go.GraphObject.build('ContextMenuButton', {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        click: (e: any, button: any): void => {
          const node = button.part.adornedPart
          if (node !== null) {
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            myDiagram.commit((d: any) => d.removeParts(node.findTreeParts()), 'remove dept')
          }
        }
      }).add(new go.TextBlock('Remove Department'))
    )

  // Template del link
  myDiagram.linkTemplate = new go.Link({
    routing: go.Routing.Orthogonal,
    layerName: 'Background',
    corner: 5
  }).add(new go.Shape({ strokeWidth: 2 }).theme('stroke', 'link'))

  // Cargar datos iniciales
  loadData()
})

// Cargar datos al diagrama
const loadData = (): void => {
  if (!myDiagram) return
  
  const modelData = convertGroupsToGoJSData(props.groups)
  myDiagram.model = go.Model.fromJson(JSON.stringify(modelData))
  
  // Asegurar que las claves sean únicas
  let lastkey = 1
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  myDiagram.model.makeUniqueKeyFunction = (model: any, data: any): number => {
    let k = data.key || lastkey
    while (model.findNodeDataForKey(k)) k++
    data.key = lastkey = k
    return k
  }
}

// Actualizar datos del grupo seleccionado en el diagrama (solo visual)
const updateGroupData = (): Promise<void> => Promise.resolve().then(() => {
  if (!selectedGroup.value || !myDiagram) return
  
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  myDiagram.model.commit((m: any) => {
    const nodeData = m.findNodeDataForKey(selectedGroup.value!.id)
    if (nodeData) {
      m.set(nodeData, 'name', selectedGroup.value!.name)
      m.set(nodeData, 'path', selectedGroup.value!.path)
      m.set(nodeData, 'dept', selectedGroup.value!.visibility)
      m.set(nodeData, 'title', selectedGroup.value!.description || '(No description)')
    }
  }, 'update group')
})

// Funciones de control del diagrama
const zoomToFit = (): void => {
  if (myDiagram) {
    myDiagram.commandHandler.zoomToFit()
  }
}

const centerRoot = (): void => {
  if (myDiagram) {
    myDiagram.scale = 1
    const rootNode = myDiagram.findNodeForKey(1)
    if (rootNode) {
      myDiagram.commandHandler.scrollToPart(rootNode)
    }
  }
}

const changeTheme = (): void => {
  if (myDiagram) {
    let themeToApply = currentTheme.value
    if (themeToApply === 'system') {
      themeToApply = detectSystemTheme()
    }
    myDiagram.themeManager.currentTheme = themeToApply
  }
}

// Observar cambios en los grupos
watch(() => props.groups, () => {
  loadData()
}, { deep: true })

// Observar cambios en el grupo seleccionado para actualizar el diagrama
watch(selectedGroup, () => {
  if (selectedGroup.value) {
    updateGroupData()
  }
}, { deep: true })

// Listener para cambios en el tema del sistema
let themeMediaQuery: MediaQueryList | null = null

// Funciones para manejar toasts
const showToast = (type: Toast['type'], title: string, message: string): void => {
  const toast: Toast = {
    id: ++toastIdCounter,
    type,
    title,
    message
  }
  toasts.value.push(toast)
  
  // Auto-remover toast después de 5 segundos
  setTimeout(() => {
    removeToast(toast.id)
  }, 5000)
}

const removeToast = (id: number): void => {
  const index = toasts.value.findIndex(t => t.id === id)
  if (index > -1) {
    toasts.value.splice(index, 1)
  }
}

const getToastIcon = (type: Toast['type']): string => {
  if (type === 'bg-success') return 'bi bi-check-circle'
  if (type === 'bg-danger') return 'bi bi-exclamation-triangle'
  if (type === 'bg-warning') return 'bi bi-exclamation-circle'
  if (type === 'bg-info') return 'bi bi-info-circle'
  return 'bi bi-info-circle'
}

// Funciones para manejar grupos
const getParentGroupName = (parentId: number | null): string => {
  if (!parentId) return ''
  const parent = props.groups.find(g => g.id === parentId)
  return parent ? parent.name : 'Unknown Group'
}

const getParentGroupVisibility = (parentId: number | null): string => {
  if (!parentId) return 'public' // Grupos raíz pueden ser públicos
  const parent = props.groups.find(g => g.id === parentId)
  return parent ? parent.visibility : 'private'
}

const canBePublic = (parentId: number | null): boolean => {
  const parentVisibility = getParentGroupVisibility(parentId)
  return parentVisibility === 'public'
}

const closeAddGroupModal = (): void => {
  if (addGroupModal) {
    addGroupModal.hide()
  } else {
    // Fallback si Bootstrap no está disponible
    const modalElement = document.getElementById('addGroupModal')
    if (modalElement) {
      modalElement.classList.remove('show', 'd-block')
      modalElement.style.display = 'none'
      modalElement.setAttribute('aria-hidden', 'true')
    }
  }
  newGroup.value = {
    name: '',
    description: '',
    visibility: 'private',
    parentGroupId: null
  }
}

const closeDeleteGroupModal = (): void => {
  if (deleteGroupModal) {
    deleteGroupModal.hide()
  } else {
    // Fallback si Bootstrap no está disponible
    const modalElement = document.getElementById('deleteGroupModal')
    if (modalElement) {
      modalElement.classList.remove('show', 'd-block')
      modalElement.style.display = 'none'
      modalElement.setAttribute('aria-hidden', 'true')
    }
  }
  groupToDelete.value = null
}

const saveGroupChanges = async (): Promise<void> => {
  if (!selectedGroup.value) return
  
  isSaving.value = true
  try {
    const updateData = {
      name: selectedGroup.value.name,
      description: selectedGroup.value.description || '',
      visibility: selectedGroup.value.visibility
    }
    
    emit('group-updated', { ...selectedGroup.value, ...updateData })
    showToast('bg-success', 'Success', 'Group updated successfully!')
  } catch (error) {
    console.error('Error updating group:', error)
    showToast('bg-danger', 'Error', 'Failed to update group. Please try again.')
  } finally {
    isSaving.value = false
  }
}

const createNewGroup = async (): Promise<void> => {
  if (!newGroup.value.name.trim()) {
    showToast('bg-warning', 'Warning', 'Group name is required.')
    return
  }
  
  // Validar visibilidad
  if (newGroup.value.visibility === 'public' && !canBePublic(newGroup.value.parentGroupId)) {
    showToast('bg-danger', 'Error', 'Cannot create public group: parent group is not public.')
    return
  }
  
  isCreatingGroup.value = true
  try {
    const groupData = {
      name: newGroup.value.name,
      description: newGroup.value.description,
      visibility: newGroup.value.visibility,
      parentGroupId: newGroup.value.parentGroupId,
      workspaceId: 1 // Temporal, debería venir del contexto
    }
    
    emit('group-created', groupData as GitLabGroup)
    showToast('bg-success', 'Success', 'Group created successfully!')
    closeAddGroupModal()
  } catch (error) {
    console.error('Error creating group:', error)
    showToast('bg-danger', 'Error', 'Failed to create group. Please try again.')
  } finally {
    isCreatingGroup.value = false
  }
}

const confirmDeleteGroup = async (): Promise<void> => {
  if (!groupToDelete.value) return
  
  isDeletingGroup.value = true
  try {
    emit('delete-group', groupToDelete.value)
    showToast('bg-success', 'Success', 'Group deleted successfully!')
    closeDeleteGroupModal()
  } catch (error) {
    console.error('Error deleting group:', error)
    showToast('bg-danger', 'Error', 'Failed to delete group. Please try again.')
  } finally {
    isDeletingGroup.value = false
  }
}

onMounted((): Promise<void> => Promise.resolve().then(() => {
  // Importar GoJS dinámicamente
  import('gojs').then((goModule) => {
    // Asignar go al objeto window para que esté disponible globalmente
    ;(window as unknown as { go: typeof goModule }).go = goModule
    initDiagram()
  }).catch(() => {
    // Fallback a CDN si la importación falla
    if (typeof go === 'undefined') {
      const script = document.createElement('script')
      script.src = 'https://cdn.jsdelivr.net/npm/gojs@3.0.25/release/go.js'
      script.onload = (): void => {
        initDiagram()
      }
      document.head.appendChild(script)
    } else {
      initDiagram()
    }
  })

  // Configurar listener para cambios en el tema del sistema
  if (typeof window !== 'undefined') {
    themeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
    themeMediaQuery.addEventListener('change', (e) => {
      if (currentTheme.value === 'system') {
        const newTheme = e.matches ? 'dark' : 'light'
        currentTheme.value = newTheme
        changeTheme()
      }
    })
  }

  // Inicializar modales de Bootstrap
  const addModalElement = document.getElementById('addGroupModal')
  if (addModalElement) {
    // Verificar si Bootstrap está disponible
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof window !== 'undefined' && (window as any).bootstrap) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      addGroupModal = new (window as any).bootstrap.Modal(addModalElement)
    } else {
      // Fallback: crear un modal simple
      console.error('Bootstrap Modal not available, using fallback')
    }
  }

  const deleteModalElement = document.getElementById('deleteGroupModal')
  if (deleteModalElement) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    if (typeof window !== 'undefined' && (window as any).bootstrap) {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      deleteGroupModal = new (window as any).bootstrap.Modal(deleteModalElement)
    } else {
      console.error('Bootstrap Modal not available, using fallback')
    }
  }
}))

onUnmounted((): Promise<void> => Promise.resolve().then(() => {
  if (myDiagram) {
    myDiagram.div = null
  }
  
  // Limpiar listener del tema
  if (themeMediaQuery) {
    themeMediaQuery.removeEventListener('change', () => {})
  }
}))
</script>

<style lang="scss" scoped>
.gitlab-group-diagram {
  width: 100%;
  height: 100%;
  font-family: 'Inter', sans-serif;
  display: flex;
  flex-direction: column;
  
  @media (width <= 991.98px) {
    width: 98vw;
    max-width: 100vw;
  }

  @media (width <= 575.98px) {
    width: 100vw;
    max-width: 100vw;
  }
}

.diagram-controls {
  padding: 0.75rem;
  background: var(--bg-card);
  border-radius: 0.5rem;
  border: 1px solid var(--border-color);
  margin-bottom: 1rem;
  
  .btn {
    font-size: 0.875rem;
    padding: 0.375rem 0.75rem;
  }
  
  .form-select {
    font-size: 0.875rem;
    padding: 0.375rem 0.75rem;
  }
  
  @media (width <= 991.98px) {
    padding: 0.5rem;
    
    .d-flex {
      flex-direction: column;
      gap: 0.5rem;
    }
  }

  @media (width <= 575.98px) {
    padding: 0.25rem;
    
    .btn {
      font-size: 0.75rem;
      padding: 0.25rem 0.5rem;
    }
    
    .form-select {
      font-size: 0.75rem;
      padding: 0.25rem 0.5rem;
    }
  }
}

.diagram-container {
  border: solid 1px var(--border-color);
  min-height: 600px;
  height: 70vh; // Usar altura relativa al viewport
  max-height: 800px; // Altura máxima
  background: var(--bg-card);
  border-radius: 0.5rem;
  overflow: auto; // Cambiar de hidden a auto para permitir scroll
  flex: 1; // Hacer que ocupe el espacio disponible
  
  &:deep(.gojs) {
    font-family: 'Inter', sans-serif;
  }
  
  &:deep(.gojs-dark) {
    background-color: #111827;
    color: #fff;
  }
  
  &:deep(.gojs-light) {
    background-color: #fff;
    color: #111827;
  }
  
  // Asegurar que el contenido del diagrama sea scrollable
  &:deep(.gojs-diagram) {
    min-height: 100%;
    width: 100%;
  }
  
  // Mejorar el scroll en el contenedor
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: var(--bg-card);
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: var(--border-color);
    border-radius: 4px;
  
  &:hover {
      background: var(--text-muted);
    }
  }
  
  @media (width <= 991.98px) {
    height: 60vh;
    min-height: 500px;
  }

  @media (width <= 575.98px) {
    height: 50vh;
    min-height: 400px;
    
    &::-webkit-scrollbar {
      width: 6px;
    }
  }
}

.inspector-panel {
  padding: 1rem;
  background: var(--bg-card);
  border-radius: 0.5rem;
  border: 1px solid var(--border-color);
  margin-top: 1rem;
  
  h6 {
    margin-bottom: 1rem;
    font-weight: 600;
    color: var(--text-color);
  }
  
  .form-label {
    font-size: 0.875rem;
    font-weight: 500;
    color: var(--text-color);
  }
  
  .form-control,
  .form-select {
    font-size: 0.875rem;
    border-color: var(--border-color);
    background-color: var(--bg-input);
    color: var(--text-color);
    
    &:focus {
      border-color: var(--primary-color);
      box-shadow: 0 0 0 0.2rem rgba(0, 123, 255, 0.25);
    }
  }
  
  textarea.form-control {
    resize: vertical;
    min-height: 60px;
  }
  
  @media (width <= 991.98px) {
    padding: 0.75rem;
    
    .row {
      margin: 0;
      
      .col-md-6 {
        margin-bottom: 1rem;
      }
    }
  }

  @media (width <= 575.98px) {
    padding: 0.5rem;
    
    h6 {
      font-size: 1rem;
    }
    
    .form-label {
      font-size: 0.8rem;
    }
    
    .form-control,
    .form-select {
      font-size: 0.8rem;
    }
  }
}

// Responsive adjustments
@media (max-width: 768px) {
  .diagram-controls {
    .d-flex {
      flex-direction: column;
      gap: 0.5rem;
    }
  }
  
  .inspector-panel {
    .row {
      margin: 0;
      
      .col-md-6 {
        margin-bottom: 1rem;
      }
    }
  }
  
  .diagram-container {
    height: 60vh; // Altura menor en móviles
    min-height: 400px;
  }
}

@media (max-width: 576px) {
  .diagram-container {
    height: 50vh; // Altura aún menor en pantallas muy pequeñas
    min-height: 300px;
  }
}

// Estilos para modales (basados en developers-page.style.scss)
.modal-content {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
  border: 1px solid var(--border-color);
}

.modal-header {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
  border-bottom: 1px solid var(--border-color);
}

.modal-body {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
}

.form-control {
  background: var(--bg-card) !important;
  color: var(--text-color) !important;
  border: 1px solid var(--border-color);
  border-radius: var(--border-radius);
}

.form-label {
  color: var(--text-color) !important;
}

.modal {
  z-index: 9998 !important;
}

.toast-container {
  z-index: 9999 !important;
}
</style> 
