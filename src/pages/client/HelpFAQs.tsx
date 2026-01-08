import React from 'react';
import { HelpCircle, Mail, Phone, MessageCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';

const HelpFAQs: React.FC = () => {
  const faqs = [
    {
      question: 'How do I create a new support ticket?',
      answer: 'Navigate to the "Raise Ticket" page from the sidebar. Fill in the required details including title, category, priority, and a detailed description of your issue. You can also attach relevant files. Click "Submit Ticket" to create your ticket.',
    },
    {
      question: 'What are the different priority levels?',
      answer: 'We have three priority levels: Low (minor issues that don\'t affect operations), Medium (issues that cause inconvenience but have workarounds), and High (critical issues that severely impact your work or require immediate attention).',
    },
    {
      question: 'How long does it take to get a response?',
      answer: 'Response times depend on ticket priority. High priority tickets are typically addressed within 2-4 hours. Medium priority within 24 hours, and Low priority within 48-72 hours. Complex issues may require additional time.',
    },
    {
      question: 'Can I update or add information to an existing ticket?',
      answer: 'Yes! Go to "My Tickets", click on the ticket you want to update, and use the conversation thread to add more details. You can also attach additional files if needed.',
    },
    {
      question: 'How do I check the status of my ticket?',
      answer: 'Visit "My Tickets" to see all your tickets with their current status. You can also use the search and filter options to find specific tickets. Click on any ticket to see detailed status and conversation history.',
    },
    {
      question: 'What do the different ticket statuses mean?',
      answer: 'Open: Ticket has been received and is awaiting review. In Progress: Our team is actively working on your issue. Resolved: The issue has been fixed and is awaiting your confirmation. Closed: The ticket has been completed and closed.',
    },
    {
      question: 'How do I close a resolved ticket?',
      answer: 'When your issue is resolved, go to the ticket details page and click "Close Ticket". This confirms that the issue has been satisfactorily resolved and closes the ticket.',
    },
    {
      question: 'Can I reopen a closed ticket?',
      answer: 'If the same issue recurs, we recommend creating a new ticket with a reference to the previous ticket ID. This helps maintain clear tracking and faster resolution.',
    },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Help & FAQs</h1>
        <p className="text-muted-foreground">Find answers to commonly asked questions</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <h2 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-primary" />
              Frequently Asked Questions
            </h2>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className="text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-card rounded-xl border border-border p-6 shadow-card">
            <h3 className="text-lg font-semibold text-foreground mb-4">Need More Help?</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Can't find what you're looking for? Our support team is here to help.
            </p>
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start gap-3">
                <Mail className="w-4 h-4" />
                support@innovatechs.com
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3">
                <Phone className="w-4 h-4" />
                +1 (555) 123-4567
              </Button>
              <Button variant="outline" className="w-full justify-start gap-3">
                <MessageCircle className="w-4 h-4" />
                Live Chat (9AM - 6PM)
              </Button>
            </div>
          </div>

          <div className="gradient-primary rounded-xl p-6 text-white">
            <h3 className="text-lg font-semibold mb-2">Quick Tips</h3>
            <ul className="text-sm text-white/90 space-y-2">
              <li>• Include screenshots for visual issues</li>
              <li>• Provide steps to reproduce bugs</li>
              <li>• Check existing tickets before creating new ones</li>
              <li>• Use clear, descriptive titles</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HelpFAQs;
