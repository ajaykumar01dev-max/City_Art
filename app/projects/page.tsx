import React from 'react'
import ProjectsHero from '../components/projectPageComponents/ProjectsHero'
import ProjectCategories from '../components/projectPageComponents/ProjectCategories'
import ProjectsGrid from '../components/projectPageComponents/ProjectsGrid'
import ProjectStats from '../components/projectPageComponents/ProjectStats'
import ProjectsCTA from '../components/projectPageComponents/ProjectsCTA'

export default function page() {
  return (
    <>
      <ProjectsHero />
      <ProjectCategories />
      <ProjectsGrid />
      <ProjectStats />
      <ProjectsCTA />
    </>
  )
}
