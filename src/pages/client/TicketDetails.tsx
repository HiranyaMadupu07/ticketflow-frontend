import React, { useState } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Send, CheckCircle, Clock, User } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTickets } from '@/context/TicketContext';
import PriorityBadge from '@/components/common/PriorityBadge';
import StatusBadge from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow, format } from 'date-fns';

const TicketDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { getTicketById, addThread, updateTicket } = useTickets();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();

  const [reply, setReply] = useState('');
  const [isSending, setIsSending] = useState(false);

  const ticket = getTicketById(id || '');

  if (!ticket) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-foreground">Ticket not found</h2>
        <Button onClick={() => navigate(-1)} className="mt-4">Go Back</Button>
      </div>
    );
  }

  const handleSendReply = async () => {
    if (!reply.trim()) return;

    setIsSending(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    addThread(ticket.id, {
      userId: user?.id || '',
      userName: user?.name || '',
      userRole: user?.role || 'client',
      message: reply,
    });

    toast({
      title: 'Reply Sent',
      description: 'Your reply has been added to the ticket.',
    });

    setReply('');
    setIsSending(false);
  };

  const handleCloseTicket = async () => {
    setIsSending(true);
    await new Promise(resolve => setTimeout(resolve, 500));

    updateTicket(ticket.id, { status: 'closed', resolvedAt: new Date() });

    toast({
      title: 'Ticket Closed',
      description: 'The ticket has been marked as resolved and closed.',
    });

    setIsSending(false);
  };

  const categoryLabels = {
    bug: 'Bug Report',
    feature: 'Feature Request',
    dev: 'Development',
    others: 'Others',
  };

  // Handle back navigation with URL state
  const handleBack = () => {
    const queryString = searchParams.toString();
    if (queryString) {
      navigate(`/client/my-tickets?${queryString}`);
    } else {
      navigate(-1);
    }
  };

  return (
    <div className="space-y-6 animate-slide-up">
      <Button variant="ghost" onClick={handleBack} className="gap-2">
        <ArrowLeft className="w-4 h-4" />
        Back to Tickets
      </Button>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Ticket Header */}
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <p className="text-sm font-mono text-primary mb-1">{ticket.id}</p>
                <h1 className="text-xl font-bold text-foreground">{ticket.title}</h1>
              </div>
              <div className="flex gap-2">
                <StatusBadge status={ticket.status} />
                <PriorityBadge priority={ticket.priority} />
              </div>
            </div>
            
            <div className="prose prose-sm max-w-none text-muted-foreground">
              <p>{ticket.description}</p>
            </div>

            {ticket.attachments && ticket.attachments.length > 0 && (
              <div className="mt-4 pt-4 border-t border-border">
                <p className="text-sm font-medium text-foreground mb-2">Attachments:</p>
                <div className="flex flex-wrap gap-2">
                  {ticket.attachments.map((attachment: any, index: number) => (
                    <a
                      key={index}
                      href={`${import.meta.env.VITE_API_URL || 'http://localhost:5001'}${attachment.url}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm bg-muted px-3 py-1 rounded-full hover:bg-muted/80 transition-colors"
                    >
                      {attachment.filename}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Conversation Threads */}
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Conversation</h3>
            
            <div className="space-y-4">
              {ticket.threads.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  No messages yet. Start the conversation below.
                </p>
              ) : (
                ticket.threads.map((thread) => (
                  <div
                    key={thread.id}
                    className={`p-4 rounded-lg ${
                      thread.userRole === 'admin'
                        ? 'bg-primary/5 border-l-4 border-primary'
                        : 'bg-muted'
                    }`}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        thread.userRole === 'admin' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'
                      }`}>
                        <User className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{thread.userName}</p>
                        <p className="text-xs text-muted-foreground capitalize">{thread.userRole}</p>
                      </div>
                      <span className="text-xs text-muted-foreground ml-auto">
                        {formatDistanceToNow(new Date(thread.createdAt), { addSuffix: true })}
                      </span>
                    </div>
                    <p className="text-sm text-foreground">{thread.message}</p>
                  </div>
                ))
              )}
            </div>

            {/* Reply Box */}
            {ticket.status !== 'closed' && (
              <div className="mt-6 pt-4 border-t border-border">
                <Textarea
                  placeholder="Write your reply..."
                  value={reply}
                  onChange={(e) => setReply(e.target.value)}
                  rows={3}
                  className="mb-3"
                />
                <div className="flex gap-3">
                  <Button onClick={handleSendReply} disabled={!reply.trim() || isSending} className="gap-2">
                    <Send className="w-4 h-4" />
                    {isSending ? 'Sending...' : 'Send Reply'}
                  </Button>
                  {(ticket.status === 'open' || ticket.status === 'in-progress') && (
                    <Button variant="outline" onClick={handleCloseTicket} disabled={isSending} className="gap-2">
                      <CheckCircle className="w-4 h-4" />
                      Close Ticket
                    </Button>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info */}
        <div className="space-y-6">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Ticket Info</h3>
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Category</p>
                <p className="font-medium text-foreground">{categoryLabels[ticket.category]}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Created</p>
                <p className="font-medium text-foreground">
                  {format(new Date(ticket.createdAt), 'MMM dd, yyyy HH:mm')}
                </p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Last Updated</p>
                <p className="font-medium text-foreground">
                  {formatDistanceToNow(new Date(ticket.updatedAt), { addSuffix: true })}
                </p>
              </div>
              {ticket.eta && (
                <div>
                  <p className="text-sm text-muted-foreground">Estimated Resolution</p>
                  <p className="font-medium text-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4 text-warning" />
                    {format(new Date(ticket.eta), 'MMM dd, yyyy')}
                  </p>
                </div>
              )}
              {ticket.assignedToName && (
                <div>
                  <p className="text-sm text-muted-foreground">Assigned To</p>
                  <p className="font-medium text-foreground">{ticket.assignedToName}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TicketDetails;
