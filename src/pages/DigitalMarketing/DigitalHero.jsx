import React from 'react'
import "../../styles/scss/digital.scss"
import heroImg from "../../assets/fire_safety/digital-marketing.jpeg"

export default function DigitalHero() {
  return (
    <section className="hero-img-container">
         <img src={heroImg} alt="" />
         <div className="content">
           <h1>Digital Marketinng</h1>
         </div>
       </section>
  )
}
