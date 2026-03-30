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
  task.done = !task.done // optimistic update
  await api.patch(`/api/tasks/${task.id}`, { done: task.done })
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

const remaining = computed(() => tasks.value?.filter((t) => !t.done).length ?? 0)
</script>

<template>
  <div>
    <header class="mb-8">
      <h1 class="mb-1 text-4xl font-extrabold tracking-tight">Task <span class="text-nuxt">Manager</span></h1>
      <p class="text-sm text-neutral-500">{{ remaining }} task{{ remaining !== 1 ? 's' : '' }} remaining</p>
    </header>

    <!-- Create form -->
    <form class="mb-8 flex gap-3" @submit.prevent="createTask">
      <input
        v-model="newTitle"
        class="flex-1 rounded-lg border border-neutral-800 bg-neutral-900 px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 outline-none transition-colors focus:border-nuxt disabled:opacity-50"
        placeholder="Add a new task…"
        :disabled="creating"
      />
      <button
        type="submit"
        class="rounded-lg bg-nuxt px-5 py-2.5 text-sm font-semibold text-[#0f0f0f] transition-colors hover:bg-nuxt-light disabled:cursor-not-allowed disabled:opacity-40"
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
        class="group flex items-center gap-3 rounded-xl border border-neutral-800 bg-neutral-900 px-4 py-3.5 transition-colors hover:border-neutral-700"
      >
        <!-- Checkbox -->
        <button
          class="flex h-[22px] w-[22px] flex-shrink-0 items-center justify-center rounded-md border transition-all"
          :class="
            task.done ? 'border-nuxt bg-nuxt text-[#0f0f0f]' : 'border-neutral-600 bg-transparent hover:border-nuxt'
          "
          @click="toggleDone(task)"
        >
          <svg
            v-if="task.done"
            viewBox="0 0 16 16"
            fill="none"
            stroke="currentColor"
            stroke-width="2.5"
            class="h-3 w-3"
          >
            <path d="M3 8l3.5 3.5L13 5" stroke-linecap="round" stroke-linejoin="round" />
          </svg>
        </button>

        <!-- Title / inline edit -->
        <span
          v-if="editingId !== task.id"
          class="flex-1 cursor-text select-none text-sm"
          :class="task.done ? 'text-neutral-600 line-through' : 'text-neutral-200'"
          @dblclick="startEdit(task)"
        >
          {{ task.title }}
        </span>
        <input
          v-else
          v-model="editTitle"
          class="flex-1 rounded-md border border-neutral-700 bg-neutral-800 px-2.5 py-1 text-sm text-neutral-200 outline-none transition-colors focus:border-nuxt"
          autofocus
          @keyup.enter="saveEdit(task)"
          @keyup.escape="cancelEdit"
          @blur="saveEdit(task)"
        />

        <!-- Actions -->
        <div class="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
          <button
            v-if="editingId !== task.id"
            class="flex h-[30px] w-[30px] items-center justify-center rounded-md border border-neutral-800 text-neutral-600 transition-all hover:border-neutral-600 hover:text-neutral-300"
            title="Edit"
            @click="startEdit(task)"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" class="h-3.5 w-3.5">
              <path d="M11 2l3 3-8 8H3v-3l8-8z" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
          <button
            class="flex h-[30px] w-[30px] items-center justify-center rounded-md border border-neutral-800 text-neutral-600 transition-all hover:border-red-700 hover:text-red-500"
            title="Delete"
            @click="deleteTask(task.id)"
          >
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" class="h-3.5 w-3.5">
              <path d="M3 4h10M6 4V2h4v2M5 4l.5 9h5L11 4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
          </button>
        </div>
      </li>
    </ul>

    <p v-else class="rounded-xl border border-dashed border-neutral-800 py-12 text-center text-sm text-neutral-600">
      No tasks yet. Add one above!
    </p>
  </div>
</template>
