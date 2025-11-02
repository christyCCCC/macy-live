import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { motion } from "framer-motion";
import { Plus, Edit, Trash2, Eye, EyeOff, TrendingUp, Clock, Gavel, Heart, BarChart3, LineChart, Download } from "lucide-react";
import { useState } from "react";
import { useLocation } from "wouter";
import { toast } from "sonner";
import { LineChart as RechartsLine, Line, BarChart as RechartsBar, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";

interface Artwork {
  id: number;
  title: string;
  image: string;
  category: string;
  currentBid: number;
  startingBid: number;
  bids: number;
  likes: number;
  endTime: Date;
  status: "active" | "draft" | "ended";
  isPublished: boolean;
}

export default function MyArtworks() {
  const [, setLocation] = useLocation();
  const [artworks, setArtworks] = useState<Artwork[]>([
    {
      id: 1,
      title: "數位夢境 #001",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800",
      category: "數位藝術",
      currentBid: 15000,
      startingBid: 10000,
      bids: 23,
      likes: 156,
      endTime: new Date(Date.now() + 2 * 60 * 60 * 1000),
      status: "active",
      isPublished: true,
    },
    {
      id: 2,
      title: "抽象宇宙",
      image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=800",
      category: "抽象畫",
      currentBid: 0,
      startingBid: 5000,
      bids: 0,
      likes: 0,
      endTime: new Date(Date.now() + 24 * 60 * 60 * 1000),
      status: "draft",
      isPublished: false,
    },
    {
      id: 3,
      title: "賽博龐克城市",
      image: "https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?w=800",
      category: "3D藝術",
      currentBid: 22000,
      startingBid: 15000,
      bids: 45,
      likes: 234,
      endTime: new Date(Date.now() - 1 * 60 * 60 * 1000),
      status: "ended",
      isPublished: true,
    },
  ]);

  const handleTogglePublish = (id: number) => {
    setArtworks(artworks.map(art => 
      art.id === id ? { ...art, isPublished: !art.isPublished, status: !art.isPublished ? "active" : "draft" as const } : art
    ));
    toast.success("作品狀態已更新");
  };

  const handleDelete = (id: number) => {
    if (confirm("確定要刪除這件作品嗎?此操作無法復原。")) {
      setArtworks(artworks.filter(art => art.id !== id));
      toast.success("作品已刪除");
    }
  };

  const formatTimeLeft = (endTime: Date) => {
    const diff = endTime.getTime() - Date.now();
    if (diff < 0) return "已結束";
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    return `${hours}小時 ${minutes}分`;
  };

  const activeArtworks = artworks.filter(a => a.status === "active");
  const draftArtworks = artworks.filter(a => a.status === "draft");
  const endedArtworks = artworks.filter(a => a.status === "ended");

  const totalRevenue = endedArtworks.reduce((sum, art) => sum + art.currentBid, 0);
  const totalBids = activeArtworks.reduce((sum, art) => sum + art.bids, 0);
  const totalLikes = artworks.reduce((sum, art) => sum + art.likes, 0);

  // Chart data
  const revenueData = [
    { month: "1月", revenue: 12000 },
    { month: "2月", revenue: 19000 },
    { month: "3月", revenue: 15000 },
    { month: "4月", revenue: 25000 },
    { month: "5月", revenue: 22000 },
    { month: "6月", revenue: totalRevenue },
  ];

  const bidsData = [
    { day: "週一", bids: 12 },
    { day: "週二", bids: 19 },
    { day: "週三", bids: 15 },
    { day: "週四", bids: 25 },
    { day: "週五", bids: 22 },
    { day: "週六", bids: 30 },
    { day: "週日", bids: totalBids },
  ];

  const categoryData = [
    { name: "數位藝術", value: 35, color: "#00FFFF" },
    { name: "抽象畫", value: 25, color: "#C67EFF" },
    { name: "攝影作品", value: 20, color: "#FF9C33" },
    { name: "其他", value: 20, color: "#B8B8B8" },
  ];

  const exportToCSV = (data: any[], filename: string) => {
    const headers = Object.keys(data[0]).join(",");
    const rows = data.map(row => Object.values(row).join(",")).join("\n");
    const csv = `${headers}\n${rows}`;
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", filename);
    link.style.visibility = "hidden";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success(`${filename} 已成功匯出!`);
  };

  const renderArtworkCard = (artwork: Artwork) => (
    <motion.div
      key={artwork.id}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Card className="overflow-hidden hover:shadow-lg transition-all">
        <div className="relative aspect-square overflow-hidden">
          <img 
            src={artwork.image} 
            alt={artwork.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            <Badge variant={artwork.status === "active" ? "default" : artwork.status === "draft" ? "secondary" : "outline"}>
              {artwork.status === "active" ? "進行中" : artwork.status === "draft" ? "草稿" : "已結束"}
            </Badge>
            <Badge variant="outline" className="bg-background/80 backdrop-blur-sm">
              {artwork.category}
            </Badge>
          </div>
        </div>

        <CardHeader>
          <CardTitle className="text-lg">{artwork.title}</CardTitle>
          <CardDescription>
            {artwork.status === "ended" 
              ? `最終成交價: $${artwork.currentBid.toLocaleString()}`
              : artwork.status === "draft"
              ? "尚未上架"
              : `當前出價: $${artwork.currentBid.toLocaleString()}`
            }
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="grid grid-cols-3 gap-4 text-sm">
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                <Gavel className="w-4 h-4" />
              </div>
              <div className="font-medium">{artwork.bids}</div>
              <div className="text-xs text-muted-foreground">出價次數</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                <Heart className="w-4 h-4" />
              </div>
              <div className="font-medium">{artwork.likes}</div>
              <div className="text-xs text-muted-foreground">喜歡數</div>
            </div>
            <div className="text-center">
              <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                <Clock className="w-4 h-4" />
              </div>
              <div className="font-medium text-xs">{formatTimeLeft(artwork.endTime)}</div>
              <div className="text-xs text-muted-foreground">剩餘時間</div>
            </div>
          </div>
        </CardContent>

        <CardFooter className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => toast.info("編輯功能開發中")}
          >
            <Edit className="w-4 h-4 mr-2" />
            編輯
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="flex-1"
            onClick={() => handleTogglePublish(artwork.id)}
          >
            {artwork.isPublished ? (
              <>
                <EyeOff className="w-4 h-4 mr-2" />
                下架
              </>
            ) : (
              <>
                <Eye className="w-4 h-4 mr-2" />
                上架
              </>
            )}
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(artwork.id)}
          >
            <Trash2 className="w-4 h-4" />
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black">
      {/* Header */}
      <header className="border-b border-primary/20 bg-background/60 backdrop-blur-md sticky top-0 z-50 shadow-lg shadow-primary/10">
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
              創作者入口
            </Button>
            <Button variant="ghost" onClick={() => setLocation("/artist-zone")}>
              藝術家專區
            </Button>
            <Button onClick={() => setLocation("/upload-artwork")}>
              <Plus className="w-4 h-4 mr-2" />
              上傳作品
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {/* Page Title */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2">我的作品</h1>
            <p className="text-muted-foreground">
              管理您的藝術作品,追蹤拍賣進度和收益
            </p>
          </div>

          {/* Stats Cards */}
          <div className="bg-gradient-to-r from-primary/10 via-secondary/10 to-accent/10 rounded-2xl p-8 mb-8 border border-primary/20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card>
              <CardHeader className="pb-3">
                <CardDescription>總作品數</CardDescription>
                <CardTitle className="text-3xl">{artworks.length}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  {activeArtworks.length} 件進行中
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>總出價次數</CardDescription>
                <CardTitle className="text-3xl">{totalBids}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  來自所有進行中的拍賣
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>總喜歡數</CardDescription>
                <CardTitle className="text-3xl">{totalLikes}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground">
                  所有作品累計
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-3">
                <CardDescription>總收益</CardDescription>
                <CardTitle className="text-3xl text-primary">
                  ${totalRevenue.toLocaleString()}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-xs text-muted-foreground flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  來自已結束的拍賣
                </p>
              </CardContent>
            </Card>
          </div>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Revenue Trend Chart */}
            <Card className="bg-background/40 backdrop-blur-sm border-primary/10">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <LineChart className="w-5 h-5 text-primary" />
                      <CardTitle>收益趋勢</CardTitle>
                    </div>
                    <CardDescription>最近 6 個月的收益變化</CardDescription>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => exportToCSV(revenueData, "收益趋勢.csv")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    匯出 CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <RechartsLine data={revenueData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="month" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#000", 
                        border: "1px solid #00FFFF",
                        borderRadius: "8px"
                      }}
                    />
                    <Line 
                      type="monotone" 
                      dataKey="revenue" 
                      stroke="#00FFFF" 
                      strokeWidth={2}
                      dot={{ fill: "#00FFFF", r: 4 }}
                      activeDot={{ r: 6 }}
                    />
                  </RechartsLine>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Bids Activity Chart */}
            <Card className="bg-background/40 backdrop-blur-sm border-secondary/10">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-secondary" />
                      <CardTitle>出價活動</CardTitle>
                    </div>
                    <CardDescription>本週每日出價次數</CardDescription>
                  </div>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => exportToCSV(bidsData, "出價活動.csv")}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    匯出 CSV
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={250}>
                  <RechartsBar data={bidsData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#333" />
                    <XAxis dataKey="day" stroke="#888" />
                    <YAxis stroke="#888" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: "#000", 
                        border: "1px solid #C67EFF",
                        borderRadius: "8px"
                      }}
                    />
                    <Bar 
                      dataKey="bids" 
                      fill="#C67EFF" 
                      radius={[8, 8, 0, 0]}
                    />
                  </RechartsBar>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Artworks Tabs */}
          <div className="bg-background/30 backdrop-blur-sm rounded-2xl p-6 border border-border/30">
          <Tabs defaultValue="all" className="space-y-6">
            <TabsList>
              <TabsTrigger value="all">
                全部 ({artworks.length})
              </TabsTrigger>
              <TabsTrigger value="active">
                進行中 ({activeArtworks.length})
              </TabsTrigger>
              <TabsTrigger value="draft">
                草稿 ({draftArtworks.length})
              </TabsTrigger>
              <TabsTrigger value="ended">
                已結束 ({endedArtworks.length})
              </TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              {artworks.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground mb-4">您還沒有上傳任何作品</p>
                  <Button onClick={() => setLocation("/upload-artwork")}>
                    <Plus className="w-4 h-4 mr-2" />
                    上傳第一件作品
                  </Button>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {artworks.map(renderArtworkCard)}
                </div>
              )}
            </TabsContent>

            <TabsContent value="active" className="space-y-6">
              {activeArtworks.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">沒有進行中的拍賣</p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {activeArtworks.map(renderArtworkCard)}
                </div>
              )}
            </TabsContent>

            <TabsContent value="draft" className="space-y-6">
              {draftArtworks.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">沒有草稿作品</p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {draftArtworks.map(renderArtworkCard)}
                </div>
              )}
            </TabsContent>

            <TabsContent value="ended" className="space-y-6">
              {endedArtworks.length === 0 ? (
                <Card className="p-12 text-center">
                  <p className="text-muted-foreground">沒有已結束的拍賣</p>
                </Card>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {endedArtworks.map(renderArtworkCard)}
                </div>
              )}
            </TabsContent>
          </Tabs>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
