import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin } from "lucide-react"
import { Calendar01Icon } from "hugeicons-react"
import { Briefcase } from "lucide-react"
import { experiences } from "@/data/portfolio"


export default function ExperienceSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.3,
            },
        },
    }

    const cardVariants = {
        hidden: { x: -50, opacity: 0 },
        visible: {
            x: 0,
            opacity: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15,
            },
        },
    }

    return (
        <section id="experience" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="space-y-12"
                >
                    <motion.div variants={cardVariants} className="text-center">
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">Professional Experience</h2>
                        <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                            Three years at Tata Consultancy Services building enterprise data pipelines and business intelligence for global clients.
                        </p>
                    </motion.div>

                    <div className="relative">
                        {/* Timeline line */}
                        <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-accent transform md:-translate-x-1/2" />

                        <div className="space-y-12">
                            {experiences.map((exp, index) => (
                                <motion.div
                                    key={index}
                                    variants={cardVariants}
                                    className={`relative flex items-center ${index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
                                >
                                    {/* Timeline dot */}
                                    <div className="absolute left-4 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 z-10 animate-pulse-glow" />

                                    <div className={`w-full md:w-1/2 ${index % 2 === 0 ? "md:pr-8" : "md:pl-8"}`}>
                                        <motion.div
                                            whileHover={{ scale: 1.02, rotateY: index % 2 === 0 ? 2 : -2 }}
                                            className="ml-12 md:ml-0"
                                        >
                                            <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300">
                                                <div className="space-y-4">
                                                    <div className="flex items-start space-x-4">
                                                        <div>
                                                        <div className="h-10 w-10 mt-2 rounded-md bg-primary/10 flex items-center justify-center">
                                                            <Briefcase className="h-5 w-5 text-primary" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <h3 className="font-heading text-xl font-semibold text-primary">{exp.title}</h3>
                                                        <p className="font-body text-lg font-medium text-foreground">{exp.company}</p>
                                                        <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-muted-foreground">
                                                            <div className="flex items-center gap-1">
                                                                <Calendar01Icon className="h-4 w-4" />
                                                                {exp.period}
                                                            </div>
                                                            <div className="flex items-center gap-1">
                                                                <MapPin className="h-4 w-4" />
                                                                {exp.location}
                                                            </div>
                                                        </div>
                                                    </div>
                                                    </div>

                                                    <p className="font-body text-muted-foreground text-pretty">{exp.description}</p>

                                                    <div className="space-y-3">
                                                        <div>
                                                            <h4 className="font-body text-sm font-medium text-foreground mb-2">Key Achievements:</h4>
                                                            <ul className="space-y-1">
                                                                {exp.achievements.map((achievement, i) => (
                                                                    <li key={i} className="font-body text-sm text-muted-foreground flex items-start">
                                                                        <span className="text-primary mr-2">•</span>
                                                                        {achievement}
                                                                    </li>
                                                                ))}
                                                            </ul>
                                                        </div>

                                                        <div className="flex flex-wrap gap-2">
                                                            {exp.technologies.map((tech) => (
                                                                <Badge key={tech} variant="secondary" className="text-xs">
                                                                    {tech}
                                                                </Badge>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            </Card>
                                        </motion.div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    )
}
