import HowItWorks from "@/components/Home/HowItWorks";
import LandingHero from "@/components/Home/LandingHero";
import Footer from "@/components/layouts/Footer";

export default function Home() {
  return (
    <>
      <LandingHero />
      <HowItWorks />
      <Footer locale="en" />
    </>
  );
}
