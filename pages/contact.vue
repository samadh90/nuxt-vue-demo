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

const unread = computed(() => contacts.value?.filter(c => !c.read).length ?? 0)
</script>

<template>
  <div>
    <header class="mb-10">
      <h1 class="text-4xl font-extrabold tracking-tight mb-2">Contact</h1>
      <p class="text-neutral-500 text-sm">{{ unread }} unread message{{ unread !== 1 ? 's' : '' }}</p>
    </header>

    <!-- Form -->
    <section class="bg-neutral-900 border border-neutral-800 rounded-xl p-8 mb-12">
      <h2 class="text-white font-bold mb-6">New message</h2>
      <form class="flex flex-col gap-4" @submit.prevent="submitContact">
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div class="flex flex-col gap-1.5">
            <label class="text-xs text-neutral-500 font-medium">Name</label>
            <input
              v-model="form.name"
              class="bg-neutral-800 border border-neutral-700 rounded-lg text-neutral-200 text-sm px-4 py-2.5 outline-none focus:border-nuxt transition-colors placeholder-neutral-600"
              placeholder="Alice Martin"
              :disabled="submitting"
            />
          </div>
          <div class="flex flex-col gap-1.5">
            <label class="text-xs text-neutral-500 font-medium">Email</label>
            <input
              v-model="form.email"
              type="email"
              class="bg-neutral-800 border border-neutral-700 rounded-lg text-neutral-200 text-sm px-4 py-2.5 outline-none focus:border-nuxt transition-colors placeholder-neutral-600"
              placeholder="alice@example.com"
              :disabled="submitting"
            />
          </div>
        </div>
        <div class="flex flex-col gap-1.5">
          <label class="text-xs text-neutral-500 font-medium">Message</label>
          <textarea
            v-model="form.message"
            rows="4"
            class="bg-neutral-800 border border-neutral-700 rounded-lg text-neutral-200 text-sm px-4 py-2.5 outline-none focus:border-nuxt transition-colors placeholder-neutral-600 resize-none"
            placeholder="Write your message…"
            :disabled="submitting"
          />
        </div>
        <div class="flex items-center gap-4">
          <button
            type="submit"
            class="px-6 py-2.5 rounded-lg text-sm font-semibold bg-nuxt text-[#0f0f0f] hover:bg-nuxt-light transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
            :disabled="submitting || !form.name.trim() || !form.email.trim() || !form.message.trim()"
          >
            {{ submitting ? 'Sending…' : 'Send' }}
          </button>
          <span v-if="submitted" class="text-nuxt text-sm">Message sent!</span>
        </div>
      </form>
    </section>

    <!-- List -->
    <section>
      <h2 class="text-white font-bold mb-4">All messages</h2>
      <ul v-if="contacts?.length" class="flex flex-col gap-3">
        <li
          v-for="contact in contacts"
          :key="contact.id"
          class="bg-neutral-900 border rounded-xl px-6 py-4 transition-colors"
          :class="contact.read ? 'border-neutral-800' : 'border-nuxt/40'"
        >
          <div class="flex items-start justify-between gap-4">
            <div class="flex-1 min-w-0">
              <div class="flex items-center gap-2 mb-1">
                <span v-if="!contact.read" class="w-2 h-2 rounded-full bg-nuxt flex-shrink-0" />
                <span class="text-white font-semibold text-sm">{{ contact.name }}</span>
                <span class="text-neutral-600 text-xs">{{ contact.email }}</span>
              </div>
              <p class="text-neutral-400 text-sm leading-relaxed">{{ contact.message }}</p>
              <p class="text-neutral-700 text-xs mt-2">{{ formatDate(contact.createdAt) }}</p>
            </div>
            <button
              class="flex-shrink-0 text-xs px-3 py-1.5 rounded-md border transition-colors"
              :class="contact.read
                ? 'border-neutral-700 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300'
                : 'border-nuxt/50 text-nuxt hover:bg-nuxt/10'"
              @click="toggleRead(contact)"
            >
              {{ contact.read ? 'Mark unread' : 'Mark read' }}
            </button>
          </div>
        </li>
      </ul>
      <p v-else class="text-center text-neutral-600 text-sm border border-dashed border-neutral-800 rounded-xl py-12">
        No messages yet.
      </p>
    </section>
  </div>
</template>
