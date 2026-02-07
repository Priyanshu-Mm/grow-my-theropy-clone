import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
// import Intro from "./components/Intro";
// import ImageGrid from "./components/ImageGrid";
import LiveFulfilling from "./components/LiveFulfilling";
import Specialties from "./components/Specialties";
import YouDontHaveToDoThisAlone from "./components/YouDontHaveToDoThisAlone";
import LetsChatSection from "./components/LetsChatSection";
import FaqSection from "./components/FaqSection";
import ProfessionalBackgroundSection from "./components/ProfessionalBackgroundSection";
import GetInTouchSection from "./components/GetInTouchSection";
import FindSection from "./components/FindSection";
// import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      {/* <Intro /> */}
      <LiveFulfilling/>
      <Specialties/>
      <YouDontHaveToDoThisAlone/>
      <LetsChatSection/>
      <FaqSection/>
      <ProfessionalBackgroundSection/>
      <GetInTouchSection/>
      <FindSection/>
      {/* <Footer /> */}
    </>
  );
}
