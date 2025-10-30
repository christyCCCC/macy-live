import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { useAuth } from "@/_core/hooks/useAuth";
import { useLocation } from "wouter";
import { LogIn, Sparkles, TrendingUp, Users, MessageSquare } from "lucide-react";

export default function Login() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();

  // Redirect if already logged in
  if (user) {
    setLocation("/portal");
    return null;
  }

  const handleOAuthLogin = () => {
    window.location.href = getLoginUrl();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-5xl relative z-10">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          {/* Left Side - Branding */}
          <div className="text-center md:text-left space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20">
              <Sparkles className="w-4 h-4 text-primary" />
              <span className="text-sm text-primary font-medium">全球藝術家創作平台</span>
            </div>
            
            <div>
              <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-primary via-purple-400 to-orange-400 bg-clip-text text-transparent">
                MACY LIVE
              </h1>
              <p className="text-xl text-muted-foreground">
                登入您的帳號,繼續您的藝術創作之旅
              </p>
            </div>

            {/* Features */}
            <div className="space-y-4 pt-4">
              {[
                { icon: TrendingUp, text: "參與作品拍賣競標" },
                { icon: Users, text: "與藝術家社群互動" },
                { icon: MessageSquare, text: "觀看創作直播" },
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-muted-foreground">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Side - Login Card */}
          <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
            <CardHeader className="text-center">
              <CardTitle className="text-2xl">登入 MACY LIVE</CardTitle>
              <CardDescription>使用 Manus 帳號快速登入</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <Button
                onClick={handleOAuthLogin}
                size="lg"
                className="w-full bg-gradient-to-r from-primary via-purple-500 to-orange-500 hover:opacity-90 transition-opacity"
              >
                <LogIn className="w-5 h-5 mr-2" />
                使用 Manus 帳號登入
              </Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-border"></div>
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                  <span className="bg-background px-2 text-muted-foreground">或</span>
                </div>
              </div>

              <div className="text-center space-y-2">
                <p className="text-sm text-muted-foreground">還沒有帳號?</p>
                <Button
                  variant="outline"
                  size="lg"
                  className="w-full"
                  onClick={() => setLocation("/register")}
                >
                  立即註冊
                </Button>
              </div>

              <p className="text-xs text-center text-muted-foreground">
                使用 Manus OAuth 登入即表示您同意我們的
                <br />
                服務條款與隱私政策
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
