<script setup lang="ts">
import type { GuidePage } from '~/types/guide'

const props = defineProps<{ page: GuidePage; containerClass: string; popup: string }>()
const emit = defineEmits<{ close: [] }>()
const content = ref<HTMLElement>()
const ready = ref(false)
onMounted(() => (ready.value = true))
let returnFocus: HTMLElement | null = null
let previousOverflow = ''

watch(
  () => props.popup,
  async (value, previous) => {
    if (value) {
      if (!previous) {
        previousOverflow = document.body.style.overflow
        returnFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
      }
      document.body.style.overflow = 'hidden'
      await nextTick()
      content.value
        ?.querySelector<HTMLElement>('[role="dialog"] a, [role="dialog"] button')
        ?.focus()
    } else {
      document.body.style.overflow = previousOverflow
      returnFocus?.focus()
    }
  },
)

onBeforeUnmount(() => {
  if (props.popup) document.body.style.overflow = previousOverflow
})

function trapFocus(event: KeyboardEvent) {
  if (!props.popup) return
  const dialog = content.value?.querySelector<HTMLElement>('[role="dialog"]')
  const elements = Array.from(
    dialog?.querySelectorAll<HTMLElement>('a[href], button, input, select, [tabindex="0"]') ?? [],
  ).filter((element) => element.getClientRects().length > 0)
  const first = elements[0]
  const last = elements.at(-1)
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault()
    last?.focus()
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault()
    first?.focus()
  }
}
</script>

<template>
  <main
    id="main-content"
    class="original-page"
    :aria-busy="!ready"
    :class="`original-page--${page.slug}`"
    @keydown.esc="emit('close')"
    @keydown.tab="trapFocus"
  >
    <AppBreadcrumbs
      :section="page.section"
      :group="page.group"
      :slug="page.slug"
      :current="page.title"
    />
    <div class="original-guide">
      <div
        id="container"
        ref="content"
        :class="containerClass"
      >
        <slot />
      </div>
    </div>
  </main>
</template>
