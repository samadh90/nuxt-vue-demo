<script setup lang="ts">
definePageMeta({ title: 'Contact' })

interface Contact {
  id: number
  name: string
  email: string
  message: string
  read: boolean
  createdAt: string
}

const api = useApi()
const { data: contacts, refresh } = await api.get<Contact[]>('/api/contacts')

// --- Create ---
const form = reactive({ name: '', email: '', message: '' })
const submitting = ref(false)
const submitted = ref(false)

async function submitContact() {
  if (!form.name.trim() || !form.email.trim() || !form.message.trim()) return
  submitting.value = true
  await api.post('/api/contacts', { ...form })
  form.name = ''
  form.email = ''
  form.message = ''
  submitted.value = true
  await refresh()
  submitting.value = false
  setTimeout(() => (submitted.value = false), 3000)
}

// --- Toggle read ---
async function toggleRead(contact: Contact) {
  await api.patch(`/api/contacts/${contact.id}`, { read: !contact.read })
  await refresh()
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('fr-CA', { dateStyle: 'medium', timeStyle: 'short' })
}

const unread = computed(() => contacts.value?.filter((c) => !c.read).length ?? 0)
</script>

<template>
  <div>
    <header class="mb-10">
      <h1 class="mb-2 text-4xl font-extrabold tracking-tight">Contact</h1>
      <p class="text-sm text-neutral-500">{{ unread }} unread message{{ unread !== 1 ? 's' : '' }}</p>
    </header>

    <!-- Form -->
    <section class="mb-12 rounded-xl border border-neutral-800 bg-neutral-900 p-8">
      <h2 class="mb-6 font-bold text-white">New message</h2>
      <form class="flex flex-col gap-4" @submit.prevent="submitContact">
        <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-neutral-500">Name</label>
            <input
              v-model="form.name"
              class="rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 outline-none transition-colors focus:border-nuxt"
              placeholder="Alice Martin"
              :disabled="submitting"
            />
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-xs font-medium text-neutral-500">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 outline-none transition-colors focus:border-nuxt"
              placeholder="alice@example.com"
              :disabled="submitting"
            />
          </div>
        </div>
        <div class="flex flex-col gap-1.5">
          <label class="text-xs font-medium text-neutral-500">Message</label>
          <textarea
            v-model="form.message"
            rows="4"
            class="resize-none rounded-lg border border-neutral-700 bg-neutral-800 px-4 py-2.5 text-sm text-neutral-200 placeholder-neutral-600 outline-none transition-colors focus:border-nuxt"
            placeholder="Write your message…"
            :disabled="submitting"
          />
        </div>
        <div class="flex items-center gap-4">
          <button
            type="submit"
            class="rounded-lg bg-nuxt px-6 py-2.5 text-sm font-semibold text-[#0f0f0f] transition-colors hover:bg-nuxt-light disabled:cursor-not-allowed disabled:opacity-40"
            :disabled="submitting || !form.name.trim() || !form.email.trim() || !form.message.trim()"
          >
            {{ submitting ? 'Sending…' : 'Send' }}
          </button>
          <span v-if="submitted" class="text-sm text-nuxt">Message sent!</span>
        </div>
      </form>
    </section>

    <!-- List -->
    <section>
      <h2 class="mb-4 font-bold text-white">All messages</h2>
      <ul v-if="contacts?.length" class="flex flex-col gap-3">
        <li
          v-for="contact in contacts"
          :key="contact.id"
          class="rounded-xl border bg-neutral-900 px-6 py-4 transition-colors"
          :class="contact.read ? 'border-neutral-800' : 'border-nuxt/40'"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="min-w-0 flex-1">
              <div class="mb-1 flex items-center gap-2">
                <span v-if="!contact.read" class="h-2 w-2 flex-shrink-0 rounded-full bg-nuxt" />
                <span class="text-sm font-semibold text-white">{{ contact.name }}</span>
                <span class="text-xs text-neutral-600">{{ contact.email }}</span>
              </div>
              <p class="text-sm leading-relaxed text-neutral-400">{{ contact.message }}</p>
              <p class="mt-2 text-xs text-neutral-700">{{ formatDate(contact.createdAt) }}</p>
            </div>
            <button
              class="flex-shrink-0 rounded-md border px-3 py-1.5 text-xs transition-colors"
              :class="
                contact.read
                  ? 'border-neutral-700 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300'
                  : 'border-nuxt/50 text-nuxt hover:bg-nuxt/10'
              "
              @click="toggleRead(contact)"
            >
              {{ contact.read ? 'Mark unread' : 'Mark read' }}
            </button>
          </div>
        </li>
      </ul>
      <p v-else class="rounded-xl border border-dashed border-neutral-800 py-12 text-center text-sm text-neutral-600">
        No messages yet.
      </p>
    </section>
  </div>
</template>
