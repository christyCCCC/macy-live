import { useState } from "react";
import { LiveRoomCard } from "@/components/LiveRoomCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Trophy, Flame, Star, TrendingUp, ChevronRight } from "lucide-react";

// Mock data for live rooms
const MOCK_LIVE_ROOMS = [
  {
    id: "1",
    title: "爵士之夜 - 即興演奏會",
    streamer: "Jazz Master",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=jazz",
    thumbnail: "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=800&h=450&fit=crop",
    viewers: 2340,
    category: "音樂",
    tags: ["爵士", "即興"],
  },
  {
    id: "2",
    title: "水彩風景畫教學",
    streamer: "Art Studio",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=art",
    thumbnail: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=800&h=450&fit=crop",
    viewers: 1850,
    category: "藝術",
    tags: ["水彩", "教學"],
  },
  {
    id: "3",
    title: "現代舞工作坊",
    streamer: "Dance Flow",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=dance",
    thumbnail: "https://images.unsplash.com/photo-1508700929628-666bc8bd84ea?w=800&h=450&fit=crop",
    viewers: 3120,
    category: "舞蹈",
    tags: ["現代舞", "工作坊"],
  },
  {
    id: "4",
    title: "獨立音樂現場",
    streamer: "Indie Band",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=indie",
    thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=450&fit=crop",
    viewers: 4560,
    category: "音樂",
    tags: ["獨立音樂", "現場"],
  },
  {
    id: "5",
    title: "街頭藝術創作",
    streamer: "Street Artist",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=street",
    thumbnail: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=800&h=450&fit=crop",
    viewers: 1290,
    category: "藝術",
    tags: ["街頭藝術", "塗鴉"],
  },
  {
    id: "6",
    title: "古典鋼琴演奏",
    streamer: "Piano Virtuoso",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=piano",
    thumbnail: "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=800&h=450&fit=crop",
    viewers: 2890,
    category: "音樂",
    tags: ["古典", "鋼琴"],
  },
];

const CATEGORIES = [
  { id: "all", label: "全部", icon: TrendingUp },
  { id: "music", label: "音樂", icon: "🎵" },
  { id: "art", label: "藝術", icon: "🎨" },
  { id: "dance", label: "舞蹈", icon: "💃" },
  { id: "performance", label: "表演", icon: "🎭" },
  { id: "craft", label: "手工藝", icon: "✂️" },
];

const CONTESTS = [
  {
    id: "1",
    title: "年度最佳新人獎",
    description: "發掘最具潛力的新創作者",
    prize: "NT$ 100,000",
    participants: 156,
    endDate: "2025-12-31",
    color: "from-yellow-500 to-orange-600",
  },
  {
    id: "2",
    title: "音樂創作大賽",
    description: "展現你的音樂才華",
    prize: "NT$ 50,000",
    participants: 89,
    endDate: "2025-11-30",
    color: "from-purple-500 to-pink-600",
  },
  {
    id: "3",
    title: "藝術挑戰賽",
    description: "用藝術改變世界",
    prize: "NT$ 30,000",
    participants: 124,
    endDate: "2025-11-15",
    color: "from-cyan-500 to-blue-600",
  },
];

export default function Live() {
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredRooms = selectedCategory === "all" 
    ? MOCK_LIVE_ROOMS 
    : MOCK_LIVE_ROOMS.filter(room => {
        const categoryMap: Record<string, string> = {
          music: "音樂",
          art: "藝術",
          dance: "舞蹈",
        };
        return room.category === categoryMap[selectedCategory];
      });

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Hero Banner */}
        <div className="relative h-[300px] sm:h-[400px] rounded-2xl overflow-hidden mb-8">
          <img
            src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&h=400&fit=crop"
            alt="Featured"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end">
            <div className="p-6 sm:p-8">
              <Badge className="bg-red-600 hover:bg-red-600 text-foreground mb-3">
                <span className="animate-pulse mr-1">●</span>
                精選直播
              </Badge>
              <h1 className="text-3xl sm:text-5xl font-bold text-foreground mb-2">
                探索精彩直播
              </h1>
              <p className="text-muted-foreground text-lg">
                與全球創作者即時互動,體驗藝術的魅力
              </p>
            </div>
          </div>
        </div>

        {/* Category Navigation */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {CATEGORIES.map((category) => {
            const Icon = typeof category.icon === "string" ? null : category.icon;
            return (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category.id)}
                className={
                  selectedCategory === category.id
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground border-none"
                    : "border-border text-foreground hover:bg-accent"
                }
              >
                {Icon ? <Icon className="h-4 w-4 mr-2" /> : <span className="mr-2">{category.icon}</span>}
                {category.label}
              </Button>
            );
          })}
        </div>

        {/* Contests Section */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Trophy className="h-6 w-6 text-yellow-500" />
              <h2 className="text-2xl font-bold text-foreground">競賽活動</h2>
            </div>
            <Button variant="ghost" size="sm" className="text-primary hover:text-primary/80">
              查看全部
              <ChevronRight className="h-4 w-4 ml-1" />
            </Button>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {CONTESTS.map((contest) => (
              <Card
                key={contest.id}
                className="group cursor-pointer border-border bg-card backdrop-blur-sm hover:border-primary/50 transition-all soft-shadow hover:soft-shadow-hover"
              >
                <CardContent className="p-6">
                  <div className={`w-12 h-12 bg-gradient-to-br ${contest.color} rounded-lg flex items-center justify-center mb-4`}>
                    <Trophy className="h-6 w-6 text-foreground" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-2 group-hover:text-primary transition-colors">
                    {contest.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4">{contest.description}</p>
                  <div className="flex items-center justify-between text-sm">
                    <div>
                      <span className="text-muted-foreground">獎金</span>
                      <p className="text-yellow-500 font-semibold">{contest.prize}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-muted-foreground">參賽者</span>
                      <p className="text-primary font-semibold">{contest.participants} 人</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Hot Live Rooms */}
        <section className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Flame className="h-6 w-6 text-orange-500" />
              <h2 className="text-2xl font-bold text-foreground">熱門直播間</h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredRooms.slice(0, 4).map((room) => (
              <LiveRoomCard key={room.id} {...room} />
            ))}
          </div>
        </section>

        {/* Recommended Live Rooms */}
        <section>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Star className="h-6 w-6 text-primary" />
              <h2 className="text-2xl font-bold text-foreground">推薦直播</h2>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredRooms.map((room) => (
              <LiveRoomCard key={room.id} {...room} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
