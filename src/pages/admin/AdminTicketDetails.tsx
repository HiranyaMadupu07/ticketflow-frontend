import React, { useState } from 'react';
import { useParams, useNavigate, useLocation, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Send, Sparkles, User, Clock, Calendar } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTickets } from '@/context/TicketContext';
import { Priority, Status } from '@/types/ticket';
import PriorityBadge from '@/components/common/PriorityBadge';
import StatusBadge from '@/components/common/StatusBadge';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { formatDistanceToNow, format } from 'date-fns';

const AdminTicketDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const { getTicketById, addThread, updateTicket } = useTickets();
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const { toast } = useToast();

  const ticket = getTicketById(id || '');

  const [status, setStatus] = useState<Status>(ticket?.status || 'open');
  const [priority, setPriority] = useState<Priority>(ticket?.priority || 'medium');
  const [eta, setEta] = useState(ticket?.eta ? format(new Date(ticket.eta), 'yyyy-MM-dd') : '');
  const [reply, setReply] = useState('');
  const [aiReply, setAiReply] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [isSending, setIsSending] = useState(false);

  if (!ticket) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold text-foreground">Ticket not found</h2>
        <Button onClick={() => navigate(-1)} className="mt-4">Go Back</Button>
      </div>
    );
  }

  const generateAIReply = async () => {
    setIsGenerating(true);
    await new Promise(resolve => setTimeout(resolve, 1500));

    const statusMessages = {
      open: 'We have received your ticket and our team is reviewing it.',
      'in-progress': 'Our team is actively working on resolving your issue.',
      resolved: 'Great news! We have successfully resolved your issue.',
      closed: 'This ticket has been closed. Thank you for your patience.',
    };

    const priorityMessages = {
      high: 'Given the high priority of your issue, we are treating this with urgency.',
      medium: 'We are handling your request with appropriate attention.',
      low: 'We will address your request in due course.',
    };

    const etaMessage = eta 
      ? `We estimate this will be resolved by ${format(new Date(eta), 'MMMM dd, yyyy')}.`
      : 'We will provide an estimated resolution time soon.';

    const generatedReply = `Dear ${ticket.clientName},

${statusMessages[status]} ${priorityMessages[priority]}

${etaMessage}

If you have any additional questions or information to provide, please don't hesitate to reply to this ticket.

Best regards,
${user?.name}
Innovatechs Support Team`;

    setAiReply(generatedReply);
    setReply(generatedReply);
    setIsGenerating(false);
  };

  const handleUpdateAndSend = async () => {
    if (!reply.trim()) {
      toast({
        title: 'Error',
        description: 'Please enter a reply message.',
        variant: 'destructive',
      });
      return;
    }

    setIsSending(true);
    await new Promise(resolve => setTimeout(resolve, 800));

    updateTicket(ticket.id, {
      status,
      priority,
      eta: eta ? new Date(eta) : undefined,
    });

    addThread(ticket.id, {
      userId: user?.id || '',
      userName: user?.name || '',
      userRole: 'admin',
      message: reply,
    });

    toast({
      title: 'Ticket Updated',
      description: 'Ticket status has been updated and reply has been sent to the client.',
    });

    setReply('');
    setAiReply('');
    setIsSending(false);
  };

  const categoryLabels = {
    bug: 'Bug Report',
    feature: 'Feature Request',
    dev: 'Development',
    others: 'Others',
  };

  // AI-drafted summary
  const aiSummary = `Client reported an issue regarding "${ticket.title}". The ticket is categorized as ${categoryLabels[ticket.category]} with ${ticket.priority} priority. Initial analysis suggests this requires ${ticket.priority === 'high' ? 'immediate attention' : 'standard processing time'}.`;

  // Handle back navigation with URL state
  const handleBack = () => {
    const queryString = searchParams.toString();
    if (queryString) {
      navigate(`/admin/tickets?${queryString}`);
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
                <p className="text-sm text-muted-foreground mt-1">By {ticket.clientName}</p>
              </div>
              <div className="flex gap-2">
                <StatusBadge status={ticket.status} />
                <PriorityBadge priority={ticket.priority} />
              </div>
            </div>

            {/* AI Summary */}
            <div className="bg-primary/5 border border-primary/20 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="text-sm font-medium text-primary">AI Summary</span>
              </div>
              <p className="text-sm text-muted-foreground">{aiSummary}</p>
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
            <h3 className="text-lg font-semibold text-foreground mb-4">Conversation Threads</h3>
            
            <div className="space-y-4">
              {ticket.threads.length === 0 ? (
                <p className="text-muted-foreground text-center py-4">
                  No messages yet.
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
                    <p className="text-sm text-foreground whitespace-pre-wrap">{thread.message}</p>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Status Update Panel */}
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Status Update Panel</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div className="space-y-2">
                <Label>Status</Label>
                <Select value={status} onValueChange={(value: Status) => setStatus(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="open">Open</SelectItem>
                    <SelectItem value="in-progress">In Progress</SelectItem>
                    <SelectItem value="resolved">Resolved</SelectItem>
                    <SelectItem value="closed">Closed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>Priority</Label>
                <Select value={priority} onValueChange={(value: Priority) => setPriority(value)}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Low</SelectItem>
                    <SelectItem value="medium">Medium</SelectItem>
                    <SelectItem value="high">High</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label>ETA</Label>
                <Input
                  type="date"
                  value={eta}
                  onChange={(e) => setEta(e.target.value)}
                />
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <Label>Reply to Client</Label>
                <Button 
                  variant="outline" 
                  size="sm" 
                  onClick={generateAIReply}
                  disabled={isGenerating}
                  className="gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  {isGenerating ? 'Generating...' : 'Generate AI Reply'}
                </Button>
              </div>
              <Textarea
                placeholder="Write your reply to the client..."
                value={reply}
                onChange={(e) => setReply(e.target.value)}
                rows={6}
              />
              <Button onClick={handleUpdateAndSend} disabled={isSending} className="gap-2">
                <Send className="w-4 h-4" />
                {isSending ? 'Sending...' : 'Update & Send Reply'}
              </Button>
            </div>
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
                <p className="text-sm text-muted-foreground">Client</p>
                <p className="font-medium text-foreground">{ticket.clientName}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Assigned To</p>
                <p className="font-medium text-foreground">{ticket.assignedToName || 'Unassigned'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Created</p>
                <p className="font-medium text-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-muted-foreground" />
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
                  <p className="text-sm text-muted-foreground">ETA</p>
                  <p className="font-medium text-foreground flex items-center gap-2">
                    <Clock className="w-4 h-4 text-warning" />
                    {format(new Date(ticket.eta), 'MMM dd, yyyy')}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminTicketDetails;
