
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Youtube, Instagram, Linkedin, Send } from "lucide-react";
import { useState } from "react";
import { toast } from "@/components/ui/sonner";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast("Message sent successfully! I'll get back to you soon.", {
      description: "Thank you for reaching out."
    });
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const contactInfo = [
    {
      icon: <Mail className="h-5 w-5" />,
      label: "Email",
      value: "vedant.r.kansara@gmail.com",
      href: "mailto:vedant.r.kansara@gmail.com"
    },
    {
      icon: <Phone className="h-5 w-5" />,
      label: "Phone",
      value: "+1 (860) 951-4444",
      href: "tel:+18609514444"
    },
    {
      icon: <MapPin className="h-5 w-5" />,
      label: "Location",
      value: "Available for performances nationwide",
      href: null
    }
  ];

  const socialLinks = [
    {
      icon: <Youtube className="h-5 w-5" />,
      label: "YouTube",
      href: "https://www.youtube.com/@sadhana9942",
      color: "text-red-500 hover:text-red-600"
    },
    {
      icon: <Linkedin className="h-5 w-5" />,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/vedant-r-kansara",
      color: "text-blue-500 hover:text-blue-600"
    },
    {
      icon: <Instagram className="h-5 w-5" />,
      label: "Instagram",
      href: "#",
      color: "text-pink-500 hover:text-pink-600"
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-gradient-to-r from-purple-900 via-blue-900 to-indigo-900 text-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-300 to-blue-300 bg-clip-text text-transparent">
            Let's Connect
          </h2>
          <p className="text-xl text-purple-100 max-w-2xl mx-auto">
            Whether you're interested in booking a performance, learning about classical music, 
            or collaborating on a project, I'd love to hear from you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-white/10 backdrop-blur-md border-white/20">
            <CardHeader>
              <CardTitle className="text-white flex items-center space-x-2">
                <Send className="h-5 w-5" />
                <span>Send a Message</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="contact-name" className="text-purple-100">Name</Label>
                    <Input
                      id="contact-name"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                      placeholder="Your name"
                      className="bg-white/10 border-white/20 text-white placeholder:text-purple-200"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="contact-email" className="text-purple-100">Email</Label>
                    <Input
                      id="contact-email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                      placeholder="your@email.com"
                      className="bg-white/10 border-white/20 text-white placeholder:text-purple-200"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contact-subject" className="text-purple-100">Subject</Label>
                  <Input
                    id="contact-subject"
                    value={formData.subject}
                    onChange={(e) => handleInputChange("subject", e.target.value)}
                    placeholder="What's this about?"
                    className="bg-white/10 border-white/20 text-white placeholder:text-purple-200"
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="contact-message" className="text-purple-100">Message</Label>
                  <Textarea
                    id="contact-message"
                    value={formData.message}
                    onChange={(e) => handleInputChange("message", e.target.value)}
                    placeholder="Your message..."
                    rows={5}
                    className="bg-white/10 border-white/20 text-white placeholder:text-purple-200"
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  size="lg" 
                  className="w-full bg-gradient-to-r from-purple-500 to-blue-500 hover:from-purple-600 hover:to-blue-600 border-0"
                >
                  <Send className="mr-2 h-4 w-4" />
                  Send Message
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Details */}
            <div className="space-y-6">
              <h3 className="text-2xl font-semibold text-purple-200">Get in Touch</h3>
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-center space-x-4">
                  <div className="bg-white/10 p-3 rounded-full text-purple-300">
                    {info.icon}
                  </div>
                  <div>
                    <p className="text-purple-200 text-sm">{info.label}</p>
                    {info.href ? (
                      <a 
                        href={info.href} 
                        className="text-white hover:text-purple-300 transition-colors font-medium"
                      >
                        {info.value}
                      </a>
                    ) : (
                      <p className="text-white font-medium">{info.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="space-y-4">
              <h3 className="text-2xl font-semibold text-purple-200">Follow My Journey</h3>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`bg-white/10 p-3 rounded-full transition-all hover:bg-white/20 hover:scale-110 ${social.color}`}
                    title={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Info */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h4 className="text-lg font-semibold text-purple-200 mb-3">Quick Info</h4>
                <ul className="space-y-2 text-purple-100 text-sm">
                  <li>• Available for performances nationwide</li>
                  <li>• Response time: Within 24 hours</li>
                  <li>• Custom repertoire for special events</li>
                  <li>• Educational workshops available</li>
                  <li>• Collaborative projects welcome</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
