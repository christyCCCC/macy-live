import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { 
  Play, 
  DollarSign, 
  Users, 
  TrendingUp, 
  Calendar,
  BookOpen,
  Award,
  Bell,
  Settings,
  Video,
  Upload,
  FolderOpen,
  MessageSquare,
  Sparkles
} from "lucide-react";

export default function CreatorPortal() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border sticky top-0 bg-background/95 backdrop-blur-sm z-50">
        <div className="container py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              MACY LIVE
            </h1>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <Settings className="w-5 h-5" />
              </Button>
              <div className="w-10 h-10 rounded-full bg-gradient-primary"></div>
            </div>
          </div>
        </div>
      </header>

      <div className="container py-8">
        {/* Welcome Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h2 className="text-3xl font-bold mb-2">歡迎回來，Macy! 👋</h2>
          <p className="text-muted-foreground">準備好開始今天的直播了嗎？</p>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid md:grid-cols-3 gap-4 mb-8"
        >
          <Button size="lg" className="h-24 neon-glow" onClick={() => setLocation('/live/1')}>
            <div className="flex flex-col items-center gap-2">
              <Play className="w-8 h-8" />
              <span className="text-lg font-bold">開始直播</span>
            </div>
          </Button>
          <Button size="lg" variant="outline" className="h-24">
            <div className="flex flex-col items-center gap-2">
              <Calendar className="w-8 h-8" />
              <span className="text-lg font-bold">排程直播</span>
            </div>
          </Button>
          <Button size="lg" variant="outline" className="h-24" onClick={() => setLocation('/upload-artwork')}>
            <div className="flex flex-col items-center gap-2">
              <Upload className="w-8 h-8" />
              <span className="text-lg font-bold">上傳作品</span>
            </div>
          </Button>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Stats Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="grid md:grid-cols-3 gap-4"
            >
              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-primary/20 flex items-center justify-center">
                    <DollarSign className="w-6 h-6 text-primary" />
                  </div>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                    +12%
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">本月收入</p>
                <p className="text-3xl font-bold">$12,450</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-secondary/20 flex items-center justify-center">
                    <Users className="w-6 h-6 text-secondary" />
                  </div>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                    +8%
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">粉絲數</p>
                <p className="text-3xl font-bold">125K</p>
              </Card>

              <Card className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-accent" />
                  </div>
                  <Badge variant="secondary" className="bg-green-500/20 text-green-400">
                    +15%
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-1">平均觀看</p>
                <p className="text-3xl font-bold">3.2K</p>
              </Card>
            </motion.div>

            {/* Recommended Content Feed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-primary" />
                  推薦給你
                </h3>
                <div className="space-y-4">
                  {recommendedContent.map((item, index) => (
                    <div
                      key={index}
                      className="flex gap-4 p-4 rounded-lg border border-border hover:border-primary transition-all cursor-pointer"
                    >
                      <div className="w-32 h-20 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/20 flex-shrink-0"></div>
                      <div className="flex-1">
                        <h4 className="font-bold mb-1">{item.title}</h4>
                        <p className="text-sm text-muted-foreground mb-2">{item.creator}</p>
                        <div className="flex items-center gap-3 text-xs text-muted-foreground">
                          <span>{item.views} 觀看</span>
                          <span>•</span>
                          <span>{item.time}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Quick Access */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-primary" />
                  <h3 className="font-bold">快速功能</h3>
                </div>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setLocation('/my-artworks')}
                  >
                    <FolderOpen className="w-4 h-4 mr-2" />
                    作品管理後台
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setLocation('/my-feed')}
                  >
                    <MessageSquare className="w-4 h-4 mr-2" />
                    個人動態牆
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setLocation('/community')}
                  >
                    <Users className="w-4 h-4 mr-2" />
                    社群討論區
                  </Button>
                  <Button 
                    variant="outline" 
                    className="w-full justify-start"
                    onClick={() => setLocation('/artist-zone')}
                  >
                    <TrendingUp className="w-4 h-4 mr-2" />
                    藝術家專區
                  </Button>
                </div>
              </Card>
            </motion.div>

            {/* Learning Progress */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <BookOpen className="w-5 h-5 text-primary" />
                  <h3 className="font-bold">學習進度</h3>
                </div>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>直播技巧基礎</span>
                      <span className="text-primary">80%</span>
                    </div>
                    <Progress value={80} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>觀眾互動策略</span>
                      <span className="text-secondary">60%</span>
                    </div>
                    <Progress value={60} className="h-2" />
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span>變現技巧進階</span>
                      <span className="text-accent">30%</span>
                    </div>
                    <Progress value={30} className="h-2" />
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  繼續學習
                </Button>
              </Card>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Award className="w-5 h-5 text-accent" />
                  <h3 className="font-bold">最新成就</h3>
                </div>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-gradient-primary flex items-center justify-center flex-shrink-0 neon-glow">
                        <Award className="w-6 h-6 text-black" />
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-sm">{achievement.title}</p>
                        <p className="text-xs text-muted-foreground">{achievement.date}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            </motion.div>

            {/* Upcoming Schedule */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.6 }}
            >
              <Card className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-secondary" />
                  <h3 className="font-bold">即將開播</h3>
                </div>
                <div className="space-y-3">
                  {schedule.map((item, index) => (
                    <div key={index} className="p-3 rounded-lg border border-border">
                      <p className="font-bold text-sm mb-1">{item.title}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4">
                  管理排程
                </Button>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

const recommendedContent = [
  {
    title: "如何提升直播互動率",
    creator: "MACY LIVE 學院",
    views: "12K",
    time: "2天前"
  },
  {
    title: "2025 直播趨勢分析",
    creator: "創作者研究室",
    views: "8.5K",
    time: "5天前"
  },
  {
    title: "成功創作者的5個習慣",
    creator: "頂尖創作者分享",
    views: "15K",
    time: "1週前"
  }
];

const achievements = [
  {
    title: "首次突破10萬粉絲",
    date: "2天前"
  },
  {
    title: "連續直播30天",
    date: "1週前"
  },
  {
    title: "單場觀看破5千",
    date: "2週前"
  }
];

const schedule = [
  {
    title: "美妝教學直播",
    time: "今天 20:00"
  },
  {
    title: "粉絲Q&A時間",
    time: "明天 19:00"
  },
  {
    title: "新品開箱直播",
    time: "週五 21:00"
  }
];
