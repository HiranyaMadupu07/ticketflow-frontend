import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { TicketProvider } from "@/context/TicketContext";

// Layouts
import DashboardLayout from "@/components/layout/DashboardLayout";

// Pages
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import NotFound from "@/pages/NotFound";

// Client Pages
import ClientDashboard from "@/pages/client/ClientDashboard";
import RaiseTicket from "@/pages/client/RaiseTicket";
import MyTickets from "@/pages/client/MyTickets";
import TicketDetails from "@/pages/client/TicketDetails";
import HelpFAQs from "@/pages/client/HelpFAQs";

// Admin Pages
import AdminDashboard from "@/pages/admin/AdminDashboard";
import AllTickets from "@/pages/admin/AllTickets";
import TicketsByPriority from "@/pages/admin/TicketsByPriority";
import TicketsByStatus from "@/pages/admin/TicketsByStatus";
import AdminTicketDetails from "@/pages/admin/AdminTicketDetails";
import Reports from "@/pages/admin/Reports";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <TicketProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              {/* Client Routes */}
              <Route element={<DashboardLayout requiredRole="client" />}>
                <Route path="/client/dashboard" element={<ClientDashboard />} />
                <Route path="/client/raise-ticket" element={<RaiseTicket />} />
                <Route path="/client/my-tickets" element={<MyTickets />} />
                <Route path="/client/tickets/:id" element={<TicketDetails />} />
                <Route path="/client/help" element={<HelpFAQs />} />
              </Route>

              {/* Admin Routes */}
              <Route element={<DashboardLayout requiredRole="admin" />}>
                <Route path="/admin/dashboard" element={<AdminDashboard />} />
                <Route path="/admin/tickets" element={<AllTickets />} />
                <Route path="/admin/tickets/priority" element={<TicketsByPriority />} />
                <Route path="/admin/tickets/status" element={<TicketsByStatus />} />
                <Route path="/admin/tickets/:id" element={<AdminTicketDetails />} />
                <Route path="/admin/reports" element={<Reports />} />
              </Route>

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </TicketProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
