import { DateSpot, Match, Message, UserProfile } from "@/types";

export const profiles: UserProfile[] = [
  {
    id: "1",
    name: "Maya",
    age: 27,
    bio: "Coffee walks, ramen nights, and tiny hidden restaurants.",
    photos: ["https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=900"],
    interests: ["Live music", "Museums", "Food markets"],
    foodPreferences: ["Ramen", "Coffee", "Tapas"],
    lookingFor: ["Dinner dates", "Weekend plans"],
    distanceKm: 3
  },
  {
    id: "2",
    name: "Ari",
    age: 29,
    bio: "Always saving restaurants I swear I’ll visit this week.",
    photos: ["https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=900"],
    interests: ["Bouldering", "Jazz", "Street food"],
    foodPreferences: ["Thai", "Pizza", "Sushi"],
    lookingFor: ["Good conversation", "New places"],
    distanceKm: 5
  },
  {
    id: "3",
    name: "Lena",
    age: 26,
    bio: "Dessert-first personality. Let’s find somewhere cozy.",
    photos: ["https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=900"],
    interests: ["Photography", "Books", "Bakeries"],
    foodPreferences: ["Dessert", "Brunch", "Italian"],
    lookingFor: ["Cafe dates", "Slow Sundays"],
    distanceKm: 2
  }
];

export const matches: Match[] = [
  {
    id: "m1",
    user: profiles[0],
    lastMessage: "That ramen place looks perfect.",
    lastMessageAt: "8:42 PM",
    unreadCount: 2
  },
  {
    id: "m2",
    user: profiles[1],
    lastMessage: "Coffee or tacos?",
    lastMessageAt: "Yesterday",
    unreadCount: 0
  }
];

export const messages: Message[] = [
  {
    id: "msg1",
    matchId: "m1",
    senderId: "1",
    text: "Hey! Your food picks are elite.",
    createdAt: "8:37 PM"
  },
  {
    id: "msg2",
    matchId: "m1",
    senderId: "me",
    text: "Haha thank you. Ramen is serious business.",
    createdAt: "8:39 PM"
  },
  {
    id: "msg3",
    matchId: "m1",
    senderId: "1",
    text: "That ramen place looks perfect.",
    createdAt: "8:42 PM"
  }
];

export const dateSpots: DateSpot[] = [
  {
    id: "d1",
    name: "Lantern Noodle Bar",
    category: "dinner",
    address: "14 Market Lane",
    distanceKm: 1.2,
    rating: 4.8,
    imageUrl: "https://images.unsplash.com/photo-1552611052-33e04de081de?w=900",
    vibe: "Cozy ramen spot"
  },
  {
    id: "d2",
    name: "Bloom Coffee House",
    category: "coffee",
    address: "88 Garden Street",
    distanceKm: 0.8,
    rating: 4.7,
    imageUrl: "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=900",
    vibe: "Low-pressure first date"
  },
  {
    id: "d3",
    name: "The Rooftop Table",
    category: "drinks",
    address: "7 Skyline Ave",
    distanceKm: 2.5,
    rating: 4.6,
    imageUrl: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=900",
    vibe: "Views and cocktails"
  }
];
