<script setup lang="ts">
import { useChatStore } from '@/stores/chatStore'
import { useRouter } from 'vue-router'
import { useIsMobile } from '@/composables/useMediaQuery'

const store = useChatStore()
const router = useRouter()
const isMobile = useIsMobile()

const selectChat = (id: number) => {
  store.activeChatId = id
  if (isMobile.value) router.push(`/chat/${id}`)
}
</script>

<template>
  <aside class="sidebar">
    <div class="sidebar-header">
      <h2 class="sidebar-title">Чаты</h2>
    </div>

    <div class="chats-container">
      <!-- Скелетон загрузки -->
      <template v-if="store.isLoading">
        <div v-for="i in 5" :key="i" class="chat-item-skeleton">
          <div class="avatar-skeleton skeleton"></div>
          <div class="info-skeleton">
            <div class="name-skeleton skeleton"></div>
            <div class="msg-skeleton skeleton"></div>
          </div>
        </div>
      </template>

      <!-- Реальный список -->
      <template v-else>
        <div
          v-for="chat in store.chats"
          :key="chat.id"
          class="chat-item"
          :class="{ active: store.activeChatId === chat.id }"
          @click="selectChat(chat.id)"
        >
          <div class="avatar">
            {{ chat.name[0] }}
            <span :class="['status-dot', chat.status]"></span>
          </div>
          <div class="chat-info">
            <div class="header">
              <span class="name">{{ chat.name }}</span>
            </div>
            <p class="last-msg">{{ chat.messages[chat.messages.length - 1]?.text }}</p>
          </div>
        </div>
      </template>
    </div>
  </aside>
</template>

<style lang="scss" scoped>
.sidebar {
  display: flex;
  flex-direction: column;
  height: 100%;
  width: $sidebar-width;
  border-right: 0.0625rem solid $color-border;

  @media (max-width: $breakpoint-mobile) {
    width: 100%;
  }

  .sidebar-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: $color-text-main;
    margin: 1rem;
  }

  .chats-container {
    flex: 1;
    overflow-y: auto;
  }

  .chat-item,
  .chat-item-skeleton {
    display: flex;
    align-items: center;
    padding: 1rem;
    gap: 0.75rem;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
      background: rgba(0, 0, 0, 0.05);
    }
    &.active {
      background: color-mix(in srgb, $color-primary 15%, white);
    }
  }

  .avatar,
  .avatar-skeleton {
    width: $avatar-size;
    height: $avatar-size;
    border-radius: 50%;
    flex-shrink: 0;
  }

  .avatar {
    background: $color-primary;
    color: $color-text-white;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: 600;
    font-size: 1.125rem;
    position: relative;
  }

  .status-dot {
    position: absolute;
    bottom: 0.125rem;
    right: 0.125rem;
    width: 0.625rem;
    height: 0.625rem;
    border-radius: 50%;
    border: 0.125rem solid $color-bg-main;

    &.online {
      background: $color-status-online;
    }
    &.offline {
      background: $color-status-offline;
    }
  }

  .chat-info {
    flex: 1;
    overflow: hidden;

    .name {
      display: block;
      font-weight: 600;
      font-size: 0.9375rem;
      color: $color-text-main;
      margin-bottom: 0.25rem;
    }

    .last-msg {
      font-size: 0.8125rem;
      color: $color-text-muted;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
  }
}
</style>
