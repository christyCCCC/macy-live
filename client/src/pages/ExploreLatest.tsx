import { useState } from "react";
import { ArtworkCard } from "@/components/ArtworkCard";
import { Button } from "@/components/ui/button";
import { Clock, Filter } from "lucide-react";

// Mock data for artworks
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
  {
    id: "5",
    title: "水彩風景 - 山水之間",
    artist: "畫家 E",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist5",
    image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=600&fit=crop",
    likes: 445,
    views: 2340,
    comments: 67,
    category: "繪畫",
    price: "NT$ 20,000",
  },
  {
    id: "6",
    title: "街頭藝術 - 都市塗鴉",
    artist: "街頭藝術家 F",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist6",
    image: "https://images.unsplash.com/photo-1499781350541-7783f6c6a0c8?w=600&h=600&fit=crop",
    likes: 678,
    views: 4120,
    comments: 98,
    category: "街頭藝術",
  },
  {
    id: "7",
    title: "雕塑作品 - 時間的流動",
    artist: "雕塑家 G",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist7",
    image: "https://images.unsplash.com/photo-1578301978018-3005759f48f7?w=600&h=600&fit=crop",
    likes: 312,
    views: 1890,
    comments: 41,
    category: "雕塑",
    price: "NT$ 45,000",
  },
  {
    id: "8",
    title: "混合媒材 - 記憶拼圖",
    artist: "藝術家 H",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=artist8",
    image: "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=600&h=600&fit=crop",
    likes: 523,
    views: 2980,
    comments: 72,
    category: "混合媒材",
    price: "NT$ 18,000",
  },
];

const CATEGORIES = ["全部", "抽象藝術", "攝影", "手工藝", "數位藝術", "繪畫", "街頭藝術", "雕塑", "混合媒材"];

export default function ExploreLatest() {
  const [selectedCategory, setSelectedCategory] = useState("全部");

  const filteredArtworks = selectedCategory === "全部"
    ? MOCK_ARTWORKS
    : MOCK_ARTWORKS.filter(artwork => artwork.category === selectedCategory);

  return (
    <div className="min-h-screen bg-background pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <Clock className="h-8 w-8 text-cyan-400" />
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
              最新發佈
            </h1>
          </div>
          <p className="text-muted-foreground text-lg">
            探索創作者們最新上傳的精彩作品
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className={
                  selectedCategory === category
                    ? "bg-primary hover:bg-primary/90 text-primary-foreground border-none"
                    : "border-border text-foreground hover:bg-accent"
                }
              >
                {category}
              </Button>
            ))}
          </div>

          <Button
            variant="outline"
            size="sm"
            className="border-border text-foreground hover:bg-accent ml-4"
          >
            <Filter className="h-4 w-4 mr-2" />
            篩選
          </Button>
        </div>

        {/* Artworks Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredArtworks.map((artwork) => (
            <ArtworkCard key={artwork.id} {...artwork} />
          ))}
        </div>

        {/* Load More */}
        <div className="flex justify-center mt-8">
          <Button
            variant="outline"
            className="border-border text-foreground hover:bg-accent"
          >
            載入更多作品
          </Button>
        </div>
      </div>
    </div>
  );
}
