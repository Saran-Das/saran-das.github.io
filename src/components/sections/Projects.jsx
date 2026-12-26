import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Github, Play } from "lucide-react"
import { projects, projectCategories as categories } from "@/data/portfolio"

export default function ProjectsSection() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })
    const [selectedCategory, setSelectedCategory] = useState("All")
    const [selectedProject, setSelectedProject] = useState(null)

    const filteredProjects =
        selectedCategory === "All" ? projects : projects.filter((project) => project.category === selectedCategory)

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1,
            },
        },
    }

    const cardVariants = {
        hidden: { y: 50, opacity: 0, scale: 0.9 },
        visible: {
            y: 0,
            opacity: 1,
            scale: 1,
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 15,
            },
        },
    }

    return (
        <section id="projects" className="py-20 relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    ref={ref}
                    initial="hidden"
                    animate={isInView ? "visible" : "hidden"}
                    variants={containerVariants}
                    className="space-y-12"
                >
                    <motion.div variants={cardVariants} className="text-center">
                        <h2 className="font-heading text-3xl md:text-4xl font-bold text-primary mb-4">Featured Projects</h2>
                        <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
                            Data engineering, business intelligence and machine learning projects from my MSc and beyond.
                        </p>
                    </motion.div>

                    {/* Category Filter */}
                    <motion.div variants={cardVariants} className="flex flex-wrap justify-center gap-2">
                        {categories.map((category) => (
                            <Button
                                key={category}
                                variant={selectedCategory === category ? "default" : "outline"}
                                size="sm"
                                onClick={() => setSelectedCategory(category)}
                                className="transition-all duration-300"
                            >
                                {category}
                            </Button>
                        ))}
                    </motion.div>

                    {/* Projects Grid */}
                    <motion.div variants={containerVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {filteredProjects.map((project, index) => (
                            <motion.div
                                key={project.title}
                                variants={cardVariants}
                                whileHover={{ y: -10, rotateY: 5 }}
                                className="perspective-1000"
                            >
                                <Card
                                    className="overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/40 transition-all duration-300 group cursor-pointer"
                                    onClick={() => setSelectedProject(project)}
                                >
                                    {/* Project Image */}
                                    <div className="relative overflow-hidden">
                                        <ProjectCover project={project} className="h-48 transition-transform duration-300 group-hover:scale-110" />
                                        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                            <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                                                {project.demo && (
                                                    <Button size="sm" variant="secondary" asChild>
                                                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                                                            <Play className="h-4 w-4 mr-1" />
                                                            Demo
                                                        </a>
                                                    </Button>
                                                )}
                                                {project.github && (
                                                    <Button size="sm" variant="outline" asChild>
                                                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                                                            <Github className="h-4 w-4 mr-1" />
                                                            Code
                                                        </a>
                                                    </Button>
                                                )}
                                                {!project.demo && !project.github && (
                                                    <span className="text-xs text-foreground/80">Click for details</span>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Project Content */}
                                    <div className="p-4 space-y-4">
                                        <div>
                                            <div className="flex items-center justify-between mb-2">
                                                <h3 className="font-heading text-xl font-semibold text-primary">{project.title}</h3>
                                                <Badge variant="secondary" className="text-xs">
                                                    {project.category}
                                                </Badge>
                                            </div>
                                            <p className="font-body text-muted-foreground text-sm text-pretty line-clamp-2">
                                                {project.description}
                                            </p>
                                        </div>

                                        <div>
                                            <h4 className="font-body text-sm font-medium text-foreground mb-2">Key Features:</h4>
                                            <ul className="space-y-1">
                                                {project.features.map((feature, i) => (
                                                    <li key={i} className="font-body text-xs text-muted-foreground flex items-start">
                                                        <span className="text-primary mr-2">•</span>
                                                        {feature}
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>

                                        <div className="flex flex-wrap gap-1">
                                            {project.technologies.map((tech) => (
                                                <Badge key={tech} variant="outline" className="text-xs">
                                                    {tech}
                                                </Badge>
                                            ))}
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </motion.div>
                </motion.div>
            </div>

            {/* Dialog popup for project details */}
            <Dialog open={!!selectedProject} onOpenChange={(open) => !open && setSelectedProject(null)}>
                <DialogContent className="md:max-w-5xl max-h-[90vh] overflow-y-auto">
                    {selectedProject && (
                        <>
                            <DialogHeader>
                                <div className="flex items-center justify-between mb-2">
                                    <DialogTitle className="text-2xl font-heading">{selectedProject.title}</DialogTitle>
                                    <Badge variant="secondary" className="mr-6">{selectedProject.category}</Badge>
                                </div>
                            </DialogHeader>

                            <div className="space-y-6">
                                {/* Project Image */}
                                <div className="relative overflow-hidden rounded-lg">
                                    <ProjectCover project={selectedProject} className="h-56" />
                                </div>

                                {/* Full Description */}
                                <div>
                                    <h3 className="font-heading text-lg font-semibold mb-2">Description</h3>
                                    <DialogDescription className="font-body text-base text-muted-foreground">
                                        {selectedProject.description}
                                    </DialogDescription>
                                </div>

                                {/* Key Features */}
                                <div>
                                    <h3 className="font-heading text-lg font-semibold mb-3">Key Features</h3>
                                    <ul className="space-y-2">
                                        {selectedProject.features.map((feature, i) => (
                                            <li key={i} className="font-body text-sm text-muted-foreground flex items-start">
                                                <span className="text-primary mr-2 font-bold">•</span>
                                                {feature}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Technologies */}
                                <div>
                                    <h3 className="font-heading text-lg font-semibold mb-3">Technologies Used</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {selectedProject.technologies.map((tech) => (
                                            <Badge key={tech} variant="outline">
                                                {tech}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>

                                {/* Action Buttons */}
                                {(selectedProject.demo || selectedProject.github) && (
                                <div className="flex gap-3 pt-4">
                                    {selectedProject.demo && (
                                    <Button asChild className="flex-1">
                                        <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer">
                                            <Play className="h-4 w-4 mr-2" />
                                            View Demo
                                        </a>
                                    </Button>
                                    )}
                                    {selectedProject.github && (
                                    <Button variant="outline" asChild className="flex-1 bg-transparent">
                                        <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                                            <Github className="h-4 w-4 mr-2" />
                                            View Code
                                        </a>
                                    </Button>
                                    )}
                                </div>
                                )}
                            </div>
                        </>
                    )}
                </DialogContent>
            </Dialog>
        </section>
    )
}


function ProjectCover({ project, className = "" }) {
    if (project.image) {
        return <img src={project.image} alt={project.title} className={`w-full object-cover object-top ${className}`} />
    }
    const Icon = project.icon
    return (
        <div className={`w-full relative flex items-center justify-center bg-gradient-to-br from-primary/30 via-card to-accent/30 ${className}`}>
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "radial-gradient(currentColor 1px, transparent 1px)", backgroundSize: "18px 18px" }} />
            {Icon && <Icon className="relative h-16 w-16 text-primary drop-shadow-lg" aria-hidden="true" />}
        </div>
    )
}
