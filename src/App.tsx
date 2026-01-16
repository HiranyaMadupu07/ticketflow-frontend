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
              <Route path="/client" element={<DashboardLayout requiredRole="client" />}>
                <Route path="dashboard" element={<ClientDashboard />} />
                <Route path="raise-ticket" element={<RaiseTicket />} />
                <Route path="my-tickets" element={<MyTickets />} />
                <Route path="my-tickets/:id" element={<TicketDetails />} />
                <Route path="help" element={<HelpFAQs />} />
              </Route>

              {/* Admin Routes */}
              <Route path="/admin" element={<DashboardLayout requiredRole="admin" />}>
                <Route path="dashboard" element={<AdminDashboard />} />
                <Route path="tickets" element={<AllTickets />} />
                <Route path="tickets/priority" element={<TicketsByPriority />} />
                <Route path="tickets/status" element={<TicketsByStatus />} />
                <Route path="tickets/:id" element={<AdminTicketDetails />} />
                <Route path="reports" element={<Reports />} />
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
