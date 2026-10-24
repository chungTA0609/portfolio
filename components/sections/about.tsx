"use client"

import { Card, CardContent } from "@/components/ui/card"
import { AnimatedSection } from "@/components/animated-section"

export function About() {
    return (
        <section id="about" className="w-full bg-muted/50 py-12 md:py-24 lg:py-32" style={{ justifyItems: "center" }}>
            <div className="container px-4 sm:px-6 lg:px-8 flex justify-center items-center">
                <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
                    <AnimatedSection direction="down">
                        <h2 className="text-2xl font-bold leading-[1.1] sm:text-3xl md:text-4xl lg:text-5xl">About Me</h2>
                    </AnimatedSection>

                    <AnimatedSection delay={200} direction="fade">
                        <p className="max-w-[100%] leading-normal text-muted-foreground sm:text-lg sm:leading-7 text-center">
                            Software Engineer with over four years of experience creating dynamic web applications. Skilled in
                            component-based architecture, state management, and API integration, with a foundational knowledge of
                            backend technologies like Spring Boot and PostgreSQL, allowing me to contribute to end-to-end solutions.
                            My goal is to secure a role with opportunities for professional growth and career advancement.
                        </p>
                    </AnimatedSection>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mt-8 w-full max-w-5xl">
                        <AnimatedSection delay={300} direction="left">
                            <Card className="hover:scale-105 transition-transform duration-300 hover:shadow-lg h-full">
                                <CardContent className="flex flex-col items-center justify-center p-6 h-full min-h-[160px]">
                                    <span className="text-4xl mb-2">👨‍🎓</span>
                                    <h4 className="font-semibold text-sm mb-1 text-foreground">HUST Graduate</h4>
                                    <p className="text-center text-xs text-muted-foreground leading-relaxed">
                                        Hanoi University of Science and Technology (08/2018 - 05/2023)<br />
                                        <strong className="text-foreground">Computer Engineering - Bachelor</strong>
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>

                        <AnimatedSection delay={450} direction="up">
                            <Card className="hover:scale-105 transition-transform duration-300 hover:shadow-lg h-full">
                                <CardContent className="flex flex-col items-center justify-center p-6 h-full min-h-[160px]">
                                    <span className="text-4xl mb-2">🌐</span>
                                    <h4 className="font-semibold text-sm mb-1 text-foreground">Language Proficiency</h4>
                                    <p className="text-center text-xs text-muted-foreground leading-relaxed">
                                        <strong className="text-foreground">TOEIC 600 • CEFR - B1</strong><br />
                                        Professional communication in international & cross-functional teams
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>

                        <AnimatedSection delay={600} direction="up">
                            <Card className="hover:scale-105 transition-transform duration-300 hover:shadow-lg h-full">
                                <CardContent className="flex flex-col items-center justify-center p-6 h-full min-h-[160px]">
                                    <span className="text-4xl mb-2">⚡</span>
                                    <h4 className="font-semibold text-sm mb-1 text-foreground">Engineering Breadth</h4>
                                    <p className="text-center text-xs text-muted-foreground leading-relaxed">
                                        <strong className="text-foreground">4+ Years Experience</strong><br />
                                        Backend Microservices (Spring Boot, Kafka) & Modern Web (Vue, React, Angular)
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>

                        <AnimatedSection delay={750} direction="right">
                            <Card className="hover:scale-105 transition-transform duration-300 hover:shadow-lg h-full">
                                <CardContent className="flex flex-col items-center justify-center p-6 h-full min-h-[160px]">
                                    <span className="text-4xl mb-2">🚀</span>
                                    <h4 className="font-semibold text-sm mb-1 text-foreground">Career Objective</h4>
                                    <p className="text-center text-xs text-muted-foreground leading-relaxed">
                                        Deliver robust, high-performance systems and drive continuous professional excellence
                                    </p>
                                </CardContent>
                            </Card>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
        </section>
    )
}
