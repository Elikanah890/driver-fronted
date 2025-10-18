import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TrendingUp, Users, DollarSign, AlertTriangle } from "lucide-react";
import {
  LineChart,
  Line,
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
} from "recharts";

const Analytics = () => {
  // Sample data
  const tripsData = [
    { month: "Jan", trips: 65 },
    { month: "Feb", trips: 78 },
    { month: "Mar", trips: 90 },
    { month: "Apr", trips: 81 },
    { month: "May", trips: 95 },
    { month: "Jun", trips: 88 },
    { month: "Jul", trips: 102 },
    { month: "Aug", trips: 97 },
    { month: "Sep", trips: 105 },
    { month: "Oct", trips: 112 },
    { month: "Nov", trips: 98 },
    { month: "Dec", trips: 115 },
  ];

  const customerGrowth = [
    { month: "Jan", customers: 45 },
    { month: "Feb", customers: 52 },
    { month: "Mar", customers: 61 },
    { month: "Apr", customers: 58 },
    { month: "May", customers: 70 },
    { month: "Jun", customers: 75 },
  ];

  const ratingDistribution = [
    { name: "5 Stars", value: 450, color: "hsl(var(--chart-3))" },
    { name: "4 Stars", value: 280, color: "hsl(var(--chart-1))" },
    { name: "3 Stars", value: 120, color: "hsl(var(--chart-4))" },
    { name: "2 Stars", value: 45, color: "hsl(var(--chart-5))" },
    { name: "1 Star", value: 25, color: "hsl(var(--destructive))" },
  ];

  const stats = [
    {
      title: "Average Order Value",
      value: "Tsh45.50",
      icon: DollarSign,
      trend: "+12.5%",
      color: "text-success",
    },
    {
      title: "Permanent Customers",
      value: "234",
      icon: Users,
      trend: "+8.2%",
      color: "text-primary",
    },
    {
      title: "Unique Customers",
      value: "892",
      icon: TrendingUp,
      trend: "+15.3%",
      color: "text-accent",
    },
    {
      title: "Total Accidents",
      value: "2",
      icon: AlertTriangle,
      trend: "-50%",
      color: "text-warning",
    },
  ];

  const newCustomers = [
    { name: "elkana", date: "2024-01-15", trips: 5 },
    { name: "jerry", date: "2024-01-14", trips: 3 },
    { name: "daviso", date: "2024-01-13", trips: 7 },
    { name: "jose", date: "2024-01-12", trips: 4 },
    { name: "rubavu", date: "2024-01-11", trips: 6 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h1 className="text-3xl font-bold">Analytics</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={stat.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">
                    {stat.title}
                  </CardTitle>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <p className={`text-xs ${stat.color}`}>{stat.trend} from last month</p>
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Total Trips Per Year</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={tripsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="trips"
                  stroke="hsl(var(--primary))"
                  strokeWidth={2}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Customer Growth</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={customerGrowth}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="customers" fill="hsl(var(--accent))" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Rating Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ratingDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) =>
                    `${name}: ${(percent * 100).toFixed(0)}%`
                  }
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {ratingDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>New Customers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {newCustomers.map((customer, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                >
                  <div>
                    <p className="font-medium">{customer.name}</p>
                    <p className="text-sm text-muted-foreground">{customer.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-primary">{customer.trips}</p>
                    <p className="text-xs text-muted-foreground">trips</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </motion.div>
  );
};

export default Analytics;
