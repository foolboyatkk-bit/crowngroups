import React, { Suspense, lazy, useEffect } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import Layout from "./pages/Layout";

const Home = lazy(() => import("./pages/Screen/Home"));
const Services = lazy(() => import("./pages/Screen/Services"));
const About = lazy(() => import("./pages/Screen/About"));
const ContactUs = lazy(() => import("./pages/Screen/ContactUs"));
const Admin = lazy(() => import("./pages/Screen/Admin"));
import Loading from "./components/Loading";
import AdmissionGuidance from "./pages/Screen/AdmissionGuidance";
import FireSafety from "./pages/Screen/FireSafety";
import Lightning from "./pages/Screen/Lightning";
import DigitalMarketing from "./pages/Screen/DigitalMarketing";
import DistanceEducation from "./pages/Screen/DistanceEducation";
import UniversitySkillProgram from "./pages/Universityskill/UniversitySkillProgram"

export default function Routing() {
  const location = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location]);

  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<ContactUs />} />
          <Route path="admin" element={<Admin />} />
          <Route path="admission-guidance" element={<AdmissionGuidance />} />
          <Route path="fire-safety" element={<FireSafety />} />
          <Route path="lightning-protection" element={<Lightning />} />
          <Route path="digital" element={<DigitalMarketing />} />
          <Route path="distance-education" element={<DistanceEducation />} />
          <Route path="university-skill-program" element={<UniversitySkillProgram/>}/>
        </Route>
      </Routes>
    </Suspense>
  );
}
