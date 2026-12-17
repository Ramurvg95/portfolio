import { About } from '@/components/sections/About'
import { AgenticAI } from '@/components/sections/AgenticAI'
import { CloudArchitecture } from '@/components/sections/CloudArchitecture'
import { Contact } from '@/components/sections/Contact'
import { Credentials } from '@/components/sections/Credentials'
import { Experience } from '@/components/sections/Experience'
import { FeaturedProject } from '@/components/sections/FeaturedProject'
import { Hero } from '@/components/sections/Hero'
import { Skills } from '@/components/sections/Skills'

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <FeaturedProject />
      <AgenticAI />
      <CloudArchitecture />
      <Skills />
      <Credentials />
      <Contact />
    </>
  )
}
