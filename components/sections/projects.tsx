"use client"

import { useState } from "react"
import Link from "next/link"
import { Github, Calendar, MapPin, ExternalLink, Code2, Briefcase, UserCheck } from "lucide-react"

import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/animated-section"
import { StaggeredContainer } from "@/components/staggered-container"

export function Projects() {
    const [activeFilter, setActiveFilter] = useState<"all" | "work" | "personal">("all")

    const projects = [
        {
            title: "SCP Monitoring",
            company: "Rikkeisoft – Samsung SDS Onsite",
            date: "11/2025 – Present",
            role: "Software Engineer",
            techs: [
                "Java",
                "Spring Boot",
                "Kubernetes",
                "PostgreSQL",
                "Kafka",
                "ELK Stack",
                "Mockito",
                "MCP",
                "AI Agents",
            ],
            responsibilities: [
                "Engineered robust backend microservices with Java & Spring Boot, optimizing PostgreSQL relational schemas and query performance for high-throughput workloads.",
                "Implemented distributed event-driven architectures using Apache Kafka to handle asynchronous data streaming and decouple service-to-service communication.",
                "Deployed and managed containerized services on Kubernetes clusters while leveraging ELK Stack for centralized log indexing, tracing, and rapid production debugging.",
                "Wrote comprehensive automated test suites using Mockito and JUnit to mock dependencies, validate critical business logic, and ensure high test coverage.",
                "Hardened service security by resolving AI-scanned vulnerabilities, leveraging local MCP toolchains and AI agent skills to automate code refactoring and incident triage.",
            ],
            direction: "up" as const,
            status: "In Progress",
            category: "Enterprise",
            type: "work" as const,
            hasGithub: false,
        },
        {
            title: "SSC System",
            company: "Business Web Application",
            date: "02/2025 – 11/2025",
            role: "Software Engineer",
            techs: ["HTML5/CSS", "TypeScript", "VueJS 3", "Vuex", "Java Spring Boot", "PostgreSQL"],
            responsibilities: [
                "Engineered and implemented core features for enterprise web application using VueJS 3 and Java Spring Boot.",
                "Constructed responsive, pixel-perfect website UI directly translated from Figma mock designs.",
                "Collaborated, reviewed, and supported teammates to troubleshoot complex technical issues and ensure project milestones were met.",
            ],
            direction: "scale" as const,
            status: "Completed",
            category: "Enterprise",
            type: "work" as const,
            hasGithub: false,
        },
        {
            title: "NOC System",
            company: "ViettelPost – Business Product",
            date: "03/2024 – 11/2025",
            role: "Software Engineer / Frontend Dev",
            techs: [
                "Angular 14",
                "Ionic Framework",
                "Ant Design",
                "Highcharts",
                "Video.js",
                "Map",
                "Spring Boot",
                "PostgreSQL",
            ],
            responsibilities: [
                "Architected and developed new features for a mission-critical business product, extending existing interfaces using Angular 14 and Ionic serving all Viettel Post employees and customers.",
                "Built corresponding backend functionality and business endpoints using Spring Boot.",
                "Enhanced code quality and maintainability by conducting peer code reviews and authoring thorough technical documentation.",
                "Deployed applications to development and staging environments and resolved cross-system integration challenges.",
            ],
            direction: "up" as const,
            status: "Completed",
            category: "Enterprise",
            type: "work" as const,
            hasGithub: false,
        },
        {
            title: "Hofuri-M",
            company: "FPT Software",
            date: "03/2023 – 03/2024",
            role: "Frontend Developer",
            techs: ["VueJS 3", "Vuex", "React", "Redux", "Jest", "TypeScript", "HTML5/CSS"],
            responsibilities: [
                "Built and shipped web features for a financial platform with more than 20 developers, used daily by Japanese clients for stock comparison and trading insights.",
                "Translated Figma designs into accessible, responsive interfaces and integrated market-data APIs with optimistic updates and error boundaries.",
                "Increased test component coverage by 100% using Jest, ensuring fewer production bugs and stronger client confidence.",
                "Coordinated weekly demos with Japanese clients to iterate quickly and deliver SLA-compliant requirements.",
            ],
            direction: "scale" as const,
            status: "Completed",
            category: "Finance",
            type: "work" as const,
            hasGithub: false,
        },
        {
            title: "Myforex",
            company: "Rikkeisoft",
            date: "03/2022 – 03/2023",
            role: "Frontend Developer",
            techs: ["VueJS 2", "NuxtJS", "Vuex", "TypeScript", "HTML/CSS", "MySQL"],
            responsibilities: [
                "Developed SEO-friendly, server-rendered pages with Nuxt, Vue 2, Vuex, and TypeScript for a high-traffic Forex content site.",
                "Translated mock designs into functional web screens with responsive layouts.",
                "Improved Lighthouse scores through code-splitting, asset optimization, and architectural review checklists.",
                "Onboarded and mentored new team members, guiding them on project architecture, reusable UI primitives, and coding standards.",
            ],
            direction: "rotate" as const,
            status: "Completed",
            category: "Finance",
            type: "work" as const,
            hasGithub: false,
        },
        {
            title: "Time Keeping Management System",
            company: "Graduation Thesis – HUST",
            date: "10/2022 – 02/2023",
            role: "Fullstack Developer",
            techs: ["VueJS", "NuxtJS", "NestJS", "MySQL", "TypeScript", "HTML5/CSS"],
            responsibilities: [
                "Engineered responsive user interface using VueJS and NuxtJS for staff time-keeping and attendance tracking.",
                "Architected RESTful backend APIs with NestJS and managed schema and relational queries using MySQL.",
                "Designed system operations and wrote comprehensive technical reporting documents for the Graduation Thesis.",
            ],
            hasGithub: true,
            githubUrl: "https://github.com/chungTA0609/datn_be",
            direction: "left" as const,
            status: "Completed",
            category: "Academic",
            type: "personal" as const,
        },
        {
            title: "Project III – E-Commerce Website",
            company: "Hanoi University of Science and Technology",
            date: "06/2021 – 08/2021",
            role: "Fullstack Developer",
            techs: ["Angular", "C# .NET", "ASP.NET Core", "Entity Framework Core", "TypeScript"],
            responsibilities: [
                "Constructed responsive e-commerce web interface using Angular and modern CSS styling.",
                "Engineered backend REST APIs with C# .NET Core and handled object-relational mapping via Entity Framework Core.",
                "Designed database schema, system workflow diagrams, and authored technical project report documents.",
            ],
            hasGithub: true,
            githubUrl: "https://github.com/chungTA0609/PJ",
            direction: "right" as const,
            status: "Completed",
            category: "Academic",
            type: "personal" as const,
        },
    ]

    const filteredProjects = projects.filter((p) => {
        if (activeFilter === "all") return true
        return p.type === activeFilter
    })

    const getStatusColor = (status: string) => {
        switch (status) {
            case "In Progress":
                return "bg-blue-500/10 text-blue-600 border-blue-200 dark:border-blue-800 dark:text-blue-400"
            case "Completed":
                return "bg-green-500/10 text-green-600 border-green-200 dark:border-green-800 dark:text-green-400"
            default:
                return "bg-gray-500/10 text-gray-600 border-gray-200"
        }
    }

    return (
        <section id="projects" className="w-full bg-muted/50 py-12 md:py-24 lg:py-32" style={{ justifyItems: "center" }}>
            <div className="container px-4 sm:px-6 lg:px-8 flex justify-center items-center">
                <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
                    <AnimatedSection direction="left">
                        <h2 className="text-2xl font-bold leading-[1.1] sm:text-3xl md:text-4xl lg:text-5xl">Projects</h2>
                    </AnimatedSection>

                    <AnimatedSection delay={200} direction="right">
                        <p className="max-w-[100%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                            Showcasing enterprise production platforms, microservice architectures, and academic engineering projects.
                        </p>
                    </AnimatedSection>

                    {/* Filter buttons */}
                    <AnimatedSection delay={300} direction="up">
                        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                            <Button
                                variant={activeFilter === "all" ? "default" : "outline"}
                                size="sm"
                                onClick={() => setActiveFilter("all")}
                                className="rounded-full transition-all"
                            >
                                All Projects ({projects.length})
                            </Button>
                            <Button
                                variant={activeFilter === "work" ? "default" : "outline"}
                                size="sm"
                                onClick={() => setActiveFilter("work")}
                                className="rounded-full transition-all flex items-center gap-1.5"
                            >
                                <Briefcase className="h-3.5 w-3.5" />
                                Work Projects ({projects.filter((p) => p.type === "work").length})
                            </Button>
                            <Button
                                variant={activeFilter === "personal" ? "default" : "outline"}
                                size="sm"
                                onClick={() => setActiveFilter("personal")}
                                className="rounded-full transition-all flex items-center gap-1.5"
                            >
                                <UserCheck className="h-3.5 w-3.5" />
                                Personal & Academic ({projects.filter((p) => p.type === "personal").length})
                            </Button>
                        </div>
                    </AnimatedSection>

                    <div className="mx-auto grid max-w-7xl gap-8 mt-10 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 auto-rows-fr text-left">
                        {filteredProjects.map((project, index) => (
                            <AnimatedSection key={project.title} delay={200 + index * 100} direction={project.direction}>
                                <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-background to-muted/30 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 h-full flex flex-col">
                                    {/* Gradient overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

                                    {/* Status badge */}
                                    <div className="absolute top-4 right-4 z-10">
                                        <Badge className={`${getStatusColor(project.status)} border text-xs font-medium px-2 py-0.5`}>
                                            {project.status}
                                        </Badge>
                                    </div>

                                    <CardContent className="relative p-0 h-full flex flex-col">
                                        {/* Header section */}
                                        <div className="relative p-6 pb-4 bg-gradient-to-r from-primary/10 via-primary/5 to-transparent flex-shrink-0 min-h-[145px] flex flex-col justify-between">
                                            <div>
                                                <div className="flex items-start justify-between mb-2">
                                                    <Badge variant="outline" className="text-xs">
                                                        {project.category}
                                                    </Badge>
                                                </div>

                                                <h3 className="text-xl font-bold text-foreground mb-1 group-hover:text-primary transition-colors line-clamp-2">
                                                    {project.title}
                                                </h3>

                                                {project.company && (
                                                    <p className="text-sm text-muted-foreground font-medium mb-2 flex items-center gap-1 line-clamp-1">
                                                        <MapPin className="h-3 w-3 flex-shrink-0 text-primary" />
                                                        {project.company}
                                                    </p>
                                                )}
                                            </div>

                                            <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/30">
                                                <div className="flex items-center gap-1">
                                                    <Calendar className="h-3 w-3 text-primary" />
                                                    {project.date}
                                                </div>
                                                {project.role && (
                                                    <div className="flex items-center gap-1">
                                                        <Code2 className="h-3 w-3 text-primary" />
                                                        <span className="line-clamp-1">{project.role}</span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* Content section */}
                                        <div className="flex-1 p-6 pt-4 flex flex-col">
                                            {/* Tech stack */}
                                            <div className="mb-4">
                                                <h4 className="text-xs font-semibold mb-2 text-muted-foreground uppercase tracking-wide">
                                                    Tech Stack
                                                </h4>
                                                <StaggeredContainer staggerDelay={20}>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {project.techs.map((tech) => (
                                                            <Badge
                                                                key={tech}
                                                                variant="secondary"
                                                                className="text-xs px-2 py-0.5 bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
                                                            >
                                                                {tech}
                                                            </Badge>
                                                        ))}
                                                    </div>
                                                </StaggeredContainer>
                                            </div>

                                            {/* Key Achievements */}
                                            {project.responsibilities && (
                                                <div className="flex-1">
                                                    <h4 className="text-xs font-semibold mb-2.5 text-muted-foreground uppercase tracking-wide">
                                                        Key Highlights & Contributions
                                                    </h4>
                                                    <ul className="space-y-1.5">
                                                        {project.responsibilities.map((resp, i) => (
                                                            <li key={i} className="text-xs text-muted-foreground flex items-start gap-2 leading-relaxed">
                                                                <span className="text-primary mt-1 text-xs flex-shrink-0">▸</span>
                                                                <span>{resp}</span>
                                                            </li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            )}
                                        </div>

                                        {/* Footer section */}
                                        <div className="p-6 pt-0 mt-auto flex-shrink-0 min-h-[64px] flex items-end">
                                            <div className="flex items-center justify-between pt-3 border-t border-border/50 w-full">
                                                {project.hasGithub && project.githubUrl ? (
                                                    <Link href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                                                        <Button
                                                            variant="outline"
                                                            size="sm"
                                                            className="group/btn hover:bg-primary hover:text-primary-foreground transition-all duration-300"
                                                        >
                                                            <Github className="h-4 w-4 mr-2 group-hover/btn:rotate-12 transition-transform" />
                                                            View Source
                                                        </Button>
                                                    </Link>
                                                ) : (
                                                    <Button variant="ghost" size="sm" disabled className="text-muted-foreground text-xs">
                                                        <Github className="h-4 w-4 mr-1.5" />
                                                        Enterprise Repository
                                                    </Button>
                                                )}

                                                <Link
                                                    href={project.githubUrl || "https://linkedin.com/in/chunglnt0609"}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                >
                                                    <Button
                                                        variant="ghost"
                                                        size="sm"
                                                        className="text-muted-foreground hover:text-primary transition-colors"
                                                        title="Learn more"
                                                    >
                                                        <ExternalLink className="h-4 w-4" />
                                                    </Button>
                                                </Link>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </AnimatedSection>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
