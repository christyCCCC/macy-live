import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Flame, Gavel, Heart, TrendingUp, Users, SlidersHorizontal, ArrowUpDown } from "lucide-react";
import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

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

type SortOption = "newest" | "ending_soon" | "price_high" | "price_low" | "popular" | "most_bids";
type StatusFilter = "all" | "active" | "ending_soon" | "hot";

export default function ArtistZone() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [sortBy, setSortBy] = useState<SortOption>("newest");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 50000]);
  const [showFilters, setShowFilters] = useState(false);
  const [isFiltering, setIsFiltering] = useState(false);
  const [displayedCount, setDisplayedCount] = useState(0);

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
      endTime: new Date(Date.now() + 0.5 * 60 * 60 * 1000),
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

  // 篩選邏輯
  let filteredArtworks = artworks;

  // 分類篩選
  if (selectedCategory !== "all") {
    filteredArtworks = filteredArtworks.filter(art => art.category === selectedCategory);
  }

  // 狀態篩選
  if (statusFilter === "hot") {
    filteredArtworks = filteredArtworks.filter(art => art.isHot);
  } else if (statusFilter === "ending_soon") {
    const oneHour = 60 * 60 * 1000;
    filteredArtworks = filteredArtworks.filter(art => 
      art.endTime.getTime() - Date.now() < oneHour
    );
  } else if (statusFilter === "active") {
    filteredArtworks = filteredArtworks.filter(art => 
      art.endTime.getTime() > Date.now()
    );
  }

  // 價格區間篩選
  filteredArtworks = filteredArtworks.filter(art => 
    art.currentBid >= priceRange[0] && art.currentBid <= priceRange[1]
  );

  // 觸發篩選動畫
  useEffect(() => {
    setIsFiltering(true);
    const timer = setTimeout(() => setIsFiltering(false), 300);
    return () => clearTimeout(timer);
  }, [selectedCategory, statusFilter, priceRange, sortBy]);

  // 排序邏輯
  const sortedArtworks = [...filteredArtworks].sort((a, b) => {
    switch (sortBy) {
      case "price_high":
        return b.currentBid - a.currentBid;
      case "price_low":
        return a.currentBid - b.currentBid;
      case "ending_soon":
        return a.endTime.getTime() - b.endTime.getTime();
      case "popular":
        return b.likes - a.likes;
      case "most_bids":
        return b.bids - a.bids;
      case "newest":
      default:
        return b.id - a.id;
    }
  });

  // 動畫計數效果
  useEffect(() => {
    const targetCount = sortedArtworks.length;
    if (displayedCount === targetCount) return;
    
    const increment = targetCount > displayedCount ? 1 : -1;
    const timer = setInterval(() => {
      setDisplayedCount(prev => {
        const next = prev + increment;
        if ((increment > 0 && next >= targetCount) || (increment < 0 && next <= targetCount)) {
          clearInterval(timer);
          return targetCount;
        }
        return next;
      });
    }, 30);
    
    return () => clearInterval(timer);
  }, [sortedArtworks.length]);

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

      {/* Filters & Sort Bar */}
      <section className="border-b border-border bg-card/30 backdrop-blur-sm sticky top-16 z-40">
        <div className="container mx-auto px-4 py-4">
          {/* Category Filter */}
          <div className="flex items-center gap-2 overflow-x-auto mb-4 pb-2">
            {categories.map((category) => (
              <motion.div
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category)}
                  className="whitespace-nowrap"
                >
                  {category === "all" ? "全部" : category}
                </Button>
              </motion.div>
            ))}
          </div>

          {/* Advanced Filters & Sort */}
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-3 flex-wrap">
              {/* Toggle Filters Button */}
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowFilters(!showFilters)}
                  className="gap-2"
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  {showFilters ? "隱藏篩選" : "進階篩選"}
                </Button>
              </motion.div>

              {/* Status Filter */}
              <Select value={statusFilter} onValueChange={(value: StatusFilter) => setStatusFilter(value)}>
                <SelectTrigger className="w-[140px] h-9">
                  <SelectValue placeholder="狀態" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部狀態</SelectItem>
                  <SelectItem value="active">進行中</SelectItem>
                  <SelectItem value="ending_soon">即將結束</SelectItem>
                  <SelectItem value="hot">熱門</SelectItem>
                </SelectContent>
              </Select>

              {/* Results Count with Animation */}
              <motion.span 
                className="text-sm text-muted-foreground"
                key={sortedArtworks.length}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                找到 <strong className="text-primary">{displayedCount}</strong> 件作品
              </motion.span>
            </div>

            {/* Sort Options */}
            <div className="flex items-center gap-2">
              <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
              <Select value={sortBy} onValueChange={(value: SortOption) => setSortBy(value)}>
                <SelectTrigger className="w-[160px] h-9">
                  <SelectValue placeholder="排序方式" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">最新上架</SelectItem>
                  <SelectItem value="ending_soon">即將結束</SelectItem>
                  <SelectItem value="price_high">價格高到低</SelectItem>
                  <SelectItem value="price_low">價格低到高</SelectItem>
                  <SelectItem value="popular">最多喜歡</SelectItem>
                  <SelectItem value="most_bids">最多出價</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Advanced Filters Panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0, y: -20 }}
                animate={{ opacity: 1, height: "auto", y: 0 }}
                exit={{ opacity: 0, height: 0, y: -20 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
                className="mt-4 p-4 border border-border rounded-lg bg-card shadow-lg"
              >
                <div className="space-y-4">
                  {/* Price Range Filter */}
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <label className="text-sm font-medium">價格區間</label>
                      <motion.span 
                        className="text-sm font-medium text-primary"
                        key={`${priceRange[0]}-${priceRange[1]}`}
                        initial={{ scale: 1.2, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ duration: 0.2 }}
                      >
                        ${priceRange[0].toLocaleString()} - ${priceRange[1].toLocaleString()}
                      </motion.span>
                    </div>
                    <Slider
                      min={0}
                      max={50000}
                      step={1000}
                      value={priceRange}
                      onValueChange={(value) => setPriceRange(value as [number, number])}
                      className="w-full"
                    />
                    <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                      <span>$0</span>
                      <span>$50,000</span>
                    </div>
                  </div>

                  {/* Reset Filters */}
                  <div className="flex justify-end">
                    <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setSelectedCategory("all");
                          setStatusFilter("all");
                          setPriceRange([0, 50000]);
                          setSortBy("newest");
                        }}
                      >
                        重置所有篩選
                      </Button>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Artworks Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Loading Skeleton */}
          {isFiltering && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="animate-pulse"
                >
                  <div className="bg-card border border-border rounded-lg overflow-hidden">
                    <div className="aspect-square bg-muted"></div>
                    <div className="p-6 space-y-3">
                      <div className="h-4 bg-muted rounded w-3/4"></div>
                      <div className="h-3 bg-muted rounded w-1/2"></div>
                      <div className="h-8 bg-muted rounded w-full mt-4"></div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}

          {/* No Results */}
          {!isFiltering && sortedArtworks.length === 0 && (
            <motion.div 
              className="text-center py-20"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div
                initial={{ y: 20 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                  <SlidersHorizontal className="w-12 h-12 text-muted-foreground" />
                </div>
                <p className="text-xl text-muted-foreground mb-4">沒有符合條件的作品</p>
                <p className="text-sm text-muted-foreground mb-6">試試調整篩選條件或清除所有篩選</p>
              </motion.div>
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Button
                  variant="outline"
                  onClick={() => {
                    setSelectedCategory("all");
                    setStatusFilter("all");
                    setPriceRange([0, 50000]);
                  }}
                >
                  清除篩選條件
                </Button>
              </motion.div>
            </motion.div>
          )}

          {/* Artworks Grid */}
          {!isFiltering && sortedArtworks.length > 0 && (
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              {sortedArtworks.map((artwork, index) => (
                <motion.div
                  key={artwork.id}
                  initial={{ opacity: 0, y: 20, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ 
                    delay: index * 0.05,
                    duration: 0.3,
                    ease: "easeOut"
                  }}
                >
                  <Card className="overflow-hidden hover:shadow-xl hover:shadow-primary/20 transition-all duration-300 group border-border hover:border-primary/50">
                    <div className="relative aspect-square overflow-hidden">
                      <img 
                        src={artwork.image} 
                        alt={artwork.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                      {artwork.isHot && (
                        <Badge className="absolute top-3 left-3 bg-red-500 text-foreground border-0">
                          <Flame className="w-3 h-3 mr-1" />
                          熱門
                        </Badge>
                      )}
                      <motion.div
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                      >
                        <Button
                          size="icon"
                          variant="ghost"
                          className="absolute top-3 right-3 bg-background/50 hover:bg-background/70 text-foreground backdrop-blur-sm"
                        >
                          <Heart className="w-4 h-4" />
                        </Button>
                      </motion.div>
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
                      <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button className="w-full" variant="outline">
                          查看詳情
                        </Button>
                      </motion.div>
                      <motion.div className="flex-1" whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button className="w-full">
                          立即出價
                        </Button>
                      </motion.div>
                    </CardFooter>
                  </Card>
                </motion.div>
              ))}
            </motion.div>
          )}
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
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button size="lg" onClick={() => setLocation("/portal")}>
                立即加入創作者行列
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
