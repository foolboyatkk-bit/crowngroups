export const navLinks = [
  { name: "Home", path: "" },
  {
    name: "Our Services",
    path: "services",
    children: [
      { name: "Distance Education",path:"distance-education" },
      { name: "Admission & Gudiance", path: "admission-guidance" },
      { name: "Digital, SMS, Marketing",path:"digital" },
    { name: "Lightning protection system", path: "lightning-protection" },
    {name: "University skill program", path:"university-skill-program"}
    ],
  },
  { name: "Fire & Safety", path: "fire-safety" },
  { name: "About", path: "about" },
  { name: "Contact Us", path: "contact" },

];

import digital from "../assets/img/digital.png";
import ads from "../assets/img/seo.png";
import web from "../assets/img/development.png";
import logo from "../assets/img/graphic.png";

export const portfolioData = [
  {
    id: 1,
    title: "Digital Marketing",
    desc1:
      "At Social Wing Digital Marketing Agency, we specialize  creating innovative strategies that elevate brands in the digital space",
    desc2:
      "Our mission is to empower businesses with impactful solutions that connect, engage, and convert audiences worldwide. Offering a wide range of services, including search engine optimization (SEO), social media marketing (SMM), pay-per-click advertising (PPC), content marketing, email marketing, and web design",
    img: digital,
  },
  {
    id: 2,
    title: "SEO Services",
    desc1:
      "Maximise your site’s organic search potential with a data-driven SEO strategy that will deliver a return on investment.We’ll offer assistance you improve your point’s natural trade and changes with an continuous SEO procedure.",
    desc2:
      "The beat- positioning chase comes about ought to be the most appropriate websites for a stoner’s chase inquiry. Your procedure ought to concentrate on pulling in druggies who'll lock in and change over. Not as it were ought to you target the right expressions, your wharf runners require to be acclimatized to the stoner to deliver the highest stoner encounter.",

    img: ads,
    reverse: true,
  },
  {
    id: 3,
    title: "Web Development",
    desc1:
      "At Social Wing Digital Marketing Agency, we offer expert web development services that help businesses establish a strong online presence and deliver exceptional user experiences. Whether you're launching a new website or upgrading an existing one, our team of developers creates websites that are not only visually stunning but also functional, user-friendly, and optimized for performance",
    desc2:
      "Our web development services extend beyond just building websites, we provide ongoing support and maintenance to keep your site performing at its best. From regular security updates to functionality improvements, we ensure that your website stays up-to-date and secure.",
    img: web,
  },
  {
    id: 4,
    title: "Logo Design",
    desc1:
      "At Social Wing Digital Marketing Agency, we understand that a logo is more than just a visual symbol, it’s the face of your brand. Our logo design service focuses on creating unique, memorable logos that reflect your business identity and resonate with your target audience",
    desc2:
      "We believe in creating logos that are simple, timeless, and versatile, ensuring they work across all mediums, from your website to marketing materials. Our process is collaborative and detail-oriented, ensuring that the final design captures the essence of your brand while standing out in a competitive market.",
    img: logo,
    reverse: true,
  },
];

export const EarthData = [
  {
    title: "Social Wing",
    description:
      "Elevate your brand with Social Wing’s innovative solutions.Your digital growth starts here",
    speed: 0.5,
  },
  {
    title: "Seo",
    description: "Don’t Let Your Competitors Appear Above You In Google!",
    speed: 0.5,
  },
  {
    title: "Logo",
    description:
      "Your brand deserves a unique logo.We design logos that stand out and shine",
    speed: 0.67,
  },
  {
    title: "Google Ads",
    description:
      "Maximize your online reach with Google Ads, powered by Social Wing.	Turn clicks into loyal customers	",
    speed: 0.8,
  },
  {
    title: "Web Development",
    description:
      "Your digital presence starts with a great website.Let Social Wing bring your vision to life",
    speed: 0.8,
  },
];

import consultant from "../assets/sliderImage/consultant.jpg";
import pickntree from "../assets/sliderImage/pickntree.jpg";
import property from "../assets/sliderImage/property.png";
import srivi from "../assets/sliderImage/srivi.png";
import pitshop from "../assets/sliderImage/pitshop.jpg";

export const LOGO_IMAGES = [consultant, pickntree, property, srivi, pitshop];

import cake from "../assets/poster/cake.jpg";
import door from "../assets/poster/door.jpg";
import tshirt from "../assets/poster/tshirt.jpg";
import poster1 from "../assets/poster/poster1.png";
import poster2 from "../assets/poster/poster2.png";
import poster3 from "../assets/poster/poster3.png";
import poster4 from "../assets/poster/poster4.png";
import poster5 from "../assets/poster/poster5.png";
import poster6 from "../assets/poster/poster6.png";
import poster8 from "../assets/poster/poster8.png";
import poster9 from "../assets/poster/poster9.png";
import poster10 from "../assets/poster/poster10.png";
import poster11 from "../assets/poster/poster11.png";
import poster13 from "../assets/poster/poster13.png";
import poster14 from "../assets/poster/poster14.png";
import poster15 from "../assets/poster/poster15.png";

export const POSTER_IMAGE = [
  cake,
  door,
  tshirt,
  poster1,
  poster2,
  poster3,
  poster4,
  poster5,
  poster6,
  poster8,
  poster9,
  poster10,
  poster11,
  poster13,
  poster14,
  poster15,
];

import FireExtinguisherIcon from "@mui/icons-material/FireExtinguisher";
import AlarmIcon from "@mui/icons-material/Alarm";
import ExitToAppIcon from "@mui/icons-material/ExitToApp";
import SchoolIcon from "@mui/icons-material/School";
import AssessmentIcon from "@mui/icons-material/Assessment";
import AirlineSeatReclineNormalIcon from "@mui/icons-material/AirlineSeatReclineNormal";

export const serviceCardContent = [
  {
    id: 1,
    title: "Fire Safety Equipment",
    content:
      "We provide a wide range of high-quality fire safety equipment including fire extinguishers, fire blankets, smoke detectors, and fire hoses. Our products are designed to offer maximum protection during emergencies, ensuring you can effectively control any fire situation.",
    icon: FireExtinguisherIcon,
  },
  {
    id: 2,
    title: "Fire Alarm Systems",
    content:
      "Ensure the safety of your premises with our advanced fire alarm systems. Our solutions include conventional and addressable fire alarms that provide early smoke and fire detection, helping to prevent serious damage and loss of life. We also offer maintenance services to ensure continuous operation.",
    icon: AlarmIcon,
  },
  {
    id: 3,
    title: "Emergency Exit Solutions",
    content:
      "Our emergency exit solutions include the installation of clear exit signage, emergency lights, and properly marked evacuation routes. We also conduct evacuation drills to ensure everyone in the building knows how to respond quickly in case of fire or any other emergency.",
    icon: ExitToAppIcon,
  },
  {
    id: 4,
    title: "Fire Safety Training",
    content:
      "We offer professional fire safety training programs designed to prepare individuals and staff for emergency situations. Our training covers fire prevention, handling fire extinguishers, evacuation procedures, and first aid response, ensuring everyone is equipped to act efficiently during a fire.",
    icon: SchoolIcon,
  },
  {
    id: 5,
    title: "Fire Risk Assessment",
    content:
      "Our comprehensive fire risk assessment service helps identify potential fire hazards in your workplace or property. We provide detailed reports with practical recommendations to reduce risks and ensure compliance with local fire safety regulations.",
    icon: AssessmentIcon,
  },
  {
    id: 6,
    title: "Fire Suppression Systems",
    content:
      "We design and install effective fire suppression systems including water sprinklers, foam suppression, gas-based systems, and water mist systems. These systems provide rapid fire control in critical areas like industrial facilities, kitchens, and server rooms, ensuring minimal damage and maximum protection.",
    icon: AirlineSeatReclineNormalIcon,
  },
];


import {
  Shield,
  NotificationsActive,
  School,
  SupportAgent,
  Verified,
} from "@mui/icons-material";

export const whyChooseUsData = [
  {
    icon: Shield,
    title: "Certified & Experienced Professionals",
    description:
      "Our team consists of trained experts in fire safety, prevention, and risk management.",
  },
  {
    icon: NotificationsActive,
    title: "Advanced Fire Protection Systems",
    description:
      "We offer state-of-the-art fire alarms, suppression systems, and emergency solutions.",
  },
  {
    icon: School,
    title: "Comprehensive Safety Training",
    description:
      "Educating your team on fire prevention and emergency response for better preparedness.",
  },
  {
    icon: SupportAgent,
    title: "24/7 Emergency Support",
    description:
      "Fires don’t wait, and neither do we. Our team is available round the clock to assist you.",
  },
];

export default whyChooseUsData;


export const courses = [
  { type: "UG", name: "B.Sc. Chemistry" },
  { type: "UG", name: "B.Sc. Physics" },
  { type: "UG", name: "B.Sc. Zoology" },
  { type: "UG", name: "B.Sc. Botany" },
  { type: "UG", name: "B.Sc. Mathematics" },
  { type: "UG", name: "B.Sc. Computer Science" },
  { type: "UG", name: "B.Sc. Information Technology" },
  { type: "UG", name: "B.Sc. Geography" },
  { type: "UG", name: "B.C.A" },
  { type: "UG", name: "B.A. Tamil" },
  { type: "UG", name: "B.A. English" },
  { type: "UG", name: "B.A. History" },
  { type: "UG", name: "B.A. Economics" },
  { type: "UG", name: "B.A. Political Science" },
  { type: "UG", name: "B.A. Public Administration" },
  { type: "UG", name: "B.Lit. Tamil" },
  { type: "UG", name: "B.Com" },
  { type: "UG", name: "B.Com (B.M)" },
  { type: "UG", name: "B.B.A" },
  { type: "UG", name: "B.L.I.S (One Year Programme)" },
  { type: "PG", name: "M.Sc. Chemistry" },
  { type: "PG", name: "M.Sc. Physics" },
  { type: "PG", name: "M.Sc. Zoology" },
  { type: "PG", name: "M.Sc. Botany" },
  { type: "PG", name: "M.Sc. Mathematics" },
  { type: "PG", name: "M.Sc. Computer Science" },
  { type: "PG", name: "M.Sc. Information Technology" },
  { type: "PG", name: "M.Sc. Geography" },
  { type: "PG", name: "M.C.A" },
  { type: "PG", name: "M.A. Tamil" },
  { type: "PG", name: "M.A. English" },
  { type: "PG", name: "M.A. History" },
  { type: "PG", name: "M.A. Economics" },
  { type: "PG", name: "M.A. Political Science" },
  { type: "PG", name: "M.A. Public Administration" },
  { type: "PG", name: "M.Com (B.M)" },
  { type: "PG", name: "M.A. Human Resource Management" },
  { type: "PG", name: "M.L.I.S (One Year Programme)" },
  { type: "PG", name: "MBA (Marketing | Finance |\n Human Resource | Operations | System)" }
];



export const mscourses = [
  // UG Courses
  { name: "B.A. Tamil", type: "UG" },
  { name: "B.A. English", type: "UG" },
  { name: "B.A. History", type: "UG" },
  { name: "B.A. Economics", type: "UG" },
  { name: "B.Com.", type: "UG" },
  { name: "B.B.A", type: "UG" },
  { name: "B.Sc. Chemistry", type: "UG" },
  { name: "B.Sc. Physics", type: "UG" },
  { name: "B.Sc. Mathematics", type: "UG" },
  { name: "B.L.I.S. (One Year Programme)", type: "UG" },

  // PG Courses
  { name: "M.A. Tamil", type: "PG" },
  { name: "M.A. English", type: "PG" },
  { name: "M.A. History", type: "PG" },
  { name: "M.A. Economics", type: "PG" },
  { name: "M.A. Journalism & Mass Communication", type: "PG" },
  { name: "M.A. Criminology & Police Science", type: "PG" },
  { name: "M.Com.", type: "PG" },
  { name: "M.B.A", type: "PG" },
  { name: "M.Sc. Chemistry", type: "PG" },
  { name: "M.Sc. Physics", type: "PG" },
  { name: "M.Sc. Mathematics", type: "PG" },
  { name: "M.L.I.S. (One Year Programme)", type: "PG" }
];


