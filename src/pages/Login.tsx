import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Ticket, Mail, Lock, ArrowRight } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';

const Login: React.FC = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  const { user, isAuthenticated } = useAuth();

  React.useEffect(() => {
    if (isAuthenticated && user) {
      navigate(user.role === 'admin' ? '/admin/dashboard' : '/client/dashboard', { replace: true });
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsLoading(true);

  const success = await login(email, password);

  if (success) {
    toast({
      title: 'Welcome back!',
      description: 'Successfully logged in.',
    });

    // navigate based on AUTH CONTEXT user (MongoDB-backed)
    const loggedInUser = user;
    const role = loggedInUser?.role || 'client';

    navigate(
      role === 'admin' ? '/admin/dashboard' : '/client/dashboard',
      { replace: true }
    );
  } else {
    toast({
      title: 'Login failed',
      description: 'Invalid credentials or user not found.',
      variant: 'destructive',
    });
  }

  setIsLoading(false);
};


  return (
    <div className="min-h-screen bg-background flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 gradient-primary p-12 flex-col justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <Ticket className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">TicketFlow</h1>
            <p className="text-sm text-white/70">by Innovatechs</p>
          </div>
        </div>
        
        <div className="space-y-6">
          <h2 className="text-4xl font-bold text-white leading-tight">
            Streamline Your<br />Customer Support
          </h2>
          <p className="text-lg text-white/80 max-w-md">
            Manage support tickets efficiently with AI-powered drafting, 
            real-time tracking, and comprehensive analytics.
          </p>
          {/* <div className="flex gap-4">
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-3xl font-bold text-white">500+</p>
              <p className="text-sm text-white/70">Tickets Resolved</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-3xl font-bold text-white">98%</p>
              <p className="text-sm text-white/70">Satisfaction Rate</p>
            </div>
            <div className="bg-white/10 rounded-lg p-4">
              <p className="text-3xl font-bold text-white">2.5h</p>
              <p className="text-sm text-white/70">Avg Response Time</p>
            </div>
          </div> */}
        </div>

        <p className="text-sm text-white/60">
          © {new Date().getFullYear()} Innovatechs. All rights reserved.
        </p>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-8">
        <div className="w-full max-w-lg sm:mx-auto space-y-8">
          <div className="text-center lg:text-left">
            <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                <Ticket className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold text-foreground">TicketFlow</span>
            </div>
            <h2 className="text-3xl font-bold text-foreground">Welcome back</h2>
            <p className="mt-2 text-muted-foreground">
              Sign in to your account to continue
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={isLoading}>
              {isLoading ? 'Signing in...' : 'Sign in'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>

          {/* <div className="bg-muted rounded-lg p-4 space-y-2">
            <p className="text-sm font-medium text-foreground">Demo Credentials:</p>
            <div className="text-sm text-muted-foreground space-y-1">
              <p><strong>Client:</strong> client@demo.com / password</p>
              <p><strong>Admin:</strong> admin@innovatechs.com / password</p>
            </div>
          </div> */}
          <p className="text-sm text-center">
            Don't have an account? <Link to="/signup" className="text-primary font-medium">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;

