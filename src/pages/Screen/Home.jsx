import React from "react";
import HomeContact from "../Home/HomeContact";
import HomeHero from "../Home/HomeHero";
import HomeService from "../Home/HomeService";
import HomeAbout from "../Home/HomeAbout";
import HomeDetails from "../Home/HomeDetails";
import HomeHelpOthers from "../Home/HomeHelpOthers";
import HomeCourses from "../Home/HomeCourses";

export default function Home() {
  return (
    <>
      <HomeHero />
      <HomeCourses />
      <HomeAbout />
      <HomeService />
      <HomeDetails />
      <HomeHelpOthers />
    </>
  );
}
