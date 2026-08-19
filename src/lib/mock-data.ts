import type { Task } from "@/types/task"

export const mockTasks: Task[] = [
  {
    id: 1,
    title: "Complete project documentation",
    description: "Write comprehensive documentation for the task management API including endpoints, request/response formats, and usage examples.",
    completed: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Review pull requests",
    description: "Review and approve pending pull requests from the development team.",
    completed: true,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 3,
    title: "Set up CI/CD pipeline",
    description: "Configure automated testing and deployment pipeline using GitHub Actions.",
    completed: false,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
  },
]
