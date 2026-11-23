"use client"

import { useRef, useState, useCallback } from "react"
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion"
import {
  Activity,
  Cloud,
  Code2,
  Cpu,
  Database,
  Server,
  Terminal,
} from "lucide-react"

type Skill = {
  title: string
  icon: string
  content: string[]
}

type SkillsSectionProps = {
  skills: Skill[]
}

const iconMap: Record<string, React.ElementType> = {
  code: Code2,
  cpu: Cpu,
  database: Database,
  server: Server,
  activity: Activity,
  cloud: Cloud,
  terminal: Terminal,
}

/** Scroll distance (in viewport heights) given to each category. */
const STEP_VH = 0.8

const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.035, delayChildren: 0.05 } },
}

const tileVariants = {
  hidden: { opacity: 0, y: 14, scale: 0.96 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] as const },
  },
}

export default function SkillsSection({ skills }: SkillsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState(0)

  const count = Math.max(1, skills.length)
  const current = skills[active]
  const CurrentIcon = current ? iconMap[current.icon] || Code2 : Code2
  const total = skills.reduce((sum, s) => sum + s.content.length, 0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  })

  const barScale = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 30,
    mass: 0.2,
  })

  // Equal scroll segment per category
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    const next = Math.min(count - 1, Math.max(0, Math.floor(p * count)))
    setActive((prev) => (prev === next ? prev : next))
  })

  // Clicking a category scrolls to the middle of its segment
  const goTo = useCallback(
    (i: number) => {
      const el = sectionRef.current
      if (!el) return
      const distance = el.offsetHeight - window.innerHeight
      const top = el.getBoundingClientRect().top + window.scrollY
      window.scrollTo({
        top: top + ((i + 0.5) / count) * distance,
        behavior: "smooth",
      })
    },
    [count]
  )

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="relative bg-[#f8f8fa] text-[#17171b]"
      style={{ height: `${100 + count * STEP_VH * 100}vh` }}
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
        <div className="mx-auto flex min-h-0 w-full max-w-[1440px] flex-1 flex-col px-5 pb-6 sm:px-10 lg:px-16 lg:pb-8">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-4 shrink-0 lg:mb-6"
          >
            <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-gray-500">
              <span className="mr-2 text-black">//</span>
              Expertise
            </p>

            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="text-3xl font-bold tracking-[-1.5px] sm:text-4xl lg:text-5xl">
                  Skills <span className="text-[#99999f]">& Technologies</span>
                </h2>
                <p className="mt-2 hidden max-w-2xl text-sm leading-6 text-gray-500 sm:block sm:text-base">
                  The tools and engineering practices I use to build intelligent
                  applications and scalable systems. Scroll to explore.
                </p>
              </div>

              <div className="hidden items-center gap-4 sm:flex">
                <span className="text-xs font-medium text-gray-400">
                  {String(total).padStart(2, "0")} TECHNOLOGIES
                </span>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold tabular-nums tracking-[-2px]">
                    {String(active + 1).padStart(2, "0")}
                  </span>
                  <span className="text-xs font-medium text-gray-400">
                    / {String(count).padStart(2, "0")}
                  </span>
                </div>
              </div>
            </div>

            {/* Scroll progress */}
            <div className="relative mt-4 h-px w-full bg-black/10">
              <motion.div
                style={{ scaleX: barScale }}
                className="absolute inset-0 origin-left bg-[#17171b]"
              />
            </div>
          </motion.div>

          {/* Panel */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative min-h-0 flex-1 overflow-hidden rounded-[28px] bg-gradient-to-br from-[#f0f0f3] via-[#e9e9ed] to-[#d2d3d9] p-3 sm:p-5 lg:rounded-[32px] lg:p-6"
          >
            {/* Soft ambient glow */}
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-white/60 blur-3xl"
              animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.35, 0.6] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative grid h-full min-h-0 gap-3 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-6">
              {/* ───────── Category selector ───────── */}
              <div
                role="tablist"
                aria-label="Skill categories"
                className="-mx-1 flex shrink-0 gap-2 overflow-x-auto px-1 pb-1 lg:mx-0 lg:flex-col lg:justify-center lg:gap-2 lg:overflow-visible lg:px-0 lg:pb-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {skills.map((category, i) => {
                  const Icon = iconMap[category.icon] || Code2
                  const isActive = i === active

                  return (
                    <button
                      key={category.title}
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => goTo(i)}
                      className={`group relative flex shrink-0 items-center gap-3 rounded-2xl px-3.5 py-2.5 text-left transition-colors duration-300 lg:w-full lg:gap-4 lg:px-5 lg:py-3.5 ${
                        isActive
                          ? "text-white"
                          : "text-[#17171b] hover:bg-white/60"
                      }`}
                    >
                      {isActive && (
                        <motion.span
                          layoutId="skills-active-pill"
                          transition={{
                            type: "spring",
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-0 rounded-2xl bg-[#17171b] shadow-lg"
                        />
                      )}

                      <span
                        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border transition-colors duration-300 ${
                          isActive
                            ? "border-white/20 bg-white/10 text-white"
                            : "border-black/10 bg-white/60 text-black group-hover:border-black/20"
                        }`}
                      >
                        <Icon size={17} strokeWidth={2} />
                      </span>

                      <span className="relative min-w-0 flex-1">
                        <span className="block whitespace-nowrap text-sm font-semibold tracking-tight lg:whitespace-normal lg:text-[15px]">
                          {category.title}
                        </span>
                      </span>

                      <span
                        className={`relative hidden text-xs font-medium tabular-nums sm:block ${
                          isActive ? "text-white/60" : "text-gray-400"
                        }`}
                      >
                        {String(category.content.length).padStart(2, "0")}
                      </span>
                    </button>
                  )
                })}
              </div>

              {/* ───────── Skills panel ───────── */}
              <div className="relative min-h-0 overflow-hidden rounded-[22px] border border-white/60 bg-white/50 shadow-[0_8px_40px_rgba(0,0,0,0.06)] backdrop-blur-2xl lg:rounded-[24px]">
                <div className="h-full overflow-y-auto p-4 sm:p-6 lg:p-8 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  <AnimatePresence mode="wait">
                    {current && (
                      <motion.div
                        key={active}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -12 }}
                        transition={{ duration: 0.25 }}
                        className="relative"
                      >
                        {/* Watermark index */}
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute -right-2 -top-6 select-none text-[100px] font-bold leading-none tracking-[-5px] text-black/[0.04] sm:text-[140px]"
                        >
                          {String(active + 1).padStart(2, "0")}
                        </span>

                        {/* Header */}
                        <div className="relative flex items-center gap-4">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#17171b] text-white shadow-lg sm:h-12 sm:w-12">
                            <CurrentIcon size={22} strokeWidth={2} />
                          </div>
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-[2px] text-gray-500">
                              Category {String(active + 1).padStart(2, "0")}
                            </p>
                            <h3 className="text-xl font-bold tracking-tight sm:text-2xl">
                              {current.title}
                            </h3>
                          </div>
                        </div>

                        <div className="relative my-4 h-px bg-black/10 lg:my-6" />

                        {/* Skill tiles */}
                        <motion.ul
                          variants={listVariants}
                          initial="hidden"
                          animate="show"
                          className="relative grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3"
                        >
                          {current.content.map((skill, i) => (
                            <motion.li
                              key={skill}
                              variants={tileVariants}
                              whileHover={{ y: -4 }}
                              transition={{
                                type: "spring",
                                stiffness: 300,
                                damping: 20,
                              }}
                              className="group flex cursor-default items-center gap-3 rounded-xl border border-black/[0.09] bg-white/60 px-3 py-2.5 transition-colors duration-300 hover:border-[#17171b] hover:bg-[#17171b] hover:shadow-[0_14px_30px_rgba(0,0,0,0.15)] sm:px-4 sm:py-3"
                            >
                              <span className="text-[10px] font-semibold tabular-nums text-gray-400 transition-colors duration-300 group-hover:text-white/50">
                                {String(i + 1).padStart(2, "0")}
                              </span>
                              <span className="min-w-0 text-[13px] font-semibold leading-tight text-black/75 transition-colors duration-300 group-hover:text-white sm:text-sm">
                                {skill}
                              </span>
                            </motion.li>
                          ))}
                        </motion.ul>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}