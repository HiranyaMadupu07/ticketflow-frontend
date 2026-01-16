import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTickets } from '@/context/TicketContext';
import TicketsTable from '@/components/common/TicketsTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Clock, Loader2, CheckCircle, XCircle } from 'lucide-react';

const TicketsByStatus: React.FC = () => {
  const { tickets } = useTickets();
  const [searchParams, setSearchParams] = useSearchParams();

  const currentTab = searchParams.get('tab') || 'in-progress';

  const openTickets = useMemo(() => 
    tickets.filter(t => t.status === 'open'),
    [tickets]
  );

  const inProgressTickets = useMemo(() => 
    tickets.filter(t => t.status === 'in-progress'),
    [tickets]
  );

  const resolvedTickets = useMemo(() => 
    tickets.filter(t => t.status === 'resolved'),
    [tickets]
  );

  const closedTickets = useMemo(() => 
    tickets.filter(t => t.status === 'closed'),
    [tickets]
  );

  const handleTabChange = (tab: string) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('tab', tab);
    setSearchParams(newParams);
  };

  const getQueryString = () => {
    const params = new URLSearchParams(searchParams);
    params.delete('tab');
    return params.toString();
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Tickets by Status</h1>
        <p className="text-muted-foreground">View tickets organized by status</p>
      </div>

      <Tabs value={currentTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-4 mb-6">
          <TabsTrigger value="open" className="gap-2">
            <Clock className="w-4 h-4" />
            Open ({openTickets.length})
          </TabsTrigger>
          <TabsTrigger value="in-progress" className="gap-2">
            <Loader2 className="w-4 h-4" />
            In Progress ({inProgressTickets.length})
          </TabsTrigger>
          <TabsTrigger value="resolved" className="gap-2">
            <CheckCircle className="w-4 h-4" />
            Resolved ({resolvedTickets.length})
          </TabsTrigger>
          <TabsTrigger value="closed" className="gap-2">
            <XCircle className="w-4 h-4" />
            Closed ({closedTickets.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="open">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-primary"></div>
              <h3 className="font-semibold text-foreground">Open Tickets</h3>
            </div>
            <TicketsTable 
              tickets={openTickets} 
              showAssigned 
              showETA 
              basePath="/admin/tickets"
              queryString={getQueryString()}
            />
          </div>
        </TabsContent>

        <TabsContent value="in-progress">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-warning"></div>
              <h3 className="font-semibold text-foreground">In Progress Tickets</h3>
            </div>
            <TicketsTable 
              tickets={inProgressTickets} 
              showAssigned 
              showETA 
              basePath="/admin/tickets"
              queryString={getQueryString()}
            />
          </div>
        </TabsContent>

        <TabsContent value="resolved">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-success"></div>
              <h3 className="font-semibold text-foreground">Resolved Tickets</h3>
            </div>
            <TicketsTable 
              tickets={resolvedTickets} 
              showAssigned 
              showETA 
              basePath="/admin/tickets"
              queryString={getQueryString()}
            />
          </div>
        </TabsContent>

        <TabsContent value="closed">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-muted-foreground"></div>
              <h3 className="font-semibold text-foreground">Closed Tickets</h3>
            </div>
            <TicketsTable 
              tickets={closedTickets} 
              showAssigned 
              showETA 
              basePath="/admin/tickets"
              queryString={getQueryString()}
            />
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default TicketsByStatus;
