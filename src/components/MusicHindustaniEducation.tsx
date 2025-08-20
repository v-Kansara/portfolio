
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Music, TrendingUp, TrendingDown, History } from "lucide-react";

const HindustaniEducation = () => {
  const raags = [
    {
      name: "Raag Yaman", 
      time: "Evening", 
      emotion: "Devotional, Peaceful",
      aroha: "Ni Re Ga Ma# Pa Dha Ni Sa'",
      avroha: "Sa' Ni Dha Pa Ma# Ga Re Sa"
    },
    {
      name: "Raag Bhairav", 
      time: "Morning", 
      emotion: "Serious, Devotional",
      aroha: "Sa Re♭ Ga Ma Pa Dha♭ Ni Sa'",
      avroha: "Sa' Ni Dha♭ Pa Ma Ga Re♭ Sa"
    },
    {
      name: "Raag Malkauns", 
      time: "Late Night", 
      emotion: "Deep, Meditative",
      aroha: "Sa Ga♭ Ma Dha♭ Ni Sa'",
      avroha: "Sa' Ni Dha♭ Ma Ga♭ Sa"
    },
    {
      name: "Raag Kafi", 
      time: "Evening", 
      emotion: "Romantic, Longing",
      aroha: "Sa Re Ga♭ Ma Pa Dha Ni♭ Sa'",
      avroha: "Sa' Ni♭ Dha Pa Ma Ga♭ Re Sa"
    },
    {
      name: "Raag Bageshri", 
      time: "Late Night", 
      emotion: "Romantic, Tender",
      aroha: "Sa Ma Dha Ni Sa'",
      avroha: "Sa' Ni Dha Ma Ga Re Sa"
    },
    {
      name: "Raag Darbari", 
      time: "Late Night", 
      emotion: "Majestic, Serious",
      aroha: "Re Ga Ma Pa Dha Ni Sa'",
      avroha: "Sa' Ni Dha Pa Ma Ga Re Sa"
    },
    {
      name: "Raag Kedar", 
      time: "Night", 
      emotion: "Devotional, Yearning",
      aroha: "Sa Ma Ga Ma Dha Ni Sa'",
      avroha: "Sa' Ni Dha Ma Ga Re Sa"
    },
    {
      name: "Raag Bihag", 
      time: "Early Evening", 
      emotion: "Romantic, Playful",
      aroha: "Sa Ga Ma Dha Ni Sa'",
      avroha: "Sa' Ni Dha Ma Ga Ma Re Sa"
    },
    {
      name: "Raag Bhimpalasi", 
      time: "Afternoon", 
      emotion: "Peaceful, Contemplative",
      aroha: "Sa Ga♭ Ma Pa Ni♭ Sa'",
      avroha: "Sa' Ni♭ Dha Pa Ma Ga♭ Re Sa"
    }
  ];

  return (
    <div className="space-y-8">
      <Tabs defaultValue="origins" className="w-full">
        <TabsList className="grid w-full grid-cols-4 bg-white/50">
          <TabsTrigger value="origins">Origins</TabsTrigger>
          <TabsTrigger value="raags">Raags</TabsTrigger>
          <TabsTrigger value="concepts">Concepts</TabsTrigger>
          <TabsTrigger value="structure">Structure</TabsTrigger>
        </TabsList>
        
        <TabsContent value="origins" className="mt-8">
          <Card className="bg-white/80 backdrop-blur-sm border-amber-200">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <History className="h-6 w-6 text-amber-600" />
                <CardTitle>Origins of Hindustani Music</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-gray-700 leading-relaxed">
                Hindustani classical music, the North Indian tradition, evolved over centuries from ancient Vedic chants. 
                It flourished during the Mughal period, incorporating Persian and Central Asian influences while maintaining 
                its Sanskrit roots. The violin was introduced to Indian classical music in the 18th century and has since 
                become an integral part of the tradition.
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <h4 className="font-semibold text-amber-700">Key Historical Periods</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Vedic Period (1500-500 BCE) - Sama Veda chants</li>
                    <li>• Medieval Period (1200-1700 CE) - Mughal influence</li>
                    <li>• Colonial Era (1700-1947) - Violin introduction</li>
                    <li>• Modern Era (1947-present) - Gharana system evolution</li>
                  </ul>
                </div>
                <div className="space-y-2">
                  <h4 className="font-semibold text-amber-700">Violin in Indian Music</h4>
                  <ul className="text-sm text-gray-600 space-y-1">
                    <li>• Adapted Western instrument to Indian scales</li>
                    <li>• Unique sitting position and fingering techniques</li>
                    <li>• Microtonal ornamentations (meend, gamak)</li>
                    <li>• Integration with traditional percussion</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="raags" className="mt-8">
          <div className="grid gap-4">
            {raags.map((raag, index) => (
              <Card key={index} className="bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all border-amber-100">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg text-amber-800">{raag.name}</CardTitle>
                    <div className="flex gap-2">
                      <Badge variant="outline" className="border-amber-300 text-amber-700">{raag.time}</Badge>
                      <Badge className="bg-gradient-to-r from-amber-500 to-red-500 text-white">
                        {raag.emotion}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <TrendingUp className="h-4 w-4 text-green-500" />
                        <span className="font-semibold text-sm">Aroha (Ascending)</span>
                      </div>
                      <p className="font-mono text-sm bg-green-50 p-2 rounded border border-green-200">{raag.aroha}</p>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <TrendingDown className="h-4 w-4 text-blue-500" />
                        <span className="font-semibold text-sm">Avroha (Descending)</span>
                      </div>
                      <p className="font-mono text-sm bg-blue-50 p-2 rounded border border-blue-200">{raag.avroha}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
        
        <TabsContent value="concepts" className="mt-8">
          <div className="grid md:grid-cols-2 gap-6">
            <Card className="bg-white/80 backdrop-blur-sm border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Music className="h-5 w-5 text-amber-600" />
                  <span>Key Concepts</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-amber-700 mb-1">Raag</h4>
                    <p className="text-sm text-gray-600">A melodic framework with specific rules for note combinations and emotional expression.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-700 mb-1">Taal</h4>
                    <p className="text-sm text-gray-600">Rhythmic cycle that provides the temporal framework for musical compositions.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-700 mb-1">Gharana</h4>
                    <p className="text-sm text-gray-600">Musical lineage or school with distinct stylistic approaches and teaching methods.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-amber-700 mb-1">Meend</h4>
                    <p className="text-sm text-gray-600">Sliding between notes, essential for violin expression in Indian classical music.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-white/80 backdrop-blur-sm border-amber-200">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-red-600" />
                  <span>Violin Techniques</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-red-700 mb-1">Gamak</h4>
                    <p className="text-sm text-gray-600">Ornamental vibrato and oscillations between notes, unique to Indian classical music.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-700 mb-1">Kan Swar</h4>
                    <p className="text-sm text-gray-600">Grace notes played quickly before the main note, adding melodic beauty.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-700 mb-1">Andolan</h4>
                    <p className="text-sm text-gray-600">Gentle oscillation around a note, creating emotional depth in the melody.</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-red-700 mb-1">Mudra</h4>
                    <p className="text-sm text-gray-600">Characteristic phrases that define the personality of each raag.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="structure" className="mt-8">
          <Card className="bg-white/80 backdrop-blur-sm border-amber-200">
            <CardHeader>
              <CardTitle>Performance Structure</CardTitle>
              <CardDescription>Understanding the traditional flow of a Hindustani classical violin performance</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-amber-500 to-red-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">1</div>
                  <div>
                    <h4 className="font-semibold">Alap</h4>
                    <p className="text-sm text-gray-600">Slow, contemplative exploration of the raag's character without rhythm</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">2</div>
                  <div>
                    <h4 className="font-semibold">Jor/Jhala</h4>
                    <p className="text-sm text-gray-600">Rhythmic development with increasing tempo, showcasing technical prowess</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-orange-500 to-amber-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">3</div>
                  <div>
                    <h4 className="font-semibold">Gat</h4>
                    <p className="text-sm text-gray-600">Fixed composition with tabla accompaniment, foundation for improvisation</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="bg-gradient-to-r from-amber-500 to-yellow-500 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm font-bold">4</div>
                  <div>
                    <h4 className="font-semibold">Improvisation (Taan)</h4>
                    <p className="text-sm text-gray-600">Fast passages showcasing creativity within the raag's framework</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default HindustaniEducation;
