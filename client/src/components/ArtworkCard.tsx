import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Heart, Eye, MessageCircle } from "lucide-react";
import { useLocation } from "wouter";
import { useState } from "react";

interface ArtworkCardProps {
  id: string;
  title: string;
  artist: string;
  artistId?: string;
  avatar: string;
  image: string;
  likes: number;
  views: number;
  comments: number;
  category: string;
  price?: string;
}

export function ArtworkCard({
  id,
  title,
  artist,
  avatar,
  artistId,
  image,
  likes,
  views,
  comments,
  category,
  price,
}: ArtworkCardProps) {
  const [, setLocation] = useLocation();
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  const handleClick = () => {
    setLocation(`/artwork/${id}`);
  };

  const handleArtistClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (artistId) {
      setLocation(`/artist/${artistId}`);
    }
  };

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
    setLikeCount(isLiked ? likeCount - 1 : likeCount + 1);
  };

  return (
    <Card
      className="group cursor-pointer overflow-hidden border-border bg-card backdrop-blur-sm hover:border-primary/50 transition-all duration-300 soft-shadow hover:soft-shadow-hover"
      onClick={handleClick}
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Category Badge */}
        <div className="absolute top-2 left-2">
          <Badge variant="secondary" className="bg-primary/90 hover:bg-primary text-primary-foreground">
            {category}
          </Badge>
        </div>

        {/* Price Badge */}
        {price && (
          <div className="absolute top-2 right-2 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-md text-accent text-sm font-semibold shadow-md">
            {price}
          </div>
        )}

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <div className="flex items-center gap-4 text-foreground text-sm w-full">
            <button
              onClick={handleLike}
              className={`flex items-center gap-1 hover:text-pink-400 transition-colors ${isLiked ? "text-pink-400" : ""}`}
            >
              <Heart className={`h-4 w-4 ${isLiked ? "fill-current" : ""}`} />
              <span>{likeCount}</span>
            </button>
            <div className="flex items-center gap-1">
              <Eye className="h-4 w-4" />
              <span>{views >= 1000 ? `${(views / 1000).toFixed(1)}K` : views}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="h-4 w-4" />
              <span>{comments}</span>
            </div>
          </div>
        </div>
      </div>

      <CardContent className="p-3">
        <div className="flex items-start gap-2">
          {/* Avatar */}
          <img
            src={avatar}
            alt={artist}
            onClick={handleArtistClick}
            className="w-10 h-10 rounded-full border-2 border-primary cursor-pointer hover:border-primary/70 transition-colors"
          />

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-card-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-muted-foreground text-xs mt-1">{artist}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
