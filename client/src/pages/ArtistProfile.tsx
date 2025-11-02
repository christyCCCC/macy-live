import { useState } from "react";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Users, Heart, Eye, Grid3x3, ArrowLeft } from "lucide-react";
import { ArtworkCard } from "@/components/ArtworkCard";

// Mock data
const MOCK_ARTIST = {
  id: "artist1",
  name: "藝術家 A",
  avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist1",
  cover: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&h=400&fit=crop",
  bio: "專注於抽象表現主義的當代藝術家。透過色彩與形式的探索,表達內心的情感世界。作品曾在多個國際展覽中展出,獲得廣泛好評。",
  location: "台北, 台灣",
  joinedDate: "2023-05-15",
  followers: 1234,
  following: 567,
  totalArtworks: 45,
  totalViews: 125000,
  totalLikes: 8900,
  categories: ["抽象藝術", "當代藝術", "繪畫"],
  website: "https://example.com",
  instagram: "@artist_a",
};

const MOCK_ARTWORKS = [
  {
    id: "1",
    title: "抽象表現主義 - 色彩的對話",
    artist: "藝術家 A",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist1",
    image: "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=600&h=600&fit=crop",
    likes: 234,
    views: 1520,
    comments: 45,
    category: "抽象藝術",
    price: "NT$ 15,000",
  },
  {
    id: "5",
    title: "水彩風景 - 山水之間",
    artist: "藝術家 A",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist1",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop",
    likes: 445,
    views: 2340,
    comments: 67,
    category: "繪畫",
    price: "NT$ 20,000",
  },
  {
    id: "8",
    title: "混合媒材 - 記憶拼圖",
    artist: "藝術家 A",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist1",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&h=600&fit=crop",
    likes: 523,
    views: 2980,
    comments: 72,
    category: "混合媒材",
    price: "NT$ 18,000",
  },
  {
    id: "9",
    title: "光影之間",
    artist: "藝術家 A",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist1",
    image: "https://images.unsplash.com/photo-1549887534-1541e9326642?w=600&h=600&fit=crop",
    likes: 312,
    views: 1890,
    comments: 41,
    category: "抽象藝術",
    price: "NT$ 22,000",
  },
  {
    id: "10",
    title: "都市印象",
    artist: "藝術家 A",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist1",
    image: "https://images.unsplash.com/photo-1547826039-bfc35e0f1ea8?w=600&h=600&fit=crop",
    likes: 678,
    views: 4120,
    comments: 98,
    category: "當代藝術",
  },
  {
    id: "11",
    title: "靜物系列 #3",
    artist: "藝術家 A",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist1",
    image: "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=600&h=600&fit=crop",
    likes: 189,
    views: 980,
    comments: 23,
    category: "繪畫",
    price: "NT$ 16,000",
  },
];

export default function ArtistProfile() {
  const [, params] = useRoute("/artist/:id");
  const [isFollowing, setIsFollowing] = useState(false);
  const [followerCount, setFollowerCount] = useState(MOCK_ARTIST.followers);

  const handleFollow = () => {
    setIsFollowing(!isFollowing);
    setFollowerCount(isFollowing ? followerCount - 1 : followerCount + 1);
  };

  return (
    <div className="min-h-screen bg-background pt-20">
      {/* Cover Image */}
      <div className="relative h-[200px] sm:h-[300px]">
        <img
          src={MOCK_ARTIST.cover}
          alt="Cover"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
        
        {/* Back Button */}
        <Button
          variant="ghost"
          size="sm"
          onClick={() => window.history.back()}
          className="absolute top-4 left-4 text-foreground hover:bg-white/20"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          返回
        </Button>
      </div>

      <div className="container mx-auto px-4">
        {/* Profile Header */}
        <div className="relative -mt-16 sm:-mt-20 mb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
            {/* Avatar */}
            <img
              src={MOCK_ARTIST.avatar}
              alt={MOCK_ARTIST.name}
              className="w-32 h-32 rounded-full border-4 border-slate-950 bg-card"
            />

            {/* Info */}
            <div className="flex-1 text-center sm:text-left">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
                {MOCK_ARTIST.name}
              </h1>
              <p className="text-muted-foreground mb-3">{MOCK_ARTIST.location}</p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mb-4">
                {MOCK_ARTIST.categories.map((category) => (
                  <Badge key={category} className="bg-purple-600/80 hover:bg-purple-600 text-foreground">
                    {category}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Follow Button */}
            <Button
              onClick={handleFollow}
              className={`${
                isFollowing
                  ? "bg-slate-700 hover:bg-slate-600 text-foreground"
                  : "bg-primary hover:bg-primary/90 text-foreground"
              }`}
            >
              <Users className="h-4 w-4 mr-2" />
              {isFollowing ? "已追蹤" : "追蹤"}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 mt-8">
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <Grid3x3 className="h-5 w-5 text-primary mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{MOCK_ARTIST.totalArtworks}</p>
                <p className="text-muted-foreground text-sm">作品</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <Users className="h-5 w-5 text-cyan-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{followerCount}</p>
                <p className="text-muted-foreground text-sm">追蹤者</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <Users className="h-5 w-5 text-green-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{MOCK_ARTIST.following}</p>
                <p className="text-muted-foreground text-sm">追蹤中</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <Eye className="h-5 w-5 text-blue-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{(MOCK_ARTIST.totalViews / 1000).toFixed(1)}K</p>
                <p className="text-muted-foreground text-sm">總瀏覽</p>
              </CardContent>
            </Card>
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="p-4 text-center">
                <Heart className="h-5 w-5 text-pink-400 mx-auto mb-2" />
                <p className="text-2xl font-bold text-foreground">{(MOCK_ARTIST.totalLikes / 1000).toFixed(1)}K</p>
                <p className="text-muted-foreground text-sm">總按讚</p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="artworks" className="mb-8">
          <TabsList className="bg-card/50 border border-border">
            <TabsTrigger value="artworks">作品集</TabsTrigger>
            <TabsTrigger value="about">關於</TabsTrigger>
          </TabsList>

          <TabsContent value="artworks" className="mt-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {MOCK_ARTWORKS.map((artwork) => (
                <ArtworkCard key={artwork.id} {...artwork} />
              ))}
            </div>
          </TabsContent>

          <TabsContent value="about" className="mt-6">
            <Card className="border-border bg-card/50 backdrop-blur-sm">
              <CardContent className="p-6">
                <h2 className="text-xl font-semibold text-foreground mb-4">關於藝術家</h2>
                <p className="text-muted-foreground leading-relaxed mb-6">{MOCK_ARTIST.bio}</p>

                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-3">
                    <span className="text-muted-foreground w-24">加入時間</span>
                    <span className="text-foreground">{MOCK_ARTIST.joinedDate}</span>
                  </div>
                  {MOCK_ARTIST.website && (
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground w-24">網站</span>
                      <a href={MOCK_ARTIST.website} className="text-primary hover:text-purple-300" target="_blank" rel="noopener noreferrer">
                        {MOCK_ARTIST.website}
                      </a>
                    </div>
                  )}
                  {MOCK_ARTIST.instagram && (
                    <div className="flex items-center gap-3">
                      <span className="text-muted-foreground w-24">Instagram</span>
                      <span className="text-primary">{MOCK_ARTIST.instagram}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
