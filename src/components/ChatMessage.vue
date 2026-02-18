<script setup lang="ts">
import { computed } from 'vue'
import type { Message } from '@/types/chat'

const props = defineProps<{
  message: Message
}>()

// Вычисляем класс обертки
const messageClasses = computed(() => [
  'message-wrapper',
  props.message.senderId === 'me' ? 'sent' : 'received',
])

// Вычисляем отформатированное время
const formattedTime = computed(() => {
  const date = new Date(props.message.timestamp)
  return date.toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  })
})
</script>

<template>
  <div :class="messageClasses">
    <div class="message-bubble">
      <p class="text">{{ message.text }}</p>
      <span class="time">{{ formattedTime }}</span>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.message-wrapper {
  display: flex;
  width: 100%;
  margin-bottom: 0.5rem;

  &.sent {
    justify-content: flex-end;
    .message-bubble {
      background-color: $color-bg-sent;
      border-bottom-right-radius: 0.125rem;
      box-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
    }
  }

  &.received {
    justify-content: flex-start;
    .message-bubble {
      background-color: $color-bg-received;
      border-bottom-left-radius: 0.125rem;
      box-shadow: 0 1px 1px rgba(0, 0, 0, 0.1);
    }
  }
}

.message-bubble {
  max-width: 75%;
  padding: 0.5rem 0.75rem;
  border-radius: $border-radius;
  position: relative;

  .text {
    margin: 0;
    font-size: 0.9375rem;
    line-height: 1.4;
    color: $color-text-main;
    word-wrap: break-word;
  }

  .time {
    display: block;
    font-size: 0.6875rem;
    color: $color-text-muted;
    text-align: right;
    margin-top: 0.25rem;
  }
}
</style>
