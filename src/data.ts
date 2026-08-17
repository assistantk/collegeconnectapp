export type Story = {
  id: string
  name: string
  avatar: string
  viewed?: boolean
  isYou?: boolean
}

export type Post = {
  id: string
  user: {
    name: string
    avatar: string
    verified?: boolean
    college: string
    dept: string
  }
  time: string
  content: string
  tags: string[]
  image?: string
  likes: number
  comments: number
  shares: number
  views: number
  liked: boolean
  bookmarked: boolean
}

export const stories: Story[] = [
  {
    id: 'you',
    name: 'Your Story',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop',
    isYou: true,
    viewed: true,
  },
  {
    id: 's1',
    name: 'Ananya',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    viewed: false,
  },
  {
    id: 's2',
    name: 'Rohan',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
    viewed: false,
  },
  {
    id: 's3',
    name: 'Priya',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
    viewed: true,
  },
  {
    id: 's4',
    name: 'Karan',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=100&h=100&fit=crop',
    viewed: false,
  },
  {
    id: 's5',
    name: 'Sneha',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop',
    viewed: false,
  },
  {
    id: 's6',
    name: 'Aditya',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop',
    viewed: true,
  },
]

export const posts: Post[] = [
  {
    id: 'p1',
    user: {
      name: 'Ananya Sharma',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      verified: true,
      college: 'GTBIT',
      dept: 'CSE',
    },
    time: '2h ago',
    content:
      "Just wrapped up our hackathon project — built a campus lost & found app in 24 hours! Huge shoutout to my team 🚀",
    tags: ['#hackathon', '#buildinpublic', '#gtbit'],
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=400&fit=crop',
    likes: 482,
    comments: 36,
    shares: 12,
    views: 5400,
    liked: false,
    bookmarked: false,
  },
  {
    id: 'p2',
    user: {
      name: 'Rohan Verma',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      verified: false,
      college: 'GTBIT',
      dept: 'ECE',
    },
    time: '4h ago',
    content:
      "PSA: The library extended hours during exam week. Open till 2 AM starting Monday. Bring your ID card!",
    tags: ['#exams', '#library', '#psa'],
    likes: 215,
    comments: 18,
    shares: 40,
    views: 3100,
    liked: true,
    bookmarked: true,
  },
  {
    id: 'p3',
    user: {
      name: 'Priya Malhotra',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
      verified: true,
      college: 'GTBIT',
      dept: 'IT',
    },
    time: 'Yesterday',
    content:
      "Our badminton club is hosting inter-department trials this Saturday. Sign-up link in bio. Come support your dept! 🏸",
    tags: ['#sports', '#badminton', '#clubs'],
    image: 'https://images.unsplash.com/photo-1521537634581-0dced2fee2ef?w=600&h=400&fit=crop',
    likes: 903,
    comments: 74,
    shares: 21,
    views: 8900,
    liked: false,
    bookmarked: false,
  },
]