export type Priority = 'low' | 'medium' | 'high';
export type Status = 'open' | 'in-progress' | 'resolved' | 'closed';
export type Category = 'bug' | 'feature' | 'dev' | 'others';
export type UserRole = 'client' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  phone?: string;
  department?: string;
  createdAt: Date;
}

export interface ConversationThread {
  id: string;
  ticketId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  message: string;
  createdAt: Date;
}

export interface Ticket {
  id: string;
  title: string;
  description: string;
  category: Category;
  priority: Priority;
  status: Status;
  clientId: string;
  clientName: string;
  assignedTo?: string;
  assignedToName?: string;
  eta?: Date;
  attachments?: string[];
  threads: ConversationThread[];
  createdAt: Date;
  updatedAt: Date;
  resolvedAt?: Date;
}

export interface TicketStats {
  total: number;
  open: number;
  inProgress: number;
  resolved: number;
  closed: number;
  highPriority: number;
  mediumPriority: number;
  lowPriority: number;
}
