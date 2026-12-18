import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ThemeProvider } from '@/components/theme-provider'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Fareha Aslam | AI/ML & Full-Stack Developer',
  description: 'Portfolio of Fareha Aslam - AI/ML & Full-Stack Developer. Building production-ready AI/ML pipelines, MLOps solutions, and full-stack web applications.',
  generator: 'v0.app',
  icons: {
    icon: '/cat.jpg',       
    shortcut: '/cat.jpg',   
    apple: '/cat.jpg',      
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark bg-background" suppressHydrationWarning>
      <body className="font-sans antialiased bg-background text-foreground">
        <ThemeProvider
          attribute="data-theme"
          defaultTheme="default"
          enableSystem={false}
          themes={["default", "daisyui"]}
          disableTransitionOnChange
        >
          {children}
          {process.env.NODE_ENV === 'production' && <Analytics />}
        </ThemeProvider>
      </body>
    </html>
  )
}
