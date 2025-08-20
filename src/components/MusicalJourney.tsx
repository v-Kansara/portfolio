
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Music, Award, Star, Users } from "lucide-react";

const MusicalJourney = () => {
  const milestones = [
    {
      year: "Early Years",
      title: "Foundation in Classical Music",
      description: "Began my journey with rigorous training in Hindustani classical music, learning the fundamentals of ragas, talas, and voice modulation.",
      achievements: ["Basic Raag Knowledge", "Voice Training", "Classical Foundation"],
      icon: <Music className="h-6 w-6" />
    },
    {
      year: "Development",
      title: "Advanced Training & Performance",
      description: "Deepened my understanding of complex ragas and began performing at local venues and cultural events.",
      achievements: ["Advanced Raag Mastery", "Stage Performances", "Cultural Events"],
      icon: <Star className="h-6 w-6" />
    },
    {
      year: "Recognition",
      title: "Awards & YouTube Journey",
      description: "Started sharing my music through YouTube and received recognition for preserving and promoting classical music.",
      achievements: ["YouTube Channel", "Performance Awards", "Music Education"],
      icon: <Award className="h-6 w-6" />
    },
    {
      year: "Present",
      title: "Teaching & Community Building",
      description: "Currently focused on teaching classical music and building a community of music enthusiasts through digital platforms.",
      achievements: ["Music Teaching", "Community Building", "Digital Outreach"],
      icon: <Users className="h-6 w-6" />
    }
  ];

  return (
    <div className="space-y-8">
      <div className="grid gap-6">
        {milestones.map((milestone, index) => (
          <Card key={index} className="bg-white/80 backdrop-blur-sm border-purple-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
            <CardHeader>
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-full text-white">
                  {milestone.icon}
                </div>
                <div>
                  <Badge variant="secondary" className="mb-2">{milestone.year}</Badge>
                  <CardTitle className="text-xl">{milestone.title}</CardTitle>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-gray-600 mb-4 text-base">
                {milestone.description}
              </CardDescription>
              <div className="flex flex-wrap gap-2">
                {milestone.achievements.map((achievement, idx) => (
                  <Badge key={idx} variant="outline" className="border-purple-200 text-purple-700">
                    {achievement}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default MusicalJourney;
