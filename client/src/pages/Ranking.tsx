import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { 
  Trophy, 
  TrendingUp, 
  Users, 
  DollarSign,
  Eye,
  Crown,
  Medal,
  Award
} from "lucide-react";

export default function Ranking() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <a href="/" className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              MACY LIVE
            </a>
            <div className="flex items-center gap-2">
              <Button variant="ghost" onClick={() => setLocation('/explore')}>探索</Button>
              <Button variant="ghost" onClick={() => setLocation('/portal')}>我的頻道</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="relative bg-gradient-stage py-16 overflow-hidden">

        <div className="container relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-3 mb-4">
              <Trophy className="w-12 h-12 text-primary neon-glow" />
              <h1 className="text-5xl font-bold">全球排行榜</h1>
            </div>
            <p className="text-xl text-muted-foreground">
              見證最優秀的創作者，追隨他們的成功腳步
            </p>
          </motion.div>
        </div>
        <div className="absolute top-10 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-80 h-80 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container py-12">
        {/* Top 3 Podium */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* 2nd Place */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="order-2 md:order-1"
            >
              <Card className="p-6 text-center border-2 border-secondary/50">
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 rounded-full bg-gradient-secondary mx-auto neon-glow-purple"></div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                    <Medal className="w-6 h-6 text-black" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-1">David Lin</h3>
                <p className="text-sm text-muted-foreground mb-4">遊戲電競</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">粉絲數</span>
                    <span className="font-bold">250K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">本月收入</span>
                    <span className="font-bold text-secondary">$28,500</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* 1st Place */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="order-1 md:order-2"
            >
              <Card className="p-8 text-center border-2 border-primary relative overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-primary"></div>
                <Crown className="w-8 h-8 text-primary mx-auto mb-2" />
                <div className="relative inline-block mb-4">
                  <div className="w-32 h-32 rounded-full bg-gradient-primary mx-auto neon-glow"></div>
                  <div className="absolute -top-2 -right-2 w-12 h-12 rounded-full bg-primary flex items-center justify-center">
                    <Trophy className="w-7 h-7 text-black" />
                  </div>
                </div>
                <h3 className="text-3xl font-bold mb-1">Macy Chen</h3>
                <p className="text-sm text-muted-foreground mb-4">美妝時尚</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">粉絲數</span>
                    <span className="font-bold">325K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">本月收入</span>
                    <span className="font-bold text-primary">$35,200</span>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* 3rd Place */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="order-3"
            >
              <Card className="p-6 text-center border-2 border-accent/50">
                <div className="relative inline-block mb-4">
                  <div className="w-24 h-24 rounded-full bg-gradient-to-br from-accent to-secondary mx-auto"></div>
                  <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-accent flex items-center justify-center">
                    <Award className="w-6 h-6 text-black" />
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-1">Sarah Wu</h3>
                <p className="text-sm text-muted-foreground mb-4">料理美食</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">粉絲數</span>
                    <span className="font-bold">180K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">本月收入</span>
                    <span className="font-bold text-accent">$22,800</span>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>
        </motion.div>

        {/* Ranking Tabs */}
        <Tabs defaultValue="revenue" className="mb-12">
          <TabsList className="mb-8">
            <TabsTrigger value="revenue">
              <DollarSign className="w-4 h-4 mr-2" />
              收入排行
            </TabsTrigger>
            <TabsTrigger value="followers">
              <Users className="w-4 h-4 mr-2" />
              粉絲排行
            </TabsTrigger>
            <TabsTrigger value="views">
              <Eye className="w-4 h-4 mr-2" />
              觀看排行
            </TabsTrigger>
            <TabsTrigger value="trending">
              <TrendingUp className="w-4 h-4 mr-2" />
              趨勢排行
            </TabsTrigger>
          </TabsList>

          <TabsContent value="revenue">
            <RankingList data={revenueRanking} type="revenue" />
          </TabsContent>

          <TabsContent value="followers">
            <RankingList data={followersRanking} type="followers" />
          </TabsContent>

          <TabsContent value="views">
            <RankingList data={viewsRanking} type="views" />
          </TabsContent>

          <TabsContent value="trending">
            <RankingList data={trendingRanking} type="trending" />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function RankingList({ data, type }: { data: any[], type: string }) {
  const getValueLabel = (type: string) => {
    switch(type) {
      case 'revenue': return '本月收入';
      case 'followers': return '粉絲數';
      case 'views': return '總觀看';
      case 'trending': return '成長率';
      default: return '數值';
    }
  };

  return (
    <div className="space-y-4">
      {data.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
        >
          <Card className="p-6 hover:border-primary transition-all cursor-pointer">
            <div className="flex items-center gap-6">
              <div className="w-12 text-center">
                <span className={`text-2xl font-bold ${
                  index < 3 ? 'text-primary' : 'text-muted-foreground'
                }`}>
                  #{index + 4}
                </span>
              </div>
              <div className="w-16 h-16 rounded-full bg-gradient-primary flex-shrink-0"></div>
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-lg font-bold">{item.name}</h4>
                  <Badge variant="secondary">{item.category}</Badge>
                  {item.badge && (
                    <Badge variant="secondary" className="bg-primary/20 text-primary">
                      {item.badge}
                    </Badge>
                  )}
                </div>
                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    {item.followers}
                  </span>
                  <span className="flex items-center gap-1">
                    <Eye className="w-4 h-4" />
                    {item.views}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground mb-1">{getValueLabel(type)}</p>
                <p className="text-2xl font-bold text-primary">{item.value}</p>
              </div>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

const revenueRanking = [
  { name: "Kevin Chen", category: "音樂表演", followers: "195K", views: "4.2M", value: "$18,500", badge: "新星" },
  { name: "Emily Wang", category: "運動健身", followers: "165K", views: "3.8M", value: "$16,200" },
  { name: "Jason Liu", category: "知識教育", followers: "145K", views: "3.2M", value: "$14,800" },
  { name: "Amy Lee", category: "生活日常", followers: "135K", views: "2.9M", value: "$13,500" },
  { name: "Tony Wu", category: "遊戲電競", followers: "125K", views: "2.5M", value: "$12,300" }
];

const followersRanking = [
  { name: "Kevin Chen", category: "音樂表演", followers: "295K", views: "4.2M", value: "295K" },
  { name: "Emily Wang", category: "運動健身", followers: "265K", views: "3.8M", value: "265K" },
  { name: "Jason Liu", category: "知識教育", followers: "245K", views: "3.2M", value: "245K" },
  { name: "Amy Lee", category: "生活日常", followers: "235K", views: "2.9M", value: "235K" },
  { name: "Tony Wu", category: "遊戲電競", followers: "225K", views: "2.5M", value: "225K" }
];

const viewsRanking = [
  { name: "Kevin Chen", category: "音樂表演", followers: "195K", views: "8.2M", value: "8.2M" },
  { name: "Emily Wang", category: "運動健身", followers: "165K", views: "7.8M", value: "7.8M" },
  { name: "Jason Liu", category: "知識教育", followers: "145K", views: "6.2M", value: "6.2M" },
  { name: "Amy Lee", category: "生活日常", followers: "135K", views: "5.9M", value: "5.9M" },
  { name: "Tony Wu", category: "遊戲電競", followers: "125K", views: "5.5M", value: "5.5M" }
];

const trendingRanking = [
  { name: "Kevin Chen", category: "音樂表演", followers: "195K", views: "4.2M", value: "+45%", badge: "火熱" },
  { name: "Emily Wang", category: "運動健身", followers: "165K", views: "3.8M", value: "+38%" },
  { name: "Jason Liu", category: "知識教育", followers: "145K", views: "3.2M", value: "+32%" },
  { name: "Amy Lee", category: "生活日常", followers: "135K", views: "2.9M", value: "+28%" },
  { name: "Tony Wu", category: "遊戲電競", followers: "125K", views: "2.5M", value: "+25%" }
];
