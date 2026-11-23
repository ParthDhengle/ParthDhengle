"use client"

import { useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
} from "framer-motion"
import { Briefcase, ChevronDown } from "lucide-react"

interface Experience {
  role: string
  organization: string
  duration: string
  details: string[]
}

type ExperienceSectionProps = {
  experiences: Experience[]
}

const COLLAPSED_COUNT = 3

function ExperienceCard({
  item,
  index,
  active,
}: {
  item: Experience
  index: number
  active: boolean
}) {
  const [expanded, setExpanded] = useState(false)

  // Cursor-following spotlight
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const spotlight = useMotionTemplate`radial-gradient(320px circle at ${mouseX}px ${mouseY}px, rgba(23,23,27,0.06), transparent 70%)`

  const hasMore = item.details.length > COLLAPSED_COUNT
  const visible = item.details.slice(0, COLLAPSED_COUNT)
  const extra = item.details.slice(COLLAPSED_COUNT)

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -80px 0px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      animate={{ opacity: active ? 1 : 0.55 }}
      whileHover={{ y: -4, opacity: 1 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mouseX.set(e.clientX - rect.left)
        mouseY.set(e.clientY - rect.top)
      }}
      onMouseLeave={() => {
        mouseX.set(-200)
        mouseY.set(-200)
      }}
      className={`group relative overflow-hidden rounded-[24px] border bg-white/55 p-5 backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 sm:p-7
        ${
          active
            ? "border-black/20 bg-white/80 shadow-[0_14px_38px_rgba(0,0,0,0.08)]"
            : "border-black/[0.09] shadow-[0_4px_20px_rgba(0,0,0,0.025)] hover:border-black/20 hover:bg-white/80"
        }`}
    >
      {/* Spotlight */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      {/* Big index watermark */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-2 -top-4 select-none text-[96px] font-bold leading-none tracking-[-4px] text-black/[0.04] sm:text-[120px]"
      >
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className="relative">
        {/* Duration pill */}
        <span className="inline-flex items-center rounded-full border border-black/[0.08] bg-white/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-black/60 sm:text-xs">
          {item.duration}
        </span>

        <div className="mt-4 flex items-start gap-3">
          <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#17171b] text-white shadow-lg transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-105">
            <Briefcase className="h-4 w-4" />
          </div>
          <div>
            <h3 className="text-lg font-bold leading-tight tracking-tight sm:text-xl">
              {item.role}
            </h3>
            <p className="mt-1 text-sm font-medium text-gray-500">
              {item.organization}
            </p>
          </div>
        </div>

        {/* Details */}
        <ul className="mt-5 space-y-2.5 text-sm leading-6 text-gray-600">
          {visible.map((point, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-[#99999f]" />
              <span>{point}</span>
            </li>
          ))}

          <AnimatePresence initial={false}>
            {expanded &&
              extra.map((point, i) => (
                <motion.li
                  key={`extra-${i}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.3, delay: i * 0.05 }}
                  className="flex gap-3 overflow-hidden"
                >
                  <span className="mt-[10px] h-1 w-1 shrink-0 rounded-full bg-[#99999f]" />
                  <span>{point}</span>
                </motion.li>
              ))}
          </AnimatePresence>
        </ul>

        {hasMore && (
          <button
            onClick={() => setExpanded((v) => !v)}
            className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-black/15 bg-white/50 px-3 py-1.5 text-xs font-medium text-black transition-colors hover:bg-black hover:text-white"
          >
            {expanded ? "Show less" : `Show ${extra.length} more`}
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform duration-300 ${
                expanded ? "rotate-180" : ""
              }`}
            />
          </button>
        )}
      </div>
    </motion.div>
  )
}

export default function ExperienceSection({
  experiences,
}: ExperienceSectionProps) {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [activeIndex, setActiveIndex] = useState(0)

  // Timeline line fills with scroll
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 65%", "end 55%"],
  })
  const lineScale = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.25,
  })

  const scrollToCard = (i: number) => {
    document.getElementById(`exp-${i}`)?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    })
  }

  const active = experiences[activeIndex]

  return (
    <section
      id="experiences"
      className="relative bg-[#f8f8fa] text-[#17171b]"
    >
      {/* Same subtle background texture as Hero and Projects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(135deg, #777 0px, #777 1px, transparent 1px, transparent 4px)",
        }}
      />

      <div className="relative z-10 mx-auto grid max-w-[1440px] gap-10 px-5 py-20 sm:px-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16 lg:px-16 lg:py-28">
        {/* ───────── Left: pinned heading ───────── */}
        <div className="lg:sticky lg:top-28 lg:self-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-500">
              <span className="mr-2 text-black">//</span>
              Experience
            </p>

            <h2 className="text-3xl font-bold tracking-[-1.5px] sm:text-4xl lg:text-5xl">
              Professional
              <br />
              <span className="text-[#99999f]">Journey</span>
            </h2>

            <p className="mt-4 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
              The roles, teams and problems that shaped how I build.
            </p>
          </motion.div>

          {/* Live counter + index (desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-10 hidden max-w-sm border-t border-black/10 pt-6 lg:block"
          >
            <div className="flex items-baseline gap-2">
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.25 }}
                  className="text-5xl font-bold tracking-[-2px]"
                >
                  {String(activeIndex + 1).padStart(2, "0")}
                </motion.span>
              </AnimatePresence>
              <span className="text-sm font-medium text-gray-400">
                / {String(experiences.length).padStart(2, "0")}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
                className="mt-3 min-h-[48px]"
              >
                <p className="text-sm font-semibold">{active?.role}</p>
                <p className="text-xs text-gray-500">{active?.organization}</p>
              </motion.div>
            </AnimatePresence>

            {/* Clickable ticks */}
            <div className="mt-5 flex items-center gap-2">
              {experiences.map((exp, i) => (
                <button
                  key={i}
                  onClick={() => scrollToCard(i)}
                  aria-label={`Go to ${exp.role}`}
                  className="group relative h-6 flex-1 max-w-[56px]"
                >
                  <span
                    className={`absolute inset-x-0 top-1/2 -translate-y-1/2 rounded-full transition-all duration-300 ${
                      i === activeIndex
                        ? "h-1.5 bg-[#17171b]"
                        : "h-1 bg-black/15 group-hover:bg-black/40"
                    }`}
                  />
                </button>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ───────── Right: scrolling timeline ───────── */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-10">
          {/* Track */}
          <div className="absolute bottom-2 left-[11px] top-2 w-px bg-black/10 sm:left-[13px]" />
          {/* Progress fill */}
          <motion.div
            style={{ scaleY: lineScale }}
            className="absolute bottom-2 left-[11px] top-2 w-px origin-top bg-[#17171b] sm:left-[13px]"
          />

          <div className="space-y-6 lg:space-y-10">
            {experiences.map((item, index) => {
              const isActive = index === activeIndex
              return (
                <div key={index} id={`exp-${index}`} className="relative">
                  {/* Timeline node */}
                  <div className="absolute -left-8 top-8 sm:-left-10">
                    <motion.div
                      animate={{
                        scale: isActive ? 1 : 0.8,
                        backgroundColor: isActive ? "#17171b" : "#ffffff",
                      }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="relative z-10 h-[23px] w-[23px] rounded-full border-2 border-[#17171b] sm:h-[27px] sm:w-[27px]"
                    >
                      {isActive && (
                        <span className="absolute inset-0 animate-ping rounded-full bg-[#17171b]/25" />
                      )}
                    </motion.div>
                  </div>

                  {/* Active detector: thin band in the middle of the viewport */}
                  <motion.div
                    onViewportEnter={() => setActiveIndex(index)}
                    viewport={{ margin: "-45% 0px -45% 0px" }}
                  >
                    <ExperienceCard
                      item={item}
                      index={index}
                      active={isActive}
                    />
                  </motion.div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}