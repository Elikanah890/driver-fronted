import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Car, BarChart3, Users, Shield } from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Car,
      title: "Driver Performance",
      description: "Track and improve your driving performance with detailed analytics",
    },
    {
      icon: BarChart3,
      title: "Real-Time Analytics",
      description: "Get instant insights into your trips, ratings, and customer feedback",
    },
    {
      icon: Users,
      title: "Customer Management",
      description: "Build lasting relationships with your customers",
    },
    {
      icon: Shield,
      title: "Safety First",
      description: "Monitor safety metrics and maintain high standards",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6 mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">
            Driverate
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            The ultimate platform for tracking and improving driver performance
          </p>
          <div className="flex gap-4 justify-center">
            <Link to="/signin">
              <Button size="lg">Sign In</Button>
            </Link>
            <Link to="/signup">
              <Button size="lg" variant="outline">
                Get Started
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 + 0.3 }}
                className="bg-card p-6 rounded-lg border border-border hover:shadow-lg transition-shadow"
              >
                <Icon className="h-12 w-12 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </motion.div>
            );
          })}
        </div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-center bg-primary/10 rounded-lg p-12"
        >
          <h2 className="text-3xl font-bold mb-4">Ready to excel?</h2>
          <p className="text-lg text-muted-foreground mb-6">
            Join thousands of drivers improving their performance daily
          </p>
          <Link to="/signup">
            <Button size="lg">Start Your Journey</Button>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

export default Index;
