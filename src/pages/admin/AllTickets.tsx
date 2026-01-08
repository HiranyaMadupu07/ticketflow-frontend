import React, { useState, useMemo } from 'react';
import { useTickets } from '@/context/TicketContext';
import SearchAndFilter from '@/components/common/SearchAndFilter';
import TicketsTable from '@/components/common/TicketsTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const AllTickets: React.FC = () => {
  const { tickets } = useTickets();

  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');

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

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">All Tickets</h1>
        <p className="text-muted-foreground">Manage and track all support tickets</p>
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

export default AllTickets;
