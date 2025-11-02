import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { motion, AnimatePresence } from "framer-motion";
import { 
  Heart, 
  Share2, 
  Users, 
  Eye,
  Gift,
  Send,
  Settings,
  Maximize,
  Volume2,
  MoreVertical,
  Sparkles,
  MessageCircle,
  X,
  ChevronRight
} from "lucide-react";
import { useState } from "react";

export default function LiveRoom() {
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState(chatMessages);
  const [likes, setLikes] = useState(1234);
  const [showGiftAnimation, setShowGiftAnimation] = useState(false);
  const [showChat, setShowChat] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessages([...messages, {
        user: "我",
        message: message,
        time: "剛剛",
        isOwn: true
      }]);
      setMessage("");
    }
  };

  // 當聊天室關閉時,新訊息增加未讀計數
  const addMessage = (newMessage: any) => {
    setMessages([...messages, newMessage]);
    if (!showChat) {
      setUnreadCount(prev => prev + 1);
    }
  };

  // 當開啟聊天室時,清除未讀計數
  const handleToggleChat = (show: boolean) => {
    setShowChat(show);
    if (show) {
      setUnreadCount(0);
    }
  };

  const handleLike = () => {
    setLikes(likes + 1);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur-sm">
        <div className="container py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <a href="/" className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                MACY LIVE
              </a>
              <Badge variant="secondary" className="bg-red-500 text-foreground animate-pulse">
                <span className="w-2 h-2 bg-white rounded-full mr-2 inline-block"></span>
                LIVE
              </Badge>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon">
                <Share2 className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon"
                onClick={() => handleToggleChat(!showChat)}
                className="lg:hidden relative"
              >
                <MessageCircle className="w-5 h-5" />
                {!showChat && unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] flex items-center justify-center text-foreground font-bold animate-pulse">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </span>
                )}
              </Button>
              <Button variant="ghost" size="icon">
                <MoreVertical className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Main Video Area */}
        <div className="flex-1 flex flex-col bg-background">
          {/* Video Player */}
          <div className="relative flex-1 bg-gradient-stage">
            {/* Mock Video */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 rounded-full bg-gradient-primary mx-auto mb-4 neon-glow"></div>
                <p className="text-2xl font-bold text-foreground">直播畫面</p>
                <p className="text-muted-foreground">主播正在直播中...</p>
              </div>
            </div>

            {/* Floating Stats */}
            <div className="absolute top-4 left-4 flex gap-2">
              <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                <Eye className="w-4 h-4 mr-1" />
                {viewCount}
              </Badge>
              <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
                <Heart className="w-4 h-4 mr-1 text-red-500" />
                {likes}
              </Badge>
            </div>

            {/* Video Controls */}
            <div className="absolute bottom-4 right-4 flex gap-2">
              <Button size="icon" variant="secondary" className="bg-background/80 backdrop-blur-sm">
                <Volume2 className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="secondary" className="bg-background/80 backdrop-blur-sm">
                <Settings className="w-5 h-5" />
              </Button>
              <Button size="icon" variant="secondary" className="bg-background/80 backdrop-blur-sm">
                <Maximize className="w-5 h-5" />
              </Button>
            </div>

            {/* Gift Animations */}
            <AnimatePresence>
              {showGiftAnimation && (
                <motion.div
                  initial={{ opacity: 0, scale: 0, y: 50 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0, y: -50 }}
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <div className="text-6xl neon-glow">🎁</div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Creator Info */}
          <div className="p-4 border-t border-border bg-background">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-gradient-primary"></div>
                <div>
                  <h3 className="font-bold">Macy Chen</h3>
                  <p className="text-sm text-muted-foreground">美妝時尚 • 125K 粉絲</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Heart className="w-4 h-4 mr-1" />
                  關注
                </Button>
                <Button size="sm" className="neon-glow">
                  <Gift className="w-4 h-4 mr-1" />
                  送禮
                </Button>
              </div>
            </div>
            <p className="mt-3 text-sm">
              🎨 今天要來分享最新的秋冬妝容教學！歡迎大家一起來學習～
            </p>
          </div>
        </div>

        {/* Chat Sidebar */}
        <motion.div 
          initial={false}
          animate={{ 
            width: showChat ? 'auto' : '0px',
            opacity: showChat ? 1 : 0
          }}
          transition={{ duration: 0.3 }}
          className="w-full lg:w-96 flex flex-col border-l border-border bg-card relative"
          style={{ display: showChat ? 'flex' : 'none' }}
        >
          {/* Chat Header */}
          <div className="p-4 border-b border-border">
            <div className="flex items-center justify-between">
              <h3 className="font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-primary" />
                聊天室 ({onlineUsers})
              </h3>
              <Button variant="ghost" size="sm">
                規則
              </Button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`flex gap-2 ${msg.isOwn ? 'flex-row-reverse' : ''}`}
              >
                <div className="w-8 h-8 rounded-full bg-gradient-secondary flex-shrink-0"></div>
                <div className={`flex-1 ${msg.isOwn ? 'text-right' : ''}`}>
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-primary">{msg.user}</span>
                    {msg.badge && (
                      <Badge variant="secondary" className="text-xs h-5">
                        {msg.badge}
                      </Badge>
                    )}
                  </div>
                  <p className={`text-sm p-2 rounded-lg inline-block ${
                    msg.isOwn 
                      ? 'bg-primary text-black' 
                      : 'bg-muted text-foreground'
                  }`}>
                    {msg.message}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Gift Bar */}
          <div className="p-3 border-t border-border">
            <div className="flex gap-2 overflow-x-auto pb-2">
              {gifts.map((gift, index) => (
                <button
                  key={index}
                  className="flex-shrink-0 p-3 rounded-lg border border-border hover:border-primary transition-all"
                  onClick={() => setShowGiftAnimation(true)}
                >
                  <div className="text-2xl mb-1">{gift.icon}</div>
                  <div className="text-xs text-muted-foreground">{gift.price}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Message Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <Input
                placeholder="說點什麼..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button onClick={handleSendMessage} className="neon-glow">
                <Send className="w-4 h-4" />
              </Button>
              <Button onClick={handleLike} variant="outline">
                <Heart className="w-4 h-4 text-red-500" />
              </Button>
            </div>
          </div>

          {/* Close Chat Button (Inside Chat - Desktop) */}
          <button
            onClick={() => handleToggleChat(false)}
            className="hidden lg:block absolute top-4 right-4 z-50 p-2 rounded-lg bg-muted hover:bg-muted/80 transition-all"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </motion.div>

        {/* Toggle Chat Button (Desktop - When Hidden) */}
        {!showChat && (
          <motion.button
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => handleToggleChat(true)}
            className="hidden lg:flex fixed right-0 top-1/2 -translate-y-1/2 bg-primary text-black p-3 rounded-l-lg hover:bg-primary/90 transition-all neon-glow z-50 items-center gap-2 relative"
          >
            <MessageCircle className="w-6 h-6" />
            {unreadCount > 0 && (
              <span className="absolute -top-2 -left-2 w-6 h-6 bg-red-500 rounded-full text-xs flex items-center justify-center text-foreground font-bold animate-pulse">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </motion.button>
        )}
      </div>
    </div>
  );
}

const viewCount = "3.2K";
const onlineUsers = "892";

const chatMessages = [
  {
    user: "小美",
    message: "主播好美！❤️",
    time: "1分鐘前",
    badge: "VIP",
    isOwn: false
  },
  {
    user: "David",
    message: "這個妆容好適合秋天",
    time: "2分鐘前",
    isOwn: false
  },
  {
    user: "Sarah",
    message: "請問用的是什麼色號？",
    time: "3分鐘前",
    isOwn: false
  },
  {
    user: "阿明",
    message: "送給主播一個火箭 🚀",
    time: "5分鐘前",
    badge: "貴賓",
    isOwn: false
  },
  {
    user: "Lisa",
    message: "已關注！期待下次直播",
    time: "6分鐘前",
    isOwn: false
  }
];

const gifts = [
  { icon: "❤️", name: "愛心", price: "10" },
  { icon: "🌹", name: "玫瑰", price: "50" },
  { icon: "💎", name: "鑽石", price: "100" },
  { icon: "🚀", name: "火箭", price: "500" },
  { icon: "👑", name: "皇冠", price: "1000" }
];
