import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Paperclip, Image, Video, Bell } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const Messages = () => {
  const [message, setMessage] = useState("");
  const [activeChat, setActiveChat] = useState(0);

  const notifications = [
    { id: 1, title: "New trip request", time: "2 min ago", unread: true },
    { id: 2, title: "Rating received", time: "1 hour ago", unread: true },
    { id: 3, title: "Payment confirmed", time: "3 hours ago", unread: false },
    { id: 4, title: "Trip completed", time: "5 hours ago", unread: false },
  ];

  const chats = [
    {
      id: 0,
      name: "Sarah Johnson",
      avatar: "",
      lastMessage: "Thank you for the ride!",
      time: "10:30 AM",
      unread: 2,
    },
    {
      id: 1,
      name: "Mike Chen",
      avatar: "",
      lastMessage: "Are you available?",
      time: "9:15 AM",
      unread: 1,
    },
    {
      id: 2,
      name: "Emma Wilson",
      avatar: "",
      lastMessage: "Great service!",
      time: "Yesterday",
      unread: 0,
    },
  ];

  const messages = [
    {
      id: 1,
      text: "Hi! I need a ride to the airport.",
      sender: "customer",
      time: "10:25 AM",
    },
    {
      id: 2,
      text: "Sure! I'll be there in 10 minutes.",
      sender: "driver",
      time: "10:26 AM",
    },
    {
      id: 3,
      text: "Perfect, I'll wait outside.",
      sender: "customer",
      time: "10:27 AM",
    },
    {
      id: 4,
      text: "Thank you for the ride!",
      sender: "customer",
      time: "10:30 AM",
    },
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle send message
      setMessage("");
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <h1 className="text-3xl font-bold mb-6">Messages</h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-12rem)]">
        {/* Notifications */}
        <Card className="p-4 overflow-y-auto">
          <div className="flex items-center gap-2 mb-4">
            <Bell size={20} />
            <h2 className="font-semibold">Notifications</h2>
          </div>
          <div className="space-y-2">
            {notifications.map((notif) => (
              <motion.div
                key={notif.id}
                whileHover={{ scale: 1.02 }}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  notif.unread ? "bg-primary/10" : "bg-muted/50"
                }`}
              >
                <div className="flex items-start justify-between">
                  <p className="text-sm font-medium">{notif.title}</p>
                  {notif.unread && (
                    <Badge variant="default" className="h-5 w-5 p-0 flex items-center justify-center">
                      •
                    </Badge>
                  )}
                </div>
                <p className="text-xs text-muted-foreground mt-1">{notif.time}</p>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Chat List */}
        <Card className="p-4 overflow-y-auto">
          <h2 className="font-semibold mb-4">Chats</h2>
          <div className="space-y-2">
            {chats.map((chat) => (
              <motion.div
                key={chat.id}
                whileHover={{ scale: 1.02 }}
                onClick={() => setActiveChat(chat.id)}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  activeChat === chat.id ? "bg-primary/10" : "bg-muted/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarImage src={chat.avatar} />
                    <AvatarFallback>
                      {chat.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium truncate">{chat.name}</p>
                      {chat.unread > 0 && (
                        <Badge variant="default" className="ml-2">
                          {chat.unread}
                        </Badge>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">
                      {chat.lastMessage}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>

        {/* Chat Interface */}
        <Card className="lg:col-span-2 flex flex-col">
          {/* Chat Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-3">
              <Avatar>
                <AvatarImage src={chats[activeChat].avatar} />
                <AvatarFallback>
                  {chats[activeChat].name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="font-medium">{chats[activeChat].name}</p>
                <p className="text-sm text-muted-foreground">Active now</p>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${
                  msg.sender === "driver" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                    msg.sender === "driver"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted"
                  }`}
                >
                  <p>{msg.text}</p>
                  <p className="text-xs mt-1 opacity-70">{msg.time}</p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Paperclip size={20} />
              </Button>
              <Button variant="ghost" size="icon">
                <Image size={20} />
              </Button>
              <Button variant="ghost" size="icon">
                <Video size={20} />
              </Button>
              <Input
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage}>
                <Send size={20} />
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </motion.div>
  );
};

export default Messages;
