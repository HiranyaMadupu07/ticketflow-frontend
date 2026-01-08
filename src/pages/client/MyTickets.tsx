import React, { useState, useMemo } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useTickets } from '@/context/TicketContext';
import SearchAndFilter from '@/components/common/SearchAndFilter';
import TicketsTable from '@/components/common/TicketsTable';

const MyTickets: React.FC = () => {
  const { user } = useAuth();
  const { tickets } = useTickets();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

  const clientTickets = useMemo(() => 
    tickets.filter(t => t.clientId === user?.id),
    [tickets, user?.id]
  );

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

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Tickets</h1>
        <p className="text-muted-foreground">View and track all your support tickets</p>
      </div>

      <div className="bg-card rounded-xl border border-border p-6 shadow-card">
        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          priorityFilter={priorityFilter}
          onPriorityChange={setPriorityFilter}
          statusFilter={statusFilter}
          onStatusChange={setStatusFilter}
        />
        <TicketsTable tickets={filteredTickets} basePath="/client/tickets" />
      </div>
    </div>
  );
};

export default MyTickets;
