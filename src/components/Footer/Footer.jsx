import React from "react";
import QuickLinks from "./QuickLinks";
import OurProgram from "./OurProgram";
import InstagramIcon from "@mui/icons-material/Instagram";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import FacebookIcon from "@mui/icons-material/Facebook";
import LinkedInIcon from "@mui/icons-material/LinkedIn";

const insta = "https://www.instagram.com/crown_community_college?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==";
const Facebook = "https://www.facebook.com/share/1EUJyeNzAW/?mibextid=LQQJ4d";
const linkdin =
  "https://www.linkedin.com/company/social-wing.in/posts/?feedView=all";
const phoneNumber = "+919042239302";
const whatsappLink = `https://wa.me/${phoneNumber}`;

function handleClick() {
  window.open(whatsappLink, "_blank");
}

export default function Footer() {
  return (
    <div className="footerContainer">
      <footer className="footer">
        <QuickLinks />
        <OurProgram />
        <div className="footerContact">
          <div className="footer-contact-gap">
          
            <div className="social-media">
              <a href={insta}>
                <InstagramIcon fontSize="large" sx={{ color: "gray" }} />
              </a>
              <a onClick={handleClick}>
                <WhatsAppIcon fontSize="large" sx={{ color: "gray" }} />
              </a>
              <a href={Facebook}>
                <FacebookIcon fontSize="large" sx={{ color: "gray" }} />
              </a>

              <a href={linkdin}>
                <LinkedInIcon fontSize="large" sx={{ color: "gray" }} />
              </a>
            </div>
            <span className="copyright" style={{color:"white"}}>
              &copy;2024 Social Wing. All Rights Reserved
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
