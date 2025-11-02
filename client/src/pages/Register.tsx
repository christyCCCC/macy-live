import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { UserPlus, ArrowLeft, Smartphone, Hash, User } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/_core/hooks/useAuth";
import { trpc } from "@/lib/trpc";
import { useState, useEffect } from "react";
import { toast } from "sonner";

export default function Register() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [codeSent, setCodeSent] = useState(false);
  const [countdown, setCountdown] = useState(0);

  const sendCodeMutation = trpc.sms.sendCode.useMutation();
  const registerMutation = trpc.sms.registerWithPhone.useMutation();

  // Check for error in URL params (from OAuth redirect)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get('error');
    if (error) {
      toast.error(decodeURIComponent(error), { duration: 5000 });
      // Clean up URL
      window.history.replaceState({}, '', '/register');
    }
  }, []);

  // Countdown timer
  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  // Redirect if already logged in
  if (user) {
    setLocation("/portal");
    return null;
  }

  const handleSendCode = async () => {
    if (!phone) {
      toast.error("請輸入手機號碼");
      return;
    }

    // Simple phone validation
    if (!/^[0-9]{10,15}$/.test(phone.replace(/[\s-]/g, ''))) {
      toast.error("請輸入有效的手機號碼");
      return;
    }

    setIsLoading(true);
    try {
      const result = await sendCodeMutation.mutateAsync({ phone });
      if (result.success) {
        toast.success(result.message);
        setCodeSent(true);
        setCountdown(60);
        
        // In development, show code in toast
        if (result.code) {
          toast.info(`開發模式驗證碼: ${result.code}`, { duration: 10000 });
        }
      } else {
        toast.error(result.message);
      }
    } catch (error: any) {
      toast.error(error.message || "發送驗證碼失敗");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!phone || !code) {
      toast.error("請填寫手機號碼和驗證碼");
      return;
    }

    if (code.length !== 6) {
      toast.error("驗證碼必須為 6 位數");
      return;
    }

    setIsLoading(true);
    try {
      const result = await registerMutation.mutateAsync({
        phone,
        code,
        name: name || undefined,
      });
      
      if (result.success) {
        toast.success("註冊成功!");
        // Redirect to onboarding
        window.location.href = "/onboarding";
      }
    } catch (error: any) {
      const errorMessage = error.message || "註冊失敗";
      
      // Check if phone already registered
      if (errorMessage.includes("already registered") || errorMessage.includes("已註冊")) {
        toast.error(errorMessage, {
          duration: 5000,
          action: {
            label: "前往登入",
            onClick: () => setLocation("/login"),
          },
        });
      } else {
        toast.error(errorMessage);
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 sm:p-6">
      {/* Grid pattern background */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 49px, currentColor 49px, currentColor 50px), repeating-linear-gradient(90deg, transparent, transparent 49px, currentColor 49px, currentColor 50px)', backgroundSize: '50px 50px' }} />
      
      <Card className="w-full max-w-md relative backdrop-blur-sm bg-card/90 border-primary/20">
        <CardHeader className="space-y-1 px-4 sm:px-6">
          <Button
            variant="ghost"
            size="sm"
            className="absolute left-2 sm:left-4 top-2 sm:top-4 text-muted-foreground hover:text-foreground"
            onClick={() => setLocation("/")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            返回
          </Button>
          
          <div className="flex justify-center pt-8 pb-2">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-purple-600 rounded-full flex items-center justify-center">
              <UserPlus className="h-6 w-6 text-foreground" />
            </div>
          </div>
          
          <CardTitle className="text-2xl sm:text-3xl text-center bg-gradient-to-r from-cyan-400 to-purple-600 bg-clip-text text-transparent">
            註冊帳號
          </CardTitle>
          <CardDescription className="text-center text-muted-foreground">
            使用手機號碼快速註冊
          </CardDescription>
        </CardHeader>
        
        <CardContent className="px-4 sm:px-6">
          <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="text-muted-foreground">
                <Smartphone className="inline h-4 w-4 mr-2" />
                手機號碼
              </Label>
              <div className="flex gap-2">
                <Input
                  id="phone"
                  type="tel"
                  placeholder="0912345678"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="flex-1 bg-accent/50 border-border text-foreground placeholder:text-muted-foreground"
                  disabled={isLoading}
                />
                <Button
                  type="button"
                  onClick={handleSendCode}
                  disabled={isLoading || countdown > 0}
                  className="bg-primary hover:bg-primary/90 whitespace-nowrap"
                >
                  {countdown > 0 ? `${countdown}秒` : "發送驗證碼"}
                </Button>
              </div>
            </div>

            {/* Verification Code */}
            {codeSent && (
              <div className="space-y-2">
                <Label htmlFor="code" className="text-muted-foreground">
                  <Hash className="inline h-4 w-4 mr-2" />
                  驗證碼
                </Label>
                <Input
                  id="code"
                  type="text"
                  placeholder="請輸入 6 位數驗證碼"
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  maxLength={6}
                  className="bg-accent/50 border-border text-foreground placeholder:text-muted-foreground"
                  disabled={isLoading}
                />
              </div>
            )}

            {/* Name (Optional) */}
            <div className="space-y-2">
              <Label htmlFor="name" className="text-muted-foreground">
                <User className="inline h-4 w-4 mr-2" />
                姓名 (選填)
              </Label>
              <Input
                id="name"
                type="text"
                placeholder="請輸入您的姓名"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="bg-accent/50 border-border text-foreground placeholder:text-muted-foreground"
                disabled={isLoading}
              />
            </div>

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 text-foreground font-semibold"
              disabled={isLoading || !codeSent}
            >
              {isLoading ? "註冊中..." : "立即註冊"}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-4 sm:my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">或使用 Google 註冊</span>
            </div>
          </div>

          {/* Google Sign Up */}
          <Button
            type="button"
            variant="outline"
            className="w-full bg-white hover:bg-gray-100 text-gray-900 border-0"
            onClick={() => window.location.href = "/api/auth/google"}
          >
            <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            使用 Google 帳號註冊
          </Button>

          {/* Login Link */}
          <div className="mt-4 sm:mt-6 text-center text-sm text-muted-foreground">
            已經有帳號?{" "}
            <button
              onClick={() => setLocation("/login")}
              className="text-cyan-400 hover:text-cyan-300 font-semibold"
            >
              立即登入
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
