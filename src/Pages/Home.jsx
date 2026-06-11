import React from 'react'
import Hero from '../Component/Hero'
import LatestCollecion from '../Component/LatestCollecion'
import BestSeller from '../Component/BestSeller'
import Policy from '../Component/Policy'
import Subscribe from '../Component/Subscribe'

function Home() {
  return (
    <div>
      <Hero/>
      <LatestCollecion/>
      <BestSeller />
      <Policy />
      <Subscribe />
    </div>
  )
}

export default Home
