<script setup lang="ts">
const title = useState<string>('archive-dialog', () => '')
const element = ref<HTMLDialogElement>()
let previousFocus: HTMLElement | null = null

watch(title, async (value) => {
  if (!import.meta.client) return
  await nextTick()
  if (value) {
    previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    element.value?.showModal()
  } else {
    element.value?.close()
    previousFocus?.focus()
  }
})
</script>

<template>
  <dialog
    ref="element"
    class="archive-modal"
    aria-labelledby="archive-title"
    @close="title = ''"
    @click="(event) => event.target === element && (title = '')"
  >
    <h2 id="archive-title">{{ title }}</h2>
    <p>이 기능은 아시아나항공 홈페이지를 재현한 데모에 연결되어 있지 않습니다.</p>
    <button
      autofocus
      @click="title = ''"
    >
      확인
    </button>
  </dialog>
</template>
