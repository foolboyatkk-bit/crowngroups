import React from 'react'
import evaluateImg from "../../assets/fire_safety/digital-evaluate.png"

export default function DigitalEvaluate() {
  return (
    <section className='digital-evaluate'>

        <div className='content'>
            <h3>Data-Driven Digital Evaluation for Smarter Decisions</h3>

            <div className='para-content'>
                <p>Understanding digital performance is key to optimizing strategies and achieving business success. Our digital evaluation process uses advanced analytics, AI-driven insights, and performance tracking to assess the effectiveness of online campaigns, user engagement, and conversion rates.</p>
                <p>By leveraging real-time data, we identify strengths, uncover growth opportunities, and refine strategies to maximize impact. Whether it’s website performance, SEO effectiveness, or social media reach, our data-backed approach ensures continuous improvement and measurable success.</p>
            </div>
        </div>

        <img src={evaluateImg} alt="" />

    </section>
  )
}
