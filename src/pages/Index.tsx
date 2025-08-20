
import { useState, useEffect } from "react";
import { ArrowDown, Github, Linkedin, Mail, ExternalLink, Music, Code, Briefcase, User, Star, Award, Dna, TrendingUp, Brain, Database, Calculator, Microscope, Heart, Users, Play, Youtube, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Link } from 'react-router-dom';

const Index = () => {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "experience", "volunteer", "music", "contact"];
      const scrollPosition = window.scrollY;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop - 100 && scrollPosition < offsetTop + offsetHeight - 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: "smooth" });
  };

  const skills = [
    { name: "HTML5", level: 100, category: "programming" },
    { name: "CSS3", level: 98, category: "programming" },
    { name: "Python", level: 95, category: "programming" },
    { name: "JavaScript & Node.js", level: 95, category: "programming" },
    { name: "TypeScript & React", level: 90, category: "programming" },
    { name: "R & Statistical Analysis", level: 90, category: "programming" },
    { name: "Swift & Bash", level: 70, category: "programming" },
    { name: "Machine Learning & AI", level: 70, category: "programming" }
  ];

  const projects = [
    {
      title: "Glioblastoma Microenvironment Analysis",
      description: "Independent research on age-related changes in myeloid cells using snRNA-seq and differential gene expression analysis at JAX",
      technologies: ["Python", "R", "snRNA-seq", "Machine Learning"],
      link: "#",
      image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop",
      category: "research"
    },
    {
      title: "AI Diabetes & Alzheimer's Risk Predictor",
      description: "Machine Learning model using Random Forest Evaluation algorithm achieving 96.85% accuracy in genomic data analysis",
      technologies: ["Python", "Machine Learning", "Genomics", "Random Forest"],
      link: "#",
      image: "https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=400&h=250&fit=crop",
      category: "research"
    },
    {
      title: "FinTech Youth Outreach Platform",
      description: "Co-developed financial literacy platform for middle and high school students with interactive learning modules",
      technologies: ["JavaScript", "Node.js", "Financial APIs", "Educational Tech"],
      link: "#",
      image: "https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?w=400&h=250&fit=crop",
      category: "finance"
    }
  ];

  const experiences = [
    {
      title: "Academic Year Fellow",
      company: "The Jackson Laboratory for Genomic Medicine (JAX)",
      period: "Sep 2024 - Present",
      description: "Leading independent research on age-related changes in myeloid cells in glioblastoma microenvironment. Conducting snRNA-seq and differential gene expression analysis.",
      icon: <Microscope className="w-6 h-6 text-blue-400" />
    },
    {
      title: "Co-Founder & Developer",
      company: "Finance In Advance",
      period: "Sep 2024 - Present", 
      description: "Co-developed nationwide financial literacy non-profit. Teaching 80+ students credit control, risk-based investing strategies, and loan management.",
      icon: <TrendingUp className="w-6 h-6 text-green-400" />
    },
    {
      title: "Research Intern",
      company: "Yale Center for Clinical Investigation",
      period: "Jul 2024 - Aug 2024",
      description: "Researched AI potential in early-stage Diabetes and Alzheimer's risk identification using genomic data. Built ML model with 96.85% accuracy.",
      icon: <Brain className="w-6 h-6 text-purple-400" />
    }
  ];

  const volunteerExperience = [
    {
      title: "Kempo Karate Instructor",
      organization: "Boys & Girls Club of Hartford, CT",
      period: "Summer 2024",
      description: "Teaching martial arts fundamentals and mentoring youth in summer programs. Focusing on discipline, respect, and physical fitness.",
      icon: <Users className="w-6 h-6 text-blue-400" />
    },
    {
      title: "Community Music Performer",
      organization: "Senior Centers & Community Events",
      period: "2018 - Present",
      description: "Regular performances of Indian classical violin at senior centers and community gatherings, bringing cultural music to diverse audiences.",
      icon: <Heart className="w-6 h-6 text-cyan-400" />
    },
    {
      title: "Science Bowl Team Captain",
      organization: "Farmington High School",
      period: "2023 - Present",
      description: "Leading the school's Science Bowl team to regional and state competitions. Mentoring underclassmen in biology and chemistry events.",
      icon: <Award className="w-6 h-6 text-blue-400" />
    }
  ];

  const achievements = [
    "2x Harvard Pre-Collegiate Economics Challenge Highest Scorer (2024, 2025)",
    "2024 Harvard Pre-Collegiate Economics Challenge Winner",
    "2x National Economics Challenge National Finalist (2024, 2025)",
    "2025 Northwestern Economics Tournament Runner-Up",
    "2025 CT Regional Science Bowl Tournament Champion",
    "2025 Harvard Book Prize Recipient"
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-black text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/30 backdrop-blur-md border-b border-blue-500/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-2xl font-bold bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">
              Vedant Kansara
            </div>
            <div className="hidden md:flex space-x-8">
              {["About", "Skills", "Projects", "Experience", "Volunteer", "Music", "Contact"].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase())}
                  className={`transition-colors duration-300 hover:text-blue-400 ${
                    activeSection === item.toLowerCase() ? "text-blue-400" : "text-white/80"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-cyan-600/5 to-blue-800/10"></div>
        <div className="container mx-auto px-6 text-center relative z-10">
          <div className="animate-fade-in">
            <h1 className="text-6xl md:text-8xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-blue-600 bg-clip-text text-transparent">
              Vedant Kansara
            </h1>
            <p className="text-xl md:text-2xl text-white/80 mb-4 max-w-4xl mx-auto">
              Life-Sciences Researcher & Technology Developer
            </p>
            <p className="text-lg text-blue-300/80 mb-8 max-w-3xl mx-auto">
              Passionate about leveraging AI and machine learning to advance biomedical research and financial literacy
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={() => scrollToSection("projects")}
                className="bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white px-8 py-3 rounded-full text-lg transition-all duration-300 hover:scale-105"
              >
                View My Research
              </Button>
              <Button 
                onClick={() => scrollToSection("contact")}
                variant="outline"
                className="border-blue-400/50 text-blue-300 hover:bg-blue-500/10 hover:border-blue-400 px-8 py-3 rounded-full text-lg transition-all duration-300 hover:scale-105"
              >
                Get In Touch
              </Button>
            </div>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ArrowDown className="w-6 h-6 text-blue-400/60" />
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 relative">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              About Me
            </h2>
            <p className="text-xl text-white/70 max-w-3xl mx-auto">
              High school senior at Farmington High School with a passion for computational biology, genomics, and financial technology
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-white mb-4">Core Interests</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Dna className="w-6 h-6 text-blue-400" />
                  <span className="text-white/80">Computational Biology & Genomics Research</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Brain className="w-6 h-6 text-cyan-400" />
                  <span className="text-white/80">Machine Learning in Biomedical Applications</span>
                </div>
                <div className="flex items-center space-x-3">
                  <TrendingUp className="w-6 h-6 text-blue-400" />
                  <span className="text-white/80">Financial Technology & Economic Analysis</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Music className="w-6 h-6 text-cyan-400" />
                  <span className="text-white/80">Indian Classical Violin Performance</span>
                </div>
              </div>
            </div>
            
            <div className="text-white/70 space-y-4 text-lg leading-relaxed">
              <p>
                I'm a highly motivated senior at Farmington High School passionate about the intersection 
                of computational biology and artificial intelligence. Currently conducting independent research at The Jackson Laboratory 
                on age-related changes in the glioblastoma microenvironment.
              </p>
              <p>
                My interests span from genetics research to building modern machine learning projects and AI interfaces to solve real-world problems in healthcare and financial education.
              </p>
            </div>
          </div>

          {/* Achievements Section */}
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-center text-white mb-8">Recent Achievements</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <div key={index} className="bg-gradient-to-r from-blue-500/10 via-cyan-500/5 to-blue-800/10 backdrop-blur-sm border border-blue-500/20 rounded-lg p-4 hover:bg-blue-500/20 transition-all duration-300">
                  <div className="flex items-center space-x-2">
                    <Award className="w-5 h-5 text-yellow-400" />
                    <span className="text-white/80 text-sm">{achievement}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-20 bg-black/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Skills & Expertise
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div key={skill.name} className="bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-blue-800/5 rounded-lg p-6 backdrop-blur-sm border border-blue-500/20 hover:border-blue-500/30 hover:bg-blue-500/10 transition-all duration-300">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-white font-semibold text-lg">{skill.name}</span>
                  <span className="text-blue-400 font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-blue-500/20 rounded-full h-3">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
                <Badge 
                  variant="secondary" 
                  className={`mt-3 ${
                    skill.category === 'research' ? 'bg-blue-500/20 text-blue-300' :
                    skill.category === 'finance' ? 'bg-cyan-500/20 text-cyan-300' :
                    'bg-purple-500/20 text-purple-300'
                  }`}
                >
                  {skill.category}
                </Badge>
              </div>
            ))}
          </div>
        </div>
      </section>

{/*

      {/Projects Section/}
      <section id="projects" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <p className="text-xl text-white/70">Research projects and developments I'm proud of</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card key={index} className="bg-gradient-to-br from-blue-600/20 to-blue-800/20 border-blue-500/30 backdrop-blur-sm hover:from-red-500/20 hover:to-red-700/20 hover:border-red-500/40 transition-all duration-300 hover:scale-105 group">
                <div className="relative overflow-hidden rounded-t-lg">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <CardHeader>
                  <CardTitle className="text-white flex items-center justify-between">
                    {project.title}
                    <ExternalLink className="w-5 h-5 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </CardTitle>
                  <CardDescription className="text-white/70">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-3">
                    {project.technologies.map((tech) => (
                      <Badge key={tech} variant="secondary" className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Badge 
                    className={`${
                      project.category === 'research' ? 'bg-blue-600 text-white' : 'bg-cyan-600 text-white'
                    }`}
                  >
                    {project.category}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

*/}

      {/* Experience Section */}
      <section id="experience" className="py-20 bg-black/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Professional Experience
            </h2>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-16 pb-12 last:pb-0">
                <div className="absolute left-0 top-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  {exp.icon}
                </div>
                <div className="absolute left-6 top-12 w-0.5 h-full bg-gradient-to-b from-blue-500/50 to-transparent"></div>
                <div className="bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-blue-800/5 rounded-lg p-6 backdrop-blur-sm border border-blue-500/20 hover:border-blue-500/30 hover:bg-blue-500/10 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{exp.title}</h3>
                      <p className="text-blue-400">{exp.company}</p>
                    </div>
                    <span className="text-white/60 text-sm mt-2 md:mt-0">{exp.period}</span>
                  </div>
                  <p className="text-white/70">{exp.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Volunteer Section */}
      <section id="volunteer" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Volunteer & Leadership
            </h2>
            <p className="text-xl text-white/70">Community involvement and leadership experiences</p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {volunteerExperience.map((vol, index) => (
              <div key={index} className="relative pl-16 pb-12 last:pb-0">
                <div className="absolute left-0 top-0 w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  {vol.icon}
                </div>
                <div className="absolute left-6 top-12 w-0.5 h-full bg-gradient-to-b from-blue-500/50 to-transparent"></div>
                <div className="bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-blue-800/5 rounded-lg p-6 backdrop-blur-sm border border-blue-500/20 hover:border-blue-500/30 hover:bg-blue-500/10 transition-all duration-300">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-white">{vol.title}</h3>
                      <p className="text-blue-400">{vol.organization}</p>
                    </div>
                    <span className="text-white/60 text-sm mt-2 md:mt-0">{vol.period}</span>
                  </div>
                  <p className="text-white/70">{vol.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Music Section */}
      <section id="music" className="py-20 bg-black/30">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Music Performances
            </h2>
            <p className="text-xl text-white/70">Indian Classical Violin • 7+ Years of Training</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <Card className="bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-blue-800/5 border-cyan-500/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-blue-800 flex items-center space-x-2">
                    <Youtube className="w-6 h-6 text-cyan-400" />
                    <span>Music Website & Booking</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Link to="/music">
                    <Button 
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
                    >
                      <Youtube className="w-5 h-5 mr-2" />
                      Visit My Music Website
                    </Button>
                  </Link>
                </CardContent>
              </Card>
              
              <Card className="bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-blue-800/5 border-cyan-500/20 backdrop-blur-sm">
                <CardHeader>
                  <CardTitle className="text-blue-800 flex items-center space-x-2">
                    <Youtube className="w-6 h-6 text-cyan-400" />
                    <span>YouTube Channel</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Button 
                    className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white"
                    onClick={() => window.open("http://www.youtube.com/@sadhana9942", "_blank")}
                  >
                    <Youtube className="w-5 h-5 mr-2" />
                    Visit My Youtube Channel
                  </Button>
                  <p className="text-blue-900 text-sm mt-3 text-center">
                    Subscribe for regular classical violin performances
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Music Info Section */}
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-blue-800/5 rounded-lg p-6 backdrop-blur-sm border border-blue-500/20">
                <h3 className="text-2xl font-semibold text-white mb-4 flex items-center">
                  <Music className="w-7 h-7 text-cyan-400 mr-3" />
                  Musical Journey
                </h3>
                <div className="space-y-4 text-white/70">
                  <p>
                    I have been training in Indian classical violin for over 7 years, developing proficiency in 
                    traditional ragas and compositions. My musical journey combines technical excellence with 
                    emotional expression, rooted in the rich traditions of Hindustani music.
                  </p>
                  <p>
                    Regular performances at senior centers and community events have allowed me to share this 
                    beautiful art form with diverse audiences, bridging cultural gaps through music.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-lg p-4 border border-blue-500/20">
                  <div className="text-center">
                    <span className="text-2xl font-bold text-blue-400">7+</span>
                    <p className="text-white/70 text-sm">Years Training</p>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 rounded-lg p-4 border border-cyan-500/20">
                  <div className="text-center">
                    <span className="text-2xl font-bold text-cyan-400">20+</span>
                    <p className="text-white/70 text-sm">Performances</p>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-br from-blue-500/5 to-cyan-500/5 rounded-lg p-4 border border-blue-500/20">
                <h4 className="text-white font-semibold mb-2">Repertoire Highlights</h4>
                <ul className="text-white/70 text-sm space-y-1">
                  <li>• Classical Hindustani compositions</li>
                  <li>• Traditional ragas and scales</li>
                  <li>• Serving the community through music </li>
                  <li>• Live, paid performances</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
              Let's Connect
            </h2>
            <p className="text-xl text-white/70">Interested in research collaborations, music performances or discussing computational biology and finance</p>
          </div>
          
          <div className="max-w-2xl mx-auto">
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <a href="mailto:vedant.r.kansara@gmail.com" className="group">
                <div className="bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-blue-800/5 rounded-lg p-8 backdrop-blur-sm border border-blue-500/20 hover:border-blue-500/30 hover:bg-blue-500/10 transition-all duration-300 hover:scale-105">
                  <Mail className="w-12 h-12 text-blue-400 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-white font-semibold mb-2">Email</h3>
                  <p className="text-white/70 break-words">vedant.r.kansara@gmail.com</p>
                </div>
              </a>
              
              <a href="tel:+18609514444" className="group">
                <div className="bg-gradient-to-br from-cyan-500/5 via-blue-500/5 to-blue-800/5 rounded-lg p-8 backdrop-blur-sm border border-cyan-500/20 hover:border-cyan-500/40 hover:bg-cyan-500/10 transition-all duration-300 hover:scale-105">
                  <Phone className="w-12 h-12 text-blue-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-white font-semibold mb-2">Phone</h3>
                  <p className="text-white/70">(860) 951-4444</p>
                </div>
              </a>
              
              <a href="https://www.linkedin.com/in/vedant-r-kansara" target="_blank" rel="noopener noreferrer" className="group">
                <div className="bg-gradient-to-br from-blue-500/5 via-cyan-500/5 to-blue-800/5 rounded-lg p-8 backdrop-blur-sm border border-blue-500/20 hover:border-blue-500/40 hover:bg-blue-500/10 transition-all duration-300 hover:scale-105">
                  <Linkedin className="w-12 h-12 text-blue-500 mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <h3 className="text-white font-semibold mb-2">LinkedIn</h3>
                  <p className="text-white/70">Connect with me</p>
                </div>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-blue-500/20">
        <div className="container mx-auto px-6 text-center">
          <p className="text-white/60">
            © 2025 Vedant Kansara • Computational Biology • Finance • Classical Music
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
