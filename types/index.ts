export type UserProfile = {
  id: string;
  name: string;
  age: number;
  bio: string;
  photos: string[];
  interests: string[];
  foodPreferences: string[];
  lookingFor: string[];
  distanceKm?: number;
};

export type Match = {
  id: string;
  user: UserProfile;
  lastMessage?: string;
  lastMessageAt?: string;
  unreadCount?: number;
};

export type Message = {
  id: string;
  matchId: string;
  senderId: string;
  text: string;
  createdAt: string;
};

export type DateSpot = {
  id: string;
  name: string;
  category: "coffee" | "dinner" | "drinks" | "activity";
  address: string;
  distanceKm: number;
  rating: number;
  imageUrl: string;
  vibe: string;
};
