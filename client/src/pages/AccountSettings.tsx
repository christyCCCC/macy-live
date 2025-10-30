import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion, AnimatePresence } from "framer-motion";
import { User, Lock, Bell, Shield, Trash2, Upload, Save, ArrowLeft, Menu, X, ChevronRight } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

// Mock user data
const useAuth = () => ({
  user: {
    name: "藝術創作者",
    email: "artist@macylive.com",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400"
  }
});

type SettingSection = "profile" | "security" | "privacy";

export default function AccountSettings() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [activeSection, setActiveSection] = useState<SettingSection>("profile");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || "");
  
  // Profile settings
  const [displayName, setDisplayName] = useState(user?.name || "");
  const [bio, setBio] = useState("");
  const [website, setWebsite] = useState("");
  const [instagram, setInstagram] = useState("");
  const [twitter, setTwitter] = useState("");

  // Privacy settings
  const [profilePublic, setProfilePublic] = useState(true);
  const [showEmail, setShowEmail] = useState(false);

  const menuItems = [
    { id: "profile" as SettingSection, icon: User, label: "個人資料" },
    { id: "security" as SettingSection, icon: Lock, label: "安全性" },
    { id: "privacy" as SettingSection, icon: Shield, label: "隱私設定" },
  ];

  const handleAvatarUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
        toast.success("頭像已更新!");
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveProfile = () => {
    toast.success("個人資料已儲存!");
  };

  const handleChangePassword = () => {
    toast.success("密碼變更連結已發送到您的信箱!");
  };

  const handleDeleteAccount = () => {
    toast.error("帳號刪除功能需要額外確認,請聯繫客服。");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      {/* Header */}
      <div className="bg-background/80 backdrop-blur-sm border-b border-primary/20 sticky top-0 z-20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setLocation("/")}
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold">帳號設定</h1>
                <p className="text-sm text-muted-foreground">管理您的帳號和偏好設定</p>
              </div>
            </div>
            {/* Mobile menu toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row gap-6">
          {/* Sidebar Navigation */}
          <AnimatePresence>
            {(mobileMenuOpen || window.innerWidth >= 768) && (
              <motion.aside
                initial={{ x: -300, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -300, opacity: 0 }}
                className="w-full md:w-64 flex-shrink-0"
              >
                <Card className="bg-background/40 backdrop-blur-sm border-primary/20 sticky top-24">
                  <CardContent className="p-4">
                    <nav className="space-y-2">
                      {menuItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = activeSection === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              setActiveSection(item.id);
                              setMobileMenuOpen(false);
                            }}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                              isActive
                                ? "bg-primary/20 text-primary border border-primary/30"
                                : "hover:bg-primary/10 text-muted-foreground hover:text-foreground"
                            }`}
                          >
                            <Icon className="w-5 h-5" />
                            <span className="font-medium">{item.label}</span>
                          </button>
                        );
                      })}
                    </nav>
                  </CardContent>
                </Card>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Main Content */}
          <div className="flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeSection}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.2 }}
              >
                {/* Profile Section */}
                {activeSection === "profile" && (
                  <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                      <CardTitle>個人資料</CardTitle>
                      <CardDescription>管理您的公開個人資料資訊</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      {/* Avatar */}
                      <div className="flex items-center gap-6">
                        <Avatar className="w-24 h-24 border-2 border-primary/30">
                          <AvatarImage src={avatarPreview} />
                          <AvatarFallback>{displayName[0]}</AvatarFallback>
                        </Avatar>
                        <div>
                          <Label htmlFor="avatar-upload" className="cursor-pointer">
                            <div className="flex items-center gap-2 px-4 py-2 bg-primary/20 hover:bg-primary/30 rounded-lg border border-primary/30 transition-colors">
                              <Upload className="w-4 h-4" />
                              <span>上傳新頭像</span>
                            </div>
                            <input
                              id="avatar-upload"
                              type="file"
                              accept="image/*"
                              className="hidden"
                              onChange={handleAvatarUpload}
                            />
                          </Label>
                          <p className="text-sm text-muted-foreground mt-2">
                            JPG, PNG 或 GIF (最大 5MB)
                          </p>
                        </div>
                      </div>

                      {/* Basic Info */}
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="displayName">顯示名稱</Label>
                          <Input
                            id="displayName"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="email">Email</Label>
                          <Input
                            id="email"
                            value={user?.email}
                            disabled
                            className="mt-2"
                          />
                          <p className="text-sm text-muted-foreground mt-1">
                            Email 無法變更
                          </p>
                        </div>
                        <div>
                          <Label htmlFor="bio">個人簡介</Label>
                          <Textarea
                            id="bio"
                            value={bio}
                            onChange={(e) => setBio(e.target.value)}
                            placeholder="告訴大家關於您的創作理念..."
                            className="mt-2 min-h-[100px]"
                          />
                        </div>
                      </div>

                      {/* Social Links */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-primary">社群連結</h3>
                        <div>
                          <Label htmlFor="website">個人網站</Label>
                          <Input
                            id="website"
                            value={website}
                            onChange={(e) => setWebsite(e.target.value)}
                            placeholder="https://yourwebsite.com"
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="instagram">Instagram</Label>
                          <Input
                            id="instagram"
                            value={instagram}
                            onChange={(e) => setInstagram(e.target.value)}
                            placeholder="@username"
                            className="mt-2"
                          />
                        </div>
                        <div>
                          <Label htmlFor="twitter">Twitter / X</Label>
                          <Input
                            id="twitter"
                            value={twitter}
                            onChange={(e) => setTwitter(e.target.value)}
                            placeholder="@username"
                            className="mt-2"
                          />
                        </div>
                      </div>

                      <Button onClick={handleSaveProfile} className="w-full">
                        <Save className="w-4 h-4 mr-2" />
                        儲存變更
                      </Button>
                    </CardContent>
                  </Card>
                )}

                {/* Security Section */}
                {activeSection === "security" && (
                  <div className="space-y-6">
                    {/* Notifications Link Card */}
                    <Card 
                      className="bg-background/40 backdrop-blur-sm border-primary/20 cursor-pointer hover:border-primary/40 transition-colors"
                      onClick={() => setLocation("/notifications")}
                    >
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-4">
                            <div className="p-3 bg-primary/20 rounded-lg">
                              <Bell className="w-6 h-6 text-primary" />
                            </div>
                            <div>
                              <h3 className="font-semibold text-lg">通知設定</h3>
                              <p className="text-sm text-muted-foreground">
                                管理您的通知偏好和提醒設定
                              </p>
                            </div>
                          </div>
                          <ChevronRight className="w-5 h-5 text-muted-foreground" />
                        </div>
                      </CardContent>
                    </Card>

                    {/* Security Settings */}
                    <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
                      <CardHeader>
                        <CardTitle>安全性</CardTitle>
                        <CardDescription>管理您的密碼和帳號安全</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div>
                          <h3 className="text-lg font-semibold mb-4">密碼</h3>
                          <Button onClick={handleChangePassword} variant="outline" className="w-full">
                            <Lock className="w-4 h-4 mr-2" />
                            變更密碼
                          </Button>
                          <p className="text-sm text-muted-foreground mt-2">
                            我們會發送密碼重設連結到您的信箱
                          </p>
                        </div>

                        <div className="pt-6 border-t border-destructive/20">
                          <h3 className="text-lg font-semibold text-destructive mb-4">危險區域</h3>
                          <Button
                            onClick={handleDeleteAccount}
                            variant="destructive"
                            className="w-full"
                          >
                            <Trash2 className="w-4 h-4 mr-2" />
                            刪除帳號
                          </Button>
                          <p className="text-sm text-muted-foreground mt-2">
                            刪除帳號後,所有資料將永久移除且無法復原
                          </p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                )}

                {/* Privacy Section */}
                {activeSection === "privacy" && (
                  <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                      <CardTitle>隱私設定</CardTitle>
                      <CardDescription>控制您的個人資料可見性</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-6">
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>公開個人檔案</Label>
                          <p className="text-sm text-muted-foreground">
                            允許其他人查看您的個人檔案
                          </p>
                        </div>
                        <Switch checked={profilePublic} onCheckedChange={setProfilePublic} />
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="space-y-0.5">
                          <Label>顯示 Email</Label>
                          <p className="text-sm text-muted-foreground">
                            在個人檔案中顯示您的 Email 地址
                          </p>
                        </div>
                        <Switch checked={showEmail} onCheckedChange={setShowEmail} />
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}
