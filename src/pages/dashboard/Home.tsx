import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Save, Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { toast } from "sonner";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const Home = () => {
  const [profile, setProfile] = useState({
    username: "enter username",
    fullName: "enter full name",
    email: "enter email",
    dob: "enter",
    address: "enter address",
    location: "enter  location",
    avatar: "",
  });

  const handleSave = () => {
    toast.success("Profile updated successfully!");
  };

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile({ ...profile, avatar: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const customerRating = [
    { name: "Obedience", value: 85, stars: 4 },
    { name: "Vehicle Cleanliness", value: 92, stars: 5 },
    { name: "Discipline", value: 78, stars: 4 },
  ];

  const realTimeRating = [
    { name: "Trip Cancellations", value: 95, stars: 5 },
    { name: "Professionalism", value: 88, stars: 4 },
    { name: "Courtesy", value: 90, stars: 5 },
  ];

  const RatingCard = ({ title, value, stars }: { title: string; value: number; stars: number }) => {
    const data = [
      { name: "Rating", value: value },
      { name: "Remaining", value: 100 - value },
    ];

    return (
      <Card className="w-full">
        <CardContent className="p-6 flex flex-col items-center">
          <h3 className="text-lg font-semibold mb-4">{title}</h3>
          <div className="relative w-32 h-32">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={data}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={60}
                  dataKey="value"
                  startAngle={90}
                  endAngle={-270}
                >
                  <Cell fill="hsl(var(--primary))" />
                  <Cell fill="hsl(var(--muted))" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold">{value}%</span>
            </div>
          </div>
          <div className="flex gap-1 mt-4">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-5 h-5 ${
                  i < stars ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                }`}
              />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold mb-6">Profile & Ratings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Center - Rating Charts */}
        <div className="lg:col-span-3 space-y-6">
          {/* Customer Rating */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-center">Customer Rating</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {customerRating.map((rating) => (
                <RatingCard
                  key={rating.name}
                  title={rating.name}
                  value={rating.value}
                  stars={rating.stars}
                />
              ))}
            </div>
          </div>

          {/* Real-Time Rating */}
          <div>
            <h2 className="text-2xl font-bold mb-4 text-center">Real-Time Rating</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {realTimeRating.map((rating) => (
                <RatingCard
                  key={rating.name}
                  title={rating.name}
                  value={rating.value}
                  stars={rating.stars}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right Side - Profile */}
        <div className="space-y-6">
          {/* Profile Picture */}
          <Card>
            <CardHeader>
              <CardTitle>Profile Picture</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col items-center space-y-4">
              <Avatar className="w-32 h-32">
                <AvatarImage src={profile.avatar} />
                <AvatarFallback className="text-2xl">
                  {profile.fullName
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <input
                  type="file"
                  id="avatar-upload"
                  className="hidden"
                  accept="image/*"
                  onChange={handleAvatarUpload}
                />
                <Button
                  variant="outline"
                  onClick={() => document.getElementById("avatar-upload")?.click()}
                >
                  <Upload className="mr-2 h-4 w-4" />
                  Upload Photo
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Personal Information */}
          <Card>
            <CardHeader>
              <CardTitle>Personal Information</CardTitle>
            </CardHeader>
            <CardContent>
              <form className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="username">Username</Label>
                  <Input
                    id="username"
                    value={profile.username}
                    onChange={(e) =>
                      setProfile({ ...profile, username: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={profile.fullName}
                    onChange={(e) =>
                      setProfile({ ...profile, fullName: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={profile.email}
                    onChange={(e) =>
                      setProfile({ ...profile, email: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dob">Date of Birth</Label>
                  <Input
                    id="dob"
                    type="date"
                    value={profile.dob}
                    onChange={(e) =>
                      setProfile({ ...profile, dob: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={profile.address}
                    onChange={(e) =>
                      setProfile({ ...profile, address: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={profile.location}
                    onChange={(e) =>
                      setProfile({ ...profile, location: e.target.value })
                    }
                  />
                </div>
                <Button onClick={handleSave} type="button" className="w-full">
                  <Save className="mr-2 h-4 w-4" />
                  Save Changes
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </motion.div>
  );
};

export default Home;
