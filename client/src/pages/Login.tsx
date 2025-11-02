import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { LogIn, ArrowLeft, User, Crown, Eye, Shield } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

// Mock accounts for demo
const MOCK_ACCOUNTS = [
  {
    id: 1,
    name: "創作者帳號",
    username: "creator_demo",
    role: "創作者",
    description: "體驗直播、上傳作品、管理粉絲等創作者功能",
    icon: User,
    color: "from-cyan-500 to-blue-600",
  },
  {
    id: 2,
    name: "收藏家帳號",
    username: "collector_demo",
    role: "收藏家",
    description: "體驗收藏作品、參與拍賣、追蹤創作者等功能",
    icon: Crown,
    color: "from-purple-500 to-pink-600",
  },
  {
    id: 3,
    name: "觀眾帳號",
    username: "viewer_demo",
    role: "觀眾",
    description: "體驗觀看直播、互動聊天、送禮物等觀眾功能",
    icon: Eye,
    color: "from-green-500 to-teal-600",
  },
  {
    id: 4,
    name: "管理員帳號",
    username: "admin_demo",
    role: "管理員",
    description: "體驗平台管理、內容審核、數據分析等管理功能",
    icon: Shield,
    color: "from-orange-500 to-red-600",
  },
];

export default function Login() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  // Redirect if already logged in
  if (user) {
    setLocation("/portal");
    return null;
  }

  const handleMockLogin = async (account: typeof MOCK_ACCOUNTS[0]) => {
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      toast.success(`已登入為 ${account.name}`);
      
      // In a real app, you would call an API to create a session
      // For now, just redirect to portal
      setTimeout(() => {
        window.location.href = "/portal";
      }, 500);
    } catch (error) {
      toast.error("登入失敗,請稍後再試");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 sm:p-6">
      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 49px, currentColor 49px, currentColor 50px), repeating-linear-gradient(90deg, transparent, transparent 49px, currentColor 49px, currentColor 50px)', backgroundSize: '50px 50px' }} />
      
      <div className="w-full max-w-5xl relative">
        <Button
          variant="ghost"
          size="sm"
          className="absolute left-0 top-0 text-muted-foreground hover:text-foreground mb-4"
          onClick={() => setLocation("/")}
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          返回首頁
        </Button>

        <div className="mt-16">
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
                <LogIn className="h-8 w-8 text-foreground" />
              </div>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent mb-2">
              選擇模擬帳號登入
            </h1>
            <p className="text-muted-foreground text-lg">
              選擇一個帳號快速體驗 MACY LIVE 平台功能
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
            {MOCK_ACCOUNTS.map((account) => {
              const Icon = account.icon;
              return (
                <Card
                  key={account.id}
                  className="backdrop-blur-sm bg-card/90 border-primary/20 hover:border-primary/50 transition-all cursor-pointer group"
                  onClick={() => !isLoading && handleMockLogin(account)}
                >
                  <CardHeader className="space-y-1">
                    <div className="flex items-center gap-3">
                      <div className={`w-12 h-12 bg-gradient-to-br ${account.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <Icon className="h-6 w-6 text-foreground" />
                      </div>
                      <div>
                        <CardTitle className="text-xl text-foreground">
                          {account.name}
                        </CardTitle>
                        <p className="text-sm text-muted-foreground">{account.role}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <CardDescription className="text-muted-foreground mb-4">
                      {account.description}
                    </CardDescription>
                    <Button
                      className={`w-full bg-gradient-to-r ${account.color} hover:opacity-90 text-foreground font-semibold`}
                      disabled={isLoading}
                    >
                      {isLoading ? "登入中..." : "使用此帳號登入"}
                    </Button>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-muted-foreground text-sm">
              這是演示模式,所有帳號都是模擬的測試帳號
            </p>
            <p className="text-muted-foreground text-xs mt-2">
              實際部署時可替換為真實的認證系統
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
