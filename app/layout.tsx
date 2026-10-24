import { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'

export const metadata: Metadata = {
  title: 'Lê Nguyễn Thành Chung | Software Engineer',
  description:
    'Software Engineer with over four years of experience creating dynamic web applications and scalable cloud microservices with Java Spring Boot, VueJS, Angular, React, Kafka, and Kubernetes.',
  keywords: [
    'Lê Nguyễn Thành Chung',
    'Software Engineer',
    'Fullstack Developer',
    'Java Spring Boot',
    'VueJS',
    'NuxtJS',
    'React',
    'Angular',
    'NestJS',
    'Kubernetes',
    'Kafka',
    'Portfolio',
  ],
  authors: [{ name: 'Lê Nguyễn Thành Chung', url: 'https://chunglnt-portfolio-web.vercel.app' }],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  )
}
