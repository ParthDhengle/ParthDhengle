"use client"

import { useCallback, useLayoutEffect, useRef, useState } from "react"
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion"
import Image from "next/image"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { ArrowUpRight, Github, ExternalLink } from "lucide-react"

interface Project {
  name: string
  tagline: string
  description: string
  image?: string
  tech: string[]
  status: string
  github?: string
  live_link?: string
}

type ProjectsSectionProps = {
  projects: Project[]
}

/** Extra scroll (as a fraction of viewport height) held at each end. */
const DWELL_VH = 0.2

const clamp = (v: number, min: number, max: number) =>
  Math.min(Math.max(v, min), max)

function ProjectCard({
  project,
  focused,
}: {
  project: Project
  focused: boolean
}) {
  return (
    <motion.div
      animate={{
        opacity: focused ? 1 : 0.6,
        scale: focused ? 1 : 0.97,
      }}
      whileHover={{ y: -5, opacity: 1 }}
      transition={{ type: "spring", stiffness: 260, damping: 26 }}
      className="h-full w-[82vw] shrink-0 sm:w-[440px] lg:w-[500px]"
    >
      <Card className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-black/[0.09] bg-white/55 shadow-[0_4px_20px_rgba(0,0,0,0.025)] backdrop-blur-sm transition-all duration-300 hover:border-black/20 hover:bg-white/80 hover:shadow-[0_14px_38px_rgba(0,0,0,0.08)]">
        {/* Project image */}
        <div className="relative h-40 shrink-0 overflow-hidden bg-[#e9e9ed] sm:h-48 lg:h-56">
          <Image
            src={project.image || "/placeholder.svg"}
            alt={project.name}
            fill
            sizes="(max-width: 768px) 82vw, 500px"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
          />

          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60" />

          <span className="absolute right-3 top-3 rounded-full border border-white/40 bg-white/65 px-3 py-1 text-[10px] font-semibold text-black backdrop-blur-xl sm:text-xs">
            {project.status}
          </span>
        </div>

        {/* Project details */}
        <CardHeader className="space-y-1.5 p-4 sm:p-6 sm:pb-3">
          <CardTitle className="line-clamp-1 text-lg font-bold tracking-tight sm:text-xl">
            {project.name}
          </CardTitle>
          <CardDescription className="line-clamp-2 text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
            {project.tagline}
          </CardDescription>
        </CardHeader>

        <CardContent className="min-h-0 flex-1 overflow-hidden px-4 pb-2 sm:px-6">
          <div className="flex flex-wrap gap-1.5 sm:gap-2">
            {project.tech.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-black/[0.08] bg-white/60 px-2.5 py-1 text-[10px] font-medium text-black/65 sm:px-3 sm:text-xs"
              >
                {tag}
              </span>
            ))}
          </div>
        </CardContent>

        {/* Actions */}
        <CardFooter className="flex items-center justify-between gap-2 p-4 pt-2 sm:p-6 sm:pt-3">
          <Dialog>
            <DialogTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="h-9 rounded-lg border-black/15 bg-white/50 px-4 text-xs text-black hover:bg-black hover:text-white"
              >
                View Details
                <ArrowUpRight className="ml-1.5 h-4 w-4" />
              </Button>
            </DialogTrigger>

            <DialogContent
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="flex max-h-[88vh] w-[95vw] flex-col overflow-hidden rounded-2xl border-black/10 bg-[#f8f8fa] p-0 sm:max-w-[850px]"
            >
              <DialogHeader className="shrink-0 border-b border-black/[0.08] px-6 pb-4 pt-6">
                <DialogTitle className="text-xl font-bold">
                  {project.name}
                </DialogTitle>
                <DialogDescription>{project.tagline}</DialogDescription>
              </DialogHeader>

              <div
                data-lenis-prevent
                className="min-h-0 flex-1 space-y-4 overflow-y-auto overscroll-contain px-6 py-5"
              >
                <div className="relative h-[200px] overflow-hidden rounded-xl bg-[#e9e9ed] sm:h-[320px]">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.name}
                    fill
                    sizes="90vw"
                    className="object-cover"
                  />
                </div>

                <p className="text-sm leading-7 text-gray-600">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-black/10 bg-white px-3 py-1.5 text-xs font-medium text-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {(project.github || project.live_link) && (
                <div className="flex shrink-0 flex-wrap justify-end gap-2 border-t border-black/[0.08] bg-[#f8f8fa] px-6 py-4">
                  {project.github && (
                    <Button variant="outline" size="sm" asChild>
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github className="mr-2 h-4 w-4" />
                        GitHub
                      </a>
                    </Button>
                  )}

                  {project.live_link && (
                    <Button size="sm" asChild>
                      <a
                        href={project.live_link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </DialogContent>
          </Dialog>

          <div className="flex items-center gap-1">
            {project.github && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} GitHub repository`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>GitHub Repository</TooltipContent>
              </Tooltip>
            )}

            {project.live_link && (
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" size="icon" className="h-8 w-8" asChild>
                    <a
                      href={project.live_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} live demo`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Live Demo</TooltipContent>
              </Tooltip>
            )}
          </div>
        </CardFooter>
      </Card>
    </motion.div>
  )
}

export default function ProjectsSection({ projects }: ProjectsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  // Measured geometry. The ref feeds the scroll transforms,
  // the state feeds the section height.
  const metrics = useRef({ travel: 0, dwell: 0 })
  const [scrollDistance, setScrollDistance] = useState(0)
  const [active, setActive] = useState(0)

  const measure = useCallback(() => {
    const track = trackRef.current
    if (!track) return
    const travel = Math.max(0, track.scrollWidth - window.innerWidth)
    const dwell = window.innerHeight * DWELL_VH
    metrics.current = { travel, dwell }
    setScrollDistance(travel + dwell * 2)
  }, [])

  useLayoutEffect(() => {
    measure()
    const ro = new ResizeObserver(measure)
    if (trackRef.current) ro.observe(trackRef.current)
    window.addEventListener("resize", measure)
    return () => {
      ro.disconnect()
      window.removeEventListener("resize", measure)
    }
  }, [measure, projects.length])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  // Pixels travelled horizontally: 0 during the first dwell,
  // 1:1 with vertical scroll in the middle, held at max during the last dwell.
  const rawX = useTransform(scrollYProgress, (p) => {
    const { travel, dwell } = metrics.current
    const total = travel + dwell * 2
    return -clamp(p * total - dwell, 0, travel)
  })

  const x = useSpring(rawX, { stiffness: 140, damping: 28, mass: 0.2 })

  // 0 → 1 across the actual horizontal movement (ignores the dwell zones)
  const travelProgress = useTransform(scrollYProgress, (p) => {
    const { travel, dwell } = metrics.current
    const total = travel + dwell * 2
    if (travel === 0) return 0
    return clamp((p * total - dwell) / travel, 0, 1)
  })

  const barScale = useSpring(travelProgress, {
    stiffness: 140,
    damping: 28,
    mass: 0.2,
  })

  useMotionValueEvent(travelProgress, "change", (v) => {
    const next =
      projects.length > 1 ? Math.round(v * (projects.length - 1)) : 0
    setActive((prev) => (prev === next ? prev : next))
  })

  const scrollToProject = (i: number) => {
    const el = sectionRef.current
    if (!el) return
    const { travel, dwell } = metrics.current
    const fraction = projects.length > 1 ? i / (projects.length - 1) : 0
    const top = el.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: top + dwell + fraction * travel,
      behavior: "smooth",
    })
  }

  return (
    <TooltipProvider>
      <section
        id="projects"
        ref={sectionRef}
        className="relative bg-[#f8f8fa] text-[#17171b]"
        style={{ height: `calc(100vh + ${scrollDistance}px)` }}
      >
        {/* Same subtle background texture as the other sections */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(135deg, #777 0px, #777 1px, transparent 1px, transparent 4px)",
          }}
        />

        {/* Pinned viewport */}
        <div className="sticky top-0 z-10 flex h-screen flex-col overflow-hidden pt-20">
          {/* Section heading */}
          <div className="mx-auto w-full max-w-[1440px] shrink-0 px-5 pb-5 sm:px-10 lg:px-16 lg:pb-7">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-500">
                <span className="mr-2 text-black">//</span>
                Selected Work
              </p>

              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <h2 className="text-3xl font-bold tracking-[-1.5px] sm:text-4xl lg:text-5xl">
                    Projects & Experiments
                  </h2>
                  <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-500 sm:text-base">
                    A selection of systems, applications, and ideas I&apos;ve
                    worked on. Scroll to explore.
                  </p>
                </div>

                <div className="hidden items-baseline gap-2 sm:flex">
                  <span className="text-4xl font-bold tabular-nums tracking-[-2px]">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium text-gray-400">
                    / {String(projects.length).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Horizontal track: one row, identical gap between every card */}
          <div className="min-h-0 flex-1 overflow-hidden">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex h-full w-max items-stretch gap-5 pb-4 pl-5 pr-5 will-change-transform sm:gap-6 sm:pl-10 sm:pr-10 lg:pl-16 lg:pr-16 min-[1440px]:pl-[calc((100vw-1440px)/2+4rem)] min-[1440px]:pr-[calc((100vw-1440px)/2+4rem)]"
            >
              {projects.map((project, i) => (
                <ProjectCard
                  key={project.name}
                  project={project}
                  focused={i === active}
                />
              ))}
            </motion.div>
          </div>

          {/* Progress + dots */}
          <div className="mx-auto w-full max-w-[1440px] shrink-0 px-5 pb-6 pt-2 sm:px-10 lg:px-16">
            <div className="flex items-center gap-4">
              <div className="relative h-px flex-1 bg-black/10">
                <motion.div
                  style={{ scaleX: barScale }}
                  className="absolute inset-0 origin-left bg-[#17171b]"
                />
              </div>

              <div className="flex items-center gap-1">
                {projects.map((p, i) => (
                  <button
                    key={p.name}
                    onClick={() => scrollToProject(i)}
                    aria-label={`Go to ${p.name}`}
                    className="group flex h-6 w-4 items-center justify-center"
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        i === active
                          ? "h-2 w-2 bg-[#17171b]"
                          : "h-1.5 w-1.5 bg-black/20 group-hover:bg-black/50"
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </TooltipProvider>
  )
}