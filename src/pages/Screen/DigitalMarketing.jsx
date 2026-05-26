import React from 'react'
import DigitalHero from '../DigitalMarketing/DigitalHero'
import DigitalAbout from '../DigitalMarketing/DigitalAbout'
import DigitalEvaluate from '../DigitalMarketing/DigitalEvaluate'
import DigitalService from '../DigitalMarketing/DigitalService'

export default function DigitalMarketing() {
  return (
    <main className='admission-container'>
        <DigitalHero />
        <DigitalService />
        <DigitalAbout />
        <DigitalEvaluate />
    </main>
  )
}
