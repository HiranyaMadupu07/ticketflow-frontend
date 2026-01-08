import React from 'react';
import { Ticket } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-card border-t border-border py-6 px-6 mt-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center">
            <Ticket className="w-4 h-4 text-primary-foreground" />
          </div>
          <span className="font-semibold text-foreground">TicketFlow</span>
        </div>
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} Innovatechs. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
