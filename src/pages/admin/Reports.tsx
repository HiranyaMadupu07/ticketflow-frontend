import React from 'react';
import { Clock, TrendingUp, Calendar, BarChart3 } from 'lucide-react';
import { getReportsData } from '@/data/mockData';
import StatCard from '@/components/common/StatCard';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
} from 'recharts';

const Reports: React.FC = () => {
  const reportsData = getReportsData();

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Reports & Analytics</h1>
        <p className="text-muted-foreground">Comprehensive insights into support ticket performance</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Resolved This Week"
          value={reportsData.ticketsResolvedThisWeek}
          icon={<TrendingUp className="w-6 h-6" />}
          variant="success"
          trend={{ value: 15, isPositive: true }}
        />
        <StatCard
          title="Resolved This Month"
          value={reportsData.ticketsResolvedThisMonth}
          icon={<Calendar className="w-6 h-6" />}
          variant="primary"
        />
        <StatCard
          title="Avg Resolution Time"
          value={reportsData.avgResolutionTime}
          icon={<Clock className="w-6 h-6" />}
          variant="warning"
          trend={{ value: 10, isPositive: true }}
        />
        <StatCard
          title="Total Categories"
          value={4}
          icon={<BarChart3 className="w-6 h-6" />}
          variant="default"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Tickets Trend */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Tickets Resolved per Day</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={reportsData.last7Days}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
              <Line
                type="monotone"
                dataKey="resolved"
                stroke="hsl(142, 76%, 36%)"
                strokeWidth={3}
                dot={{ fill: 'hsl(142, 76%, 36%)', strokeWidth: 2 }}
              />
              <Line
                type="monotone"
                dataKey="created"
                stroke="hsl(217, 91%, 60%)"
                strokeWidth={3}
                dot={{ fill: 'hsl(217, 91%, 60%)', strokeWidth: 2 }}
              />
              <Legend />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Priority Distribution */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Priority Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={reportsData.priorityDistribution}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={5}
                dataKey="value"
              >
                {reportsData.priorityDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Category Distribution */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Category Breakdown</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reportsData.categoryDistribution} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis type="number" stroke="hsl(var(--muted-foreground))" />
              <YAxis dataKey="name" type="category" stroke="hsl(var(--muted-foreground))" width={80} />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                {reportsData.categoryDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Comparison */}
        <div className="bg-card rounded-xl border border-border p-6 shadow-card">
          <h3 className="text-lg font-semibold text-foreground mb-4">Created vs Resolved</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={reportsData.last7Days}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="date" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'hsl(var(--card))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '8px',
                }}
              />
              <Bar dataKey="created" fill="hsl(217, 91%, 60%)" name="Created" radius={[4, 4, 0, 0]} />
              <Bar dataKey="resolved" fill="hsl(142, 76%, 36%)" name="Resolved" radius={[4, 4, 0, 0]} />
              <Legend />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="gradient-primary rounded-xl p-6 text-white">
          <h4 className="text-lg font-semibold mb-2">Performance Overview</h4>
          <p className="text-white/80 text-sm">
            This week shows a 15% improvement in resolution time compared to last week.
            High priority tickets are being resolved within the SLA targets.
          </p>
        </div>
        <div className="gradient-success rounded-xl p-6 text-white">
          <h4 className="text-lg font-semibold mb-2">Top Achievement</h4>
          <p className="text-white/80 text-sm">
            98% of high priority tickets were resolved within 24 hours this month.
            Team efficiency is at an all-time high.
          </p>
        </div>
        <div className="gradient-warning rounded-xl p-6 text-white">
          <h4 className="text-lg font-semibold mb-2">Areas to Focus</h4>
          <p className="text-white/80 text-sm">
            Feature request tickets have increased by 20%. Consider scheduling a review
            meeting to prioritize the backlog.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Reports;
