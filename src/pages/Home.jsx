import HeroSlider from "../components/HeroSlider";
import FloatingCall from "../components/FloatingCall";
import HelpSection from "../components/HelpSection";
import LifestylePackages from "../components/LifestylePackages";
import HealthBanner from "../components/HealthBanner";
import HealthCategories from "../components/HealthCategories";
import HealthInsights from "../components/HealthInsights";
import SampleCollectionBanner from "../components/SampleCollectionBanner";
import BodyOrgans from "../components/BodyOrgans";
import WomenPackages from "../components/WomenPackages";
import WhyChoose from "../components/WhyChoose";
import Process from "../components/Process";
import Experience from "../components/Experience";
import Blogs from "../components/Blogs";
import Testimonials from "../components/Testimonials";
import PreventiveCare from "../components/PreventiveCare";
const Home = () => {
  return (
    <>
      <HeroSlider />
      <FloatingCall />
      <HelpSection />
      <HealthBanner />
      <LifestylePackages />
      <HealthCategories />
      <PreventiveCare />
    <HealthInsights />
      <SampleCollectionBanner />
      <BodyOrgans />
      <WomenPackages />
      <WhyChoose />
      <Process />
      <Experience />
      <Blogs />
      <Testimonials />
    </>
  );
};

export default Home;