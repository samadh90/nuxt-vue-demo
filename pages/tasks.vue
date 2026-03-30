<script setup lang="ts">
definePageMeta({ title: 'Tasks' })

interface Task {
  id: number
  title: string
  done: boolean
  createdAt: string
  updatedAt: string
}

const api = useApi()
const { data: tasks, refresh } = await api.get<Task[]>('/api/tasks')

// --- Create ---
const newTitle = ref('')
const creating = ref(false)

async function createTask() {
  const title = newTitle.value.trim()
  if (!title) return
  creating.value = true
  await api.post('/api/tasks', { title })
  newTitle.value = ''
  await refresh()
  creating.value = false
}

// --- Toggle done ---
async function toggleDone(task: Task) {
  await api.patch(`/api/tasks/${task.id}`, { done: !task.done })
  await refresh()
}

// --- Inline edit ---
const editingId = ref<number | null>(null)
const editTitle = ref('')

function startEdit(task: Task) {
  editingId.value = task.id
  editTitle.value = task.title
}

async function saveEdit(task: Task) {
  if (!editTitle.value.trim()) return cancelEdit()
  await api.patch(`/api/tasks/${task.id}`, { title: editTitle.value.trim() })
  cancelEdit()
  await refresh()
}

function cancelEdit() {
  editingId.value = null
  editTitle.value = ''
}

// --- Delete ---
async function deleteTask(id: number) {
  await api.del(`/api/tasks/${id}`)
  await refresh()
}

const remaining = computed(() => tasks.value?.filter(t => !t.done).length ?? 0)
</script>

<template>
  <div class="page-tasks">
    <header class="page-header">
      <h1>Task <span class="accent">Manager</span></h1>
      <p>{{ remaining }} task{{ remaining !== 1 ? 's' : '' }} remaining</p>
    </header>

    <!-- Create form -->
    <form class="create-form" @submit.prevent="createTask">
      <input
        v-model="newTitle"
        class="input"
        placeholder="Add a new task…"
        :disabled="creating"
      />
      <button type="submit" class="btn btn-primary" :disabled="creating || !newTitle.trim()">
        {{ creating ? '…' : '+ Add' }}
      </button>
    </form>

    <!-- List -->
    <ul v-if="tasks?.length" class="task-list">
      <li v-for="task in tasks" :key="task.id" class="task-item" :class="{ done: task.done }">
        <!-- Checkbox -->
        <button class="checkbox" :class="{ checked: task.done }" @click="toggleDone(task)">
          <svg v-if="task.done" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5">
            <path d="M3 8l3.5 3.5L13 5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <!-- Title / inline edit -->
        <span v-if="editingId !== task.id" class="task-title" @dblclick="startEdit(task)">
          {{ task.title }}
        </span>
        <input
          v-else
          v-model="editTitle"
          class="input input-inline"
          autofocus
          @keyup.enter="saveEdit(task)"
          @keyup.escape="cancelEdit"
          @blur="saveEdit(task)"
        />

        <!-- Actions -->
        <div class="task-actions">
          <button v-if="editingId !== task.id" class="icon-btn" title="Edit" @click="startEdit(task)">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M11 2l3 3-8 8H3v-3l8-8z" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button class="icon-btn danger" title="Delete" @click="deleteTask(task.id)">
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8">
              <path d="M3 4h10M6 4V2h4v2M5 4l.5 9h5L11 4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </li>
    </ul>

    <p v-else class="empty">No tasks yet. Add one above!</p>
  </div>
</template>

<style scoped>
.page-header {
  margin-bottom: 2rem;
}

h1 {
  font-size: 2.5rem;
  font-weight: 800;
  letter-spacing: -0.5px;
  margin-bottom: 0.3rem;
}

.accent { color: #00dc82; }

.page-header p { color: #666; font-size: 0.9rem; }

.create-form {
  display: flex;
  gap: 0.75rem;
  margin-bottom: 2rem;
}

.input {
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 8px;
  color: #e5e5e5;
  font-size: 0.95rem;
  padding: 0.65rem 1rem;
  outline: none;
  transition: border-color 0.2s;
  flex: 1;
}

.input:focus { border-color: #00dc82; }
.input:disabled { opacity: 0.5; }

.input-inline {
  flex: 1;
  padding: 0.35rem 0.6rem;
  font-size: 0.95rem;
}

.btn {
  padding: 0.65rem 1.2rem;
  border-radius: 8px;
  font-size: 0.9rem;
  font-weight: 600;
  border: none;
  cursor: pointer;
  transition: all 0.2s;
  white-space: nowrap;
}

.btn-primary {
  background: #00dc82;
  color: #0f0f0f;
}

.btn-primary:hover:not(:disabled) { background: #00f090; }
.btn-primary:disabled { opacity: 0.4; cursor: not-allowed; }

.task-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 0.9rem;
  background: #1a1a1a;
  border: 1px solid #2a2a2a;
  border-radius: 10px;
  padding: 0.85rem 1rem;
  transition: border-color 0.2s;
}

.task-item:hover { border-color: #333; }
.task-item.done .task-title {
  text-decoration: line-through;
  color: #555;
}

.checkbox {
  width: 22px;
  height: 22px;
  border-radius: 6px;
  border: 1.5px solid #444;
  background: transparent;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  transition: all 0.15s;
  padding: 0;
}

.checkbox.checked {
  background: #00dc82;
  border-color: #00dc82;
  color: #0f0f0f;
}

.checkbox svg {
  width: 13px;
  height: 13px;
}

.task-title {
  flex: 1;
  font-size: 0.95rem;
  cursor: text;
  user-select: none;
}

.task-actions {
  display: flex;
  gap: 0.4rem;
  opacity: 0;
  transition: opacity 0.15s;
}

.task-item:hover .task-actions { opacity: 1; }

.icon-btn {
  width: 30px;
  height: 30px;
  border-radius: 6px;
  border: 1px solid #2a2a2a;
  background: transparent;
  color: #666;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0;
  transition: all 0.15s;
}

.icon-btn:hover { border-color: #444; color: #ccc; }
.icon-btn.danger:hover { border-color: #e53e3e; color: #e53e3e; }

.icon-btn svg { width: 14px; height: 14px; }

.empty {
  text-align: center;
  color: #555;
  padding: 3rem;
  border: 1px dashed #2a2a2a;
  border-radius: 12px;
  font-size: 0.9rem;
}
</style>
