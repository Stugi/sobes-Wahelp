<script setup lang="ts">
import { ref, computed, watch, nextTick, onMounted } from 'vue'
import { useChatStore } from '@/stores/chatStore'
import ChatMessage from '@/components/ChatMessage.vue'
import { useRouter } from 'vue-router'
import { useIsMobile } from '@/composables/useMediaQuery'
import BackButton from './ui/BackButton.vue'

const router = useRouter()
const isMobile = useIsMobile()

const store = useChatStore()
const newMessage = ref('')
const messagesContainer = ref<HTMLElement | null>(null)

const activeChat = computed(() => store.chats.find((c) => c.id === store.activeChatId))

const statusText = computed(() => {
  return activeChat.value?.status === 'online' ? 'Online' : 'Offline'
})

const scrollToBottom = () => {
  nextTick(() => {
    setTimeout(() => {
      if (messagesContainer.value) {
        messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
      }
    }, 100)
  })
}

onMounted(scrollToBottom)

const goBack = () => {
  store.activeChatId = null
  router.push('/')
}

const autoResize = (event: Event) => {
  const el = event.target as HTMLTextAreaElement
  el.style.height = 'auto'
  el.style.height = Math.min(el.scrollHeight, 128) + 'px'
}

const handleSend = () => {
  const text = newMessage.value.trim()
  if (!text || !activeChat.value) return
  store.sendMessage(activeChat.value.id, text)
  newMessage.value = ''
}

watch(() => activeChat.value?.messages.length, scrollToBottom)
watch(() => store.activeChatId, scrollToBottom, { flush: 'post' })
</script>

<template>
  <main class="chat-area">
    <template v-if="activeChat">
      <header class="chat-header">
        <BackButton v-if="isMobile" @back="goBack" />
        <div class="user-info">
          <h3>{{ activeChat.name }}</h3>
          <span :class="['status-text', statusText]">{{ statusText }}</span>
        </div>
      </header>

      <div class="messages-list" ref="messagesContainer">
        <ChatMessage v-for="msg in activeChat.messages" :key="msg.id" :message="msg" />
      </div>

      <footer class="input-area">
        <textarea
          v-model="newMessage"
          placeholder="Напишите сообщение..."
          @keydown.enter.exact.prevent="handleSend"
          @input="autoResize"
          rows="1"
        ></textarea>
        <button @click="handleSend" :disabled="!newMessage.trim()">Отправить</button>
      </footer>
    </template>

    <div v-else class="no-chat">
      <p>Выберите чат, чтобы начать общение</p>
    </div>
  </main>
</template>

<style lang="scss" scoped>
.chat-area {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  height: 100%;
  overflow: hidden;
  background: $color-bg-chat;

  .chat-header {
    display: flex;
    gap: 1rem;
    padding: 1rem 1.25rem;
    background: $color-bg-main;
    border-bottom: 0.0625rem solid $color-border;

    h3 {
      font-size: 1.125rem;
      margin: 0;
    }
    .status-text {
      font-size: 0.75rem;
      &.online {
        color: $color-status-online;
      }
      &.offline {
        color: $color-status-offline;
      }
    }
  }

  .messages-list {
    flex: 1;
    overflow-y: auto;
    padding: 1.25rem;
    display: flex;
    flex-direction: column;
    gap: 0.5rem;
  }

  .message-bubble {
    max-width: 75%;
    padding: 0.5rem 0.75rem;
    border-radius: $border-radius;
    font-size: 0.9375rem;
    line-height: 1.4;
    position: relative;

    .sent & {
      background: $color-bg-sent;
      align-self: flex-end;
      border-bottom-right-radius: 0.125rem;
    }

    .received & {
      background: $color-bg-received;
      align-self: flex-start;
      border-bottom-left-radius: 0.125rem;
      box-shadow: 0 0.0625rem 0.0625rem rgba(0, 0, 0, 0.1);
    }

    .time {
      font-size: 0.6875rem;
      color: $color-text-muted;
      margin-top: 0.25rem;
      display: block;
      text-align: right;
    }
  }

  .input-area {
    flex-shrink: 0;
    padding: 1rem;
    background: $color-bg-main;
    display: flex;
    gap: 0.75rem;
    align-items: center;

    textarea {
      flex: 1;
      min-height: 2.5rem;
      max-height: 8rem;
      height: auto;
      padding: 0.625rem 1rem;
      border: 0.0625rem solid $color-border;
      border-radius: 1.25rem;
      resize: none;
      font-family: inherit;
      &:focus {
        outline: none;
        border-color: $color-primary;
      }
    }

    button {
      background: $color-primary;
      color: $color-text-white;
      border: none;
      padding: 0.625rem 1.25rem;
      border-radius: 1.25rem;
      font-weight: 600;
      cursor: pointer;
      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }
    }
  }
}
</style>
