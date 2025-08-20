
import { Button } from "@/components/ui/button";
import { Play, Calendar, Music2 } from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

const HeroSection = () => {
  return (
    <section className="pt-20 pb-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight">
                My Journey Through 
                <span className="bg-gradient-to-r from-orange-600 via-red-600 to-amber-600 bg-clip-text text-transparent block">
                  Hindustani Classical Violin
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Exploring the depths of Indian classical music through the melodious strings of the violin. 
                Join me on a musical journey that spans centuries of tradition, expressed through raags and emotions.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                size="lg" 
                className="bg-gradient-to-r from-orange-600 to-red-600 hover:from-orange-700 hover:to-red-700 text-white px-8 py-3"
                onClick={() => document.getElementById('performances')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Play className="mr-2 h-5 w-5" />
                Watch Performances
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-orange-300 text-orange-600 hover:bg-orange-50 px-8 py-3"
                onClick={() => document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' })}
              >
                <Calendar className="mr-2 h-5 w-5" />
                Book Performance
              </Button>
            </div>
            
            <div className="flex items-center space-x-8 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <Music2 className="h-4 w-4" />
                <span>Classical Violinist</span>
              </div>
              <div className="flex items-center space-x-2">
                <Play className="h-4 w-4" />
                <span>Research Scholar</span>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-orange-400 to-red-400 rounded-3xl blur-3xl opacity-20"></div>
            <AspectRatio ratio={4/3} className="relative">
              <div className="w-full h-full bg-gradient-to-br from-orange-100 to-red-100 rounded-3xl flex items-center justify-center">
                <div className="text-6xl">🎻</div>
              </div>
            </AspectRatio>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
