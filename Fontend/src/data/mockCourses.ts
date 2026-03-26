export interface Course {
  id: string;
  title: string;
  instructor: string;
  rating: number;
  students: number;
  price: number;
  thumbnail: string;
  description: string;
}

export const mockCourses: Course[] = [
  {
    id: '1',
    title: 'React - The Complete Guide (incl Hooks, Router, Redux)',
    instructor: 'Maximilian Schwarzmüller',
    rating: 4.8,
    students: 28700,
    price: 299000,
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=225&fit=crop',
    description: 'Master React incl. Hooks, Router & Redux - Build real projects',
  },
  {
    id: '2',
    title: 'JavaScript - The Complete Guide 2024 (Beginner + Advanced)',
    instructor: 'Maximilian Schwarzmüller',
    rating: 4.7,
    students: 45600,
    price: 499000,
    thumbnail: 'https://images.unsplash.com/photo-1526379095098-d400b0d2c16f?w=400&h=225&fit=crop',
    description: 'Learn JavaScript perfectly - from beginner to advanced level!',
  },
  {
    id: '3',
    title: 'The Ultimate 2024 Web Development Bootcamp (Next.js 15)',
    instructor: 'Angela Yu',
    rating: 4.9,
    students: 123000,
    price: 1299000,
    thumbnail: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=225&fit=crop',
    description: 'Full-Stack Web Development - HTML, CSS, JavaScript, React & Next.js',
  },
  {
    id: '4',
    title: 'Python - The Complete Guide (Django, Flask, Requests, JSON, Pandas)',
    instructor: 'Maximilian Schwarzmüller',
    rating: 4.6,
    students: 18900,
    price: 399000,
    thumbnail: 'https://images.unsplash.com/photo-1526379094968-813e0a2c18d2?w=400&h=225&fit=crop',
    description: 'Python from Scratch - Master Python by building 10 real-world apps!',
  },
  {
    id: '5',
    title: 'Modern JavaScript From The Beginning',
    instructor: 'Brad Traversy',
    rating: 4.8,
    students: 23400,
    price: 249000,
    thumbnail: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=225&fit=crop',
    description: 'Use JavaScript to build modern websites and applications',
  },
  {
    id: '6',
    title: 'Docker & Kubernetes: The Practical Guide',
    instructor: 'Maximilian Schwarzmüller',
    rating: 4.7,
    students: 8900,
    price: 599000,
    thumbnail: 'https://images.unsplash.com/photo-1618049354498-388baa83c8e4?w=400&h=225&fit=crop',
    description: 'Learn Docker & Kubernetes - Hands-on from DevOps Beginner to Pro!',
  },
]
