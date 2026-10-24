"use client"

import { useState } from "react"
import Link from "next/link"
import { Github, Linkedin, Mail, MapPin, Phone, Globe, Send, CheckCircle2 } from "lucide-react"

import { Button } from "@/components/ui/button"
import { AnimatedSection } from "@/components/animated-section"
import { StaggeredContainer } from "@/components/staggered-container"

export function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    })
    const [isSubmitted, setIsSubmitted] = useState(false)
    const [error, setError] = useState("")

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setError("")

        const trimmedName = formData.name.trim()
        const trimmedEmail = formData.email.trim()
        const trimmedMessage = formData.message.trim()

        if (!trimmedName || !trimmedEmail || !trimmedMessage) {
            setError("Please fill out all fields before submitting.")
            return
        }

        // Email format validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        if (!emailRegex.test(trimmedEmail)) {
            setError("Please enter a valid email address.")
            return
        }

        // Safely construct mailto URL with encoded parameters
        const subject = encodeURIComponent(`Portfolio Message from ${trimmedName}`)
        const body = encodeURIComponent(
            `Name: ${trimmedName}\nEmail: ${trimmedEmail}\n\nMessage:\n${trimmedMessage}`
        )
        const mailtoUrl = `mailto:chung.lnt20062000@gmail.com?subject=${subject}&body=${body}`

        window.location.href = mailtoUrl
        setIsSubmitted(true)
    }

    return (
        <section id="contact" className="w-full py-12 md:py-24 lg:py-32" style={{ justifyItems: "center" }}>
            <div className="container px-4 sm:px-6 lg:px-8 flex justify-center items-center">
                <div className="mx-auto flex max-w-[58rem] flex-col items-center justify-center gap-4 text-center">
                    <AnimatedSection direction="scale">
                        <h2 className="text-2xl font-bold leading-[1.1] sm:text-3xl md:text-4xl lg:text-5xl">Get in Touch</h2>
                    </AnimatedSection>

                    <AnimatedSection delay={200} direction="fade">
                        <p className="max-w-[100%] leading-normal text-muted-foreground sm:text-lg sm:leading-7">
                            Feel free to reach out if you have opportunities, technical questions, or want to connect.
                        </p>
                    </AnimatedSection>
                </div>
            </div>

            <div className="mx-auto grid max-w-5xl gap-8 mt-8 grid-cols-1 md:grid-cols-2 px-4 sm:px-6 lg:px-8">
                <AnimatedSection delay={400} direction="left">
                    <div className="flex flex-col gap-4">
                        <h3 className="text-xl font-bold">Contact Information</h3>
                        <div className="flex items-center gap-3">
                            <Phone className="h-5 w-5 text-primary shrink-0" />
                            <a href="tel:0345973150" className="hover:underline text-foreground">
                                0345973150
                            </a>
                        </div>
                        <div className="flex items-center gap-3">
                            <Mail className="h-5 w-5 text-primary shrink-0" />
                            <a href="mailto:chung.lnt20062000@gmail.com" className="hover:underline text-foreground">
                                chung.lnt20062000@gmail.com
                            </a>
                        </div>
                        <div className="flex items-center gap-3">
                            <MapPin className="h-5 w-5 text-primary shrink-0" />
                            <span className="text-foreground">Yên Xá, Thanh Liệt, Hà Nội, Vietnam</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <Globe className="h-5 w-5 text-primary shrink-0" />
                            <a
                                href="https://chunglnt-portfolio-web.vercel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="hover:underline text-foreground"
                            >
                                https://chunglnt-portfolio-web.vercel.app
                            </a>
                        </div>

                        <StaggeredContainer staggerDelay={100} baseDelay={600}>
                            <div className="flex items-center gap-3 pt-2">
                                <Link href="https://github.com/chungTA0609" target="_blank" rel="noopener noreferrer">
                                    <Button variant="outline" size="icon" className="hover:scale-110 transition-transform">
                                        <Github className="h-5 w-5" />
                                        <span className="sr-only">GitHub</span>
                                    </Button>
                                </Link>
                                <Link href="https://linkedin.com/in/chunglnt0609" target="_blank" rel="noopener noreferrer">
                                    <Button variant="outline" size="icon" className="hover:scale-110 transition-transform">
                                        <Linkedin className="h-5 w-5" />
                                        <span className="sr-only">LinkedIn</span>
                                    </Button>
                                </Link>
                                <Link href="https://chunglnt-portfolio-web.vercel.app" target="_blank" rel="noopener noreferrer">
                                    <Button variant="outline" size="icon" className="hover:scale-110 transition-transform">
                                        <Globe className="h-5 w-5" />
                                        <span className="sr-only">Portfolio</span>
                                    </Button>
                                </Link>
                            </div>
                        </StaggeredContainer>
                    </div>
                </AnimatedSection>

                <AnimatedSection delay={600} direction="right">
                    <div className="flex flex-col gap-4">
                        <h3 className="text-xl font-bold">Send a Message</h3>
                        {isSubmitted ? (
                            <div className="p-6 border rounded-lg bg-primary/10 text-center flex flex-col items-center gap-3">
                                <CheckCircle2 className="h-10 w-10 text-primary" />
                                <h4 className="font-semibold text-lg text-foreground">Message Ready</h4>
                                <p className="text-sm text-muted-foreground">
                                    Your email client has been opened to send this message. Thank you for connecting!
                                </p>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    onClick={() => {
                                        setIsSubmitted(false)
                                        setFormData({ name: "", email: "", message: "" })
                                    }}
                                >
                                    Send Another Message
                                </Button>
                            </div>
                        ) : (
                            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                                {error && (
                                    <div className="p-3 text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-md">
                                        {error}
                                    </div>
                                )}
                                <div>
                                    <label htmlFor="contact-name" className="sr-only">Your Name</label>
                                    <input
                                        id="contact-name"
                                        name="name"
                                        required
                                        maxLength={100}
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all hover:border-primary/50"
                                        placeholder="Your Name"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-email" className="sr-only">Your Email</label>
                                    <input
                                        id="contact-email"
                                        name="email"
                                        type="email"
                                        required
                                        maxLength={120}
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all hover:border-primary/50"
                                        placeholder="Your Email"
                                    />
                                </div>
                                <div>
                                    <label htmlFor="contact-message" className="sr-only">Your Message</label>
                                    <textarea
                                        id="contact-message"
                                        name="message"
                                        required
                                        maxLength={2000}
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="flex min-h-[120px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 transition-all hover:border-primary/50"
                                        placeholder="Your Message (max 2000 characters)"
                                    />
                                </div>
                                <Button type="submit" className="hover:scale-105 transition-transform flex items-center gap-2">
                                    <Send className="h-4 w-4" />
                                    Send Message
                                </Button>
                            </form>
                        )}
                    </div>
                </AnimatedSection>
            </div>
        </section>
    )
}
