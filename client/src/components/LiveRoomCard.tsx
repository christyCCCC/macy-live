import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Eye, Users } from "lucide-react";
import { useLocation } from "wouter";

interface LiveRoomCardProps {
  id: string;
  title: string;
  streamer: string;
  avatar: string;
  thumbnail: string;
  viewers: number;
  category: string;
  isLive?: boolean;
  tags?: string[];
}

export function LiveRoomCard({
  id,
  title,
  streamer,
  avatar,
  thumbnail,
  viewers,
  category,
  isLive = true,
  tags = [],
}: LiveRoomCardProps) {
  const [, setLocation] = useLocation();

  const handleClick = () => {
    setLocation(`/live/${id}`);
  };

  return (
    <Card
      className="group cursor-pointer overflow-hidden border-border bg-card backdrop-blur-sm hover:border-primary/50 transition-all duration-300 hover:scale-105 soft-shadow hover:soft-shadow-hover"
      onClick={handleClick}
    >
      <div className="relative aspect-video overflow-hidden">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        
        {/* Live Badge */}
        {isLive && (
          <div className="absolute top-2 left-2">
            <Badge className="bg-red-600 hover:bg-red-600 text-foreground font-semibold">
              <span className="animate-pulse mr-1">●</span>
              LIVE
            </Badge>
          </div>
        )}

        {/* Viewers Count */}
          <div className="absolute top-2 right-2 bg-card/90 backdrop-blur-sm px-2 py-1 rounded-md flex items-center gap-1 text-card-foreground text-sm shadow-md">
          <Eye className="h-3 w-3" />
          <span>{viewers >= 1000 ? `${(viewers / 1000).toFixed(1)}K` : viewers}</span>
        </div>

        {/* Category Badge */}
        <div className="absolute bottom-2 left-2">
          <Badge variant="secondary" className="bg-primary/90 hover:bg-primary text-primary-foreground">
            {category}
          </Badge>
        </div>
      </div>

      <CardContent className="p-3">
        <div className="flex items-start gap-2">
          {/* Avatar */}
          <img
            src={avatar}
            alt={streamer}
            className="w-10 h-10 rounded-full border-2 border-primary"
          />

          {/* Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-card-foreground text-sm line-clamp-2 group-hover:text-primary transition-colors">
              {title}
            </h3>
            <p className="text-muted-foreground text-xs mt-1">{streamer}</p>
            
            {/* Tags */}
            {tags.length > 0 && (
              <div className="flex flex-wrap gap-1 mt-2">
                {tags.slice(0, 2).map((tag) => (
                  <Badge
                    key={tag}
                    variant="outline"
                    className="text-xs"
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
