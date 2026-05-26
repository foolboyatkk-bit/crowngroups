import React from 'react'
import "../../styles/scss/distance.scss"
import DistanceBharathiyar from '../DistanceEducation/DistanceBharathiyar'
import DistanceMs from '../DistanceEducation/DistanceMs'
import CourseList from '../DistanceEducation/CourseList'

export default function DistanceEducation() {
  return (
    <main className='distance-container'>
        <DistanceBharathiyar />
        <DistanceMs />
        <CourseList />
    </main>
  )
}
