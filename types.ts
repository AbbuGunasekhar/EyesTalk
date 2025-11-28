export enum Tab {
  HOME = 'HOME',
  ENTERTAINMENT = 'ENTERTAINMENT',
  PROFILE = 'PROFILE'
}

export interface UserProfile {
  name: string;
  telegramBotToken: string;
  telegramChatId: string;
  bio: string;
  bloodGroup: string;
}

export enum CommunicationOption {
  FOOD = 'Food',
  WATER = 'Water',
  OUTING = 'Outing',
  ENTERTAINMENT = 'Entertainment',
  ASSISTANCE = 'Assistance',
  WASHROOM = 'Washroom'
}

export interface ShortVideo {
  id: string;
  title: string;
}