import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Users, Zap, Play, Star, Award, Calendar, Gavel, Trophy, LogIn, UserPlus } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";


export default function Landing() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-stage">

        
        <div className="container relative z-10 py-24 md:py-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center space-y-8"
          >
            <Badge variant="outline" className="border-primary text-primary neon-glow px-4 py-2">
              <Sparkles className="w-4 h-4 mr-2 inline" />
              全球創作者直播平台
            </Badge>
            
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight">
              <span className="bg-gradient-primary bg-clip-text text-transparent">
                MACY LIVE
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto">
              為創作者打造的全球舞台，從學習到變現，我們陪伴你的每一步成長
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              {user ? (
                <>
                  <Button size="lg" className="neon-glow text-lg px-8" onClick={() => setLocation('/portal')}>
                    <Play className="w-5 h-5 mr-2" />
                    立即開始直播
                  </Button>
                  <Button size="lg" variant="outline" className="text-lg px-8" onClick={() => setLocation('/explore')}>
                    探索創作者
                  </Button>
                </>
              ) : (
                <>
                  <Button size="lg" className="neon-glow text-lg px-8" onClick={() => setLocation('/register')}>
                    <UserPlus className="w-5 h-5 mr-2" />
                    立即註冊
                  </Button>
                  <Button size="lg" variant="outline" className="text-lg px-8" onClick={() => setLocation('/login')}>
                    <LogIn className="w-5 h-5 mr-2" />
                    登入
                  </Button>
                </>
              )}
            </div>
          </motion.div>
        </div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </section>

      {/* Features Section */}
      <section className="container py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            為什麼選擇 <span className="text-primary">MACY LIVE</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            我們提供完整的創作者生態系統
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="p-8 hover:border-primary transition-all duration-300 group">
                <div className="w-14 h-14 rounded-lg bg-gradient-primary flex items-center justify-center mb-6 group-hover:neon-glow transition-all">
                  <feature.icon className="w-7 h-7 text-black" />
                </div>
                <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Creator Stories Section */}
      <section className="container py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            創作者<span className="text-secondary">成功故事</span>
          </h2>
          <p className="text-xl text-muted-foreground">
            真實的創作者，真實的成長
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {creators.map((creator, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="overflow-hidden hover:border-secondary transition-all duration-300">
                <div className="aspect-video bg-gradient-to-br from-primary/20 to-secondary/20 relative">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Play className="w-16 h-16 text-primary" />
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-12 h-12 rounded-full bg-gradient-primary"></div>
                    <div>
                      <h4 className="font-bold">{creator.name}</h4>
                      <p className="text-sm text-muted-foreground">{creator.category}</p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4">{creator.story}</p>
                  <div className="flex items-center gap-4 text-sm">
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4 text-primary" />
                      {creator.followers}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-accent" />
                      {creator.rating}
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Card className="p-12 md:p-16 text-center bg-gradient-primary relative overflow-hidden">
    
            <div className="relative z-10">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">
                準備好開始你的創作之旅了嗎？
              </h2>
              <p className="text-xl mb-8 text-black/80 max-w-2xl mx-auto">
                加入 MACY LIVE，與全球數百萬觀眾分享你的才華
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" variant="secondary" className="text-lg px-8" onClick={() => setLocation('/portal')}>
                  <Zap className="w-5 h-5 mr-2" />
                  免費註冊
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 border-black text-black hover:bg-black/10" onClick={() => setLocation('/explore')}>
                  了解更多
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      </section>

      {/* Events & Competitions Section */}
      <section className="py-24 bg-gradient-to-br from-purple-500/10 to-primary/10">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-primary/20 text-primary border-primary/30">
              <Trophy className="w-4 h-4 mr-2 inline" />
              活動與比賽
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              參與創作 <span className="text-primary">贏取獎勵</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              加入我們的創作比賽,展示您的才華,獲得豐厚獎金和曝光機會
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Active Competition 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800" 
                    alt="數位藝術大賽"
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 left-3 bg-red-500 text-white border-0">
                    進行中
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">數位藝術大賽 2025</CardTitle>
                  <CardDescription>展現您的數位創作才華</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-primary" />
                    <span>總獎金: <strong className="text-primary">$50,000</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>截止: 2025/12/31</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>456 人參賽</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full">立即報名</Button>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Active Competition 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-all">
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800" 
                    alt="NFT 創作挑戰"
                    className="w-full h-full object-cover"
                  />
                  <Badge className="absolute top-3 left-3 bg-green-500 text-white border-0">
                    即將開始
                  </Badge>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">NFT 創作挑戰</CardTitle>
                  <CardDescription>打造下一個爆款 NFT 系列</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-primary" />
                    <span>總獎金: <strong className="text-primary">$30,000</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    <span>開始: 2025/11/15</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>234 人關注</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button variant="outline" className="w-full">設定提醒</Button>
                </CardFooter>
              </Card>
            </motion.div>

            {/* Artist Zone CTA */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-all bg-gradient-to-br from-primary/20 to-purple-500/20 border-primary/30">
                <div className="relative h-48 overflow-hidden flex items-center justify-center">
                  <Gavel className="w-24 h-24 text-primary/30" />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">藝術品拍賣專區</CardTitle>
                  <CardDescription>競標收藏獨特創作</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <Gavel className="w-4 h-4 text-primary" />
                    <span><strong>1,234</strong> 件作品競標中</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <TrendingUp className="w-4 h-4 text-primary" />
                    <span><strong>$2.5M</strong> 總交易額</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <Users className="w-4 h-4 text-primary" />
                    <span><strong>5,678</strong> 位活躍收藏家</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Button className="w-full" onClick={() => setLocation("/artist-zone")}>
                    前往藝術家專區
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border py-12">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                MACY LIVE
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                全球創作者的舞台
              </p>
            </div>
            <div className="flex gap-6 text-sm text-muted-foreground">
              <a href="/about" className="hover:text-primary transition-colors">
                關於我們
              </a>
              <a href="/creators" className="hover:text-primary transition-colors">
                創作者計畫
              </a>
              <a href="/support" className="hover:text-primary transition-colors">
                支援中心
              </a>
              <a href="/privacy" className="hover:text-primary transition-colors">
                隱私政策
              </a>
            </div>
          </div>
          <div className="text-center mt-8 text-sm text-muted-foreground">
            © 2025 MACY LIVE. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

const features = [
  {
    icon: TrendingUp,
    title: "AI 智慧推薦",
    description: "先進的 AI 演算法為你的內容找到最合適的觀眾，讓每一次直播都能觸及更多人。"
  },
  {
    icon: Sparkles,
    title: "Creator Academy",
    description: "從零開始學習直播技巧，專業課程和導師指導，助你快速成長為頂尖創作者。"
  },
  {
    icon: Zap,
    title: "多元變現",
    description: "禮物打賞、訂閱制、品牌合作，多種收益管道讓你的才華獲得應有的回報。"
  }
];

const creators = [
  {
    name: "Macy Chen",
    category: "美妝時尚",
    story: "從零開始，3個月累積10萬粉絲，月收入突破50萬",
    followers: "100K",
    rating: "4.9"
  },
  {
    name: "David Lin",
    category: "遊戲實況",
    story: "全職創作者，透過 MACY LIVE 實現夢想，收入翻倍",
    followers: "250K",
    rating: "4.8"
  },
  {
    name: "Sarah Wu",
    category: "料理教學",
    story: "結合興趣與事業，建立個人品牌，獲得品牌贊助",
    followers: "80K",
    rating: "5.0"
  }
];
