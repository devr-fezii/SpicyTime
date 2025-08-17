// Mock data for YouTube clone

export const mockVideos = [
  {
    id: "1",
    title: "Building Amazing Web Apps with React",
    channel: "TechMaster Pro",
    channelAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=320&h=180&fit=crop",
    duration: "15:24",
    views: "2.1M",
    uploadTime: "2 days ago",
    description: "Learn how to build stunning web applications using React with modern best practices."
  },
  {
    id: "2", 
    title: "JavaScript Tips Every Developer Should Know",
    channel: "CodeWithSarah",
    channelAvatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=320&h=180&fit=crop",
    duration: "22:15",
    views: "850K",
    uploadTime: "1 week ago",
    description: "Essential JavaScript tips and tricks that will make you a better developer."
  },
  {
    id: "3",
    title: "CSS Grid vs Flexbox: Complete Guide",
    channel: "DesignCoder",
    channelAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1545665277-5937750b5a13?w=320&h=180&fit=crop",
    duration: "18:32",
    views: "1.3M",
    uploadTime: "3 days ago",
    description: "Master CSS Grid and Flexbox with practical examples and real-world projects."
  },
  {
    id: "4",
    title: "Node.js Backend Development Tutorial",
    channel: "ServerSide Dev",
    channelAvatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=320&h=180&fit=crop",
    duration: "45:18",
    views: "920K",
    uploadTime: "5 days ago",
    description: "Complete Node.js tutorial covering REST APIs, databases, and authentication."
  },
  {
    id: "5",
    title: "Python Data Science Complete Course",
    channel: "DataScience Hub",
    channelAvatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=320&h=180&fit=crop",
    duration: "2:15:45",
    views: "3.2M",
    uploadTime: "1 month ago",
    description: "Master Python for data science with pandas, numpy, and machine learning."
  },
  {
    id: "6",
    title: "Mobile App Development with Flutter",
    channel: "FlutterPro",
    channelAvatar: "https://images.unsplash.com/photo-1507591064344-4c6ce005b128?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=320&h=180&fit=crop",
    duration: "38:27",
    views: "1.8M",
    uploadTime: "2 weeks ago",
    description: "Build cross-platform mobile apps with Flutter and Dart programming language."
  },
  {
    id: "7",
    title: "Docker & Kubernetes for Beginners",
    channel: "DevOps Master",
    channelAvatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1605745341112-85968b19335b?w=320&h=180&fit=crop",
    duration: "52:33",
    views: "2.7M",
    uploadTime: "3 weeks ago",
    description: "Learn containerization and orchestration with Docker and Kubernetes."
  },
  {
    id: "8",
    title: "Machine Learning Algorithms Explained",
    channel: "AI Academy",
    channelAvatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=320&h=180&fit=crop",
    duration: "1:24:12",
    views: "4.1M",
    uploadTime: "1 month ago",
    description: "Deep dive into machine learning algorithms with practical implementations."
  }
];

export const mockCategories = [
  "All", "Programming", "Web Development", "Mobile Development", 
  "Data Science", "Machine Learning", "DevOps", "Design", 
  "Tutorial", "News", "Gaming", "Music"
];

export const mockTrendingVideos = [
  {
    id: "trending1",
    title: "The Future of Web Development in 2025",
    channel: "Tech Vision",
    channelAvatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=320&h=180&fit=crop",
    duration: "25:18",
    views: "5.2M",
    uploadTime: "12 hours ago",
    description: "Exploring the latest trends and technologies shaping web development."
  },
  {
    id: "trending2", 
    title: "AI Revolution: What Developers Need to Know",
    channel: "Future Code",
    channelAvatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    thumbnail: "https://images.unsplash.com/photo-1555255707-c07966088b7b?w=320&h=180&fit=crop",
    duration: "32:45",
    views: "8.7M",
    uploadTime: "1 day ago",
    description: "How AI is transforming software development and what it means for programmers."
  }
];

export const mockSubscriptions = [
  {
    id: "sub1",
    name: "TechMaster Pro",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
    subscribers: "2.3M",
    isLive: false
  },
  {
    id: "sub2",
    name: "CodeWithSarah", 
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=40&h=40&fit=crop&crop=face",
    subscribers: "1.8M",
    isLive: true
  },
  {
    id: "sub3",
    name: "DesignCoder",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
    subscribers: "950K",
    isLive: false
  }
];

export const mockComments = [
  {
    id: "comment1",
    user: "John Developer",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
    comment: "This is exactly what I needed! Great explanation of the concepts.",
    likes: 234,
    timestamp: "2 hours ago",
    replies: []
  },
  {
    id: "comment2", 
    user: "Sarah Coder",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=32&h=32&fit=crop&crop=face",
    comment: "Amazing tutorial! Could you make one about advanced topics next?",
    likes: 156,
    timestamp: "4 hours ago",
    replies: [
      {
        id: "reply1",
        user: "TechMaster Pro",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face",
        comment: "Thanks! Advanced topics tutorial coming next week.",
        likes: 45,
        timestamp: "3 hours ago"
      }
    ]
  }
];