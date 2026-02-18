// src/stores/chatStore.ts
import { defineStore } from 'pinia';
import { ref, watch } from 'vue';
import { chatApi } from '@/api/chatApi';
import { storageService } from '@/services/storageService';
import type { Chat } from '@/types/chat';

export const useChatStore = defineStore('chat', () => {
  const chats = ref<Chat[]>([]);
  const activeChatId = ref<number | null>(null);
  const isLoading = ref(false);

  const init = async () => {
    const savedChats = storageService.getChats<Chat>();

    if (savedChats.length > 0) {
      chats.value = savedChats;
      return;
    }

    isLoading.value = true;
    try {
      chats.value = await chatApi.getInitialChats();
    } catch (error) {
      console.error('Failed to load chats:', error);
    } finally {
      isLoading.value = false;
    }
  };

  const sendMessage = (chatId: number, text: string) => {
    const chat = chats.value.find(c => c.id === chatId);
    if (!chat || !text.trim()) return;

    chat.messages.push({
      id: Date.now(),
      text,
      senderId: 'me',
      timestamp: new Date()
    });

    // Автоответ через 1–2 секунды
    setTimeout(() => {
      chat.messages.push({
        id: Date.now(),
        text: 'Спасибо за сообщение!)',
        senderId: chat.id,
        timestamp: new Date()
      });
    }, 1000 + Math.random() * 1000);
  };

  watch(chats, (newChats) => {
    storageService.setChats(newChats);
  }, { deep: true });

  // Смена статуса при открытии чата
  watch(activeChatId, (id) => {
    if (!id) return;
    const chat = chats.value.find(c => c.id === id);
    if (chat) {
      chat.status = Math.random() > 0.5 ? 'online' : 'offline';
    }
  });

  return { chats, activeChatId, isLoading, init, sendMessage };
});
