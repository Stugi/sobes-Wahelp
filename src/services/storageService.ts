const STORAGE_KEY = 'sobes_chats';

export const storageService = {
  getChats<T>(): T[] {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error parsing localStorage', e);
      return [];
    }
  },

  setChats<T>(chats: T[]): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
  }
};
