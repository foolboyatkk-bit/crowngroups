import React from "react";
import AdmissionGuidanceHero from "../AdmissionGuidance/AdmissionGuidanceHero";
import AdmissionDetails from "../AdmissionGuidance/AdmissionDetails";
import AdmissionBgContainer from "../AdmissionGuidance/AdmissionBgContainer";
import AdmissionEvaluate from "../AdmissionGuidance/AdmissionEvaluate";

export default function AdmissionGuidance() {
  return (
    <main className="admission-container">
      <AdmissionGuidanceHero />
      <AdmissionDetails />
      <AdmissionBgContainer />
      <AdmissionEvaluate />
    </main>
  );
}
