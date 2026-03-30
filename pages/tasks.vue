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
  <div>
    <header class="mb-8">
      <h1 class="text-4xl font-extrabold tracking-tight mb-1">Task <span class="text-nuxt">Manager</span></h1>
      <p class="text-neutral-500 text-sm">{{ remaining }} task{{ remaining !== 1 ? 's' : '' }} remaining</p>
    </header>

    <!-- Create form -->
    <form class="flex gap-3 mb-8" @submit.prevent="createTask">
      <input
        v-model="newTitle"
        class="flex-1 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-200 text-sm px-4 py-2.5 outline-none focus:border-nuxt transition-colors disabled:opacity-50 placeholder-neutral-600"
        placeholder="Add a new task…"
        :disabled="creating"
      />
      <button
        type="submit"
        class="px-5 py-2.5 rounded-lg text-sm font-semibold bg-nuxt text-[#0f0f0f] hover:bg-nuxt-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        :disabled="creating || !newTitle.trim()"
      >
        {{ creating ? '…' : '+ Add' }}
      </button>
    </form>

    <!-- List -->
    <ul v-if="tasks?.length" class="flex flex-col gap-2">
      <li
        v-for="task in tasks"
        :key="task.id"
        class="group flex items-center gap-3 bg-neutral-900 border border-neutral-800 rounded-xl px-4 py-3.5 hover:border-neutral-700 transition-colors"
      >
        <!-- Checkbox -->
        <button
          class="flex-shrink-0 w-[22px] h-[22px] rounded-md border border-neutral-600 bg-transparent flex items-center justify-center transition-all"
          :class="task.done ? 'bg-nuxt border-nuxt text-[#0f0f0f]' : 'hover:border-nuxt'"
          @click="toggleDone(task)"
        >
          <svg v-if="task.done" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.5" class="w-3 h-3">
            <path d="M3 8l3.5 3.5L13 5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <!-- Title / inline edit -->
        <span
          v-if="editingId !== task.id"
          class="flex-1 text-sm cursor-text select-none"
          :class="task.done ? 'line-through text-neutral-600' : 'text-neutral-200'"
          @dblclick="startEdit(task)"
        >
          {{ task.title }}
        </span>
        <input
          v-else
          v-model="editTitle"
          class="flex-1 bg-neutral-800 border border-neutral-700 rounded-md text-neutral-200 text-sm px-2.5 py-1 outline-none focus:border-nuxt transition-colors"
          autofocus
          @keyup.enter="saveEdit(task)"
          @keyup.escape="cancelEdit"
          @blur="saveEdit(task)"
        />

        <!-- Actions -->
        <div class="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            v-if="editingId !== task.id"
            class="w-[30px] h-[30px] rounded-md border border-neutral-800 text-neutral-600 flex items-center justify-center hover:border-neutral-600 hover:text-neutral-300 transition-all"
            title="Edit"
            @click="startEdit(task)"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" class="w-3.5 h-3.5">
              <path d="M11 2l3 3-8 8H3v-3l8-8z" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
          <button
            class="w-[30px] h-[30px] rounded-md border border-neutral-800 text-neutral-600 flex items-center justify-center hover:border-red-700 hover:text-red-500 transition-all"
            title="Delete"
            @click="deleteTask(task.id)"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" class="w-3.5 h-3.5">
              <path d="M3 4h10M6 4V2h4v2M5 4l.5 9h5L11 4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </button>
        </div>
      </li>
    </ul>

    <p v-else class="text-center text-neutral-600 text-sm border border-dashed border-neutral-800 rounded-xl py-12">
      No tasks yet. Add one above!
    </p>
  </div>
</template>
