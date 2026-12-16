import { cms } from '@/lib/cms'
import type { PortfolioProject } from '@/lib/projects'
import type { ResearchArea } from '@/lib/research'
import { Navigation } from '@/components/Navigation'
import { Sidebar } from '@/components/Sidebar'
import { MainContent } from '@/components/MainContent'
import { Footer } from '@/components/Footer'
import { getBlogPosts } from '@/lib/blogs'

export default async function Home() {
  const [projectEntries, researchEntries, blogs] = await Promise.all([
    cms.getEntries('projects'),
    cms.getEntries('research-areas'),
    getBlogPosts(),
  ])
  const projects = projectEntries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => entry.data as PortfolioProject)
  const featuredProjects = projects.filter((project) => project.featured)
  const otherProjects = projects.filter((project) => !project.featured)
  const researchAreas = researchEntries
    .filter((entry) => entry.data.status === 'published')
    .map((entry) => entry.data as ResearchArea)
    .sort((first, second) => first.order - second.order)

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navigation />
      
      {/* Main bounding container */}
      <div className="max-w-6xl mx-auto px-6 md:px-8 pt-20">
        {/* 2-column grid layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Sidebar - col-span-4 */}
          <div className="lg:col-span-4">
            <Sidebar />
          </div>
          
          {/* Right Content - col-span-8 */}
          <div className="lg:col-span-8">
            <MainContent
              featuredProjects={featuredProjects}
              researchAreas={researchAreas}
              otherProjects={otherProjects}
              blogs={blogs}
            />
          </div>
        </div>
      </div>
      <Footer />

    </div>
  )
}
