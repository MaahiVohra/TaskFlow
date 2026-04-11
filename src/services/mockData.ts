import type { User, Project, Task, TaskStatus } from "../types/types";

export const MOCK_USER: User = {
  id: "u1",
  name: "Maahi Vohra",
  email: "maahi@taskflow.dev",
};

export const MOCK_USERS: User[] = [
  MOCK_USER,
  { id: "u2", name: "Arjun Patel", email: "arjun@taskflow.dev" },
  { id: "u3", name: "Sara Chen", email: "sara@taskflow.dev" },
  { id: "u4", name: "Liam Novak", email: "liam@taskflow.dev" },
];

export const MOCK_PROJECTS: Project[] = [
  {
    id: "p1",
    name: "Website Redesign",
    description:
      "Complete overhaul of the marketing site with new brand guidelines and responsive layouts.",
    createdAt: "2026-03-15",
    memberCount: 4,
    taskCount: 12,
  },
  {
    id: "p2",
    name: "Mobile App v2",
    description:
      "Second major release of the iOS and Android app with offline sync and push notifications.",
    createdAt: "2026-03-22",
    memberCount: 3,
    taskCount: 8,
  },
  {
    id: "p3",
    name: "API Platform",
    description:
      "Build the public REST and GraphQL API layer for third-party integrations.",
    createdAt: "2026-04-01",
    memberCount: 2,
    taskCount: 6,
  },
  {
    id: "p4",
    name: "Design System",
    description:
      "Create a unified component library with tokens, patterns, and accessibility standards.",
    createdAt: "2026-04-05",
    memberCount: 3,
    taskCount: 9,
  },
];

export const MOCK_TASKS: Task[] = [
  {
    id: "t1",
    title: "Homepage wireframe",
    description: "Create low-fidelity wireframes for the new homepage layout.",
    status: "todo",
    priority: "high",
    assignee: MOCK_USERS[0],
    dueDate: "2026-04-14",
    projectId: "p1",
  },
  {
    id: "t2",
    title: "Setup CI pipeline",
    description: "Configure GitHub Actions for automated testing and deployment.",
    status: "in_progress",
    priority: "medium",
    assignee: MOCK_USERS[1],
    dueDate: "2026-04-12",
    projectId: "p1",
  },
  {
    id: "t3",
    title: "Design color tokens",
    description: "Define the full color palette with semantic naming for the design system.",
    status: "done",
    priority: "low",
    assignee: MOCK_USERS[2],
    dueDate: "2026-04-10",
    projectId: "p1",
  },
  {
    id: "t4",
    title: "Auth flow screens",
    description: "Design login, register, and password reset screens.",
    status: "todo",
    priority: "medium",
    assignee: MOCK_USERS[3],
    dueDate: "2026-04-16",
    projectId: "p1",
  },
  {
    id: "t5",
    title: "API endpoint spec",
    description: "Document all REST endpoints with request/response schemas.",
    status: "in_progress",
    priority: "high",
    assignee: MOCK_USERS[0],
    dueDate: "2026-04-13",
    projectId: "p1",
  },
  {
    id: "t6",
    title: "Component audit",
    description: "Audit existing components for accessibility and consistency issues.",
    status: "todo",
    priority: "low",
    assignee: MOCK_USERS[2],
    dueDate: "2026-04-18",
    projectId: "p1",
  },
  {
    id: "t7",
    title: "Push notification service",
    description: "Integrate Firebase Cloud Messaging for cross-platform push notifications.",
    status: "in_progress",
    priority: "high",
    assignee: MOCK_USERS[1],
    dueDate: "2026-04-15",
    projectId: "p2",
  },
  {
    id: "t8",
    title: "Offline data sync",
    description: "Implement local SQLite storage with background sync when connectivity returns.",
    status: "todo",
    priority: "medium",
    assignee: MOCK_USERS[3],
    dueDate: "2026-04-20",
    projectId: "p2",
  },
  {
    id: "t9",
    title: "Rate limiting middleware",
    description: "Add configurable rate limiting to all public API endpoints.",
    status: "done",
    priority: "medium",
    assignee: MOCK_USERS[0],
    dueDate: "2026-04-08",
    projectId: "p3",
  },
  {
    id: "t10",
    title: "Typography scale",
    description: "Define type scale with responsive sizes for headings, body, and captions.",
    status: "todo",
    priority: "low",
    assignee: MOCK_USERS[2],
    dueDate: "2026-04-19",
    projectId: "p4",
  },
];

export function getTasksByProject(projectId: string): Task[] {
  return MOCK_TASKS.filter((task) => task.projectId === projectId);
}

export function getTasksByStatus(
  tasks: Task[],
  status: TaskStatus
): Task[] {
  return tasks.filter((task) => task.status === status);
}

export function getProjectById(projectId: string): Project | undefined {
  return MOCK_PROJECTS.find((project) => project.id === projectId);
}

export function getUserById(userId: string): User | undefined {
  return MOCK_USERS.find((user) => user.id === userId);
}
