import { Ticket, User, TicketStats } from '@/types/ticket';

const adminNames = ['John Smith', 'Sarah Johnson', 'Mike Chen', 'Emily Davis', 'Alex Wilson'];

export const generateRandomAdmin = (): string => {
  return adminNames[Math.floor(Math.random() * adminNames.length)];
};

export const mockUsers: User[] = [
  {
    id: 'client-1',
    name: 'Demo Client',
    email: 'client@demo.com',
    role: 'client',
    phone: '+1 (555) 123-4567',
    department: 'Sales',
    createdAt: new Date('2024-01-15'),
  },
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@innovatechs.com',
    role: 'admin',
    phone: '+1 (555) 987-6543',
    department: 'Support',
    createdAt: new Date('2023-06-01'),
  },
];

export const mockTickets: Ticket[] = [
  {
    id: 'TKT-001',
    title: 'Login page not loading on mobile devices',
    description: 'Users are experiencing issues with the login page on iOS devices. The page loads but the form fields are not responsive.',
    category: 'bug',
    priority: 'high',
    status: 'open',
    clientId: 'client-1',
    clientName: 'Demo Client',
    assignedTo: 'admin-1',
    assignedToName: 'John Smith',
    eta: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
    threads: [
      {
        id: 'thread-1',
        ticketId: 'TKT-001',
        userId: 'client-1',
        userName: 'Demo Client',
        userRole: 'client',
        message: 'This issue is affecting our team members who primarily use iPhones.',
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
      },
    ],
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
  },
  {
    id: 'TKT-002',
    title: 'Request for dark mode feature',
    description: 'Would like to have a dark mode option for the dashboard to reduce eye strain during night usage.',
    category: 'feature',
    priority: 'medium',
    status: 'in-progress',
    clientId: 'client-1',
    clientName: 'Demo Client',
    assignedTo: 'admin-1',
    assignedToName: 'Sarah Johnson',
    eta: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
    threads: [],
    createdAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
  },
  {
    id: 'TKT-003',
    title: 'API integration with Salesforce',
    description: 'Need assistance setting up the API integration with our Salesforce CRM system.',
    category: 'dev',
    priority: 'high',
    status: 'in-progress',
    clientId: 'client-1',
    clientName: 'Demo Client',
    assignedTo: 'admin-1',
    assignedToName: 'Mike Chen',
    eta: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000),
    threads: [
      {
        id: 'thread-2',
        ticketId: 'TKT-003',
        userId: 'admin-1',
        userName: 'Mike Chen',
        userRole: 'admin',
        message: 'I have reviewed your API requirements. We can proceed with OAuth 2.0 integration.',
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      },
    ],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
  },
  {
    id: 'TKT-004',
    title: 'Export data to CSV not working',
    description: 'The export functionality is failing when trying to export more than 1000 records.',
    category: 'bug',
    priority: 'medium',
    status: 'resolved',
    clientId: 'client-1',
    clientName: 'Demo Client',
    assignedTo: 'admin-1',
    assignedToName: 'Emily Davis',
    threads: [],
    createdAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    resolvedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
  },
  {
    id: 'TKT-005',
    title: 'Password reset email not received',
    description: 'Clients are not receiving password reset emails. Checked spam folder as well.',
    category: 'others',
    priority: 'high',
    status: 'open',
    clientId: 'client-1',
    clientName: 'Demo Client',
    assignedTo: 'admin-1',
    assignedToName: 'Alex Wilson',
    eta: new Date(Date.now() + 1 * 24 * 60 * 60 * 1000),
    threads: [],
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
  },
  {
    id: 'TKT-006',
    title: 'Dashboard performance optimization',
    description: 'The dashboard takes too long to load when there are many widgets.',
    category: 'dev',
    priority: 'low',
    status: 'closed',
    clientId: 'client-1',
    clientName: 'Demo Client',
    assignedTo: 'admin-1',
    assignedToName: 'John Smith',
    threads: [],
    createdAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
    resolvedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
  },
];

export const calculateStats = (tickets: Ticket[]): TicketStats => {
  return {
    total: tickets.length,
    open: tickets.filter(t => t.status === 'open').length,
    inProgress: tickets.filter(t => t.status === 'in-progress').length,
    resolved: tickets.filter(t => t.status === 'resolved').length,
    closed: tickets.filter(t => t.status === 'closed').length,
    highPriority: tickets.filter(t => t.priority === 'high').length,
    mediumPriority: tickets.filter(t => t.priority === 'medium').length,
    lowPriority: tickets.filter(t => t.priority === 'low').length,
  };
};

export const getReportsData = () => {
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return {
      date: date.toLocaleDateString('en-US', { weekday: 'short' }),
      resolved: Math.floor(Math.random() * 10) + 1,
      created: Math.floor(Math.random() * 8) + 2,
    };
  });

  const priorityDistribution = [
    { name: 'High', value: 3, fill: 'hsl(0, 84%, 60%)' },
    { name: 'Medium', value: 2, fill: 'hsl(38, 92%, 50%)' },
    { name: 'Low', value: 1, fill: 'hsl(142, 76%, 36%)' },
  ];

  const categoryDistribution = [
    { name: 'Bug', value: 2, fill: 'hsl(0, 84%, 60%)' },
    { name: 'Feature', value: 1, fill: 'hsl(217, 91%, 60%)' },
    { name: 'Dev', value: 2, fill: 'hsl(142, 76%, 36%)' },
    { name: 'Others', value: 1, fill: 'hsl(38, 92%, 50%)' },
  ];

  return {
    last7Days,
    priorityDistribution,
    categoryDistribution,
    avgResolutionTime: '2.5 days',
    ticketsResolvedThisWeek: 12,
    ticketsResolvedThisMonth: 48,
  };
};
