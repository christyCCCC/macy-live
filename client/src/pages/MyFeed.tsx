import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Upload, Image as ImageIcon, X, Heart, MessageCircle, Share2, 
  Send, TrendingUp, Clock, Eye, Sparkles, FolderOpen
} from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

interface Post {
  id: number;
  type: "text" | "artwork";
  content: string;
  image?: string;
  artworkTitle?: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  isLiked: boolean;
  createdAt: Date;
}

export default function MyFeed() {
  const [, setLocation] = useLocation();
  const [postContent, setPostContent] = useState("");
  const [postImage, setPostImage] = useState<string | null>(null);
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 1,
      type: "artwork",
      content: "剛完成的新作品!這次嘗試了賽博龐克風格,融合了霓虹燈效果和未來主義元素。希望大家喜歡!",
      image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800",
      artworkTitle: "賽博龐克城市",
      likes: 234,
      comments: 45,
      shares: 12,
      views: 1520,
      isLiked: false,
      createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
    },
    {
      id: 2,
      type: "text",
      content: "今天參加了線上藝術研討會,學到了很多關於 NFT 藝術的新知識。創作者們真的要跟上時代潮流!有興趣的朋友可以一起討論。",
      likes: 89,
      comments: 23,
      shares: 5,
      views: 456,
      isLiked: true,
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
    },
  ]);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPostImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePost = () => {
    if (!postContent.trim() && !postImage) {
      toast.error("請輸入內容或上傳圖片");
      return;
    }

    const newPost: Post = {
      id: Date.now(),
      type: postImage ? "artwork" : "text",
      content: postContent,
      image: postImage || undefined,
      likes: 0,
      comments: 0,
      shares: 0,
      views: 0,
      isLiked: false,
      createdAt: new Date(),
    };

    setPosts([newPost, ...posts]);
    setPostContent("");
    setPostImage(null);
    toast.success("✨ 發文成功!", {
      description: "您的動態已發布到個人頁面",
    });
  };

  const handleLike = (id: number) => {
    setPosts(posts.map(post => 
      post.id === id 
        ? { ...post, likes: post.isLiked ? post.likes - 1 : post.likes + 1, isLiked: !post.isLiked }
        : post
    ));
  };

  const formatTimeAgo = (date: Date) => {
    const diff = Date.now() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    if (hours < 1) return "剛剛";
    if (hours < 24) return `${hours} 小時前`;
    const days = Math.floor(hours / 24);
    return `${days} 天前`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold cursor-pointer"
            onClick={() => setLocation("/")}
          >
            MACY <span className="text-primary">LIVE</span>
          </motion.h1>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setLocation("/portal")}>
              創作者入口
            </Button>
            <Button variant="ghost" onClick={() => setLocation("/community")}>
              社群討論區
            </Button>
            <Button variant="ghost" onClick={() => setLocation("/my-artworks")}>
              我的作品
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Page Title */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold mb-2">我的動態</h1>
              <p className="text-muted-foreground">
                分享您的創作、想法和靈感,與全球藝術家社群互動
              </p>
            </div>

            {/* Post Creator */}
            <Card className="mb-8">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  發布動態
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <Textarea
                  placeholder="分享您的創作靈感、作品進度或藝術想法..."
                  rows={4}
                  value={postContent}
                  onChange={(e) => setPostContent(e.target.value)}
                  className="resize-none"
                />

                {postImage && (
                  <div className="relative rounded-lg overflow-hidden">
                    <img 
                      src={postImage} 
                      alt="Upload preview" 
                      className="w-full max-h-96 object-cover"
                    />
                    <Button
                      size="icon"
                      variant="destructive"
                      className="absolute top-2 right-2"
                      onClick={() => setPostImage(null)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <div className="flex gap-2">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                      id="post-image"
                    />
                    <Button variant="outline" size="sm" asChild>
                      <label htmlFor="post-image" className="cursor-pointer">
                        <ImageIcon className="w-4 h-4 mr-2" />
                        上傳圖片
                      </label>
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setLocation("/upload-artwork")}
                    >
                      <Upload className="w-4 h-4 mr-2" />
                      上傳作品
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={() => setLocation("/my-artworks")}
                    >
                      <FolderOpen className="w-4 h-4 mr-2" />
                      作品管理
                    </Button>
                  </div>
                  <Button onClick={handlePost}>
                    <Send className="w-4 h-4 mr-2" />
                    發布
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Posts List */}
            <Tabs defaultValue="all" className="space-y-6">
              <TabsList>
                <TabsTrigger value="all">全部動態</TabsTrigger>
                <TabsTrigger value="artwork">作品</TabsTrigger>
                <TabsTrigger value="text">文字</TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="space-y-6">
                <AnimatePresence>
                  {posts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Card>
                        <CardHeader>
                          <div className="flex items-start justify-between">
                            <div className="flex items-center gap-3">
                              <Avatar>
                                <AvatarImage src="" />
                                <AvatarFallback>ME</AvatarFallback>
                              </Avatar>
                              <div>
                                <p className="font-semibold">您的名稱</p>
                                <p className="text-sm text-muted-foreground">
                                  {formatTimeAgo(post.createdAt)}
                                </p>
                              </div>
                            </div>
                            {post.type === "artwork" && (
                              <Badge variant="outline" className="bg-primary/10">
                                <TrendingUp className="w-3 h-3 mr-1" />
                                作品
                              </Badge>
                            )}
                          </div>
                        </CardHeader>

                        <CardContent className="space-y-4">
                          {post.artworkTitle && (
                            <h3 className="text-xl font-bold">{post.artworkTitle}</h3>
                          )}
                          <p className="text-muted-foreground whitespace-pre-wrap">
                            {post.content}
                          </p>
                          {post.image && (
                            <div className="rounded-lg overflow-hidden">
                              <img 
                                src={post.image} 
                                alt={post.artworkTitle || "Post image"}
                                className="w-full object-cover cursor-pointer hover:scale-105 transition-transform"
                                onClick={() => post.artworkTitle && setLocation("/artist-zone")}
                              />
                            </div>
                          )}

                          {/* Stats */}
                          <div className="flex items-center gap-6 text-sm text-muted-foreground pt-2">
                            <div className="flex items-center gap-1">
                              <Eye className="w-4 h-4" />
                              {post.views}
                            </div>
                            <div className="flex items-center gap-1">
                              <Heart className="w-4 h-4" />
                              {post.likes}
                            </div>
                            <div className="flex items-center gap-1">
                              <MessageCircle className="w-4 h-4" />
                              {post.comments}
                            </div>
                            <div className="flex items-center gap-1">
                              <Share2 className="w-4 h-4" />
                              {post.shares}
                            </div>
                          </div>
                        </CardContent>

                        <CardFooter className="flex gap-2 border-t pt-4">
                          <Button
                            variant={post.isLiked ? "default" : "ghost"}
                            size="sm"
                            className="flex-1"
                            onClick={() => handleLike(post.id)}
                          >
                            <Heart className={`w-4 h-4 mr-2 ${post.isLiked ? "fill-current" : ""}`} />
                            {post.isLiked ? "已喜歡" : "喜歡"}
                          </Button>
                          <Button variant="ghost" size="sm" className="flex-1">
                            <MessageCircle className="w-4 h-4 mr-2" />
                            留言
                          </Button>
                          <Button variant="ghost" size="sm" className="flex-1">
                            <Share2 className="w-4 h-4 mr-2" />
                            分享
                          </Button>
                        </CardFooter>
                      </Card>
                    </motion.div>
                  ))}
                </AnimatePresence>

                {posts.length === 0 && (
                  <Card className="p-12 text-center">
                    <Sparkles className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground mb-4">還沒有任何動態</p>
                    <p className="text-sm text-muted-foreground">
                      開始發布您的第一則動態,與社群分享您的創作!
                    </p>
                  </Card>
                )}
              </TabsContent>

              <TabsContent value="artwork">
                <div className="space-y-6">
                  {posts.filter(p => p.type === "artwork").length === 0 ? (
                    <Card className="p-12 text-center">
                      <p className="text-muted-foreground">還沒有作品動態</p>
                    </Card>
                  ) : (
                    posts.filter(p => p.type === "artwork").map((post, index) => (
                      <Card key={post.id}>
                        {/* Same card content as above */}
                        <CardHeader>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>ME</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">您的名稱</p>
                              <p className="text-sm text-muted-foreground">
                                {formatTimeAgo(post.createdAt)}
                              </p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          {post.artworkTitle && (
                            <h3 className="text-xl font-bold mb-2">{post.artworkTitle}</h3>
                          )}
                          <p className="text-muted-foreground mb-4">{post.content}</p>
                          {post.image && (
                            <img src={post.image} alt={post.artworkTitle} className="w-full rounded-lg" />
                          )}
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>

              <TabsContent value="text">
                <div className="space-y-6">
                  {posts.filter(p => p.type === "text").length === 0 ? (
                    <Card className="p-12 text-center">
                      <p className="text-muted-foreground">還沒有文字動態</p>
                    </Card>
                  ) : (
                    posts.filter(p => p.type === "text").map((post) => (
                      <Card key={post.id}>
                        <CardHeader>
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarFallback>ME</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">您的名稱</p>
                              <p className="text-sm text-muted-foreground">
                                {formatTimeAgo(post.createdAt)}
                              </p>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-muted-foreground">{post.content}</p>
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
