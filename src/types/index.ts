export type Role = 'admin' | 'manager' | 'employee';

export type TaskStatus = 'pending' | 'in-progress' | 'completed' | 'overdue';
export type TaskPriority = 'low' | 'medium' | 'high';

export interface User {
  id: number;
  name: string;
  email: string;
  role: Role;
  is_active: boolean;
  must_change_password: boolean;
  company_id: number;
  created_at: string;
  phone?: string;
  location?: string;
  bio?: string;
  department?: string;
  last_login?: string;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: TaskPriority;
  status: TaskStatus;
  due_date: string;
  assigned_to: number | null;
  assignee_name?: string;
  company_id: number;
  created_at: string;
}

export interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  company_name: string;
}

export interface CreateTaskPayload {
  title: string;
  description?: string;
  assigned_to: number | null;
}

export interface UpdateTaskPayload extends Partial<CreateTaskPayload> {
  status?: TaskStatus;
}

export interface InviteUserPayload {
  name: string;
  email: string;
  role: Role;
}
