import React from "react";
import {
  Search,
  Paid,
  People,
  Article,
  Email,
  Language,
  TrendingUp,
  Campaign,
  ShoppingCart,
  BarChart,
} from "@mui/icons-material";

export default function DigitalService() {
  const services = [
    { title: "SEO Optimization", desc: "Improve website rankings and organic traffic.", icon: <Search fontSize="large" /> },
    { title: "Pay-Per-Click (PPC) Ads", desc: "Drive targeted traffic with paid advertising.", icon: <Paid fontSize="large" /> },
    { title: "Social Media Marketing", desc: "Boost engagement across all social platforms.", icon: <People fontSize="large" /> },
    { title: "Content Marketing", desc: "Create high-quality content to attract and convert.", icon: <Article fontSize="large" /> },
    { title: "Email Marketing", desc: "Automate campaigns to nurture leads and customers.", icon: <Email fontSize="large" /> },
    { title: "Website Development", desc: "Design responsive, user-friendly websites.", icon: <Language fontSize="large" /> },
    { title: "Conversion Rate Optimization", desc: "Enhance website performance for better ROI.", icon: <TrendingUp fontSize="large" /> },
    { title: "Influencer Marketing", desc: "Leverage influencer partnerships for brand growth.", icon: <Campaign fontSize="large" /> },
    { title: "E-commerce Solutions", desc: "Optimize online stores for better sales performance.", icon: <ShoppingCart fontSize="large" /> },
    { title: "Analytics & Tracking", desc: "Use data insights to refine digital strategies.", icon: <BarChart fontSize="large" /> },
  ];

  return (
    <section className="digital-service">
      <div className="content">
        <h2>Comprehensive Digital Services for Business Growth</h2>
        <p>
          Our expert-driven digital services help businesses maximize their
          online presence, engage audiences, and drive measurable results.
          Whether you need visibility, conversions, or brand awareness, we have
          the right solutions for you.
        </p>
      </div>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={index} className="service-card">
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
