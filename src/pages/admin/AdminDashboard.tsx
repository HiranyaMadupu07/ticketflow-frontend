import React, { useState, useMemo } from 'react';
import { FileText, Clock, CheckCircle, AlertTriangle, Users, TrendingUp } from 'lucide-react';
import { useTickets } from '@/context/TicketContext';
import { calculateStats } from '@/data/mockData';
import StatCard from '@/components/common/StatCard';
import SearchAndFilter from '@/components/common/SearchAndFilter';
import TicketsTable from '@/components/common/TicketsTable';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const AdminDashboard: React.FC = () => {
  const { tickets } = useTickets();

  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const stats = useMemo(() => calculateStats(tickets), [tickets]);

  const filteredTickets = useMemo(() => {
    return tickets.filter(ticket => {
      const matchesSearch = 
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPriority = priorityFilter === 'all' || ticket.priority === priorityFilter;
      const matchesStatus = statusFilter === 'all' || ticket.status === statusFilter;
      return matchesSearch && matchesPriority && matchesStatus;
    });
  }, [tickets, searchQuery, priorityFilter, statusFilter]);

  const statusChartData = [
    { name: 'Open', value: stats.open, fill: 'hsl(217, 91%, 60%)' },
    { name: 'In Progress', value: stats.inProgress, fill: 'hsl(38, 92%, 50%)' },
    { name: 'Resolved', value: stats.resolved, fill: 'hsl(142, 76%, 36%)' },
    { name: 'Closed', value: stats.closed, fill: 'hsl(215, 16%, 47%)' },
  ];

  const priorityChartData = [
    { name: 'High', count: stats.highPriority, fill: 'hsl(0, 84%, 60%)' },
    { name: 'Medium', count: stats.mediumPriority, fill: 'hsl(38, 92%, 50%)' },
    { name: 'Low', count: stats.lowPriority, fill: 'hsl(142, 76%, 36%)' },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Admin Dashboard</h1>
        <p className="text-muted-foreground">Overview of all support tickets and analytics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Tickets"
          value={stats.total}
          icon={<FileText className="w-6 h-6" />}
          variant="primary"
          trend={{ value: 12, isPositive: true }}
        />
        <StatCard
          title="Open Tickets"
          value={stats.open}
          icon={<Clock className="w-6 h-6" />}
          variant="warning"
        />
        <StatCard
          title="Resolved Today"
          value={stats.resolved}
          icon={<CheckCircle className="w-6 h-6" />}
          variant="success"
          trend={{ value: 8, isPositive: true }}
        />
        <StatCard
          title="High Priority"
          value={stats.highPriority}
          icon={<AlertTriangle className="w-6 h-6" />}
          variant="danger"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={statusChartData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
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

        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Priority Breakdown</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={priorityChartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--card))', 
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px'
                }} 
              />
              <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                {priorityChartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tickets Table */}
      <div className="bg-card rounded-xl border border-border p-6 shadow-card">
        <h3 className="text-lg font-semibold text-foreground mb-4">All Tickets</h3>
        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
        />
        <TicketsTable 
          tickets={filteredTickets} 
          showAssigned 
          showETA 
          basePath="/admin/tickets"
        />
      </div>
    </div>
  );
};

export default AdminDashboard;
