import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, Clock, CheckCircle, AlertTriangle } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTickets } from '@/context/TicketContext';
import { calculateStats } from '@/data/mockData';
import StatCard from '@/components/common/StatCard';
import SearchAndFilter from '@/components/common/SearchAndFilter';
import TicketsTable from '@/components/common/TicketsTable';
import { Button } from '@/components/ui/button';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const ClientDashboard: React.FC = () => {
  const { user } = useAuth();
  const { tickets } = useTickets();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const clientTickets = useMemo(() => 
    tickets.filter(t => t.clientId === user?.id),
    [tickets, user?.id]
  );

  const stats = useMemo(() => calculateStats(clientTickets), [clientTickets]);

  const filteredTickets = useMemo(() => {
    return clientTickets.filter(ticket => {
      const matchesSearch = 
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
      const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [clientTickets, searchQuery, priorityFilter, statusFilter]);

  const statusChartData = [
    { name: 'Open', value: stats.open, fill: 'hsl(217, 91%, 60%)' },
    { name: 'In Progress', value: stats.inProgress, fill: 'hsl(38, 92%, 50%)' },
    { name: 'Resolved', value: stats.resolved, fill: 'hsl(142, 76%, 36%)' },
    { name: 'Closed', value: stats.closed, fill: 'hsl(215, 16%, 47%)' },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, {user?.name}!</h1>
          <p className="text-muted-foreground">Here's an overview of your support tickets</p>
        </div>
        <Button onClick={() => navigate('/client/raise-ticket')} className="gap-2">
          <Plus className="w-4 h-4" />
          Raise Ticket
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tickets"
          value={stats.total}
          icon={<FileText className="w-6 h-6" />}
          variant="primary"
        />
        <StatCard
          title="Open Tickets"
          value={stats.open}
          icon={<Clock className="w-6 h-6" />}
          variant="warning"
        />
        <StatCard
          title="Resolved"
          value={stats.resolved}
          icon={<CheckCircle className="w-6 h-6" />}
          variant="success"
        />
        <StatCard
          title="High Priority"
          value={stats.highPriority}
          icon={<AlertTriangle className="w-6 h-6" />}
          variant="danger"
        />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Recent Tickets</h3>
          <SearchAndFilter
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            priorityFilter={priorityFilter}
            onPriorityChange={setPriorityFilter}
            statusFilter={statusFilter}
            onStatusChange={setStatusFilter}
          />
          <TicketsTable 
            tickets={filteredTickets.slice(0, 5)} 
            basePath="/client/my-tickets"
          />
        </div>

        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusChartData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {statusChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default ClientDashboard;
