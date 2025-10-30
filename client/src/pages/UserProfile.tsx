import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { motion } from "framer-motion";
import { Calendar, LogOut, Mail, Shield, User as UserIcon, Settings } from "lucide-react";
import { useLocation } from "wouter";

export default function UserProfile() {
  const { user, loading, isAuthenticated, logout } = useAuth();
  const [, setLocation] = useLocation();

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-muted-foreground">載入中...</p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated || !user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardHeader>
            <CardTitle>需要登入</CardTitle>
            <CardDescription>請先登入以查看個人資料</CardDescription>
          </CardHeader>
          <CardContent>
            <Button 
              className="w-full" 
              onClick={() => window.location.href = getLoginUrl()}
            >
              登入
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  const formatDate = (date: Date | string) => {
    const d = typeof date === 'string' ? new Date(date) : date;
    return d.toLocaleDateString('zh-TW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold"
          >
            MACY <span className="text-primary">LIVE</span>
          </motion.h1>
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")}
          >
            返回首頁
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Profile Header */}
          <Card className="mb-6">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-purple-500 flex items-center justify-center text-3xl font-bold text-black">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                  <div>
                    <CardTitle className="text-3xl mb-2">{user.name || '未設定名稱'}</CardTitle>
                    <CardDescription className="flex items-center gap-2">
                      {user.role === 'admin' && (
                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium">
                          <Shield className="w-3 h-3" />
                          管理員
                        </span>
                      )}
                      <span className="text-xs text-muted-foreground">
                        ID: {user.id}
                      </span>
                    </CardDescription>
                  </div>
                </div>
                <div className="flex gap-2">
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => setLocation("/settings")}
                    className="gap-2"
                  >
                    <Settings className="w-4 h-4" />
                    設定
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={handleLogout}
                    className="gap-2"
                  >
                    <LogOut className="w-4 h-4" />
                    登出
                  </Button>
                </div>
              </div>
            </CardHeader>
          </Card>

          {/* Profile Details */}
          <div className="grid md:grid-cols-2 gap-6">
            {/* Basic Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <UserIcon className="w-5 h-5 text-primary" />
                  基本資訊
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">電子郵件</p>
                    <p className="font-medium">{user.email || '未設定'}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Shield className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">登入方式</p>
                    <p className="font-medium capitalize">{user.loginMethod || '未知'}</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <UserIcon className="w-5 h-5 text-muted-foreground mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-muted-foreground">角色</p>
                    <p className="font-medium capitalize">{user.role}</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Account Activity */}
            <Card>
              <CardHeader>
                <CardTitle className="text-xl flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary" />
                  帳號活動
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground">帳號建立時間</p>
                  <p className="font-medium">{formatDate(user.createdAt)}</p>
                </div>
                
                <div>
                  <p className="text-sm text-muted-foreground">最後更新時間</p>
                  <p className="font-medium">{formatDate(user.updatedAt)}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">最後登入時間</p>
                  <p className="font-medium">{formatDate(user.lastSignedIn)}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Actions */}
          <Card className="mt-6">
            <CardHeader>
              <CardTitle className="text-xl">快速操作</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button onClick={() => setLocation("/portal")}>
                前往創作者入口
              </Button>
              <Button variant="outline" onClick={() => setLocation("/explore")}>
                探索直播
              </Button>
              <Button variant="outline" onClick={() => setLocation("/ranking")}>
                查看排行榜
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      </main>
    </div>
  );
}
