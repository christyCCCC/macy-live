import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Clock, Flame, Gavel, Heart, TrendingUp, Users } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";

interface Artwork {
  id: number;
  title: string;
  artist: string;
  artistAvatar: string;
  image: string;
  currentBid: number;
  minBid: number;
  endTime: Date;
  bids: number;
  likes: number;
  category: string;
  isHot: boolean;
}

export default function ArtistZone() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  // 模擬拍賣作品數據
  const artworks: Artwork[] = [
    {
      id: 1,
      title: "數位夢境 #001",
      artist: "Luna Art",
      artistAvatar: "L",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
      currentBid: 15000,
      minBid: 500,
      endTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
      bids: 23,
      likes: 156,
      category: "數位藝術",
      isHot: true,
    },
    {
      id: 2,
      title: "抽象宇宙",
      artist: "Neo Creator",
      artistAvatar: "N",
      image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800",
      currentBid: 8500,
      minBid: 300,
      endTime: new Date(Date.now() + 5 * 60 * 60 * 1000),
      bids: 15,
      likes: 89,
      category: "抽象畫",
      isHot: false,
    },
    {
      id: 3,
      title: "賽博龐克城市",
      artist: "Cyber Vision",
      artistAvatar: "C",
      image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800",
      currentBid: 22000,
      minBid: 1000,
      endTime: new Date(Date.now() + 1 * 60 * 60 * 1000),
      bids: 45,
      likes: 234,
      category: "3D藝術",
      isHot: true,
    },
    {
      id: 4,
      title: "光影交織",
      artist: "Pixel Master",
      artistAvatar: "P",
      image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=800",
      currentBid: 5200,
      minBid: 200,
      endTime: new Date(Date.now() + 8 * 60 * 60 * 1000),
      bids: 8,
      likes: 67,
      category: "攝影",
      isHot: false,
    },
    {
      id: 5,
      title: "NFT 收藏系列",
      artist: "Crypto Artist",
      artistAvatar: "C",
      image: "https://images.unsplash.com/photo-1634973357973-f2ed2657db3c?w=800",
      currentBid: 35000,
      minBid: 2000,
      endTime: new Date(Date.now() + 3 * 60 * 60 * 1000),
      bids: 67,
      likes: 412,
      category: "NFT",
      isHot: true,
    },
    {
      id: 6,
      title: "東方美學",
      artist: "Zen Master",
      artistAvatar: "Z",
      image: "https://images.unsplash.com/photo-1578926078433-e28e4e99b0b5?w=800",
      currentBid: 12000,
      minBid: 600,
      endTime: new Date(Date.now() + 6 * 60 * 60 * 1000),
      bids: 19,
      likes: 145,
      category: "傳統藝術",
      isHot: false,
    },
  ];

  const categories = ["all", "數位藝術", "抽象畫", "3D藝術", "攝影", "NFT", "傳統藝術"];

  const filteredArtworks = selectedCategory === "all" 
    ? artworks 
    : artworks.filter(art => art.category === selectedCategory);

  const formatTimeLeft = (endTime: Date) => {
    const diff = endTime.getTime() - Date.now();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}小時 ${minutes}分`;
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
            <Button variant="ghost" onClick={() => setLocation("/explore")}>
              探索
            </Button>
            <Button variant="ghost" onClick={() => setLocation("/ranking")}>
              排行榜
            </Button>
            <Button onClick={() => setLocation("/portal")}>
              創作者入口
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-purple-500/10 to-background"></div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Gavel className="w-3 h-3 mr-1" />
              藝術家專區
            </Badge>
            <h1 className="text-5xl font-bold mb-6">
              發現獨特藝術 <span className="text-primary">競標收藏</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8">
              探索來自全球藝術家的精選作品,參與即時競標,收藏獨一無二的創作
            </p>
            <div className="flex items-center justify-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span><strong>1,234</strong> 位藝術家</span>
              </div>
              <div className="flex items-center gap-2">
                <Gavel className="w-5 h-5 text-primary" />
                <span><strong>5,678</strong> 件作品</span>
              </div>
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                <span><strong>$2.5M</strong> 總交易額</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="border-b border-border bg-card/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2 overflow-x-auto">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="whitespace-nowrap"
              >
                {category === "all" ? "全部" : category}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Artworks Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtworks.map((artwork, index) => (
              <motion.div
                key={artwork.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="overflow-hidden hover:shadow-lg transition-all group">
                  <div className="relative aspect-square overflow-hidden">
                    <img 
                      src={artwork.image} 
                      alt={artwork.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    {artwork.isHot && (
                      <Badge className="absolute top-3 left-3 bg-red-500 text-white border-0">
                        <Flame className="w-3 h-3 mr-1" />
                        熱門
                      </Badge>
                    )}
                    <Button
                      size="icon"
                      variant="ghost"
                      className="absolute top-3 right-3 bg-black/50 hover:bg-black/70 text-white"
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <CardHeader>
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-sm font-bold">
                        {artwork.artistAvatar}
                      </div>
                      <div>
                        <CardTitle className="text-lg">{artwork.title}</CardTitle>
                        <CardDescription>{artwork.artist}</CardDescription>
                      </div>
                    </div>
                    <Badge variant="outline" className="w-fit">
                      {artwork.category}
                    </Badge>
                  </CardHeader>

                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">當前出價</span>
                        <span className="text-2xl font-bold text-primary">
                          ${artwork.currentBid.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-muted-foreground">最低加價</span>
                        <span className="font-medium">${artwork.minBid}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Clock className="w-4 h-4" />
                        <span>{formatTimeLeft(artwork.endTime)} 後結束</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="flex items-center gap-1">
                          <Gavel className="w-4 h-4" />
                          {artwork.bids} 次出價
                        </span>
                        <span className="flex items-center gap-1">
                          <Heart className="w-4 h-4" />
                          {artwork.likes} 人喜歡
                        </span>
                      </div>
                    </div>
                  </CardContent>

                  <CardFooter className="flex gap-2">
                    <Button className="flex-1" variant="outline">
                      查看詳情
                    </Button>
                    <Button className="flex-1">
                      立即出價
                    </Button>
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 to-purple-500/10">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold mb-6">
              成為 MACY LIVE 藝術家
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              上傳您的作品,設定拍賣條件,讓全球收藏家發現您的創作價值
            </p>
            <Button size="lg" onClick={() => setLocation("/portal")}>
              立即加入創作者行列
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
