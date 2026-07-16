import Navbar from "../components/navbar";
import Hero from "../components/hero";
import StatsStrip from "../components/stats-strip";
import Features from "../components/features";
import HowItWorks from "../components/how-it-works";
import About from "../components/about";
import Testimonials from "../components/testimonials";
import Pricing from "../components/pricing";
import Footer from "../components/footer";
import DoorReveal from "../components/door-reveal";

function Landing() {
  return (
    <DoorReveal storageKey="edubot_door_landing">
      <div id="top" className="min-h-screen bg-white dark:bg-slate-900">
        <Navbar />
        <Hero />
        <StatsStrip />
        <Features />
        <HowItWorks />
        <About />
        <Testimonials />
        <Pricing />
        <Footer />
      </div>
    </DoorReveal>
  );
}

export default Landing;
