import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAuth } from '@/context/AuthContext';
import { useTickets } from '@/context/TicketContext';
import SearchAndFilter from '@/components/common/SearchAndFilter';
import TicketsTable from '@/components/common/TicketsTable';

const MyTickets: React.FC = () => {
  const { user } = useAuth();
  const { tickets } = useTickets();
  const [searchParams, setSearchParams] = useSearchParams();

  // Read filters from URL
  const searchQuery = searchParams.get('search') || '';
  const priorityFilter = searchParams.get('priority') || 'all';
  const statusFilter = searchParams.get('status') || 'all';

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

  const handleSearchChange = (value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set('search', value);
    } else {
      newParams.delete('search');
    }
    setSearchParams(newParams);
  };

  const handlePriorityChange = (value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value !== 'all') {
      newParams.set('priority', value);
    } else {
      newParams.delete('priority');
    }
    setSearchParams(newParams);
  };

  const handleStatusChange = (value: string) => {
    const newParams = new URLSearchParams(searchParams);
    if (value !== 'all') {
      newParams.set('status', value);
    } else {
      newParams.delete('status');
    }
    setSearchParams(newParams);
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">My Tickets</h1>
        <p className="text-muted-foreground">View and track all your support tickets</p>
      </div>

      <div className="bg-card rounded-xl border border-border p-6 shadow-card">
        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          priorityFilter={priorityFilter}
          onPriorityChange={handlePriorityChange}
          statusFilter={statusFilter}
          onStatusChange={handleStatusChange}
        />
        <TicketsTable 
          tickets={filteredTickets} 
          basePath="/client/my-tickets"
          queryString={searchParams.toString()}
        />
      </div>
    </div>
  );
};

export default MyTickets;
