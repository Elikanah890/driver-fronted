import { useState } from "react";
import { motion } from "framer-motion";
import { Upload, Send, Image as ImageIcon, Video } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const Share = () => {
  const [postText, setPostText] = useState("");
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setSelectedFiles([...selectedFiles, ...files]);
  };

  const handlePost = () => {
    if (postText.trim() || selectedFiles.length > 0) {
      toast.success("Post shared successfully!");
      setPostText("");
      setSelectedFiles([]);
    } else {
      toast.error("Please add some content to share");
    }
  };

  const recentPosts = [
    {
      id: 1,
      text: "Great day on the road! Completed 15 trips with 5-star ratings 🌟",
      timestamp: "2 hours ago",
      likes: 24,
    },
    {
      id: 2,
      text: "Achieved 1000 trips milestone! Thank you to all my amazing customers 🎉",
      timestamp: "1 day ago",
      likes: 156,
    },
    {
      id: 3,
      text: "Just earned the 'Best Driver of the Month' badge! 🏆",
      timestamp: "3 days ago",
      likes: 89,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <h1 className="text-3xl font-bold">Share</h1>

      {/* Create Post */}
      <Card>
        <CardHeader>
          <CardTitle>Share Your Achievement</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Textarea
            placeholder="What's on your mind? Share your achievements, milestones, or updates..."
            value={postText}
            onChange={(e) => setPostText(e.target.value)}
            className="min-h-[120px]"
          />

          {selectedFiles.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="px-3 py-2 bg-muted rounded-lg text-sm flex items-center gap-2"
                >
                  {file.type.startsWith("image/") ? (
                    <ImageIcon size={16} />
                  ) : (
                    <Video size={16} />
                  )}
                  {file.name}
                </div>
              ))}
            </div>
          )}

          <div className="flex items-center gap-2">
            <input
              type="file"
              id="file-upload"
              className="hidden"
              accept="image/*,video/*"
              multiple
              onChange={handleFileSelect}
            />
            <Button
              variant="outline"
              onClick={() => document.getElementById("file-upload")?.click()}
            >
              <Upload className="mr-2 h-4 w-4" />
              Upload Media
            </Button>
            <Button onClick={handlePost} className="ml-auto">
              <Send className="mr-2 h-4 w-4" />
              Post
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Recent Posts */}
      <div className="space-y-4">
        <h2 className="text-xl font-semibold">Recent Posts</h2>
        {recentPosts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card>
              <CardContent className="pt-6">
                <p className="mb-4">{post.text}</p>
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>{post.timestamp}</span>
                  <span>{post.likes} likes</span>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default Share;
