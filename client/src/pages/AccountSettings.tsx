import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { motion } from "framer-motion";
import { User, Lock, Bell, Shield, Trash2, Upload, Save, ArrowLeft } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
// Mock user data - replace with actual auth context when available
const useAuth = () => ({
  user: {
    name: "藝術創作者",
    email: "artist@macylive.com",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400"
  }
});

export default function AccountSettings() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [avatarPreview, setAvatarPreview] = useState(user?.avatar || "");
  
  // Profile settings
  const [displayName, setDisplayName] = useState(user?.name || "");
  const [bio, setBio] = useState("");
  const [website, setWebsite] = useState("");
  const [instagram, setInstagram] = useState("");
  const [twitter, setTwitter] = useState("");

  // Notification settings - Basic
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(true);
  const [marketingEmails, setMarketingEmails] = useState(false);
  
  // Notification settings - Artwork
  const [notifArtworkBid, setNotifArtworkBid] = useState(true);
  const [notifArtworkLike, setNotifArtworkLike] = useState(true);
  const [notifAuctionEnd, setNotifAuctionEnd] = useState(true);
  
  // Notification settings - Social
  const [notifComment, setNotifComment] = useState(true);
  const [notifReply, setNotifReply] = useState(true);
  const [notifMention, setNotifMention] = useState(true);
  
  // Notification settings - Follow
  const [notifNewFollower, setNotifNewFollower] = useState(true);
  const [notifFollowerPost, setNotifFollowerPost] = useState(false);
  
  // Notification settings - System
  const [notifEvent, setNotifEvent] = useState(true);
  const [notifUpdate, setNotifUpdate] = useState(false);

  // Privacy settings
  const [profilePublic, setProfilePublic] = useState(true);
  const [showEmail, setShowEmail] = useState(false);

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
      <div className="bg-background/80 backdrop-blur-sm border-b border-primary/20 sticky top-0 z-10">
        <div className="container mx-auto px-4 py-4">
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
              <p className="text-sm text-muted-foreground">管理您的個人資料和偏好設定</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <Tabs defaultValue="profile" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4 lg:w-auto lg:inline-grid">
            <TabsTrigger value="profile" className="gap-2">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">個人資料</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="gap-2">
              <Lock className="w-4 h-4" />
              <span className="hidden sm:inline">安全性</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="gap-2">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">通知</span>
            </TabsTrigger>
            <TabsTrigger value="privacy" className="gap-2">
              <Shield className="w-4 h-4" />
              <span className="hidden sm:inline">隱私</span>
            </TabsTrigger>
          </TabsList>

          {/* Profile Tab */}
          <TabsContent value="profile">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              {/* Avatar Upload */}
              <Card className="bg-background/40 backdrop-blur-sm border-primary/10">
                <CardHeader>
                  <CardTitle>頭像</CardTitle>
                  <CardDescription>上傳您的個人頭像</CardDescription>
                </CardHeader>
                <CardContent className="flex items-center gap-6">
                  <Avatar className="w-24 h-24 border-2 border-primary">
                    <AvatarImage src={avatarPreview} />
                    <AvatarFallback>{user?.name?.[0] || "U"}</AvatarFallback>
                  </Avatar>
                  <div className="space-y-2">
                    <Label htmlFor="avatar-upload" className="cursor-pointer">
                      <div className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors">
                        <Upload className="w-4 h-4" />
                        上傳新頭像
                      </div>
                      <Input
                        id="avatar-upload"
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleAvatarUpload}
                      />
                    </Label>
                    <p className="text-xs text-muted-foreground">
                      支援 JPG, PNG 或 GIF,最大 5MB
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Basic Info */}
              <Card className="bg-background/40 backdrop-blur-sm border-primary/10">
                <CardHeader>
                  <CardTitle>基本資訊</CardTitle>
                  <CardDescription>更新您的個人資料</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="displayName">顯示名稱</Label>
                    <Input
                      id="displayName"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="輸入您的名稱"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={user?.email || ""}
                      disabled
                      className="bg-muted"
                    />
                    <p className="text-xs text-muted-foreground">
                      Email 無法變更
                    </p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="bio">個人簡介</Label>
                    <Textarea
                      id="bio"
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      placeholder="介紹一下您自己..."
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Social Links */}
              <Card className="bg-background/40 backdrop-blur-sm border-primary/10">
                <CardHeader>
                  <CardTitle>社群連結</CardTitle>
                  <CardDescription>連接您的社群媒體帳號</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="website">個人網站</Label>
                    <Input
                      id="website"
                      value={website}
                      onChange={(e) => setWebsite(e.target.value)}
                      placeholder="https://yourwebsite.com"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="instagram">Instagram</Label>
                    <Input
                      id="instagram"
                      value={instagram}
                      onChange={(e) => setInstagram(e.target.value)}
                      placeholder="@yourusername"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="twitter">Twitter / X</Label>
                    <Input
                      id="twitter"
                      value={twitter}
                      onChange={(e) => setTwitter(e.target.value)}
                      placeholder="@yourusername"
                    />
                  </div>
                </CardContent>
              </Card>

              <Button onClick={handleSaveProfile} className="w-full sm:w-auto">
                <Save className="w-4 h-4 mr-2" />
                儲存變更
              </Button>
            </motion.div>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <Card className="bg-background/40 backdrop-blur-sm border-primary/10">
                <CardHeader>
                  <CardTitle>密碼</CardTitle>
                  <CardDescription>變更您的登入密碼</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    點擊下方按鈕,我們會發送密碼重設連結到您的信箱
                  </p>
                  <Button onClick={handleChangePassword} variant="outline">
                    <Lock className="w-4 h-4 mr-2" />
                    變更密碼
                  </Button>
                </CardContent>
              </Card>

              <Card className="bg-background/40 backdrop-blur-sm border-destructive/10">
                <CardHeader>
                  <CardTitle className="text-destructive">刪除帳號</CardTitle>
                  <CardDescription>永久刪除您的帳號和所有數據</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">
                    刪除帳號後,所有數據將無法恢復,包括作品、發文和互動記錄。
                  </p>
                  <Button onClick={handleDeleteAccount} variant="destructive">
                    <Trash2 className="w-4 h-4 mr-2" />
                    刪除帳號
                  </Button>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-background/40 backdrop-blur-sm border-primary/10">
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
            </motion.div>
          </TabsContent>

          {/* Privacy Tab */}
          <TabsContent value="privacy">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <Card className="bg-background/40 backdrop-blur-sm border-primary/10">
                <CardHeader>
                  <CardTitle>隱私設定</CardTitle>
                  <CardDescription>控制誰可以看到您的資訊</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>公開個人檔案</Label>
                      <p className="text-sm text-muted-foreground">
                        讓所有人都能看到您的個人檔案
                      </p>
                    </div>
                    <Switch checked={profilePublic} onCheckedChange={setProfilePublic} />
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label>顯示 Email</Label>
                      <p className="text-sm text-muted-foreground">
                        在個人檔案中顯示您的 Email
                      </p>
                    </div>
                    <Switch checked={showEmail} onCheckedChange={setShowEmail} />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
