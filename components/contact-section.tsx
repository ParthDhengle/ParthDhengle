"use client"

import type React from "react"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import {
  ArrowUpRight,
  Calendar,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Loader2,
  Mail,
  Send,
  Twitter,
} from "lucide-react"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import emailjs from "@emailjs/browser"

const EMAIL = "parthdhengle12@gmail.com"
const RESUME_URL = "/Parth_Dhengle_Resume.pdf" // put your resume in /public/Parth_Dhengle_Resume.pdf
const MAX_MESSAGE = 600

const socials = [
  { label: "GitHub", href: "https://github.com/ParthDhengle", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/parth-dhengle/",
    icon: Linkedin,
  },
  { label: "Twitter", href: "https://x.com/Parth_dhengle", icon: Twitter },
]

const fieldClass =
  "h-11 rounded-xl border-black/10 bg-white/70 px-4 text-sm text-[#17171b] placeholder:text-gray-400 shadow-none transition-all duration-200 focus-visible:border-black/30 focus-visible:bg-white focus-visible:ring-2 focus-visible:ring-black/10 focus-visible:ring-offset-0"

const labelClass =
  "mb-1.5 block text-[11px] font-bold uppercase tracking-[2px] text-gray-500"

const rowClass =
  "group flex items-center gap-3.5 rounded-2xl border border-black/[0.09] bg-white/55 p-3 backdrop-blur-sm transition-all duration-300 hover:border-black/20 hover:bg-white/80 hover:shadow-[0_14px_38px_rgba(0,0,0,0.08)] sm:p-3.5"

const iconBoxClass =
  "flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#17171b] text-white shadow-lg transition-transform duration-300 group-hover:-rotate-6"

const rowLabelClass =
  "text-[10px] font-bold uppercase tracking-[2px] text-gray-500"

const rowActionClass =
  "flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-black/10 bg-white/60 text-black/70 transition-all duration-300 group-hover:bg-black group-hover:text-white"

export default function ContactSection() {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      toast({
        title: "Couldn't copy",
        description: EMAIL,
      })
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      await emailjs.send(
        "service_n124335",
        "template_v7p1tas",
        {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        },
        "KmkUVerDktYtk7nIR"
      )

      toast({
        title: "Message sent!",
        description:
          "Thank you for reaching out. I'll review the details and get back to you soon.",
      })

      setFormData({ name: "", email: "", message: "" })
      setSent(true)
      setTimeout(() => setSent(false), 4000)
    } catch (error) {
      console.error("EmailJS Error:", error)
      toast({
        title: "Something went wrong",
        description: "Failed to send your message. Please try again later.",
        variant: "destructive",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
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

      <div className="relative z-10 mx-auto max-w-[1440px] px-5 py-12 sm:px-10 lg:px-16 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-[#f0f0f3] via-[#e9e9ed] to-[#d2d3d9] p-5 sm:p-8 lg:p-10"
        >
          {/* Soft ambient glow */}
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/60 blur-3xl"
            animate={{ scale: [1, 1.15, 1], opacity: [0.6, 0.35, 0.6] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="relative grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
            {/* ───────── Left: heading + contact info ───────── */}
            <div className="flex flex-col">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1, duration: 0.6 }}
              >
                <p className="mb-2.5 text-xs font-bold uppercase tracking-[3px] text-gray-500">
                  <span className="mr-2 text-black">//</span>
                  Let&apos;s Connect
                </p>

                <h2 className="text-3xl font-bold leading-[1.1] tracking-[-1.5px] sm:text-4xl lg:text-[40px]">
                  Hiring an AI &amp; Backend Engineer?{" "}
                  <span className="text-[#99999f]">Let&apos;s talk.</span>
                </h2>

                <p className="mt-3 max-w-md text-sm leading-6 text-gray-600">
                  I&apos;m looking for a full-time role building production-grade
                  AI systems and backend services.
                </p>

                {/* Availability badge */}
                <div className="mt-4 inline-flex items-center gap-2.5 rounded-full border border-white/50 bg-white/40 px-3.5 py-1.5 text-xs font-medium text-black/70 backdrop-blur-xl">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  Open to full-time opportunities
                </div>
              </motion.div>

              {/* Contact rows */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="mt-6 space-y-2.5"
              >
                {/* Email (click to copy) */}
                <motion.button
                  type="button"
                  onClick={copyEmail}
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className={`${rowClass} w-full text-left`}
                >
                  <div className={iconBoxClass}>
                    <Mail className="h-[18px] w-[18px]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className={rowLabelClass}>Email</p>
                    <p className="truncate text-sm font-semibold">{EMAIL}</p>
                  </div>

                  <div className={rowActionClass}>
                    <AnimatePresence mode="wait" initial={false}>
                      {copied ? (
                        <motion.span
                          key="check"
                          initial={{ scale: 0, rotate: -45 }}
                          animate={{ scale: 1, rotate: 0 }}
                          exit={{ scale: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Check className="h-4 w-4" />
                        </motion.span>
                      ) : (
                        <motion.span
                          key="copy"
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          exit={{ scale: 0 }}
                          transition={{ duration: 0.15 }}
                        >
                          <Copy className="h-4 w-4" />
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.button>

                {/* Calendly */}
                <motion.a
                  href="https://calendly.com/parthdhengle12"
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3 }}
                  transition={{ type: "spring", stiffness: 300, damping: 22 }}
                  className={rowClass}
                >
                  <div className={iconBoxClass}>
                    <Calendar className="h-[18px] w-[18px]" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className={rowLabelClass}>Intro call</p>
                    <p className="text-sm font-semibold">
                      Book a 30-minute chat
                    </p>
                  </div>

                  <div className={`${rowActionClass} group-hover:rotate-45`}>
                    <ArrowUpRight className="h-4 w-4" />
                  </div>
                </motion.a>

                {/* Resume + Socials */}
                <div className="flex flex-wrap items-center gap-2.5 pt-1.5">
                  <motion.a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    whileHover={{ y: -3 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 20 }}
                    className="group flex h-11 items-center gap-2 rounded-xl bg-[#17171b] px-4 text-sm font-semibold text-white shadow-lg transition-colors duration-300 hover:bg-black"
                  >
                    Resume
                    <Download className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
                  </motion.a>

                  <span
                    aria-hidden="true"
                    className="mx-1 hidden h-6 w-px bg-black/10 sm:block"
                  />

                  {socials.map(({ label, href, icon: Icon }) => (
                    <motion.a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      whileHover={{ y: -4 }}
                      whileTap={{ scale: 0.95 }}
                      transition={{ type: "spring", stiffness: 400, damping: 20 }}
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-black/[0.09] bg-white/55 text-gray-600 backdrop-blur-sm transition-colors duration-300 hover:border-black hover:bg-black hover:text-white"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* ───────── Right: form ───────── */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="rounded-[24px] border border-white/60 bg-white/50 p-5 shadow-[0_8px_40px_rgba(0,0,0,0.06)] backdrop-blur-2xl sm:p-6"
            >
              <h3 className="mb-4 text-xl font-bold tracking-tight">
                Reach out about a role
              </h3>

              <form
                onSubmit={handleSubmit}
                className="space-y-4"
                suppressHydrationWarning
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelClass}>
                      Your name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Full name"
                      required
                      className={fieldClass}
                      suppressHydrationWarning
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className={labelClass}>
                      Work email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      required
                      className={fieldClass}
                      suppressHydrationWarning
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between">
                    <label htmlFor="message" className={labelClass}>
                      Message
                    </label>
                    <span className="mb-1.5 text-[11px] font-medium tabular-nums text-gray-400">
                      {formData.message.length}/{MAX_MESSAGE}
                    </span>
                  </div>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Company, role and a few details about the opportunity..."
                    rows={4}
                    maxLength={MAX_MESSAGE}
                    required
                    className={`${fieldClass} h-auto resize-none py-3 leading-6`}
                    suppressHydrationWarning
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting || sent}
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.98 }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  suppressHydrationWarning
                  className={`group relative flex h-11 w-full items-center justify-center overflow-hidden rounded-xl text-sm font-semibold text-white shadow-lg transition-colors duration-300 disabled:cursor-not-allowed ${
                    sent ? "bg-emerald-600" : "bg-[#17171b] hover:bg-black"
                  }`}
                >
                  {/* Hover sheen */}
                  <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent transition-transform duration-700 group-hover:translate-x-full" />

                  <AnimatePresence mode="wait" initial={false}>
                    {sent ? (
                      <motion.span
                        key="sent"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="relative flex items-center gap-2"
                      >
                        <Check className="h-4 w-4" />
                        Message sent
                      </motion.span>
                    ) : isSubmitting ? (
                      <motion.span
                        key="sending"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="relative flex items-center gap-2"
                      >
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Sending...
                      </motion.span>
                    ) : (
                      <motion.span
                        key="idle"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        className="relative flex items-center gap-2"
                      >
                        Send message
                        <Send className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-1" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </motion.button>
              </form>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}