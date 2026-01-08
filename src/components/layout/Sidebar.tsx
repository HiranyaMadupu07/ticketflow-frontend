import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Plus, 
  FileText, 
  HelpCircle, 
  BarChart3,
  List,
  AlertTriangle,
  CheckCircle,
  Ticket
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/lib/utils';

const Sidebar: React.FC = () => {
  const { user } = useAuth();
  const location = useLocation();

  const clientLinks = [
    { to: '/client/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/client/raise-ticket', icon: Plus, label: 'Raise Ticket' },
    { to: '/client/my-tickets', icon: FileText, label: 'My Tickets' },
    { to: '/client/help', icon: HelpCircle, label: 'Help & FAQs' },
  ];

  const adminLinks = [
    { to: '/admin/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/admin/tickets', icon: Ticket, label: 'All Tickets' },
    { to: '/admin/tickets/priority', icon: AlertTriangle, label: 'By Priority' },
    { to: '/admin/tickets/status', icon: CheckCircle, label: 'By Status' },
    { to: '/admin/reports', icon: BarChart3, label: 'Reports' },
  ];

  const links = user?.role === 'admin' ? adminLinks : clientLinks;

  return (
    <aside className="w-64 bg-sidebar min-h-screen fixed left-0 top-0 pt-16 z-40">
      <nav className="p-4 space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              cn(
                'sidebar-link',
                isActive && 'sidebar-link-active'
              )
            }
          >
            <link.icon className="w-5 h-5" />
            <span className="font-medium">{link.label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
