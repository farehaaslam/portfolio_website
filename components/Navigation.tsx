'use client'

import { Download, Menu } from 'lucide-react'
import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useAppTheme } from '@/components/theme-provider'

function ThemeSelector({ className }: { className: string }) {
  const { theme, setTheme } = useAppTheme()

  return (
    <label className={className}>
      <span className="sr-only">Choose color theme</span>
      <select
        aria-label="Choose color theme"
        value={theme === 'daisyui' ? 'daisyui' : 'default'}
        onChange={(event) => setTheme(event.currentTarget.value === 'daisyui' ? 'daisyui' : 'default')}
        className="rounded-full border border-border bg-background px-3 py-2 text-sm text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring"
      >
        <option value="default">Default</option>
        <option value="daisyui">DaisyUI</option>
      </select>
    </label>
  )
}

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2" aria-label="Fareha Aslam home">
            <div className="flex size-8 items-center justify-center rounded-full bg-primary text-sm font-bold text-primary-foreground">
              <Image
                src="/cat.jpg"
                alt=""
                width={32}
                height={32}
                className="rounded-full object-cover"
              />
            </div>
            <span className="font-semibold text-foreground">Fareha</span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <Link href="/blog" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
              Blogs
            </Link>
            <ThemeSelector className="ml-2" />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white text-background font-semibold hover:bg-white/90 transition-colors"
          >
            <Download className="w-4 h-4" />
            Resume
          </a>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={isOpen}
            onClick={() => setIsOpen(!isOpen)}
            className="rounded-lg p-2 transition-colors hover:bg-muted md:hidden"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border bg-background/50 backdrop-blur-sm px-6 py-4 flex flex-col gap-4">
          <Link href="/blog" onClick={() => setIsOpen(false)} className="text-muted-foreground transition-colors hover:text-foreground">
            Blogs
          </Link>
          <ThemeSelector className="w-fit" />
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-4 py-2 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
            >
            <Download className="w-4 h-4" />
            Resume
          </a>
        </div>
      )}
    </nav>
  )
}
