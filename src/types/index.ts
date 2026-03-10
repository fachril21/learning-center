// Types shared across the application

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  category: string;
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  progress?: number;
  instructor: {
    name: string;
    avatar: string;
  };
  rating: number;
  totalLessons: number;
  completedLessons?: number;
}

export interface LearningPath {
  id: string;
  title: string;
  description: string;
  courses: Course[];
  estimatedDuration: string;
  progress?: number;
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  joinedDate: string;
  coursesCompleted: number;
  totalPoints: number;
  currentStreak: number;
}
