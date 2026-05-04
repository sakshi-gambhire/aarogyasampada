import HeroSlider from "../components/HeroSlider";
import FloatingCall from "../components/FloatingCall";
import HelpSection from "../components/HelpSection";
import Packages from "../components/Packages";
import LifestylePackages from "../components/LifestylePackages";
import HealthBanner from "../components/HealthBanner";
import HealthCategories from "../components/HealthCategories";
import MostBookedTests from "../components/MostBookedTests";
import SampleCollectionBanner from "../components/SampleCollectionBanner";
import BodyOrgans from "../components/BodyOrgans";
import WomenPackages from "../components/WomenPackages";
import WhyChoose from "../components/WhyChoose";
import Process from "../components/Process";
import Experience from "../components/Experience";
import Blogs from "../components/Blogs";
import Testimonials from "../components/Testimonials";

const Home = () => {
  return (
    <>
      <HeroSlider />
      <FloatingCall />
      <HelpSection />
      <Packages />
      <HealthBanner />
      <LifestylePackages />
      <HealthCategories />
      <MostBookedTests />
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