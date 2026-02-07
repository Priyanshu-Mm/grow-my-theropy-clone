import ContactHero from "../components/contact/ContactHero";
import ContactAccountSection from "../components/contact/ContactAccountSection";
import ContactMapSection from "../components/contact/ContactMapSection";
import ContactAfterMapSection from "../components/contact/ContactAfterMapSection";
import FindSection from "../components/FindSection";
// import Footer from "../components/Footer";

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactAccountSection />
      <ContactMapSection />
      <ContactAfterMapSection />
      <FindSection/>    
      {/* <Footer /> */}
    </>
  );
}
