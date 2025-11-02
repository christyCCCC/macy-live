import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { motion, AnimatePresence } from "framer-motion";
import {
  Sparkles,
  Palette,
  Eye,
  ShoppingBag,
  Camera,
  Brush,
  Shapes,
  Image as ImageIcon,
  Zap,
  TrendingUp,
  Users,
  MessageSquare,
  Upload,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import { useAuth } from "@/_core/hooks/useAuth";

type UserType = "creator" | "collector" | "viewer";

const artCategories = [
  { id: "digital", label: "數位藝術", icon: Camera },
  { id: "abstract", label: "抽象畫", icon: Brush },
  { id: "3d", label: "3D 藝術", icon: Shapes },
  { id: "photography", label: "攝影", icon: ImageIcon },
  { id: "nft", label: "NFT", icon: Zap },
  { id: "traditional", label: "傳統藝術", icon: Palette },
];

export default function Onboarding() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [currentStep, setCurrentStep] = useState(1);
  const [userType, setUserType] = useState<UserType | null>(null);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [bio, setBio] = useState("");
  const [avatarFile, setAvatarFile] = useState<File | null>(null);
  const [avatarPreview, setAvatarPreview] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const updateProfileMutation = trpc.onboarding.updateProfile.useMutation();

  // Redirect if not logged in
  if (!user) {
    setLocation("/register");
    return null;
  }

  const totalSteps = 5;

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setAvatarFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setAvatarPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const toggleInterest = (categoryId: string) => {
    setSelectedInterests((prev) =>
      prev.includes(categoryId)
        ? prev.filter((id) => id !== categoryId)
        : [...prev, categoryId]
    );
  };

  const handleNext = () => {
    if (currentStep === 2 && !userType) {
      toast.error("請選擇您的用戶類型");
      return;
    }
    if (currentStep === 3 && selectedInterests.length === 0) {
      toast.error("請至少選擇一個感興趣的分類");
      return;
    }
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleSkip = () => {
    setLocation("/portal");
  };

  const handleComplete = async () => {
    setIsSubmitting(true);
    try {
      await updateProfileMutation.mutateAsync({
        userType: userType || undefined,
        interests: selectedInterests.length > 0 ? selectedInterests : undefined,
        bio: bio || undefined,
        avatar: avatarPreview || undefined,
        onboardingCompleted: true,
      });
      toast.success("歡迎加入 MACY LIVE! 🎉");
      setLocation("/portal");
    } catch (error) {
      console.error("Failed to save onboarding data:", error);
      toast.error("儲存資料失敗,請稍後再試");
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="text-center space-y-6"
          >
            <div className="mx-auto w-24 h-24 bg-gradient-to-br from-primary via-purple-500 to-orange-500 rounded-full flex items-center justify-center">
              <Sparkles className="w-12 h-12 text-foreground" />
            </div>
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold mb-3">歡迎來到 MACY LIVE</h2>
              <p className="text-muted-foreground text-lg">
                全球藝術家創作者的專業平台
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-4">
              {[
                { icon: TrendingUp, text: "作品拍賣競標" },
                { icon: Users, text: "社群互動交流" },
                { icon: MessageSquare, text: "直播與粉絲互動" },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-lg bg-background/50 border border-primary/10"
                >
                  <feature.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
                  <p className="text-sm">{feature.text}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl font-bold mb-2">您是哪種類型的用戶?</h2>
              <p className="text-muted-foreground">
                選擇最符合您的身份,我們將為您提供個人化體驗
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
              {[
                {
                  type: "creator" as UserType,
                  icon: Palette,
                  title: "創作者",
                  description: "上傳作品、開啟直播、參與拍賣",
                },
                {
                  type: "collector" as UserType,
                  icon: ShoppingBag,
                  title: "收藏家",
                  description: "競標作品、建立收藏、支持藝術家",
                },
                {
                  type: "viewer" as UserType,
                  icon: Eye,
                  title: "觀眾",
                  description: "觀看直播、探索作品、參與社群",
                },
              ].map((option) => (
                <motion.button
                  key={option.type}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setUserType(option.type)}
                  className={`p-6 rounded-xl border-2 transition-all text-left ${
                    userType === option.type
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <option.icon
                    className={`w-12 h-12 mb-4 ${
                      userType === option.type ? "text-primary" : "text-muted-foreground"
                    }`}
                  />
                  <h3 className="text-xl font-semibold mb-2">{option.title}</h3>
                  <p className="text-sm text-muted-foreground">{option.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        );

      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl font-bold mb-2">選擇您感興趣的藝術分類</h2>
              <p className="text-muted-foreground">
                我們將根據您的興趣推薦相關內容 (可多選)
              </p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              {artCategories.map((category) => (
                <motion.button
                  key={category.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => toggleInterest(category.id)}
                  className={`p-4 sm:p-6 rounded-xl border-2 transition-all ${
                    selectedInterests.includes(category.id)
                      ? "border-primary bg-primary/10"
                      : "border-border hover:border-primary/50"
                  }`}
                >
                  <category.icon
                    className={`w-10 h-10 mx-auto mb-3 ${
                      selectedInterests.includes(category.id)
                        ? "text-primary"
                        : "text-muted-foreground"
                    }`}
                  />
                  <p className="text-sm font-medium">{category.label}</p>
                </motion.button>
              ))}
            </div>
            <p className="text-center text-sm text-muted-foreground">
              已選擇 {selectedInterests.length} 個分類
            </p>
          </motion.div>
        );

      case 4:
        return (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl font-bold mb-2">完善您的個人資料</h2>
              <p className="text-muted-foreground">
                讓其他用戶更了解您 (可稍後再設定)
              </p>
            </div>

            {/* Avatar Upload */}
            <div className="flex flex-col items-center space-y-4">
              <div className="relative">
                {avatarPreview ? (
                  <img
                    src={avatarPreview}
                    alt="Avatar preview"
                    className="w-32 h-32 rounded-full object-cover border-4 border-primary/20"
                  />
                ) : (
                  <div className="w-32 h-32 rounded-full bg-gradient-to-br from-primary/20 to-purple-500/20 flex items-center justify-center border-4 border-primary/20">
                    <Upload className="w-12 h-12 text-muted-foreground" />
                  </div>
                )}
                <label
                  htmlFor="avatar-upload"
                  className="absolute bottom-0 right-0 w-10 h-10 bg-primary rounded-full flex items-center justify-center cursor-pointer hover:bg-primary/90 transition-colors"
                >
                  <Camera className="w-5 h-5 text-foreground" />
                </label>
                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  className="hidden"
                />
              </div>
              <p className="text-sm text-muted-foreground">點擊相機圖示上傳頭像</p>
            </div>

            {/* Bio */}
            <div className="space-y-2">
              <Label htmlFor="bio">個人簡介</Label>
              <Textarea
                id="bio"
                placeholder="介紹一下您自己..."
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                rows={4}
                className="resize-none"
              />
              <p className="text-xs text-muted-foreground text-right">
                {bio.length} / 200 字元
              </p>
            </div>
          </motion.div>
        );

      case 5:
        return (
          <motion.div
            key="step5"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <div className="text-center">
              <div className="mx-auto w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-2">一切準備就緒!</h2>
              <p className="text-muted-foreground">
                探索 MACY LIVE 的核心功能
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                {
                  icon: Upload,
                  title: "上傳作品",
                  description: "分享您的創作並參與拍賣",
                },
                {
                  icon: TrendingUp,
                  title: "藝術家專區",
                  description: "瀏覽並競標精選作品",
                },
                {
                  icon: Users,
                  title: "社群討論",
                  description: "與藝術家和收藏家交流",
                },
                {
                  icon: MessageSquare,
                  title: "直播互動",
                  description: "觀看或開啟藝術創作直播",
                },
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="p-4 rounded-lg bg-background/50 border border-primary/10 flex items-start space-x-4"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <feature.icon className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      </div>

      <div className="w-full max-w-4xl relative z-10">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-muted-foreground">
              步驟 {currentStep} / {totalSteps}
            </span>
            <button
              onClick={handleSkip}
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              跳過引導
            </button>
          </div>
          <div className="h-2 bg-background/30 rounded-full overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-primary via-purple-500 to-orange-500"
              initial={{ width: "0%" }}
              animate={{ width: `${(currentStep / totalSteps) * 100}%` }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </div>

        {/* Content Card */}
        <Card className="bg-background/40 backdrop-blur-sm border-primary/20">
          <CardContent className="p-8">
            <AnimatePresence mode="wait">{renderStep()}</AnimatePresence>

            {/* Navigation Buttons */}
            <div className="flex justify-between mt-8 pt-6 border-t border-border/50">
              <Button
                variant="outline"
                onClick={() => setCurrentStep(Math.max(1, currentStep - 1))}
                disabled={currentStep === 1}
              >
                上一步
              </Button>
              {currentStep < totalSteps ? (
                <Button onClick={handleNext}>下一步</Button>
              ) : (
                <Button 
                  onClick={handleComplete} 
                  className="bg-primary"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                      儲存中...
                    </>
                  ) : (
                    "開始使用"
                  )}
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
