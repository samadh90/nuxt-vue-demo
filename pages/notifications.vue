<script setup lang="ts">
definePageMeta({ title: 'Notifications' })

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

// --- Toggle read ---
async function toggleRead(contact: Contact) {
  await api.patch(`/api/contacts/${contact.id}`, { read: !contact.read })
  await refresh()
}

// --- Reply ---
const replyingId = ref<number | null>(null)

const replyTemplates = [
  { label: 'Thank you', body: 'Hi {name},\n\nThank you for reaching out! We have received your message and will get back to you shortly.\n\nBest regards' },
  { label: 'More info', body: 'Hi {name},\n\nThank you for your message. Could you please provide more details so we can help you better?\n\nBest regards' },
  { label: 'Not available', body: 'Hi {name},\n\nThank you for contacting us. Unfortunately this is not something we can help with at the moment.\n\nBest regards' },
]

function toggleReply(id: number) {
  replyingId.value = replyingId.value === id ? null : id
}

function sendReply(contact: Contact, template: { label: string; body: string }) {
  const body = template.body.replace('{name}', contact.name)
  const subject = encodeURIComponent(`Re: message from ${contact.name}`)
  const bodyEncoded = encodeURIComponent(body)
  window.location.href = `mailto:${contact.email}?subject=${subject}&body=${bodyEncoded}`
  replyingId.value = null
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleString('fr-CA', { dateStyle: 'medium', timeStyle: 'short' })
}

const unread = computed(() => contacts.value?.filter(c => !c.read).length ?? 0)
</script>

<template>
  <div>
    <header class="mb-10">
      <h1 class="text-4xl font-extrabold tracking-tight mb-2">Notifications</h1>
      <p class="text-neutral-500 text-sm">{{ unread }} unread</p>
    </header>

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
              <span class="ml-auto text-neutral-700 text-xs">{{ formatDate(contact.createdAt) }}</span>
            </div>
            <p class="text-neutral-400 text-sm leading-relaxed">{{ contact.message }}</p>

            <!-- Reply options -->
            <div v-if="replyingId === contact.id" class="mt-3 flex flex-wrap gap-2">
              <button
                v-for="tpl in replyTemplates"
                :key="tpl.label"
                class="text-xs px-3 py-1.5 rounded-md bg-neutral-800 border border-neutral-700 text-neutral-300 hover:border-nuxt hover:text-nuxt transition-colors"
                @click="sendReply(contact, tpl)"
              >
                {{ tpl.label }}
              </button>
              <button
                class="text-xs px-3 py-1.5 rounded-md border border-neutral-800 text-neutral-600 hover:text-neutral-400 transition-colors"
                @click="replyingId = null"
              >
                Cancel
              </button>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex-shrink-0 flex flex-col gap-2 items-end">
            <button
              class="text-xs px-3 py-1.5 rounded-md border transition-colors"
              :class="contact.read
                ? 'border-neutral-700 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300'
                : 'border-nuxt/50 text-nuxt hover:bg-nuxt/10'"
              @click="toggleRead(contact)"
            >
              {{ contact.read ? 'Mark unread' : 'Mark read' }}
            </button>
            <button
              class="text-xs px-3 py-1.5 rounded-md border transition-colors"
              :class="replyingId === contact.id
                ? 'border-nuxt text-nuxt'
                : 'border-neutral-700 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300'"
              @click="toggleReply(contact.id)"
            >
              Reply
            </button>
          </div>
        </div>
      </li>
    </ul>

    <p v-else class="text-center text-neutral-600 text-sm border border-dashed border-neutral-800 rounded-xl py-12">
      No notifications.
    </p>
  </div>
</template>
