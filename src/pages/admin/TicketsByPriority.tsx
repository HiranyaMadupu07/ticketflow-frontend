import React, { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTickets } from '@/context/TicketContext';
import TicketsTable from '@/components/common/TicketsTable';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AlertTriangle, AlertCircle, Info } from 'lucide-react';

const TicketsByPriority: React.FC = () => {
  const { tickets } = useTickets();
  const [searchParams, setSearchParams] = useSearchParams();

  const currentTab = searchParams.get('tab') || 'high';

  const highPriorityTickets = useMemo(() => 
    tickets.filter(t => t.priority === 'high'),
    [tickets]
  );

  const mediumPriorityTickets = useMemo(() => 
    tickets.filter(t => t.priority === 'medium'),
    [tickets]
  );

  const lowPriorityTickets = useMemo(() => 
    tickets.filter(t => t.priority === 'low'),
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
        <h1 className="text-2xl font-bold text-foreground">Tickets by Priority</h1>
        <p className="text-muted-foreground">View tickets organized by priority level</p>
      </div>

      <Tabs value={currentTab} onValueChange={handleTabChange} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-6">
          <TabsTrigger value="high" className="gap-2">
            <AlertTriangle className="w-4 h-4" />
            High ({highPriorityTickets.length})
          </TabsTrigger>
          <TabsTrigger value="medium" className="gap-2">
            <AlertCircle className="w-4 h-4" />
            Medium ({mediumPriorityTickets.length})
          </TabsTrigger>
          <TabsTrigger value="low" className="gap-2">
            <Info className="w-4 h-4" />
            Low ({lowPriorityTickets.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="high">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <h3 className="font-semibold text-foreground">High Priority Tickets</h3>
            </div>
            <TicketsTable 
              tickets={highPriorityTickets} 
              showAssigned 
              showETA 
              basePath="/admin/tickets"
              queryString={getQueryString()}
            />
          </div>
        </TabsContent>

        <TabsContent value="medium">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-warning"></div>
              <h3 className="font-semibold text-foreground">Medium Priority Tickets</h3>
            </div>
            <TicketsTable 
              tickets={mediumPriorityTickets} 
              showAssigned 
              showETA 
              basePath="/admin/tickets"
              queryString={getQueryString()}
            />
          </div>
        </TabsContent>

        <TabsContent value="low">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-success"></div>
              <h3 className="font-semibold text-foreground">Low Priority Tickets</h3>
            </div>
            <TicketsTable 
              tickets={lowPriorityTickets} 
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

export default TicketsByPriority;
