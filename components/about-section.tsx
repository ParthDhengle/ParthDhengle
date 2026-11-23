"use client"

import { useEffect, useRef, useState } from "react"
import {
  animate,
  motion,
  useInView,
  useMotionTemplate,
  useMotionValue,
} from "framer-motion"
import { ArrowUpRight, Bot, Brain, Download, Server } from "lucide-react"

type AboutSectionProps = {
  about_me: string[]
}

const expertise = [
  { value: "10+", label: "Projects Delivered" },
  { value: "1+", label: "Year of Internship Experience" },
  { value: "5+", label: "AI Systems Built" },
]

const focus = [
  {
    icon: Brain,
    title: "GenAI & RAG",
    text: "Retrieval pipelines, vector search and LLM apps that give reliable answers.",
  },
  {
    icon: Server,
    title: "Backend & APIs",
    text: "Python and FastAPI services designed to be clean, fast and maintainable.",
  },
  {
    icon: Bot,
    title: "Multi-agent AI",
    text: "Agent workflows with LangGraph that plan, use tools and get work done.",
  },
]

function StatItem({ value, label }: { value: string; label: string }) {
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : 0
  const suffix = match ? match[2] : ""

  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)

  const controlsRef = useRef<ReturnType<typeof animate> | null>(null)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stop = () => {
    controlsRef.current?.stop()
    if (timerRef.current) clearInterval(timerRef.current)
  }

  // Smooth count from 0 to the value (used when scrolled into view)
  const countUp = () => {
    stop()
    controlsRef.current = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
  }

  // Rapid random flicker, then settle on the real value (used on hover)
  const flicker = () => {
    stop()
    const digits = String(target).length
    const max = Math.pow(10, digits)
    let ticks = 0
    timerRef.current = setInterval(() => {
      ticks++
      if (ticks >= 12) {
        stop()
        setDisplay(target)
        return
      }
      setDisplay(Math.floor(Math.random() * max))
    }, 45)
  }

  useEffect(() => {
    if (inView && match) countUp()
    return stop
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target])

  return (
    <motion.div
      ref={ref}
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
      onMouseEnter={match ? flicker : undefined}
      className="group cursor-default"
    >
      <h3 className="text-3xl font-bold tracking-[-1.5px] transition-colors duration-300 group-hover:text-black sm:text-4xl">
        {match ? (
          <span className="tabular-nums">
            {display}
            {suffix}
          </span>
        ) : (
          value
        )}
      </h3>
      <p className="mt-1 text-[11px] leading-4 text-gray-500 sm:text-xs">
        {label}
      </p>
    </motion.div>
  )
}

function CountUp({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/)
  const target = match ? parseInt(match[1], 10) : 0
  const suffix = match ? match[2] : ""

  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [display, setDisplay] = useState(0)

  useEffect(() => {
    if (!inView || !match) return
    const controls = animate(0, target, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setDisplay(Math.round(v)),
    })
    return () => controls.stop()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target])

  if (!match) return <span ref={ref}>{value}</span>

  return (
    <span ref={ref} className="tabular-nums">
      {display}
      {suffix}
    </span>
  )
}

function FocusCard({
  icon: Icon,
  title,
  text,
  index,
}: {
  icon: React.ComponentType<{ className?: string }>
  title: string
  text: string
  index: number
}) {
  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)
  const spotlight = useMotionTemplate`radial-gradient(240px circle at ${mouseX}px ${mouseY}px, rgba(23,23,27,0.07), transparent 70%)`

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
      whileHover={{ y: -4 }}
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        mouseX.set(e.clientX - rect.left)
        mouseY.set(e.clientY - rect.top)
      }}
      onMouseLeave={() => {
        mouseX.set(-200)
        mouseY.set(-200)
      }}
      className="group relative overflow-hidden rounded-2xl border border-black/[0.09] bg-white/55 p-5 backdrop-blur-sm transition-[border-color,box-shadow,background-color] duration-300 hover:border-black/20 hover:bg-white/80 hover:shadow-[0_14px_38px_rgba(0,0,0,0.08)]"
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ background: spotlight }}
      />

      <div className="relative">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17171b] text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6">
          <Icon className="h-[18px] w-[18px]" />
        </div>
        <h3 className="mt-4 text-base font-bold tracking-tight">{title}</h3>
        <p className="mt-1.5 text-xs leading-5 text-gray-500 sm:text-[13px]">
          {text}
        </p>
      </div>
    </motion.div>
  )
}

export default function AboutSection({ about_me }: AboutSectionProps) {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#f8f8fa] text-[#17171b]"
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

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-16 sm:px-10 lg:px-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          {/* ───────── Left: heading, stats, resume ───────── */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col"
          >
            <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-gray-500">
              <span className="mr-2 text-black">//</span>
              About Me
            </p>

            <h2 className="max-w-[560px] text-3xl font-bold leading-[1.25] tracking-[-1px] sm:text-4xl sm:leading-[1.25] lg:text-[46px]">
              Engineering
              <span className="text-[#99999f]"> Intelligent </span>
              Systems That Matter.
            </h2>

            {/* Stats */}
            <div className="mt-8 grid max-w-[520px] grid-cols-3 gap-3 border-t border-black/10 pt-7 sm:gap-4">
              {expertise.map((item) => (
                <StatItem key={item.label} value={item.value} label={item.label} />
              ))}
            </div>

            {/* Resume */}
            <div className="mt-8">
              <a
                href="/Parth_Dhengle_Resume.pdf"
                download
                className="group inline-flex h-11 items-center gap-3 rounded-xl bg-[#17171b] px-5 text-sm font-medium text-white shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-black"
              >
                <Download className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
                Download Resume
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
              </a>
            </div>
          </motion.div>

          {/* ───────── Right: story + focus cards ───────── */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-[680px] space-y-4"
            >
              {about_me.map((item, index) => (
                <p
                  key={index}
                  className={
                    index === 0
                      ? "text-base leading-8 text-[#17171b]/80 sm:text-lg"
                      : "text-sm leading-7 text-gray-600 sm:text-[15px]"
                  }
                >
                  {item}
                </p>
              ))}
            </motion.div>

            <div className="mt-9 grid gap-3 sm:grid-cols-3 sm:gap-4">
              {focus.map((item, i) => (
                <FocusCard key={item.title} {...item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}