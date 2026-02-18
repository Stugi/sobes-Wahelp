import type { Chat } from '@/types/chat';

const BASE_URL = 'https://jsonplaceholder.typicode.com';

export const chatApi = {
  async getInitialChats(): Promise<Chat[]> {
    const response = await fetch(`${BASE_URL}/users`);
    if (!response.ok) throw new Error('Failed to fetch users');

    const users = await response.json();

    return users.slice(0, 5).map((user: any) => ({
      id: user.id,
      name: user.name,
      status: Math.random() > 0.5 ? 'online' : 'offline',
      messages: this.generateMockMessages(user.id),
    }));
  },

  /**
   * Вспомогательный метод для генерации моковых сообщений
   */
  generateMockMessages(userId: number) {
    return Array.from({ length: 25 }, (_, i) => ({
      id: Date.now() + i,
      text: `Сообщение ${i + 1} от пользователя или меня`,
      senderId: Math.random() > 0.5 ? 'me' : userId,
      timestamp: new Date(Date.now() - (20 - i) * 60000) // Разное время
    }));
  }
};
