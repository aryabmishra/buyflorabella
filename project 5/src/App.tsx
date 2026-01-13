import AnnouncementBar from './components/AnnouncementBar';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ReassuranceStrip from './components/ReassuranceStrip';
import FeatureProduct from './components/FeatureProduct';
import HowItWorks from './components/HowItWorks';
import BenefitsGrid from './components/BenefitsGrid';
import MineralComposition from './components/MineralComposition';
import SocialProof from './components/SocialProof';
import VideoReels from './components/VideoReels';
import EducationSection from './components/EducationSection';
import CommunityCallout from './components/CommunityCallout';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0015]">
      <AnnouncementBar />
      <Header />
      <main>
        <HeroSection />
        <ReassuranceStrip />
        <FeatureProduct />
        <HowItWorks />
        <BenefitsGrid />
        <MineralComposition />
        <SocialProof />
        <VideoReels />
        <EducationSection />
        <CommunityCallout />
      </main>
      <Footer />
    </div>
  );
}

export default App;
