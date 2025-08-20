
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Play, ExternalLink, Youtube } from "lucide-react";

const YoutubeIntegration = () => {
  const videos = [
    {
      id: "hZ5yiXDmEnI",
      title: "Latest Violin Performance - Classical Raag",
      description: "My most recent performance showcasing the beauty of Hindustani classical music on violin.",
      thumbnail: "https://img.youtube.com/vi/hZ5yiXDmEnI/maxresdefault.jpg",
      duration: "15:32",
      url: "https://www.youtube.com/watch?v=hZ5yiXDmEnI"
    },
    {
      id: "2", 
      title: "Raag Yaman - Evening Violin Performance",
      description: "A soulful rendition of Raag Yaman on violin, perfect for evening meditation and contemplation.",
      thumbnail: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=300&fit=crop",
      duration: "12:45"
    },
    {
      id: "3",
      title: "Raag Bhairav - Morning Meditation",
      description: "The devotional beauty of Raag Bhairav expressed through violin, traditionally performed in the early morning.",
      thumbnail: "https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=400&h=300&fit=crop",
      duration: "18:20"
    }
  ];

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-3">
          <Youtube className="h-8 w-8 text-red-500" />
          <div className="text-6xl">🎻</div>
          <h3 className="text-2xl font-semibold">Featured Violin Performances</h3>
        </div>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Experience the beauty of Hindustani classical music through my violin performances. 
          Each piece is a journey into the depths of traditional raags and their emotional expressions, 
          adapted uniquely for the violin.
        </p>
        <Button 
          variant="outline" 
          className="border-red-300 text-red-600 hover:bg-red-50"
          onClick={() => window.open('https://www.youtube.com/@sadhana9942', '_blank')}
        >
          <ExternalLink className="mr-2 h-4 w-4" />
          Visit My Channel
        </Button>
      </div>
      
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {videos.map((video) => (
          <Card key={video.id} className="bg-white/80 backdrop-blur-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 group border-amber-200">
            <CardHeader className="p-0">
              <div className="relative overflow-hidden rounded-t-lg">
                <AspectRatio ratio={16/9}>
                  <img 
                    src={video.thumbnail} 
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-4 group-hover:scale-110 transition-transform">
                      <Play className="h-6 w-6 text-red-500" />
                    </div>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/80 text-white px-2 py-1 rounded text-xs">
                    {video.duration}
                  </div>
                </AspectRatio>
              </div>
            </CardHeader>
            <CardContent className="p-4">
              <CardTitle className="text-lg mb-2 group-hover:text-amber-600 transition-colors">
                {video.title}
              </CardTitle>
              <p className="text-sm text-gray-600 leading-relaxed">
                {video.description}
              </p>
              {video.url && (
                <Button 
                  variant="ghost" 
                  size="sm" 
                  className="mt-3 p-0 h-auto text-red-600 hover:text-red-700"
                  onClick={() => window.open(video.url, '_blank')}
                >
                  Watch Now →
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
      
      <div className="text-center">
        <Button 
          size="lg"
          className="bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white px-8"
          onClick={() => window.open('https://www.youtube.com/@sadhana9942', '_blank')}
        >
          <Youtube className="mr-2 h-5 w-5" />
          See All Performances
        </Button>
      </div>
    </div>
  );
};

export default YoutubeIntegration;
