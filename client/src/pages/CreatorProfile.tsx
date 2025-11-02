import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { 
  Heart, 
  Share2, 
  Users, 
  Eye,
  Calendar,
  Play,
  Clock,
  Star,
  TrendingUp,
  Award,
  MessageCircle
} from "lucide-react";

export default function CreatorProfile() {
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
              <Button variant="ghost" onClick={() => setLocation('/ranking')}>排行榜</Button>
            </div>
          </div>
        </div>
      </header>

      {/* Cover Banner */}
      <div className="relative h-64 bg-gradient-primary overflow-hidden">

        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent"></div>
      </div>

      <div className="container -mt-20 relative z-10">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row gap-6 items-start md:items-end mb-8"
        >
          {/* Avatar */}
          <div className="relative">
            <div className="w-32 h-32 rounded-full bg-gradient-primary border-4 border-background neon-glow"></div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-accent flex items-center justify-center border-4 border-background">
              <Award className="w-6 h-6 text-black" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <h1 className="text-4xl font-bold">Macy Chen</h1>
              <Badge variant="secondary" className="bg-primary/20 text-primary">
                <Star className="w-3 h-3 mr-1" />
                認證創作者
              </Badge>
            </div>
            <p className="text-muted-foreground mb-4">
              美妝時尚創作者 | 分享美麗生活 | 每週三、五晚上8點直播
            </p>
            <div className="flex flex-wrap gap-6 text-sm">
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                <span className="font-bold">125K</span>
                <span className="text-muted-foreground">粉絲</span>
              </div>
              <div className="flex items-center gap-2">
                <Eye className="w-5 h-5 text-secondary" />
                <span className="font-bold">3.2M</span>
                <span className="text-muted-foreground">總觀看</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-5 h-5 text-accent" />
                <span className="font-bold">89K</span>
                <span className="text-muted-foreground">獲讚</span>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex gap-2">
            <Button size="lg" className="neon-glow">
              <Heart className="w-5 h-5 mr-2" />
              關注
            </Button>
            <Button size="lg" variant="outline">
              <Share2 className="w-5 h-5" />
            </Button>
          </div>
        </motion.div>

        {/* Content Tabs */}
        <Tabs defaultValue="videos" className="mb-12">
          <TabsList className="mb-8">
            <TabsTrigger value="videos">影片作品</TabsTrigger>
            <TabsTrigger value="schedule">直播時程</TabsTrigger>
            <TabsTrigger value="about">關於</TabsTrigger>
            <TabsTrigger value="community">社群</TabsTrigger>
          </TabsList>

          {/* Videos Tab */}
          <TabsContent value="videos">
            <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
              {videos.map((video, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="overflow-hidden hover:border-primary transition-all cursor-pointer group">
                    <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-background/50">
                        <Play className="w-12 h-12 text-primary" />
                      </div>
                      <div className="absolute bottom-2 right-2 bg-background/80 px-2 py-1 rounded text-xs">
                        {video.duration}
                      </div>
                    </div>
                    <div className="p-4">
                      <h4 className="font-bold mb-2 line-clamp-2">{video.title}</h4>
                      <div className="flex items-center gap-3 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Eye className="w-3 h-3" />
                          {video.views}
                        </span>
                        <span>{video.date}</span>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* Schedule Tab */}
          <TabsContent value="schedule">
            <div className="grid md:grid-cols-2 gap-6">
              {schedule.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6 hover:border-primary transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 rounded-lg bg-gradient-primary flex flex-col items-center justify-center flex-shrink-0">
                        <div className="text-xs text-black">{item.month}</div>
                        <div className="text-2xl font-bold text-black">{item.day}</div>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold mb-2">{item.title}</h4>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                          <span className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            {item.time}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="w-4 h-4" />
                            {item.date}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{item.description}</p>
                        <Button size="sm" variant="outline">
                          <Calendar className="w-4 h-4 mr-2" />
                          設定提醒
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>

          {/* About Tab */}
          <TabsContent value="about">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">關於 Macy</h3>
                <p className="text-muted-foreground leading-relaxed mb-6">
                  大家好！我是 Macy，一個熱愛美妝和時尚的創作者。從2020年開始在 MACY LIVE 分享我的美妝心得和穿搭技巧，
                  希望能幫助更多人找到適合自己的風格。
                </p>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <TrendingUp className="w-5 h-5 text-primary" />
                    <span className="text-sm">加入時間: 2020年3月</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Award className="w-5 h-5 text-accent" />
                    <span className="text-sm">獲得成就: 15個</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Star className="w-5 h-5 text-secondary" />
                    <span className="text-sm">平均評分: 4.9/5.0</span>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <h3 className="text-xl font-bold mb-4">內容標籤</h3>
                <div className="flex flex-wrap gap-2">
                  {tags.map((tag, index) => (
                    <Badge key={index} variant="secondary" className="text-sm">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </Card>
            </div>
          </TabsContent>

          {/* Community Tab */}
          <TabsContent value="community">
            <div className="space-y-6">
              {communityPosts.map((post, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-full bg-gradient-primary flex-shrink-0"></div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-bold">Macy Chen</span>
                          <span className="text-sm text-muted-foreground">{post.time}</span>
                        </div>
                        <p className="mb-4">{post.content}</p>
                        {post.image && (
                          <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 rounded-lg mb-4"></div>
                        )}
                        <div className="flex items-center gap-6 text-sm text-muted-foreground">
                          <button className="flex items-center gap-2 hover:text-primary transition-colors">
                            <Heart className="w-4 h-4" />
                            {post.likes}
                          </button>
                          <button className="flex items-center gap-2 hover:text-primary transition-colors">
                            <MessageCircle className="w-4 h-4" />
                            {post.comments}
                          </button>
                          <button className="flex items-center gap-2 hover:text-primary transition-colors">
                            <Share2 className="w-4 h-4" />
                            分享
                          </button>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

const videos = [
  { title: "秋冬妝容教學 | 溫柔大地色系", views: "12K", duration: "15:32", date: "2天前" },
  { title: "平價好物分享 | 學生黨必看", views: "8.5K", duration: "12:45", date: "5天前" },
  { title: "約會妝容 GRWM", views: "15K", duration: "18:20", date: "1週前" },
  { title: "護膚日常 | 我的晨間保養", views: "6.2K", duration: "10:15", date: "1週前" },
  { title: "開箱新品 | 秋季彩妝推薦", views: "9.8K", duration: "14:50", date: "2週前" },
  { title: "穿搭分享 | 秋天這樣穿", views: "11K", duration: "16:30", date: "2週前" },
  { title: "粉絲Q&A | 回答你們的問題", views: "13K", duration: "20:15", date: "3週前" },
  { title: "化妝包大公開", views: "7.5K", duration: "11:40", date: "3週前" }
];

const schedule = [
  {
    month: "11月",
    day: "20",
    title: "美妝新品開箱直播",
    time: "20:00 - 22:00",
    date: "週三",
    description: "分享最新收到的秋冬彩妝新品，現場試色給大家看！"
  },
  {
    month: "11月",
    day: "22",
    title: "粉絲互動Q&A",
    time: "19:00 - 21:00",
    date: "週五",
    description: "回答大家的美妝問題，還有抽獎活動喔！"
  },
  {
    month: "11月",
    day: "25",
    title: "聖誕妝容教學",
    time: "20:00 - 22:00",
    date: "週一",
    description: "提前教大家聖誕派對妝容，閃亮登場！"
  }
];

const tags = [
  "美妝教學", "時尚穿搭", "護膚保養", "彩妝分享", 
  "開箱評測", "生活日常", "GRWM", "好物推薦"
];

const communityPosts = [
  {
    content: "今天收到好多新品！週三直播會跟大家分享，敬請期待 ✨",
    time: "2小時前",
    likes: "234",
    comments: "18",
    image: true
  },
  {
    content: "謝謝大家昨天的支持！直播時的互動超開心的 ❤️ 下次見！",
    time: "1天前",
    likes: "456",
    comments: "32"
  },
  {
    content: "分享一下我最近的愛用品，這個粉底液真的太好用了！",
    time: "3天前",
    likes: "189",
    comments: "25",
    image: true
  }
];
