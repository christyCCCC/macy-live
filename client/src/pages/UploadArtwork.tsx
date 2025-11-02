import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { Upload, Image as ImageIcon, X, Eye, Check, Calendar } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { toast } from "sonner";

interface ArtworkFormData {
  title: string;
  description: string;
  category: string;
  startingBid: string;
  minIncrement: string;
  endTime: string;
}

export default function UploadArtwork() {
  const [, setLocation] = useLocation();
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showPreview, setShowPreview] = useState(false);
  const [formData, setFormData] = useState<ArtworkFormData>({
    title: "",
    description: "",
    category: "",
    startingBid: "",
    minIncrement: "",
    endTime: "",
  });

  const categories = ["數位藝術", "抽象畫", "3D藝術", "攝影", "NFT", "傳統藝術"];

  const handleImageUpload = (file: File) => {
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    } else {
      toast.error("請上傳圖片檔案");
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleImageUpload(file);
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleImageUpload(file);
  };

  const handleSubmit = (isDraft: boolean) => {
    // 驗證表單
    if (!imagePreview) {
      toast.error("請上傳作品圖片");
      return;
    }
    if (!formData.title || !formData.category || !formData.startingBid) {
      toast.error("請填寫必填欄位");
      return;
    }

    // 模擬上傳
    if (isDraft) {
      toast.success("✅ 草稿儲存成功!", {
        description: `「${formData.title}」已儲存為草稿，您可以在「我的作品」中繼續編輯或上架。`,
        action: {
          label: "查看我的作品",
          onClick: () => setLocation("/my-artworks"),
        },
        duration: 5000,
      });
    } else {
      toast.success("🎉 作品上架成功!", {
        description: `「${formData.title}」已成功發布到藝術家專區，現在全球收藏家都可以看到您的作品了！`,
        action: {
          label: "前往藝術家專區",
          onClick: () => setLocation("/artist-zone"),
        },
        duration: 5000,
      });
    }
    
    setTimeout(() => {
      setLocation("/my-artworks");
    }, 2000);
  };

  const formatPreviewPrice = (value: string) => {
    const num = parseFloat(value);
    return isNaN(num) ? "$0" : `$${num.toLocaleString()}`;
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-bold cursor-pointer"
            onClick={() => setLocation("/")}
          >
            MACY <span className="text-primary">LIVE</span>
          </motion.h1>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => setLocation("/portal")}>
              返回創作者入口
            </Button>
            <Button variant="ghost" onClick={() => setLocation("/my-artworks")}>
              我的作品
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-5xl mx-auto"
        >
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">上傳作品</h1>
            <p className="text-muted-foreground">
              上傳您的藝術作品,設定拍賣參數,讓全球收藏家發現您的創作
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left: Upload Form */}
            <div className="space-y-6">
              {/* Image Upload */}
              <Card>
                <CardHeader>
                  <CardTitle>作品圖片</CardTitle>
                  <CardDescription>上傳高品質的作品圖片 (建議 1:1 比例)</CardDescription>
                </CardHeader>
                <CardContent>
                  {!imagePreview ? (
                    <div
                      className={`border-2 border-dashed rounded-lg p-12 text-center transition-colors ${
                        isDragging
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      }`}
                      onDrop={handleDrop}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                    >
                      <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mb-4">
                        拖拽圖片到此處,或點擊上傳
                      </p>
                      <Input
                        type="file"
                        accept="image/*"
                        onChange={handleFileInput}
                        className="hidden"
                        id="image-upload"
                      />
                      <Button asChild variant="outline">
                        <label htmlFor="image-upload" className="cursor-pointer">
                          <ImageIcon className="w-4 h-4 mr-2" />
                          選擇圖片
                        </label>
                      </Button>
                    </div>
                  ) : (
                    <div className="relative aspect-square rounded-lg overflow-hidden group">
                      <img
                        src={imagePreview}
                        alt="Preview"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-background/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <Button
                          size="icon"
                          variant="secondary"
                          onClick={() => setImagePreview(null)}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={handleFileInput}
                          className="hidden"
                          id="image-replace"
                        />
                        <Button asChild size="icon" variant="secondary">
                          <label htmlFor="image-replace" className="cursor-pointer">
                            <Upload className="w-4 h-4" />
                          </label>
                        </Button>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Basic Info */}
              <Card>
                <CardHeader>
                  <CardTitle>作品資訊</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="title">作品名稱 *</Label>
                    <Input
                      id="title"
                      placeholder="為您的作品命名"
                      value={formData.title}
                      onChange={(e) =>
                        setFormData({ ...formData, title: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="description">作品描述</Label>
                    <Textarea
                      id="description"
                      placeholder="描述您的創作理念、使用的技術或靈感來源..."
                      rows={4}
                      value={formData.description}
                      onChange={(e) =>
                        setFormData({ ...formData, description: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="category">作品分類 *</Label>
                    <Select
                      value={formData.category}
                      onValueChange={(value) =>
                        setFormData({ ...formData, category: value })
                      }
                    >
                      <SelectTrigger id="category">
                        <SelectValue placeholder="選擇分類" />
                      </SelectTrigger>
                      <SelectContent>
                        {categories.map((cat) => (
                          <SelectItem key={cat} value={cat}>
                            {cat}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </CardContent>
              </Card>

              {/* Auction Settings */}
              <Card>
                <CardHeader>
                  <CardTitle>拍賣設定</CardTitle>
                  <CardDescription>設定您的作品拍賣參數</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="startingBid">起始價格 (USD) *</Label>
                    <Input
                      id="startingBid"
                      type="number"
                      placeholder="1000"
                      value={formData.startingBid}
                      onChange={(e) =>
                        setFormData({ ...formData, startingBid: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="minIncrement">最低加價 (USD) *</Label>
                    <Input
                      id="minIncrement"
                      type="number"
                      placeholder="100"
                      value={formData.minIncrement}
                      onChange={(e) =>
                        setFormData({ ...formData, minIncrement: e.target.value })
                      }
                    />
                  </div>

                  <div>
                    <Label htmlFor="endTime">拍賣結束時間 *</Label>
                    <Input
                      id="endTime"
                      type="datetime-local"
                      value={formData.endTime}
                      onChange={(e) =>
                        setFormData({ ...formData, endTime: e.target.value })
                      }
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right: Preview */}
            <div className="lg:sticky lg:top-24 h-fit">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>預覽</CardTitle>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowPreview(!showPreview)}
                    >
                      <Eye className="w-4 h-4 mr-2" />
                      {showPreview ? "編輯模式" : "預覽模式"}
                    </Button>
                  </div>
                  <CardDescription>
                    查看您的作品在藝術家專區的顯示效果
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  {/* Preview Card */}
                  <div className="border border-border rounded-lg overflow-hidden">
                    <div className="relative aspect-square bg-muted">
                      {imagePreview ? (
                        <img
                          src={imagePreview}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <ImageIcon className="w-16 h-16 text-muted-foreground" />
                        </div>
                      )}
                      {formData.category && (
                        <Badge className="absolute top-3 left-3 bg-primary/90">
                          {formData.category}
                        </Badge>
                      )}
                    </div>

                    <div className="p-6 space-y-4">
                      <div>
                        <h3 className="text-xl font-bold">
                          {formData.title || "作品名稱"}
                        </h3>
                        <p className="text-sm text-muted-foreground">您的名稱</p>
                      </div>

                      {formData.description && (
                        <p className="text-sm text-muted-foreground line-clamp-3">
                          {formData.description}
                        </p>
                      )}

                      <div className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-muted-foreground">起始價格</span>
                          <span className="text-2xl font-bold text-primary">
                            {formatPreviewPrice(formData.startingBid)}
                          </span>
                        </div>
                        {formData.minIncrement && (
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-muted-foreground">最低加價</span>
                            <span className="font-medium">
                              {formatPreviewPrice(formData.minIncrement)}
                            </span>
                          </div>
                        )}
                        {formData.endTime && (
                          <div className="flex items-center gap-2 text-sm text-muted-foreground">
                            <Calendar className="w-4 h-4" />
                            <span>
                              {new Date(formData.endTime).toLocaleString("zh-TW")} 結束
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="mt-6 space-y-3">
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        className="w-full"
                        size="lg"
                        onClick={() => handleSubmit(false)}
                      >
                        <Check className="w-4 h-4 mr-2" />
                        立即上架
                      </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        className="w-full"
                        variant="outline"
                        size="lg"
                        onClick={() => handleSubmit(true)}
                      >
                        儲存為草稿
                      </Button>
                    </motion.div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
