import { useState } from "react";
import { ArtworkCard } from "@/components/ArtworkCard";
import { Button } from "@/components/ui/button";
import { Sparkles, TrendingUp, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";

// Mock data - sorted by popularity
const MOCK_TRENDING_ARTWORKS = [
  {
    id: "4",
    title: "數位插畫 - 夢境探索",
    artist: "插畫家 D",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist4",
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&h=600&fit=crop",
    likes: 892,
    views: 5670,
    comments: 156,
    category: "數位藝術",
    price: "NT$ 12,000",
    trend: "+245%",
  },
  {
    id: "6",
    title: "街頭藝術 - 都市塗鴉",
    artist: "街頭藝術家 F",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist6",
    image: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=600&h=600&fit=crop",
    likes: 678,
    views: 4120,
    comments: 98,
    category: "街頭藝術",
    trend: "+189%",
  },
  {
    id: "2",
    title: "城市夜景 - 霓虹燈下的故事",
    artist: "攝影師 B",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist2",
    image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?w=600&h=600&fit=crop",
    likes: 567,
    views: 3240,
    comments: 89,
    category: "攝影",
    price: "NT$ 8,000",
    trend: "+156%",
  },
  {
    id: "8",
    title: "混合媒材 - 記憶拼圖",
    artist: "藝術家 H",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist8",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&h=600&fit=crop",
    likes: 523,
    views: 2980,
    comments: 72,
    category: "混合媒材",
    price: "NT$ 18,000",
    trend: "+134%",
  },
  {
    id: "5",
    title: "水彩風景 - 山水之間",
    artist: "畫家 E",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist5",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop",
    likes: 445,
    views: 2340,
    comments: 67,
    category: "繪畫",
    price: "NT$ 20,000",
    trend: "+98%",
  },
  {
    id: "7",
    title: "雕塑作品 - 時間的流動",
    artist: "雕塑家 G",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist7",
    image: "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=600&h=600&fit=crop",
    likes: 312,
    views: 1890,
    comments: 41,
    category: "雕塑",
    price: "NT$ 45,000",
    trend: "+87%",
  },
  {
    id: "1",
    title: "抽象表現主義 - 色彩的對話",
    artist: "藝術家 A",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist1",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=600&fit=crop",
    likes: 234,
    views: 1520,
    comments: 45,
    category: "抽象藝術",
    price: "NT$ 15,000",
    trend: "+76%",
  },
  {
    id: "3",
    title: "手工陶藝 - 自然之美",
    artist: "工藝師 C",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist3",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=600&fit=crop",
    likes: 189,
    views: 980,
    comments: 23,
    category: "手工藝",
    price: "NT$ 3,500",
    trend: "+65%",
  },
];

const TIME_RANGES = ["今日", "本週", "本月", "全部時間"];

export default function ExploreTrending() {
  const [selectedTimeRange, setSelectedTimeRange] = useState("本週");

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="h-8 w-8 text-yellow-400" />
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              熱門推薦
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            最受歡迎的藝術作品,由社群票選推薦
          </p>
        </div>

        {/* Time Range Filters */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {TIME_RANGES.map((range) => (
              <Button
                key={range}
                variant={selectedTimeRange === range ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedTimeRange(range)}
                className={
                  selectedTimeRange === range
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground border-none"
                    : "border-border text-foreground hover:bg-accent"
                }
              >
                {range}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            className="border-border text-foreground hover:bg-accent ml-4"
          >
            <Filter className="h-4 w-4 mr-2" />
            篩選
          </Button>
        </div>

        {/* Trending Stats Banner */}
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 backdrop-blur-sm border border-border rounded-lg p-6 mb-8 soft-shadow">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h3 className="text-foreground font-semibold text-lg mb-1">本週熱門趨勢</h3>
              <p className="text-muted-foreground text-sm">數位藝術和街頭藝術正在快速崛起</p>
            </div>
            <div className="flex items-center gap-6">
              <div>
                <p className="text-muted-foreground text-xs">總瀏覽</p>
                <p className="text-foreground font-bold text-xl">24.5K</p>
              </div>
              <div>
                <p className="text-muted-foreground text-xs">總互動</p>
                <p className="text-foreground font-bold text-xl">3.2K</p>
              </div>
              <div className="flex items-center gap-1 text-green-400">
                <TrendingUp className="h-5 w-5" />
                <span className="font-bold text-xl">+156%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Artworks Grid with Ranking */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {MOCK_TRENDING_ARTWORKS.map((artwork, index) => (
            <div key={artwork.id} className="relative">
              {/* Ranking Badge */}
              {index < 3 && (
                <div className="absolute -top-2 -left-2 z-10">
                  <Badge
                    className={`
                      text-foreground font-bold text-lg w-10 h-10 rounded-full flex items-center justify-center
                      ${index === 0 ? "bg-gradient-to-br from-yellow-400 to-yellow-600" : ""}
                      ${index === 1 ? "bg-gradient-to-br from-slate-300 to-slate-500" : ""}
                      ${index === 2 ? "bg-gradient-to-br from-orange-400 to-orange-600" : ""}
                    `}
                  >
                    {index + 1}
                  </Badge>
                </div>
              )}
              
              {/* Trend Badge */}
              <div className="absolute top-2 right-2 z-10">
                <Badge className="bg-green-600/90 hover:bg-green-600 text-foreground font-semibold">
                  <TrendingUp className="h-3 w-3 mr-1" />
                  {artwork.trend}
                </Badge>
              </div>

              <ArtworkCard {...artwork} />
            </div>
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-8">
          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-accent"
          >
            載入更多作品
          </Button>
        </div>
      </div>
    </div>
  );
}
