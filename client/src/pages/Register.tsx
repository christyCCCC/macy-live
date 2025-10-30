import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { motion } from "framer-motion";
import { UserPlus, ArrowLeft, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { getLoginUrl } from "@/const";

export default function Register() {
  const [, setLocation] = useLocation();
  const { login, user } = useAuth();

  // If already logged in, redirect to portal
  if (user) {
    setLocation("/portal");
    return null;
  }

  const handleOAuthLogin = () => {
    // Store redirect path for after OAuth
    sessionStorage.setItem("postLoginRedirect", "/onboarding");
    window.location.href = getLoginUrl();
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10"
      >
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setLocation("/")}
          className="mb-4"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          返回首頁
        </Button>

        <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
          <CardHeader className="text-center">
            <div className="mx-auto w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mb-4">
              <UserPlus className="w-8 h-8 text-primary" />
            </div>
            <CardTitle className="text-3xl">加入 MACY LIVE</CardTitle>
            <CardDescription>
              開始您的藝術創作之旅
            </CardDescription>
          </CardHeader>

          <CardContent>
            <div className="space-y-6">
              {/* Welcome Message */}
              <div className="text-center space-y-2 py-4">
                <p className="text-muted-foreground">
                  使用 Manus 帳號快速註冊,開始您的藝術創作之旅
                </p>
              </div>

              {/* OAuth Login Button */}
              <Button
                onClick={handleOAuthLogin}
                className="w-full bg-gradient-to-r from-primary via-purple-500 to-orange-500 hover:opacity-90 transition-opacity"
                size="lg"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                使用 Manus 帳號註冊
              </Button>

              {/* Features */}
              <div className="space-y-3 pt-6">
                <h3 className="text-sm font-semibold text-center">註冊後您可以:</h3>
                <div className="grid gap-3">
                  {[
                    { icon: "🎨", text: "上傳並展示您的藝術作品" },
                    { icon: "💰", text: "參與作品拍賣競標" },
                    { icon: "📺", text: "開啟直播與粉絲互動" },
                    { icon: "🏆", text: "參加創作比賽贏取獎金" },
                    { icon: "💬", text: "加入藝術家社群交流" },
                    { icon: "📊", text: "追蹤收益和數據分析" },
                  ].map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-center space-x-3 p-3 rounded-lg bg-background/50 border border-primary/10"
                    >
                      <span className="text-2xl">{feature.icon}</span>
                      <span className="text-sm text-muted-foreground">{feature.text}</span>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Login Link */}
              <div className="text-center text-sm text-muted-foreground pt-4">
                已經有帳號了?{" "}
                <button
                  type="button"
                  onClick={() => setLocation("/login")}
                  className="text-primary hover:underline font-medium"
                >
                  立即登入
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground mt-6">
          使用 Manus OAuth 登入即表示您同意我們的服務條款與隱私政策
        </p>
      </motion.div>
    </div>
  );
}
