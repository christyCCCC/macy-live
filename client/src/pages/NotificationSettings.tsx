import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { motion } from "framer-motion";
import { ArrowLeft, Bell, Save } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";

export default function NotificationSettings() {
  const [, setLocation] = useLocation();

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

  const handleSave = () => {
    toast.success("通知設定已儲存!");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900">
      {/* Header */}
      <div className="bg-background/80 backdrop-blur-sm border-b border-primary/20 sticky top-0 z-20">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setLocation("/settings")}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <Bell className="w-6 h-6 text-primary" />
              <div>
                <h1 className="text-2xl font-bold">通知設定</h1>
                <p className="text-sm text-muted-foreground">管理您想要接收的通知類型</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Basic Notifications */}
          <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle>基本通知</CardTitle>
              <CardDescription>控制基本的通知接收方式</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
            </CardContent>
          </Card>

          {/* Artwork Notifications */}
          <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle>作品相關通知</CardTitle>
              <CardDescription>管理與您作品互動相關的通知</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
            </CardContent>
          </Card>

          {/* Social Notifications */}
          <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle>社群互動通知</CardTitle>
              <CardDescription>管理社群互動相關的通知</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
            </CardContent>
          </Card>

          {/* Follow Notifications */}
          <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle>關注相關通知</CardTitle>
              <CardDescription>管理粉絲和關注者相關的通知</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
            </CardContent>
          </Card>

          {/* System Notifications */}
          <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
            <CardHeader>
              <CardTitle>系統通知</CardTitle>
              <CardDescription>管理平台系統相關的通知</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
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
            </CardContent>
          </Card>

          {/* Save Button */}
          <Button onClick={handleSave} className="w-full" size="lg">
            <Save className="w-4 h-4 mr-2" />
            儲存通知設定
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
