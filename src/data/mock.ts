import type { Course, User } from "@/types";

export const mockUser: User = {
  id: "user-1",
  name: "Fachril Zulfidar",
  email: "fachril@example.com",
  avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Fachril",
  role: "Product Designer",
  joinedDate: "2024-06-15",
  coursesCompleted: 12,
  totalPoints: 4850,
  currentStreak: 7,
};

export const mockCourses: Course[] = [
  {
    id: "course-1",
    title: "UX Research Fundamentals",
    description:
      "Learn the core methods of user experience research, from usability testing to contextual inquiry.",
    thumbnail: "https://placehold.co/400x225/0BB1CB/ffffff?text=UX+Research",
    category: "UX Research",
    duration: "6h 30m",
    level: "Beginner",
    progress: 75,
    instructor: {
      name: "Sarah Chen",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Sarah",
    },
    rating: 4.8,
    totalLessons: 24,
    completedLessons: 18,
  },
  {
    id: "course-2",
    title: "Design Systems with Figma",
    description:
      "Build scalable and maintainable design systems from scratch using Figma's powerful component features.",
    thumbnail: "https://placehold.co/400x225/D6FD91/333333?text=Design+Systems",
    category: "UI Design",
    duration: "8h 15m",
    level: "Intermediate",
    progress: 40,
    instructor: {
      name: "Alex Rivera",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Alex",
    },
    rating: 4.9,
    totalLessons: 32,
    completedLessons: 13,
  },
  {
    id: "course-3",
    title: "Interaction Design Patterns",
    description:
      "Master common interaction patterns for mobile and web, including micro-interactions and animations.",
    thumbnail: "https://placehold.co/400x225/0BB1CB/ffffff?text=Interaction+Design",
    category: "Interaction Design",
    duration: "5h 45m",
    level: "Advanced",
    progress: 0,
    instructor: {
      name: "Jordan Kim",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Jordan",
    },
    rating: 4.7,
    totalLessons: 20,
    completedLessons: 0,
  },
  {
    id: "course-4",
    title: "Prototyping with Framer",
    description:
      "Create high-fidelity, interactive prototypes with Framer—from basic transitions to complex animations.",
    thumbnail: "https://placehold.co/400x225/D6FD91/333333?text=Framer",
    category: "Prototyping",
    duration: "7h 00m",
    level: "Intermediate",
    progress: 90,
    instructor: {
      name: "Maya Patel",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Maya",
    },
    rating: 4.6,
    totalLessons: 28,
    completedLessons: 25,
  },
  {
    id: "course-5",
    title: "Accessibility in Design",
    description:
      "Design inclusive digital experiences that follow WCAG guidelines and serve all users effectively.",
    thumbnail: "https://placehold.co/400x225/0BB1CB/ffffff?text=A11y+Design",
    category: "Accessibility",
    duration: "4h 20m",
    level: "Beginner",
    progress: 10,
    instructor: {
      name: "Taylor Brooks",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Taylor",
    },
    rating: 4.9,
    totalLessons: 16,
    completedLessons: 2,
  },
  {
    id: "course-6",
    title: "User Psychology & Persuasion",
    description:
      "Understand cognitive biases and psychology principles to design more effective user interfaces.",
    thumbnail: "https://placehold.co/400x225/D6FD91/333333?text=Psychology",
    category: "UX Research",
    duration: "5h 10m",
    level: "Advanced",
    progress: 0,
    instructor: {
      name: "Dr. Emily Wong",
      avatar: "https://api.dicebear.com/9.x/avataaars/svg?seed=Emily",
    },
    rating: 4.8,
    totalLessons: 22,
    completedLessons: 0,
  },
];
