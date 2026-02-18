<template>
  <div class="chat-view">
    <ChatArea />
  </div>
</template>

<script lang="ts" setup>
import { watch } from 'vue'
import { useRoute } from 'vue-router'
import { useChatStore } from '@/stores/chatStore'
import ChatArea from '@/components/ChatArea.vue'

const route = useRoute()
const store = useChatStore()

// Синхронизируем activeChatId с роутом
watch(
  () => route.params.id,
  async (id) => {
    if (store.chats.length === 0) {
      await store.init()
    }
    if (id) {
      store.activeChatId = Number(id)
    }
  },
  { immediate: true }
)
</script>

<style lang="scss" scoped>
.chat-view {
  display: flex;
  height: 100dvh;
  overflow: hidden;
}
</style>
