import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { motion } from "framer-motion";
import { 
  TrendingUp, Flame, Clock, Heart, MessageCircle, Share2, 
  Search, Filter, Eye, Sparkles
} from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

interface CommunityPost {
  id: number;
  author: string;
  avatar: string;
  title: string;
  content: string;
  image?: string;
  category: string;
  likes: number;
  comments: number;
  shares: number;
  views: number;
  engagement: number; // 討論度分數
  createdAt: Date;
  isHot: boolean;
}

export default function Community() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("engagement");

  const categories = ["全部", "數位藝術", "抽象畫", "3D藝術", "攝影", "NFT", "討論"];

  const [posts] = useState<CommunityPost[]>([
    {
      id: 1,
      author: "Alex Chen",
      avatar: "",
      title: "如何在 AI 時代保持藝術創作的獨特性?",
      content: "最近看到越來越多 AI 生成的藝術作品,作為傳統藝術家,我們該如何在這個時代保持自己的獨特性和價值?想聽聽大家的看法...",
      category: "討論",
      likes: 456,
      comments: 128,
      shares: 45,
      views: 3420,
      engagement: 629,
      createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
      isHot: true,
    },
    {
      id: 2,
      author: "Sarah Lin",
      avatar: "",
      title: "賽博龐克風格作品分享",
      content: "花了兩週完成的賽博龐克系列作品,融合了霓虹燈效果和未來主義元素。歡迎大家給予建議!",
      image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800",
      category: "數位藝術",
      likes: 234,
      comments: 67,
      shares: 23,
      views: 1890,
      engagement: 324,
      createdAt: new Date(Date.now() - 5 * 60 * 60 * 1000),
      isHot: true,
    },
    {
      id: 3,
      author: "Mike Wang",
      avatar: "",
      title: "NFT 藝術市場趨勢分析",
      content: "整理了 2025 年 Q1 的 NFT 藝術市場數據,發現了一些有趣的趨勢。想跟大家分享並討論...",
      category: "NFT",
      likes: 189,
      comments: 92,
      shares: 34,
      views: 2150,
      engagement: 315,
      createdAt: new Date(Date.now() - 8 * 60 * 60 * 1000),
      isHot: true,
    },
    {
      id: 4,
      author: "Emma Liu",
      avatar: "",
      title: "抽象畫創作技巧分享",
      content: "最近在研究抽象表現主義,整理了一些創作技巧和心得,希望對大家有幫助!",
      image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800",
      category: "抽象畫",
      likes: 145,
      comments: 38,
      shares: 15,
      views: 890,
      engagement: 198,
      createdAt: new Date(Date.now() - 12 * 60 * 60 * 1000),
      isHot: false,
    },
    {
      id: 5,
      author: "David Zhang",
      avatar: "",
      title: "3D 建模軟體推薦",
      content: "想請教大家都用什麼 3D 建模軟體?我現在主要用 Blender,但想嘗試其他工具...",
      category: "3D藝術",
      likes: 98,
      comments: 45,
      shares: 8,
      views: 650,
      engagement: 151,
      createdAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      isHot: false,
    },
  ]);

  const filteredPosts = posts
    .filter(post => {
      const matchesCategory = selectedCategory === "all" || post.category === selectedCategory;
      const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           post.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "engagement") return b.engagement - a.engagement;
      if (sortBy === "latest") return b.createdAt.getTime() - a.createdAt.getTime();
      if (sortBy === "popular") return b.likes - a.likes;
      return 0;
    });

  const hotPosts = posts.filter(p => p.isHot).slice(0, 3);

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
            <Button variant="ghost" onClick={() => setLocation("/my-feed")}>
              我的動態
            </Button>
            <Button variant="ghost" onClick={() => setLocation("/portal")}>
              創作者入口
            </Button>
            <Button onClick={() => setLocation("/my-feed")}>
              <Sparkles className="w-4 h-4 mr-2" />
              發布動態
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">社群討論區</h1>
            <p className="text-muted-foreground">
              探索熱門話題,與全球藝術家交流創作心得
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Filters */}
              <Card>
                <CardContent className="pt-6">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div className="flex-1 relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                      <Input
                        placeholder="搜尋話題或內容..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10"
                      />
                    </div>
                    <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                      <SelectTrigger className="w-full md:w-48">
                        <Filter className="w-4 h-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat === "全部" ? "all" : cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <Select value={sortBy} onValueChange={setSortBy}>
                      <SelectTrigger className="w-full md:w-48">
                        <TrendingUp className="w-4 h-4 mr-2" />
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="engagement">最高討論度</SelectItem>
                        <SelectItem value="latest">最新發布</SelectItem>
                        <SelectItem value="popular">最多喜歡</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Posts List */}
              <div className="space-y-6">
                {filteredPosts.map((post, index) => (
                  <motion.div
                    key={post.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-lg transition-all cursor-pointer">
                      <CardHeader>
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <Avatar>
                              <AvatarImage src={post.avatar} />
                              <AvatarFallback>{post.author[0]}</AvatarFallback>
                            </Avatar>
                            <div>
                              <p className="font-semibold">{post.author}</p>
                              <p className="text-sm text-muted-foreground">
                                {formatTimeAgo(post.createdAt)}
                              </p>
                            </div>
                          </div>
                          <div className="flex gap-2">
                            {post.isHot && (
                              <Badge variant="destructive" className="bg-gradient-to-r from-orange-500 to-red-500">
                                <Flame className="w-3 h-3 mr-1" />
                                熱門
                              </Badge>
                            )}
                            <Badge variant="outline">{post.category}</Badge>
                          </div>
                        </div>
                        <h3 className="text-xl font-bold mb-2">{post.title}</h3>
                      </CardHeader>

                      <CardContent className="space-y-4">
                        <p className="text-muted-foreground line-clamp-2">
                          {post.content}
                        </p>
                        {post.image && (
                          <div className="rounded-lg overflow-hidden">
                            <img 
                              src={post.image} 
                              alt={post.title}
                              className="w-full h-64 object-cover hover:scale-105 transition-transform"
                            />
                          </div>
                        )}

                        {/* Stats */}
                        <div className="flex items-center gap-6 text-sm text-muted-foreground pt-2">
                          <div className="flex items-center gap-1">
                            <Eye className="w-4 h-4" />
                            {post.views.toLocaleString()}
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
                            <TrendingUp className="w-4 h-4" />
                            討論度 {post.engagement}
                          </div>
                        </div>
                      </CardContent>

                      <CardFooter className="flex gap-2 border-t pt-4">
                        <Button variant="ghost" size="sm" className="flex-1">
                          <Heart className="w-4 h-4 mr-2" />
                          喜歡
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

                {filteredPosts.length === 0 && (
                  <Card className="p-12 text-center">
                    <Search className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                    <p className="text-muted-foreground">找不到符合條件的討論</p>
                  </Card>
                )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Hot Topics */}
              <Card>
                <CardHeader>
                  <h3 className="font-bold flex items-center gap-2">
                    <Flame className="w-5 h-5 text-orange-500" />
                    熱門話題
                  </h3>
                </CardHeader>
                <CardContent className="space-y-4">
                  {hotPosts.map((post, index) => (
                    <div 
                      key={post.id}
                      className="flex gap-3 cursor-pointer hover:bg-accent/50 p-2 rounded-lg transition-colors"
                    >
                      <div className="text-2xl font-bold text-primary">
                        #{index + 1}
                      </div>
                      <div className="flex-1">
                        <p className="font-medium line-clamp-2 mb-1">{post.title}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <MessageCircle className="w-3 h-3" />
                            {post.comments}
                          </span>
                          <span className="flex items-center gap-1">
                            <TrendingUp className="w-3 h-3" />
                            {post.engagement}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Categories */}
              <Card>
                <CardHeader>
                  <h3 className="font-bold">熱門分類</h3>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {categories.filter(c => c !== "全部").map((cat) => (
                      <Badge 
                        key={cat}
                        variant={selectedCategory === cat ? "default" : "outline"}
                        className="cursor-pointer"
                        onClick={() => setSelectedCategory(cat)}
                      >
                        {cat}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Stats */}
              <Card>
                <CardHeader>
                  <h3 className="font-bold">社群統計</h3>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">總討論數</span>
                    <span className="font-bold">{posts.length}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">今日新增</span>
                    <span className="font-bold text-primary">3</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">活躍用戶</span>
                    <span className="font-bold">1,234</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
