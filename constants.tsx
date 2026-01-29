
import React from 'react';
import { Skill, Project, ExperienceItem } from './types';

export const SKILLS: Skill[] = [
  { name: 'HTML / CSS', level: 95 },
  { name: 'JavaScript', level: 90 },
  { name: 'React.js', level: 85 },
  { name: 'TypeScript', level: 80 },
  { name: 'Tailwind CSS', level: 90 },
  { name: 'Node.js', level: 75 },
];

export const TOOLS: string[] = ['Canva', 'GitHub', 'VS Code', 'Figma', 'Slack', 'Terminal'];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'Modern E-Commerce',
    description: 'A fully responsive online store with shopping cart functionality and user authentication.',
    tech: ['React', 'Tailwind', 'Node.js'],
    image: 'https://picsum.photos/seed/shop/600/400',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: '2',
    title: 'Creative Dashboard',
    description: 'A data visualization tool for tracking creative projects and client deliverables.',
    tech: ['TypeScript', 'D3.js', 'Firebase'],
    image: 'https://picsum.photos/seed/dashboard/600/400',
    liveUrl: '#',
    githubUrl: '#'
  },
  {
    id: '3',
    title: 'Weather App',
    description: 'Real-time weather tracking using OpenWeather API with a sleek, minimalist UI.',
    tech: ['JavaScript', 'API', 'CSS3'],
    image: 'https://picsum.photos/seed/weather/600/400',
    liveUrl: '#',
    githubUrl: '#'
  }
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: 'e1',
    role: 'Frontend Developer Intern',
    company: 'Tech Innovations Inc.',
    period: 'Summer 2025',
    description: 'Assisted in building responsive landing pages and improving component accessibility.',
    type: 'experience'
  },
  {
    id: 'e2',
    role: 'Full Stack Web Development Boot Camp',
    company: 'Online Academy',
    period: '2024 - 2025',
    description: 'Intensive training on modern web technologies including React, Node, and SQL.',
    type: 'education'
  },
  {
    id: 'e3',
    role: 'UI/UX Design Certification',
    company: 'Creative Studio',
    period: '2024',
    description: 'Learned the principles of user-centric design, wireframing, and prototyping.',
    type: 'education'
  }
];
