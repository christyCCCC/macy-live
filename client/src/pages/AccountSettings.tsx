import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion, AnimatePresence } from "framer-motion";
import { User, Lock, Bell, Shield, Trash2, Upload, Save, ArrowLeft, Menu, X } from "lucide-react";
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

type SettingSection = "profile" | "security" | "notifications" | "privacy";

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

  // Notification settings
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  const [notifArtworkBid, setNotifArtworkBid] = useState(true);
  const [notifArtworkLike, setNotifArtworkLike] = useState(true);
  const [notifAuctionEnd, setNotifAuctionEnd] = useState(true);
  const [notifComment, setNotifComment] = useState(true);
  const [notifReply, setNotifReply] = useState(true);
  const [notifMention, setNotifMention] = useState(true);
  const [notifNewFollower, setNotifNewFollower] = useState(true);
  const [notifFollowerPost, setNotifFollowerPost] = useState(false);
  const [notifEvent, setNotifEvent] = useState(true);
  const [notifUpdate, setNotifUpdate] = useState(false);

  // Privacy settings
  const [profilePublic, setProfilePublic] = useState(true);
  const [showEmail, setShowEmail] = useState(false);

  const menuItems = [
    { id: "profile" as SettingSection, icon: User, label: "個人資料" },
    { id: "security" as SettingSection, icon: Lock, label: "安全性" },
    { id: "notifications" as SettingSection, icon: Bell, label: "通知偏好" },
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
                onClick={() => setLocation("/profile")}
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
                )}

                {/* Notifications Section */}
                {activeSection === "notifications" && (
                  <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
                    <CardHeader>
                      <CardTitle>通知偏好</CardTitle>
                      <CardDescription>管理您想要接收的通知類型</CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-8">
                      {/* Basic Notifications */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-primary">基本通知</h3>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>Email 通知</Label>
                            <p className="text-sm text-muted-foreground">
                              接收重要更新和活動通知
                            </p>
                          </div>
                          <Switch checked={emailNotif} onCheckedChange={setEmailNotif} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>推播通知</Label>
                            <p className="text-sm text-muted-foreground">
                              接收即時互動和訊息通知
                            </p>
                          </div>
                          <Switch checked={pushNotif} onCheckedChange={setPushNotif} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>行銷郵件</Label>
                            <p className="text-sm text-muted-foreground">
                              接收最新活動和優惠資訊
                            </p>
                          </div>
                          <Switch checked={marketingEmails} onCheckedChange={setMarketingEmails} />
                        </div>
                      </div>

                      {/* Artwork Notifications */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-primary">作品相關</h3>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>作品被出價</Label>
                            <p className="text-sm text-muted-foreground">
                              當有人對您的作品出價時通知您
                            </p>
                          </div>
                          <Switch checked={notifArtworkBid} onCheckedChange={setNotifArtworkBid} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>作品被喜歡</Label>
                            <p className="text-sm text-muted-foreground">
                              當有人喜歡您的作品時通知您
                            </p>
                          </div>
                          <Switch checked={notifArtworkLike} onCheckedChange={setNotifArtworkLike} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>拍賣結束</Label>
                            <p className="text-sm text-muted-foreground">
                              當您的作品拍賣結束時通知您
                            </p>
                          </div>
                          <Switch checked={notifAuctionEnd} onCheckedChange={setNotifAuctionEnd} />
                        </div>
                      </div>

                      {/* Social Notifications */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-primary">社群互動</h3>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>新留言</Label>
                            <p className="text-sm text-muted-foreground">
                              當有人留言您的作品或發文時通知您
                            </p>
                          </div>
                          <Switch checked={notifComment} onCheckedChange={setNotifComment} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>留言回覆</Label>
                            <p className="text-sm text-muted-foreground">
                              當有人回覆您的留言時通知您
                            </p>
                          </div>
                          <Switch checked={notifReply} onCheckedChange={setNotifReply} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>提及我</Label>
                            <p className="text-sm text-muted-foreground">
                              當有人在發文中提及您時通知您
                            </p>
                          </div>
                          <Switch checked={notifMention} onCheckedChange={setNotifMention} />
                        </div>
                      </div>

                      {/* Follow Notifications */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-primary">關注相關</h3>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>新粉絲</Label>
                            <p className="text-sm text-muted-foreground">
                              當有人關注您時通知您
                            </p>
                          </div>
                          <Switch checked={notifNewFollower} onCheckedChange={setNotifNewFollower} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>關注者發文</Label>
                            <p className="text-sm text-muted-foreground">
                              當您關注的人發佈新作品時通知您
                            </p>
                          </div>
                          <Switch checked={notifFollowerPost} onCheckedChange={setNotifFollowerPost} />
                        </div>
                      </div>

                      {/* System Notifications */}
                      <div className="space-y-4">
                        <h3 className="text-sm font-semibold text-primary">系統通知</h3>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>活動通知</Label>
                            <p className="text-sm text-muted-foreground">
                              接收平台活動和比賽資訊
                            </p>
                          </div>
                          <Switch checked={notifEvent} onCheckedChange={setNotifEvent} />
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="space-y-0.5">
                            <Label>系統更新</Label>
                            <p className="text-sm text-muted-foreground">
                              接收平台功能更新和公告
                            </p>
                          </div>
                          <Switch checked={notifUpdate} onCheckedChange={setNotifUpdate} />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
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
