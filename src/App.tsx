import { Routes, Route } from "react-router-dom";

// HOME PAGE SECTIONS
import HeroSection from "./Components/HeroSection";
import TrustedCompanies from "./Components/TrustedCompanies";
import ServicesSection from "./Components/ServicesSection";
import WhyChooseUs from "./Components/WhyChooseUs";
import TestimonialsSection from "./Components/TestimonialsSection";
import FAQSection from "./Components/FAQSection";
import ContactSection from "./Components/ContactSection";

// SERVICES PAGE
import Services from "./Main/Services/Services";
import Works from "./Main/Works/work";
import Process from "./Main/Process/Process";
import AboutUs from "./Main/AboutUs/AboutUs";
import Careers from "./Main/Careers/Careers";
import ContactUs from "./Main/ContactUs/ContactUs";


function App() {
  return (
    <div className="bg-black min-h-screen text-white">
      

      <Routes>

        {/* HOME PAGE */}
        <Route
          path="/HeroSection"
          element={
            <>
              <HeroSection />
              <TrustedCompanies />
              <ServicesSection />
              <WhyChooseUs />
              <TestimonialsSection />
              <FAQSection />
              <ContactSection />
            </>
          }
        />

        {/* SERVICES PAGE */}
        <Route path="/ServicesHeader" element={<Services />} />
         <Route path="/OurWorksHeader" element={<Works />} />
         <Route path="/ProcessHeader" element={<Process/>} />
         <Route path="/AboutHeader" element={<AboutUs/>} />
         <Route path="/CareerHeader" element={<Careers/>} />
         <Route path="/ContactHeader" element={<ContactUs/>} />

      </Routes>
    </div>
  );
}

export default App;
