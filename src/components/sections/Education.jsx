import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Award, Trophy, ExternalLink } from "lucide-react"
import { education, certifications, awards } from "@/data/portfolio"


export default function EducationSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2,
            },
        },
    }

    const cardVariants = {
        hidden: { y: 50, opacity: 0, rotateX: -10 },
        visible: {
            y: 0,
            opacity: 1,
            rotateX: 0,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15,
            },
        },
    }

    return (
        <section id="education" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="space-y-12"
                >
                    <motion.div variants={cardVariants} className="text-center">
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">
                            Education & Certifications
                        </h2>
                        <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                            An MSc in Data Analytics, an engineering degree, and six Microsoft certifications across Azure, Fabric, Power BI and AI.
                        </p>
                    </motion.div>

                    {/* Education */}
                    <div className="space-y-8">
                        <motion.h3 variants={cardVariants} className="font-heading text-2xl font-semibold text-primary text-center">
                            Academic Background
                        </motion.h3>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                            {education.map((edu, index) => (
                                <motion.div
                                    key={index}
                                    variants={cardVariants}
                                    whileHover={{ scale: 1.02, rotateY: 3 }}
                                    className="perspective-1000"
                                >
                                    <Card className="p-6 bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 h-full">
                                        <div className="space-y-4">
                                            <div className="flex items-start  gap-4">
                                                <div className="h-10 w-10 rounded-md bg-primary/10 mt-2 flex items-center justify-center shrink-0">
                                                    <GraduationCap className="h-5 w-5 text-primary" />
                                                </div>
                                                <div className="flex-1">
                                                    <h4 className="font-heading text-xl font-semibold text-primary">{edu.degree}</h4>
                                                    <p className="font-body text-foreground font-medium">{edu.institution}</p>
                                                    <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                                                        <span>{edu.period}</span>
                                                        {edu.grade && <span>Grade: {edu.grade}</span>}
                                                    </div>
                                                </div>
                                            </div>

                                            <p className="font-body text-muted-foreground text-pretty">{edu.description}</p>

                                            <div>
                                                <h5 className="font-body text-sm font-medium text-foreground mb-2">Highlights:</h5>
                                                <div className="flex flex-wrap gap-2">
                                                    {edu.highlights.map((course) => (
                                                        <Badge key={course} variant="outline" className="text-xs">
                                                            {course}
                                                        </Badge>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* Certifications */}
                    <div className="space-y-8">
                        <motion.h3 variants={cardVariants} className="font-heading text-2xl font-semibold text-primary text-center">
                            Microsoft Certifications
                        </motion.h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {certifications.map((cert) => {
                                const Wrapper = cert.link ? "a" : "div"
                                return (
                                    <motion.div
                                        key={cert.code}
                                        variants={cardVariants}
                                        whileHover={{ scale: 1.05, rotateZ: 2 }}
                                        className="perspective-1000"
                                    >
                                        <Wrapper {...(cert.link ? { href: cert.link, target: "_blank", rel: "noopener noreferrer" } : {})}>
                                            <Card className="p-6 h-full bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 text-center">
                                                <div className="space-y-3">
                                                    <div className="flex justify-center">
                                                        <div className="p-3 rounded-full bg-accent/10">
                                                            <Award className="h-8 w-8 text-accent" />
                                                        </div>
                                                    </div>
                                                    <div>
                                                        <Badge variant="secondary" className="mb-2">{cert.code}</Badge>
                                                        <h4 className="font-heading text-lg font-semibold text-primary">{cert.name}</h4>
                                                        <p className="font-body text-muted-foreground">{cert.issuer}</p>
                                                        {cert.link && (
                                                            <p className="font-body text-sm text-primary mt-2 inline-flex items-center gap-1">
                                                                View credential <ExternalLink className="h-3 w-3" />
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                            </Card>
                                        </Wrapper>
                                    </motion.div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Awards */}
                    {awards.length > 0 && (
                        <div className="space-y-8">
                            <motion.h3 variants={cardVariants} className="font-heading text-2xl font-semibold text-primary text-center">
                                Awards & Honours
                            </motion.h3>
                            <div className="grid grid-cols-1 gap-6 max-w-3xl mx-auto">
                                {awards.map((award) => (
                                    <motion.div key={award.name} variants={cardVariants} whileHover={{ scale: 1.02 }}>
                                        <Card className="p-6 bg-card/50 backdrop-blur-sm border-accent/30 hover:border-accent/60 transition-all duration-300">
                                            <div className="flex items-start gap-4">
                                                <div className="p-3 rounded-full bg-accent/10 shrink-0">
                                                    <Trophy className="h-7 w-7 text-accent" />
                                                </div>
                                                <div>
                                                    <h4 className="font-heading text-lg font-semibold text-primary">{award.name}</h4>
                                                    <p className="font-body text-foreground font-medium">{award.issuer}</p>
                                                    <p className="font-body text-sm text-muted-foreground mt-1 text-pretty">{award.description}</p>
                                                </div>
                                            </div>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    )}
                </motion.div>
            </div>
        </section>
    )
}
