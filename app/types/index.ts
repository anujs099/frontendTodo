export interface User {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
}

export interface Todo {
  _id: string;
  todo: string;
  completed: boolean;
  userId: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  success: boolean;
  token: string;
  user: User;
}

export interface TodoResponse {
  success: boolean;
  todos: Todo[];
  count: number;
}

export interface ApiError {
  success: false;
  message: string;
}
