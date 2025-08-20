
import Navigation from "@/components/MusicNavigation";
import HeroSection from "@/components/MusicHeroSection";
import MusicalJourney from "@/components/MusicalJourney";
import HindustaniEducation from "@/components/MusicHindustaniEducation";
import YoutubeIntegration from "@/components/MusicYoutubeIntegration";
import BookingSection from "@/components/MusicBookingSection";
import ContactSection from "@/components/MusicContactSection";

const MusicIndex = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-pink-50">
      <Navigation />
      
      {/* Hero Section */}
      <HeroSection />
      
      {/* Musical Journey Section */}
      <section id="journey" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            My Musical Journey
          </h2>
          <MusicalJourney />
        </div>
      </section>
      
      {/* Hindustani Music Education */}
      <section id="education" className="py-20 px-4 bg-gradient-to-r from-red-100/50 to-orange-100/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Understanding Hindustani Classical Music
          </h2>
          <HindustaniEducation />
        </div>
      </section>
      
      {/* YouTube Integration */}
      <section id="performances" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-orange-600 to-red-600 bg-clip-text text-transparent">
            My Violin Performances
          </h2>
          <YoutubeIntegration />
        </div>
      </section>
      
      {/* Booking Section */}
      <section id="booking" className="py-20 px-4 bg-gradient-to-r from-red-100 to-orange-100">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-red-600 to-orange-600 bg-clip-text text-transparent">
            Book a Performance
          </h2>
          <BookingSection />
        </div>
      </section>
      
      {/* Contact Section */}
      <ContactSection />
    </div>
  );
};

export default MusicIndex;
