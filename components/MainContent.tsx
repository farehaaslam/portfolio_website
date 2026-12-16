'use client'

import { ExperienceSection } from './sections/ExperienceSection'
import { FeaturedProjectsSection } from './sections/FeaturedProjectsSection'
import { ProjectsSection } from './sections/ProjectsSection'
import type { PortfolioProject } from '@/lib/projects'
import { EducationSection } from './sections/EducationSection'
import { AboutMeSection } from './sections/AboutMeSection'
import { GitHubActivitySection } from './sections/GitHubActivitySection'
import { BlogSection } from './sections/Blog'
import { AchievementSection } from './sections/AchievementSection'

interface MainContentProps {
  featuredProjects: PortfolioProject[]
  otherProjects: PortfolioProject[]
}

export function MainContent({ featuredProjects, otherProjects }: MainContentProps) {
  return (
    <main className="space-y-16 md:space-y-20">
    
        {/* About Me Section */}
      <AboutMeSection />
      <FeaturedProjectsSection projects={featuredProjects} />
      <ProjectsSection projects={otherProjects} />

      {/* Experience Section */}
      <ExperienceSection />

      {/* GitHub Activity Section */}
      <GitHubActivitySection />

      {/* Education Section */}
      <EducationSection />

      {/* Blog Section */}
      <BlogSection />
      {/* Achievements Section */}
      <AchievementSection />
    </main>
  )
}
