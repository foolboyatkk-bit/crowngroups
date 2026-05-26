import React from "react";
import FireSafetyHero from "../FireSafety/FireSafetyHero";
import FireSafetyCards from "../FireSafety/FireSafetyCards";
import HomeService from "../Home/HomeService";
import FireSafetyDetails from "../FireSafety/FireSafetyDetails";

export default function FireSafety() {
  return (
    <main className="fire-safety">
      <FireSafetyHero />
      <FireSafetyCards />
      <FireSafetyDetails />
      <HomeService />
    </main>
  );
}
