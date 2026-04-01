import React from 'react'
import ServicesHero from '../components/servicePageComponents/ServicesHero'
import ServicesList from '../components/servicePageComponents/ServicesList'
import ServiceProcess from '../components/servicePageComponents/ServiceProcess'
import WhyChooseUs from '../components/aboutPageComponents/WhyChooseUs'

export default function page() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <ServiceProcess />
      <WhyChooseUs />
    </>
  )
}
