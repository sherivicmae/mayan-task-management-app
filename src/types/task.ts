export interface Task {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
  updatedAt?: string;
}

// Payload interface for POST requests
export interface CreateTaskPayload {
  title: string;
  description: string;
}

// Payload interface for PATCH requests (partial updates)
export interface UpdateTaskPayload {
  title?: string;
  description?: string;
  completed?: boolean;
}