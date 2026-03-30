<script setup lang="ts">
definePageMeta({ title: 'Contact' })

const api = useApi()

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
  submitting.value = false
  setTimeout(() => (submitted.value = false), 3000)
}
</script>

<template>
  <div>
    <header class="mb-10">
      <h1 class="mb-2 text-4xl font-extrabold tracking-tight">Contact</h1>
    </header>

    <section class="rounded-xl border border-neutral-800 bg-neutral-900 p-8">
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
  </div>
</template>
