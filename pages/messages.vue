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
  {
    label: 'Thank you',
    body: 'Hi {name},\n\nThank you for reaching out! We have received your message and will get back to you shortly.\n\nBest regards',
  },
  {
    label: 'More info',
    body: 'Hi {name},\n\nThank you for your message. Could you please provide more details so we can help you better?\n\nBest regards',
  },
  {
    label: 'Not available',
    body: 'Hi {name},\n\nThank you for contacting us. Unfortunately this is not something we can help with at the moment.\n\nBest regards',
  },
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

const unread = computed(() => contacts.value?.filter((c) => !c.read).length ?? 0)
</script>

<template>
  <div>
    <header class="mb-10">
      <h1 class="mb-2 text-4xl font-extrabold tracking-tight">Notifications</h1>
      <p class="text-sm text-neutral-500">{{ unread }} unread</p>
    </header>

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
              <span class="ml-auto text-xs text-neutral-700">{{ formatDate(contact.createdAt) }}</span>
            </div>
            <p class="text-sm leading-relaxed text-neutral-400">{{ contact.message }}</p>

            <!-- Reply options -->
            <div v-if="replyingId === contact.id" class="mt-3 flex flex-wrap gap-2">
              <button
                v-for="tpl in replyTemplates"
                :key="tpl.label"
                class="rounded-md border border-neutral-700 bg-neutral-800 px-3 py-1.5 text-xs text-neutral-300 transition-colors hover:border-nuxt hover:text-nuxt"
                @click="sendReply(contact, tpl)"
              >
                {{ tpl.label }}
              </button>
              <button
                class="rounded-md border border-neutral-800 px-3 py-1.5 text-xs text-neutral-600 transition-colors hover:text-neutral-400"
                @click="replyingId = null"
              >
                Cancel
              </button>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex flex-shrink-0 flex-col items-end gap-2">
            <button
              class="rounded-md border px-3 py-1.5 text-xs transition-colors"
              :class="
                contact.read
                  ? 'border-neutral-700 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300'
                  : 'border-nuxt/50 text-nuxt hover:bg-nuxt/10'
              "
              @click="toggleRead(contact)"
            >
              {{ contact.read ? 'Mark unread' : 'Mark read' }}
            </button>
            <button
              class="rounded-md border px-3 py-1.5 text-xs transition-colors"
              :class="
                replyingId === contact.id
                  ? 'border-nuxt text-nuxt'
                  : 'border-neutral-700 text-neutral-500 hover:border-neutral-500 hover:text-neutral-300'
              "
              @click="toggleReply(contact.id)"
            >
              Reply
            </button>
          </div>
        </div>
      </li>
    </ul>

    <p v-else class="rounded-xl border border-dashed border-neutral-800 py-12 text-center text-sm text-neutral-600">
      No notifications.
    </p>
  </div>
</template>
