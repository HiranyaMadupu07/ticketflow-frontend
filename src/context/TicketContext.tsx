import React, {
  createContext,
  useContext,
  useState,
  ReactNode,
  useEffect,
} from 'react';
import { Ticket, ConversationThread } from '@/types/ticket';
import { useAuth } from '@/context/AuthContext';

interface TicketContextType {
  tickets: Ticket[];
  addTicket: (
    ticket: Omit<Ticket, 'id' | 'threads' | 'createdAt' | 'updatedAt'> | FormData
  ) => Promise<void>;
  updateTicket: (id: string, updates: Partial<Ticket>) => void;
  addThread: (
    ticketId: string,
    thread: Omit<ConversationThread, 'id' | 'ticketId' | 'createdAt'>
  ) => void;
  getTicketById: (id: string) => Ticket | undefined;
  getTicketsByClient: (clientId: string) => Ticket[];
}

const TicketContext = createContext<TicketContextType | undefined>(undefined);

export const TicketProvider: React.FC<{ children: ReactNode }> = ({
  children,
}) => {
  const [tickets, setTickets] = useState<Ticket[]>([]);
  const { user } = useAuth();

  const API_ROOT =
    import.meta.env.VITE_API_URL || 'http://localhost:5001/api';

  /* ============================
     FETCH TICKETS ON LOGIN
  ============================ */
  useEffect(() => {
    if (!user?.id) return;

    (async () => {
      try {
        const token = localStorage.getItem('authToken');
        const headers: any = { 'Content-Type': 'application/json' };
        if (token) headers.Authorization = `Bearer ${token}`;

        let endpoint = `${API_ROOT}/tickets/user/${user.id}`;
        
        // Admin users should fetch all tickets
        if (user.role === 'admin') {
          endpoint = `${API_ROOT}/admin/tickets`;
        }

        const res = await fetch(endpoint, { headers });

        if (!res.ok) throw new Error('Failed to fetch tickets');

        const data = await res.json();

        const restored: Ticket[] = data.map((t: any) => ({
          ...t,
          id: t._id || t.id,
          clientId: String(t.createdBy?._id || t.createdBy || t.clientId),
          clientName: t.createdBy?.name || t.clientName || 'Unknown',
          category: t.category || 'others',
          attachments: t.attachments || [],
          createdAt: new Date(t.createdAt),
          updatedAt: new Date(t.updatedAt || t.createdAt),
          threads: Array.isArray(t.conversation)
            ? t.conversation.map((th: any) => ({
                ...th,
                id: th._id || `thread-${Date.now()}`,
                userId: String(th.sender || ''),
                userName: th.senderName || '',
                userRole: user.role,
                createdAt: new Date(th.createdAt),
              }))
            : [],
        }));

        setTickets(restored);
      } catch (err) {
        console.error('Failed to load tickets', err);
      }
    })();
  }, [user?.id, user?.role]);

  /* ============================
     CREATE TICKET
  ============================ */
  const addTicket = async (
    ticketData: Omit<Ticket, 'id' | 'threads' | 'createdAt' | 'updatedAt'> | FormData
  ): Promise<void> => {
    try {
      const token = localStorage.getItem('authToken');
      const headers: any = {};
      if (token) headers.Authorization = `Bearer ${token}`;

      let body: string | FormData;
      let contentType: string | undefined;

      if (ticketData instanceof FormData) {
        body = ticketData;
        // Don't set Content-Type for FormData, let browser set it with boundary
      } else {
        body = JSON.stringify({
          title: ticketData.title,
          description: ticketData.description,
          priority: ticketData.priority,
          category: ticketData.category,
          status: ticketData.status,
          attachments: ticketData.attachments,
        });
        contentType = 'application/json';
      }

      if (contentType) headers['Content-Type'] = contentType;

      const res = await fetch(`${API_ROOT}/client/tickets`, {
        method: 'POST',
        headers,
        body,
      });

      if (!res.ok) throw new Error('Ticket creation failed');

      const ticket = await res.json();

      const normalized: Ticket = {
        ...ticket,
        id: ticket._id || ticket.id,
        clientId: String(ticket.createdBy?._id || ticket.createdBy || user?.id),
        clientName: ticket.createdBy?.name || user?.name || 'Unknown',
        category: ticket.category || 'others',
        createdAt: new Date(ticket.createdAt),
        updatedAt: new Date(ticket.updatedAt || ticket.createdAt),
        threads: [],
      };

      setTickets(prev => [normalized, ...prev]);
    } catch (err) {
      console.error('Error creating ticket:', err);
      throw err;
    }
  };

  /* ============================
     UPDATE TICKET
  ============================ */
  const updateTicket = async (id: string, updates: Partial<Ticket>) => {
    try {
      const token = localStorage.getItem('authToken');
      const headers: any = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;

      // Update ticket status/priority if user is admin
      if (user?.role === 'admin' && (updates.status || updates.priority)) {
        const res = await fetch(`${API_ROOT}/admin/tickets/${id}/assign`, {
          method: 'PUT',
          headers,
          body: JSON.stringify({
            status: updates.status,
            priority: updates.priority,
            assigneeId: updates.assignedTo,
          }),
        });

        if (res.ok) {
          const updated = await res.json();
          setTickets(prev =>
            prev.map(t =>
              t.id === id
                ? {
                    ...t,
                    ...updates,
                    status: updated.status || t.status,
                    priority: updated.priority || t.priority,
                    updatedAt: new Date(updated.updatedAt || Date.now()),
                  }
                : t
            )
          );
        }
      } else {
        // For client or local updates, just update state
        setTickets(prev =>
          prev.map(t =>
            t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
          )
        );
      }
    } catch (err) {
      console.error('Error updating ticket:', err);
      // Fallback to local update
      setTickets(prev =>
        prev.map(t =>
          t.id === id ? { ...t, ...updates, updatedAt: new Date() } : t
        )
      );
    }
  };

  /* ============================
     ADD THREAD
  ============================ */
  const addThread = async (
    ticketId: string,
    threadData: Omit<
      ConversationThread,
      'id' | 'ticketId' | 'createdAt'
    >
  ) => {
    try {
      const token = localStorage.getItem('authToken');
      const headers: any = { 'Content-Type': 'application/json' };
      if (token) headers.Authorization = `Bearer ${token}`;

      // Save to backend
      const endpoint = user?.role === 'admin' 
        ? `${API_ROOT}/admin/tickets/${ticketId}/reply`
        : `${API_ROOT}/client/tickets/${ticketId}/reply`;

      const res = await fetch(endpoint, {
        method: 'PUT',
        headers,
        body: JSON.stringify({
          message: threadData.message,
          senderName: threadData.userName,
        }),
      });

      if (res.ok) {
        const updatedTicket = await res.json();
        
        // Update local state with backend response
        const updatedThreads = Array.isArray(updatedTicket.conversation)
          ? updatedTicket.conversation.map((th: any) => ({
              ...th,
              id: th._id || `thread-${Date.now()}`,
              ticketId,
              userId: String(th.sender || ''),
              userName: th.senderName || '',
              userRole: threadData.userRole,
              createdAt: new Date(th.createdAt),
            }))
          : [];

        setTickets(prev =>
          prev.map(ticket =>
            ticket.id === ticketId
              ? {
                  ...ticket,
                  threads: updatedThreads,
                  updatedAt: new Date(updatedTicket.updatedAt || Date.now()),
                }
              : ticket
          )
        );
      } else {
        throw new Error('Failed to save reply');
      }
    } catch (err) {
      console.error('Error adding thread:', err);
      // Fallback to local update
      const newThread: ConversationThread = {
        ...threadData,
        id: `thread-${Date.now()}`,
        ticketId,
        createdAt: new Date(),
      };

      setTickets(prev =>
        prev.map(ticket =>
          ticket.id === ticketId
            ? {
                ...ticket,
                threads: [...ticket.threads, newThread],
                updatedAt: new Date(),
              }
            : ticket
        )
      );
    }
  };

  const getTicketById = (id: string) =>
    tickets.find(t => t.id === id);

  const getTicketsByClient = (clientId: string) =>
    tickets.filter(t => t.clientId === clientId);

  return (
    <TicketContext.Provider
      value={{
        tickets,
        addTicket,
        updateTicket,
        addThread,
        getTicketById,
        getTicketsByClient,
      }}
    >
      {children}
    </TicketContext.Provider>
  );
};

export const useTickets = () => {
  const context = useContext(TicketContext);
  if (!context) {
    throw new Error(
      'useTickets must be used within a TicketProvider'
    );
  }
  return context;
};
