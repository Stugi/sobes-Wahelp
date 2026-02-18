<!-- src/views/HomeView.vue -->
<template>
  <div class="messenger-layout">
    <ChatList v-if="!isMobile || !store.activeChatId" />

    <ChatArea v-if="!isMobile || store.activeChatId" />
  </div>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useChatStore } from '@/stores/chatStore'
import { useIsMobile } from '@/composables/useMediaQuery'
import ChatList from '@/components/ChatList.vue'
import ChatArea from '@/components/ChatArea.vue'

const store = useChatStore()
const isMobile = useIsMobile()

onMounted(() => {
  store.init()
})
</script>

<style lang="scss" scoped>
.messenger-layout {
  display: flex;
  width: 100%;
  height: 100dvh;
  overflow: hidden;

  & > :deep(.sidebar) {
    flex-shrink: 0; // Сайдбар не должен сжиматься в 0
  }

  & > :deep(.chat-area) {
    flex: 1; // Чат должен занимать всё оставшееся место
    min-width: 0; // Чтобы flex-контейнер не распирало контентом
  }
}
</style>
