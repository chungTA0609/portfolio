"use client"

import { AnimatedSection } from "@/components/animated-section"

export function Experience() {
    const experiences = [
        {
            company: "Rikkeisoft – Samsung SDS Onsite",
            period: "11/2025 – Present",
            role: "Software Engineer",
            tasks: [
                "Designed and deployed scalable new cloud modules and functional enhancements aligned with business and customer requirements.",
                "Maintained and refactored legacy core systems to eliminate technical debt, enhance stability, and optimize runtime performance.",
                "Handled product-level incident resolution, performing root-cause analysis (RCA) on customer-reported issues and delivering SLA-compliant hotfixes.",
                "Remediated application vulnerabilities and third-party dependency CVEs flagged by automated AI-driven security scanners.",
                "Integrated AI coding agents, Model Context Protocol (MCP), and custom agent skills into daily engineering workflows to accelerate debugging and task execution.",
            ],
            direction: "left" as const,
        },
        {
            company: "ViettelPost – NOC System",
            period: "03/2024 – 10/2025",
            role: "Software Engineer",
            tasks: [
                "Built new product interfaces and extended core operational UI serving all Viettel Post employees and customers.",
                "Developed scalable frontend architecture with Angular 14 & Ionic Framework and implemented backend microservices with Spring Boot.",
                "Conducted rigorous peer code reviews and authored technical documentation for maintainability.",
                "Handled continuous deployment pipelines to development and staging environments.",
            ],
            direction: "left" as const,
        },
        {
            company: "FPT Software – Hofuri-M",
            period: "03/2023 – 03/2024",
            role: "Software Engineer",
            tasks: [
                "Built web features for an enterprise Japanese financial platform using Vue 3, translating Figma designs into accessible, responsive interfaces.",
                "Integrated financial market-data APIs with optimistic updates and resilient error boundaries.",
                "Wrote Jest tests to lift test coverage by 100%, ensuring zero regression and coordinating weekly demos with Japanese clients.",
            ],
            direction: "left" as const,
        },
        {
            company: "Rikkeisoft – Myforex",
            period: "03/2022 – 03/2023",
            role: "Developer",
            tasks: [
                "Developed SEO-friendly, server-rendered pages using Nuxt, Vue 2, Vuex, and TypeScript for a high-traffic Forex portal.",
                "Improved Lighthouse performance scores through code-splitting, asset optimization, and architectural review checklists.",
                "Onboarded and mentored new engineers on frontend component architecture and coding standards.",
            ],
            direction: "left" as const,
        },
        {
            company: "VTI Corporation",
            period: "07/2021 – 12/2021",
            role: "Software Engineer Intern",
            tasks: [
                "Built and tested full-stack features across Angular front ends and .NET back ends.",
                "Collaborated in Agile/Scrum stand-ups, followed sprint plans, wrote unit tests, and deployed to staging environments.",
            ],
            direction: "left" as const,
        },
        {
            company: "Trí Nam",
            period: "03/2021 – 06/2021",
            role: "Software Engineer Intern",
            tasks: [
                "Interned on an Angular and .NET stack, implementing CRUD modules, fixing defects, and adhering to Git Flow.",
                "Wrote integration tests and technical hand-off documentation for senior engineers.",
            ],
            direction: "left" as const,
        },
    ]

    return (
        <section id="experience" className="w-full py-12 md:py-24 lg:py-32" style={{ justifyItems: "center" }}>
            <div className="container px-4 sm:px-6 lg:px-8 flex justify-center items-center">
                <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
                    <AnimatedSection direction="down">
                        <h2 className="text-2xl font-bold leading-[1.1] sm:text-3xl md:text-4xl lg:text-5xl">Experience</h2>
                    </AnimatedSection>

                    <AnimatedSection delay={200} direction="fade">
                        <p className="max-w-[100%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                            My professional journey and track record in delivering software engineering solutions.
                        </p>
                    </AnimatedSection>

                    <div className="mx-auto max-w-4xl mt-12 w-full">
                        <div className="relative">
                            {/* Timeline line */}
                            <div className="absolute left-4 md:left-1/2 md:-translate-x-0.5 top-0 bottom-0 w-0.5 bg-border"></div>

                            <div className="space-y-12">
                                {experiences.map((exp, index) => (
                                    <AnimatedSection key={exp.company} delay={400 + index * 200} direction={exp.direction}>
                                        <div
                                            className={`relative flex items-start ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                                                } flex-col md:gap-8`}
                                        >
                                            {/* Timeline dot */}
                                            <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 flex h-4 w-4 items-center justify-center rounded-full bg-primary border-4 border-background shadow-lg hover:scale-125 transition-transform z-10">
                                                <div className="h-2 w-2 rounded-full bg-background"></div>
                                            </div>

                                            {/* Content card */}
                                            <div
                                                className={`ml-12 md:ml-0 ${index % 2 === 0 ? "md:mr-8 md:text-right" : "md:ml-8 md:text-left"
                                                    } md:w-1/2 w-full`}
                                            >
                                                <div className="bg-card border rounded-lg p-6 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105">
                                                    <div className="space-y-2">
                                                        <h3 className="text-xl font-bold text-foreground">{exp.company}</h3>
                                                        {exp.period && <p className="text-sm text-muted-foreground font-medium">{exp.period}</p>}
                                                        <p className="font-semibold text-primary">{exp.role}</p>
                                                        {exp.tasks && (
                                                            <div className="mt-3">
                                                                <ul
                                                                    className={`text-sm space-y-1 text-muted-foreground ${index % 2 === 0 ? "md:text-right" : "md:text-left"
                                                                        }`}
                                                                >
                                                                    {exp.tasks.map((task, i) => (
                                                                        <li key={i} className="leading-relaxed">
                                                                            • {task}
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Spacer for the other side on desktop */}
                                            <div className="hidden md:block md:w-1/2"></div>
                                        </div>
                                    </AnimatedSection>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
