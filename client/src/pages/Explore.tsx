import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { 
  Search, 
  TrendingUp, 
  Users, 
  Eye,
  Play,
  Sparkles,
  Filter
} from "lucide-react";

export default function Explore() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between gap-4">
            <a href="/" className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              MACY LIVE
            </a>
            <div className="flex-1 max-w-2xl">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
                <Input 
                  placeholder="搜尋創作者、直播..." 
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => setLocation('/ranking')}>排行榜</Button>
              <Button onClick={() => setLocation('/portal')}>我的頻道</Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container py-8">
        {/* Categories */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <div className="flex items-center gap-3 mb-4">
            <h2 className="text-2xl font-bold">探索分類</h2>
            <Button variant="ghost" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              篩選
            </Button>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2">
            {categories.map((category, index) => (
              <Button
                key={index}
                variant={index === 0 ? "default" : "outline"}
                className={index === 0 ? "neon-glow" : ""}
              >
                <category.icon className="w-4 h-4 mr-2" />
                {category.name}
              </Button>
            ))}
          </div>
        </motion.div>

        {/* Trending Lives */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-6 h-6 text-primary" />
            <h2 className="text-2xl font-bold">熱門直播</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {trendingLives.map((live, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="overflow-hidden hover:border-primary transition-all cursor-pointer group">
                  <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                    <Badge variant="secondary" className="absolute top-2 left-2 bg-red-500 text-foreground animate-pulse">
                      <span className="w-2 h-2 bg-white rounded-full mr-2 inline-block"></span>
                      LIVE
                    </Badge>
                    <div className="absolute top-2 right-2 bg-background/80 px-2 py-1 rounded text-xs flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {live.viewers}
                    </div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/50">
                      <Play className="w-12 h-12 text-primary" />
                    </div>
                  </div>
                  <div className="p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-primary flex-shrink-0"></div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold truncate">{live.creator}</h4>
                        <p className="text-xs text-muted-foreground">{live.category}</p>
                      </div>
                    </div>
                    <p className="text-sm line-clamp-2 mb-2">{live.title}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-xs">
                        {live.tag}
                      </Badge>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Recommended Creators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-secondary" />
            <h2 className="text-2xl font-bold">推薦創作者</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {recommendedCreators.map((creator, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="p-6 text-center hover:border-secondary transition-all cursor-pointer">
                  <div className="w-20 h-20 rounded-full bg-gradient-secondary mx-auto mb-4 neon-glow-purple"></div>
                  <h4 className="font-bold mb-1">{creator.name}</h4>
                  <p className="text-sm text-muted-foreground mb-3">{creator.category}</p>
                  <div className="flex items-center justify-center gap-4 text-xs text-muted-foreground mb-4">
                    <span className="flex items-center gap-1">
                      <Users className="w-3 h-3" />
                      {creator.followers}
                    </span>
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {creator.views}
                    </span>
                  </div>
                  <Button size="sm" variant="outline" className="w-full">
                    關注
                  </Button>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

const categories = [
  { name: "全部", icon: Sparkles },
  { name: "美妝時尚", icon: Sparkles },
  { name: "遊戲電競", icon: Play },
  { name: "料理美食", icon: Sparkles },
  { name: "音樂表演", icon: Sparkles },
  { name: "運動健身", icon: TrendingUp },
  { name: "知識教育", icon: Sparkles },
  { name: "生活日常", icon: Sparkles }
];

const trendingLives = [
  {
    creator: "Macy Chen",
    category: "美妝時尚",
    title: "秋冬妝容教學 | 溫柔大地色系",
    viewers: "3.2K",
    tag: "熱門"
  },
  {
    creator: "David Lin",
    category: "遊戲電競",
    title: "英雄聯盟實況 | 衝上菁英",
    viewers: "5.8K",
    tag: "電競"
  },
  {
    creator: "Sarah Wu",
    category: "料理美食",
    title: "家常料理分享 | 30分鐘搞定晚餐",
    viewers: "2.1K",
    tag: "料理"
  },
  {
    creator: "Kevin Chen",
    category: "音樂表演",
    title: "吉他彈唱 | 點歌時間",
    viewers: "1.8K",
    tag: "音樂"
  },
  {
    creator: "Emily Wang",
    category: "運動健身",
    title: "居家健身 | 核心訓練",
    viewers: "2.5K",
    tag: "健身"
  },
  {
    creator: "Jason Liu",
    category: "知識教育",
    title: "程式設計入門 | Python基礎",
    viewers: "1.2K",
    tag: "教育"
  },
  {
    creator: "Amy Lee",
    category: "生活日常",
    title: "Vlog | 我的一天",
    viewers: "3.5K",
    tag: "生活"
  },
  {
    creator: "Tony Wu",
    category: "遊戲電競",
    title: "原神直播 | 新角色抽卡",
    viewers: "4.2K",
    tag: "遊戲"
  }
];

const recommendedCreators = [
  {
    name: "Macy Chen",
    category: "美妝時尚",
    followers: "125K",
    views: "3.2M"
  },
  {
    name: "David Lin",
    category: "遊戲電競",
    followers: "250K",
    views: "8.5M"
  },
  {
    name: "Sarah Wu",
    category: "料理美食",
    followers: "80K",
    views: "2.1M"
  },
  {
    name: "Kevin Chen",
    category: "音樂表演",
    followers: "95K",
    views: "1.8M"
  }
];
