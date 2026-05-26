import React from "react";
import ServiceBanner from "../Services/ServiceBanner";
import styles from "../../styles/css/service.module.css";
import guidanceImg from "../../assets/fire_safety/guidance.jpeg";
import lightening from "../../assets/fire_safety/lightening.webp";
import education from "../../assets/fire_safety/education.jpeg";
import digital from "../../assets/fire_safety/digital.jpeg";
import careerGuidance from "../../assets/fire_safety/career-guidance.webp";
import loan from "../../assets/fire_safety/loan.jpg";

export default function Services() {
  const services = [
    {
      title: "Admission & Guidance",
      image: guidanceImg,
      description:
        "We offer expert guidance to help you choose the right fire and safety course that aligns with your career aspirations. Our counselors provide complete admission assistance, ensuring a smooth and hassle-free enrollment process.",
      benefits: [
        "Personalized counseling sessions",
        "Assistance with documentation and admission forms",
        "Guidance on course selection based on career goals",
        "Scholarship and financial aid advice",
        "Pre-admission orientation programs",
      ],
    },
    {
      title: "Bank Loan Arrangement",
      image: loan,
      description:
        "Financing your fire and safety education is easier with our bank loan assistance. We help students secure educational loans with minimal paperwork and easy repayment options, making quality training accessible for everyone.",
      benefits: [
        "Tie-ups with leading banks and financial institutions",
        "Easy loan application process with minimal paperwork",
        "Low-interest rates and flexible repayment plans",
        "Guidance on eligibility criteria for education loans",
        "Support in securing government educational subsidies",
      ],
    },
    {
      title: "Career & Guidance",
      image: careerGuidance,
      description:
        "Our career guidance programs are designed to shape your future in the fire and safety industry. From resume building to interview preparation, we equip you with the necessary skills to secure high-paying job opportunities.",
      benefits: [
        "Industry expert career counseling",
        "Resume building and job interview training",
        "Assistance in job placements with top safety organizations",
        "Workshops on professional skill development",
        "Internship opportunities with reputed firms",
      ],
    },
    {
      title: "Digital, SMS, and Marketing",
      image: digital,
      description:
        "We provide digital marketing solutions tailored for fire and safety businesses. Our services include SMS campaigns, social media marketing, and online branding strategies to help you reach a larger audience effectively.",
      benefits: [
        "Targeted SMS and email marketing campaigns",
        "Social media branding for fire safety businesses",
        "Google Ads and SEO optimization services",
        "Content creation and online reputation management",
        "Data-driven marketing strategies for maximum outreach",
      ],
    },
    {
      title: "Education & Training",
      image: education,
      description:
        "Get hands-on training from industry experts in fire prevention, hazard management, and safety regulations. Our programs ensure you acquire the skills needed for a successful career in fire and industrial safety.",
      benefits: [
        "Certified fire safety training programs",
        "Practical training with real-life fire simulation",
        "Workshops on safety regulations and compliance",
        "Expert faculty with years of industry experience",
        "On-site industrial training opportunities",
      ],
    },
  ];

  return (
    <main className={styles.service_main}>
      <ServiceBanner />
      {services.map((service, index) => (
        <section key={index} className={styles.service_section}>
          {index % 2 === 0 ? (
            <>
              <div className={styles.service_content}>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <ul className={styles.service_list}>
                  {service.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              </div>
              <img
                src={service.image}
                alt={service.title}
                className={styles.service_image}
              />
            </>
          ) : (
            <>
              <img
                src={service.image}
                alt={service.title}
                className={styles.service_image}
              />
              <div className={styles.service_content}>
                <h2>{service.title}</h2>
                <p>{service.description}</p>
                <ul className={styles.service_list}>
                  {service.benefits.map((benefit, i) => (
                    <li key={i}>{benefit}</li>
                  ))}
                </ul>
              </div>
            </>
          )}
        </section>
      ))}
    </main>
  );
}
