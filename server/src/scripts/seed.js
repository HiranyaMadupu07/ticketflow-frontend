require('dotenv').config();
const mongoose = require('mongoose');
const Ticket = require('../models/Ticket');
const User = require('../models/User');

const MONGO_URI = process.env.MONGO_URI || '';

const mockUsers = [
  {
    id: 'client-1',
    name: 'Demo Client',
    email: 'client@demo.com',
    role: 'client',
    phone: '+1 (555) 123-4567',
    department: 'Sales',
    createdAt: new Date('2024-01-15')
  },
  {
    id: 'admin-1',
    name: 'Admin User',
    email: 'admin@innovatechs.com',
    role: 'admin',
    phone: '+1 (555) 987-6543',
    department: 'Support',
    createdAt: new Date('2023-06-01')
  }
];

const mockTickets = [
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
        createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
      }
    ],
    createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 60 * 60 * 1000)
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
    updatedAt: new Date(Date.now() - 24 * 60 * 60 * 1000)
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
        createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
      }
    ],
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 12 * 60 * 60 * 1000)
  }
];

async function seed() {
  if (!MONGO_URI) {
    console.error('MONGO_URI not set in environment. Aborting.');
    process.exit(1);
  }

  await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('Connected to MongoDB for seeding');

  try {
    // Clear existing demo users/tickets with matching ids
    const userEmails = mockUsers.map(u => u.email);
    await User.deleteMany({ email: { $in: userEmails } });
    const ticketIds = mockTickets.map(t => t.id);
    await Ticket.deleteMany({ id: { $in: ticketIds } });

    // Insert users
    const insertedUsers = await User.insertMany(mockUsers.map(u => ({
      name: u.name,
      email: u.email,
      role: u.role,
      phone: u.phone,
      department: u.department,
      createdAt: u.createdAt
    })));

    // Insert tickets
    const insertedTickets = await Ticket.insertMany(mockTickets.map(t => ({
      id: t.id,
      title: t.title,
      description: t.description,
      category: t.category,
      priority: t.priority,
      status: t.status,
      clientId: t.clientId,
      clientName: t.clientName,
      assignedTo: t.assignedTo,
      assignedToName: t.assignedToName,
      eta: t.eta,
      attachments: t.attachments || [],
      threads: t.threads || [],
      createdAt: t.createdAt,
      updatedAt: t.updatedAt,
      resolvedAt: t.resolvedAt
    })));

    console.log(`Inserted ${insertedUsers.length} users and ${insertedTickets.length} tickets.`);
  } catch (err) {
    console.error('Seeding error:', err);
  } finally {
    await mongoose.disconnect();
    console.log('Disconnected MongoDB');
    process.exit(0);
  }
}

seed();
