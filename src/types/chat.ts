export interface Message {
  id: number;
  text: string;
  senderId: 'me' | number;
  timestamp: Date;
}

export interface Chat {
  id: number;
  name: string;
  status: 'online' | 'offline';
  messages: Message[];
  lastMessage?: string;
}
