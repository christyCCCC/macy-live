import { useState } from "react";
import { useRoute, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Heart, Share2, Bookmark, Eye, MessageCircle, ArrowLeft } from "lucide-react";
import { ArtworkCard } from "@/components/ArtworkCard";

// Mock data
const MOCK_ARTWORK = {
  id: "1",
  title: "抽象表現主義 - 色彩的對話",
  description: "這幅作品探索了色彩之間的對話與互動,透過抽象的形式表達情感的流動。靈感來自於大自然中光影的變化,以及人類情感的複雜性。使用壓克力顏料在畫布上創作,每一筆都承載著創作當下的情緒與思考。",
  artist: {
    id: "artist1",
    name: "藝術家 A",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist1",
    bio: "專注於抽象表現主義的當代藝術家",
    followers: 1234,
    artworks: 45,
  },
  image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&h=1200&fit=crop",
  category: "抽象藝術",
  price: "NT$ 15,000",
  likes: 234,
  views: 1520,
  comments: 45,
  createdAt: "2025-10-28",
  dimensions: "60cm x 80cm",
  medium: "壓克力顏料、畫布",
  tags: ["抽象", "色彩", "表現主義", "當代藝術"],
};

const RELATED_ARTWORKS = [
  {
    id: "2",
    title: "城市夜景 - 霓虹燈下的故事",
    artist: "攝影師 B",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist2",
    image: "https://images.unsplash.com/photo-1514539079130-25950c84af65?w=600&h=600&fit=crop",
    likes: 567,
    views: 3240,
    comments: 89,
    category: "攝影",
    price: "NT$ 8,000",
  },
  {
    id: "3",
    title: "手工陶藝 - 自然之美",
    artist: "工藝師 C",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist3",
    image: "https://images.unsplash.com/photo-1578749556568-bc2c40e68b61?w=600&h=600&fit=crop",
    likes: 189,
    views: 980,
    comments: 23,
    category: "手工藝",
    price: "NT$ 3,500",
  },
  {
    id: "4",
    title: "數位插畫 - 夢境探索",
    artist: "插畫家 D",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist4",
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&h=600&fit=crop",
    likes: 892,
    views: 5670,
    comments: 156,
    category: "數位藝術",
    price: "NT$ 12,000",
  },
];

export default function ArtworkDetail() {
  const [, params] = useRoute("/artwork/:id");
  const [, setLocation] = useLocation();
  const [isLiked, setIsLiked] = useState(false);
  const [isSaved, setIsSaved] = useState(false);
  const [likeCount, setLikeCount] = useState(MOCK_ARTWORK.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  const handleArtistClick = () => {
    setLocation(`/artist/${MOCK_ARTWORK.artist.id}`);
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => window.history.back()}
          className="text-muted-foreground hover:text-foreground mb-6"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          返回
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left: Image */}
          <div className="space-y-4">
            <div className="relative aspect-square rounded-lg overflow-hidden bg-card/50 border border-border">
              <img
                src={MOCK_ARTWORK.image}
                alt={MOCK_ARTWORK.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Stats */}
            <div className="flex items-center justify-around p-4 bg-card/50 backdrop-blur-sm border border-border rounded-lg">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                  <Eye className="h-4 w-4" />
                </div>
                <p className="text-foreground font-semibold">{MOCK_ARTWORK.views}</p>
                <p className="text-muted-foreground text-xs">瀏覽</p>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                  <Heart className="h-4 w-4" />
                </div>
                <p className="text-foreground font-semibold">{likeCount}</p>
                <p className="text-muted-foreground text-xs">按讚</p>
              </div>
              <Separator orientation="vertical" className="h-12" />
              <div className="text-center">
                <div className="flex items-center justify-center gap-1 text-muted-foreground mb-1">
                  <MessageCircle className="h-4 w-4" />
                </div>
                <p className="text-foreground font-semibold">{MOCK_ARTWORK.comments}</p>
                <p className="text-muted-foreground text-xs">評論</p>
              </div>
            </div>
          </div>

          {/* Right: Info */}
          <div className="space-y-6">
            {/* Title & Category */}
            <div>
              <Badge className="bg-purple-600 hover:bg-purple-600 text-foreground mb-3">
                {MOCK_ARTWORK.category}
              </Badge>
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                {MOCK_ARTWORK.title}
              </h1>
              <p className="text-2xl font-bold text-yellow-400">{MOCK_ARTWORK.price}</p>
            </div>

            {/* Artist Card */}
            <Card
              className="border-border bg-card/50 backdrop-blur-sm cursor-pointer hover:border-primary/50 transition-all"
              onClick={handleArtistClick}
            >
              <CardContent className="p-4">
                <div className="flex items-center gap-4">
                  <img
                    src={MOCK_ARTWORK.artist.avatar}
                    alt={MOCK_ARTWORK.artist.name}
                    className="w-16 h-16 rounded-full border-2 border-primary"
                  />
                  <div className="flex-1">
                    <h3 className="text-foreground font-semibold text-lg">{MOCK_ARTWORK.artist.name}</h3>
                    <p className="text-muted-foreground text-sm">{MOCK_ARTWORK.artist.bio}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                      <span>{MOCK_ARTWORK.artist.followers} 追蹤者</span>
                      <span>{MOCK_ARTWORK.artist.artworks} 作品</span>
                    </div>
                  </div>
                  <Button variant="outline" className="border-primary text-primary hover:bg-purple-500/10">
                    追蹤
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="flex gap-3">
              <Button
                onClick={handleLike}
                className={`flex-1 ${isLiked ? "bg-pink-600 hover:bg-pink-700" : "bg-primary hover:bg-primary/90"}`}
              >
                <Heart className={`h-4 w-4 mr-2 ${isLiked ? "fill-current" : ""}`} />
                {isLiked ? "已按讚" : "按讚"}
              </Button>
              <Button
                variant="outline"
                onClick={() => setIsSaved(!isSaved)}
                className={`${isSaved ? "border-yellow-500 text-yellow-400" : "border-border text-muted-foreground"}`}
              >
                <Bookmark className={`h-4 w-4 ${isSaved ? "fill-current" : ""}`} />
              </Button>
              <Button variant="outline" className="border-border text-muted-foreground">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>

            {/* Description */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-3">作品描述</h2>
              <p className="text-muted-foreground leading-relaxed">{MOCK_ARTWORK.description}</p>
            </div>

            {/* Details */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-3">作品資訊</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">尺寸</span>
                  <span className="text-foreground">{MOCK_ARTWORK.dimensions}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">媒材</span>
                  <span className="text-foreground">{MOCK_ARTWORK.medium}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">創作日期</span>
                  <span className="text-foreground">{MOCK_ARTWORK.createdAt}</span>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div>
              <h2 className="text-xl font-semibold text-foreground mb-3">標籤</h2>
              <div className="flex flex-wrap gap-2">
                {MOCK_ARTWORK.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="border-border text-muted-foreground">
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Related Artworks */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-foreground mb-6">相關作品</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {RELATED_ARTWORKS.map((artwork) => (
              <ArtworkCard key={artwork.id} {...artwork} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
