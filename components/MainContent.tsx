'use client'

import { ExperienceSection } from './sections/ExperienceSection'
import { FeaturedProjectsSection } from './sections/FeaturedProjectsSection'
import { ResearchSection } from './sections/ResearchSection'
import { ProjectsSection } from './sections/ProjectsSection'
import type { ResearchArea } from '@/lib/research'
import type { PortfolioProject } from '@/lib/projects'
import type { BlogEntry } from '@/lib/blogs'
import { EducationSection } from './sections/EducationSection'
import { AboutMeSection } from './sections/AboutMeSection'
import { GitHubActivitySection } from './sections/GitHubActivitySection'
import { BlogSection } from './sections/Blog'
import { AchievementSection } from './sections/AchievementSection'

interface MainContentProps {
  featuredProjects: PortfolioProject[]
  researchAreas: ResearchArea[]
  otherProjects: PortfolioProject[]
  blogs: BlogEntry[]
}

export function MainContent({ featuredProjects, researchAreas, otherProjects, blogs }: MainContentProps) {
  return (
    <main className="space-y-16 md:space-y-20">
    
        {/* About Me Section */}
      <AboutMeSection />
      <FeaturedProjectsSection projects={featuredProjects} />
      <ResearchSection areas={researchAreas} />
      <ProjectsSection projects={otherProjects} />

      {/* Experience Section */}
      <ExperienceSection />

      {/* GitHub Activity Section */}
      <GitHubActivitySection />

      {/* Education Section */}
      <EducationSection />

      {/* Blog Section */}
      <BlogSection posts={blogs} />
      {/* Achievements Section */}
      <AchievementSection />
    </main>
  )
}
