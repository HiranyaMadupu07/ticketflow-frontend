import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Ticket } from '@/types/ticket';
import PriorityBadge from './PriorityBadge';
import StatusBadge from './StatusBadge';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { formatDistanceToNow } from 'date-fns';

interface TicketsTableProps {
  tickets: Ticket[];
  showAssigned?: boolean;
  showETA?: boolean;
  basePath: string;
  queryString?: string;
}

const TicketsTable: React.FC<TicketsTableProps> = ({ 
  tickets, 
  showAssigned = false, 
  showETA = false,
  basePath,
  queryString = ''
}) => {
  const navigate = useNavigate();

  const categoryLabels = {
    bug: 'Bug',
    feature: 'Feature',
    dev: 'Development',
    others: 'Others',
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden shadow-card">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead className="font-semibold">ID</TableHead>
            <TableHead className="font-semibold">Title</TableHead>
            <TableHead className="font-semibold">Category</TableHead>
            <TableHead className="font-semibold">Status</TableHead>
            <TableHead className="font-semibold">Priority</TableHead>
            {showAssigned && <TableHead className="font-semibold">Assigned To</TableHead>}
            {showETA && <TableHead className="font-semibold">ETA</TableHead>}
            <TableHead className="font-semibold">Created</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {tickets.length === 0 ? (
            <TableRow>
              <TableCell colSpan={showAssigned && showETA ? 8 : showAssigned || showETA ? 7 : 6} className="text-center py-8 text-muted-foreground">
                No tickets found
              </TableCell>
            </TableRow>
          ) : (
            tickets.map((ticket) => (
              <TableRow
                key={ticket.id}
                className="ticket-row cursor-pointer"
                onClick={() => {
                  const queryPrefix = queryString ? `?${queryString}` : '';
                  navigate(`${basePath}/${ticket.id}${queryPrefix}`);
                }}
              >
                <TableCell className="font-mono text-sm text-primary font-medium">
                  {ticket.id}
                </TableCell>
                <TableCell className="font-medium max-w-xs truncate">
                  {ticket.title}
                </TableCell>
                <TableCell className="text-muted-foreground">
                  {categoryLabels[ticket.category]}
                </TableCell>
                <TableCell>
                  <StatusBadge status={ticket.status} />
                </TableCell>
                <TableCell>
                  <PriorityBadge priority={ticket.priority} />
                </TableCell>
                {showAssigned && (
                  <TableCell className="text-muted-foreground">
                    {ticket.assignedToName || 'Unassigned'}
                  </TableCell>
                )}
                {showETA && (
                  <TableCell className="text-muted-foreground">
                    {ticket.eta ? new Date(ticket.eta).toLocaleDateString() : '-'}
                  </TableCell>
                )}
                <TableCell className="text-muted-foreground text-sm">
                  {formatDistanceToNow(new Date(ticket.createdAt), { addSuffix: true })}
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default TicketsTable;
